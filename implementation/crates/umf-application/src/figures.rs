use super::*;

impl Lab {
    fn with_figures<T>(
        &self,
        n: &str,
        write: bool,
        f: impl FnOnce(&Unit<'_>) -> Result<T>,
    ) -> Result<T> {
        let mut session = self.0.lock().map_err(|_| Failure::storage("session"))?;
        if !session.authorized {
            return Err(Failure::new("ACCESS_DENIED", "session"));
        }
        let tx = session.db.begin(write)?;
        tx.notebook(n)?;
        let result = f(&tx)?;
        tx.commit()?;
        Ok(result)
    }
    pub fn store_media(&self, n: &str, mime: &str, bytes: &[u8]) -> Result<String> {
        if bytes.is_empty()
            || bytes.len() > 33554432
            || !matches!(
                mime,
                "audio/mpeg"
                    | "audio/ogg"
                    | "audio/wav"
                    | "audio/webm"
                    | "audio/mp4"
                    | "video/mp4"
                    | "video/webm"
                    | "video/ogg"
            )
        {
            return Err(invalid());
        }
        self.with_figures(n, true, |tx| {
            let key = id();
            tx.insert_media(n, &key, mime, bytes)?;
            Ok(key)
        })
    }
    pub fn media(&self, n: &str, id: &str) -> Result<(String, Vec<u8>)> {
        self.with_figures(n, false, |tx| tx.media(n, id))
    }
    pub fn store_figure(&self, n: &str, png: &[u8]) -> Result<String> {
        if png.len() > 8 * 1024 * 1024 {
            return Err(invalid());
        }
        let mut decoder = png::Decoder::new(std::io::Cursor::new(png));
        decoder.set_transformations(png::Transformations::EXPAND);
        let mut reader = decoder.read_info().map_err(|_| invalid())?;
        let info = reader.info();
        if info.animation_control.is_some()
            || info.width > 2000
            || info.height > 2000
            || info.bit_depth != png::BitDepth::Eight
        {
            return Err(invalid());
        }
        let mut buffer = vec![0; reader.output_buffer_size().ok_or_else(invalid)?];
        let frame = reader.next_frame(&mut buffer).map_err(|_| invalid())?;
        // La copia administrada solo conserva los píxeles decodificados. Así tampoco
        // se reexportan metadatos ni datos anexos de una figura importada.
        let mut clean = Vec::new();
        {
            let mut encoder = png::Encoder::new(&mut clean, frame.width, frame.height);
            encoder.set_color(frame.color_type);
            let mut writer = encoder.write_header().map_err(|_| invalid())?;
            writer
                .write_image_data(&buffer[..frame.buffer_size()])
                .map_err(|_| invalid())?;
            writer.finish().map_err(|_| invalid())?;
        }
        if clean.len() > 8 * 1024 * 1024 {
            return Err(invalid());
        }
        self.with_figures(n, true, |tx| {
            let key = id();
            tx.insert_figure(n, &key, &clean)?;
            Ok(key)
        })
    }
    pub fn figure(&self, n: &str, id: &str) -> Result<Vec<u8>> {
        self.with_figures(n, false, |tx| tx.figure(n, id))
    }
}
