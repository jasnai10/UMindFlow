# Anexo de reproducción y límites

[Volver a la auditoría](README.md). Se usaron datos sintéticos, el 29 de diciembre de 2026. Las comprobaciones sobre la aplicación se hicieron en una copia temporal de las fuentes verificadas, con dependencias de compilación disponibles localmente. No se requieren claves ni una biblioteca de usuario.

## 1. Identificación de la rama

En un directorio temporal nuevo se puede reconstruir el contraste de los commits publicados con Git. Los identificadores completos evitan que una actualización de las ramas cambie la comparación.

```sh
git clone --no-checkout https://github.com/jasnai10/UMindFlow.git remote
cd remote
base=aeb9cd534713c3c00a68ce63c20a2674556f611e
v5=6ec542423a85cac43eba980b0d7648ca7f10d194
git switch --detach "$v5"
git branch --remotes --verbose
git fsck --no-progress
git rev-parse 'f371d44:U-MindFlow' "$base^{tree}"
git rev-list --left-right --count "$base...$v5"
git diff --name-status "$base" "$v5"
git diff --stat "$base" "$v5"
git ls-tree -r --long "$v5"
git check-ignore -v implementation/Cargo.toml
wc -c 10_WORKSPACE/compile_docs.py
```

En el corte observado, las dos primeras huellas de árbol coinciden. El conteo de commits exclusivos es `0 1`. Los tres estados del diff son altas. El árbol V5 corresponde a `f1281da16687f417d83d1720aa1f4b0b78e23250`. El [generador](../../../10_WORKSPACE/compile_docs.py) se inspeccionó y se comparó con su copia local antes de ejecutar `python3 -B 10_WORKSPACE/compile_docs.py --check` en cada raíz documental. La API de lenguajes se refiere al estado de la rama predeterminada en el momento de la consulta.

## 2. Inventario de la copia local

Usé `git ls-files -c -o --exclude-standard` en cada raíz por separado y `git ls-tree -r --name-only HEAD` en el clon de V5. El CSV contiene la unión de rutas documentales y el producto. En `implementation` las rutas se expresan desde esa raíz. `en_main_publica` identifica la rama predeterminada de jasnai10, mientras que `en_HEAD_local` identifica el commit de cada raíz. `M` indica modificado, `??` sin seguimiento, y un hash vacío indica ausencia. Los archivos nuevos del informe están fuera del inventario original.

La verificación siguiente se ejecuta desde U-MindFlow. Comprueba el inventario contra el contenido local, que incluye los archivos aún sin commit. Después de editar cualquier archivo auditado, es normal que la comparación identifique diferencias.

```python
import csv, hashlib
from pathlib import Path
base = Path("07_VERIFICATION/audits/gteran_2026_12_29")
rows = list(csv.DictReader((base / "inventory.csv").open(encoding="utf-8")))
assert len(rows) == 260
for row in rows:
    prefix = Path("implementation" if row["raiz"] == "implementation" else ".")
    path = prefix / row["ruta"]
    sha = hashlib.sha256(path.read_bytes()).hexdigest() if path.is_file() else ""
    assert sha == row["sha256_local"], str(path)
```

Para comparar el clon, usar solo las 102 filas documentales con prefijo de la raíz V5 y columna `sha256_gteran`. El inventario excluye artefactos ignorados, bases de datos, configuración privada y dependencias instaladas. Se contrastaron los enlaces relativos sencillos de la forma `[rótulo]` seguido de `(destino)` por existencia de archivo o directorio. Se omitieron esquemas externos y anclas. El recuento no equivale a una validación de toda la sintaxis Markdown.

## 3. Pruebas de 0.12.0

En la raíz original del producto se comprobó `sha256sum --check --quiet target/shelves-v2/sources.sha256`. Se copiaron solo las 158 fuentes del manifiesto y las dependencias locales de Node a un directorio temporal. Para las pruebas de la suite se utilizaron los comandos siguientes en la copia, con Rust 1.98.1, Node 24.13.1, Typst 0.15.1 y Poppler 24.02.0.

```sh
cargo test --locked --offline --workspace --exclude umf-desktop
cargo test --locked --offline -p umf-desktop
cd apps/desktop
npm run typecheck
npm test
node --experimental-strip-types --test --test-isolation=none --test-reporter=tap scripts/*.test.mjs
```

La última ejecución desglosa los casos de nueve archivos de prueba y comprueba las omisiones. Total de la suite existente, 59 aprobadas en Rust y una omitida por uso de API externa. Cliente con 186 aprobadas y cero omitidas en la repetición completa. No sumar las dos ejecuciones de Node. Los archivos de muestra se cuentan una sola vez por caso en el desglose del cliente.

### Cobertura de los ejemplos de contrato

```python
import json
from pathlib import Path
schema = json.loads(Path("contracts/schemas/b00.schema.json").read_text())
samples = json.loads(Path("contracts/fixtures/b00.json").read_text())
ops = set(schema["properties"])
assert len(ops) == 56 and len(samples) == 138
for direction in (None, "request", "response"):
    covered = {s["operation"] for s in samples
               if direction is None or s["direction"] == direction}
    print(direction, len(covered), sorted(ops - covered))
```

## 4. Caso adicional de corrección con formato

El fragmento se añadió exclusivamente al final de `crates/umf-application/src/labs_tests.rs` de la copia de prueba, que ya proporciona `request` y los auxiliares de sesión. Se usó una respuesta controlada para aislar el paso de construcción de la propuesta del transporte del proveedor. El código de producción siguió intacto.

```rust
#[test]
fn audit_preserve_line_styles() {
    let mut s = Seed::new();
    let l = s.file.open();
    let mut input = replace(&s.n,&s.r3,&s.b,"Primera\nrevisada\nÚltima");
    let styles = json!([
      {"align":"center","spacing":1.5,"indent":1},
      {"align":"justify","spacing":2.0,"indent":0,"columns":2},
      {"align":"right","spacing":1.0,"indent":2}
    ]);
    input["changes"][0]["newContent"]["styles"] = styles.clone();
    let base = ok(&l,"commit_revision",input);
    s.r3 = base["revisionId"].clone();
    let content = |v: Value| v["snapshot"]["sections"][1]["blocks"][0]["content"].clone();
    let before = content(notebook(&l,&s.n));
    assert_eq!(before["styles"],styles);
    let mut session = l.0.lock().unwrap();
    let tx = session.db.begin(true).unwrap();
    let mut payload = request(&s,"fixture");
    payload["start"]=json!(8);
    let job = dispatch(&tx,"request_assistance",&payload).unwrap();
    tx.commit().unwrap();
    assistance::finish(&mut session.db,&job, Ok(umf_providers::Answer{
        text:"ajustada".into(),reason:"Corrección sintética.".into()
    })).unwrap();
    drop(session);
    let p = ok(&l,"list_proposals",json!({"notebookId":s.n}))["proposals"][0].take();
    eprintln!("before={} proposal={}",before,p["changes"][0]["newContent"]);
    let applied = ok(&l,"apply_proposal",approve(&s,&p));
    assert_eq!(applied["status"],"applied");
    drop(l);
    let l=s.file.open();
    let after=content(notebook(&l,&s.n));
    eprintln!("after={}",after);
    assert_eq!(content(read(&l,&s.n,&s.r3)),before);
    assert_eq!(after["text"],"Primera\najustada\nÚltima");
    assert_eq!(after["styles"],styles);
}
```

Ejecutar en esa copia del producto `cargo test --locked --offline -p umf-application audit_preserve_line_styles -- --nocapture`. En el ensayo falló exclusivamente la última comparación. El valor recuperado para `styles` fue `Null` al consultar un campo ausente. Antes de la propuesta había tres objetos. El texto corregido y la lectura de la revisión de origen sí coincidieron. La prueba utiliza la vía de aplicación del núcleo y no evalúa visualmente el diálogo.

## 5. Cálculo independiente de la DFT

```python
from cmath import exp
from math import pi
def magnitudes(x):
    n = len(x)
    return [round(abs(sum(v * exp(-2j*pi*k*i/n) for i,v in enumerate(x))), 6)
            for k in range(n)]
for x in ([1,0,0,1], [1,0,0,0]):
    circular = [x[-1], *x[:-1]]
    cropped = [0, *x[:-1]]
    print(x, magnitudes(x), magnitudes(circular), magnitudes(cropped))
```

El cálculo comprueba los vectores visibles y la variante de la pregunta. No depende de un motor de la maqueta ni permite concluir que ese motor exista o implemente casos adicionales.
