// Álbum de consulta. Las capturas proceden de la maqueta, con contenido sintético.
#set document(title: "U-MindFlow · Antes del primer párrafo",author:"U-MindFlow")
#let ink = rgb("#191e38")
#let purple = rgb("#5345c4")
#let muted = rgb("#505b75")
#let border = rgb("#d3d8ec")
#let teal = rgb("#146a67")
#let gray = rgb("#f4f5fb")
#set page(width: 1200pt,height: 756pt,margin:(x:42pt,y:36pt), fill:gray)
#set text(font:"Lato",lang:"es",size:16pt, fill:ink)
#set par(leading:.68em,spacing:0pt)
#let scenes = (
 ("01_home", "Inicio", "Tres formas de empezar", "La biblioteca vacía pedía nombrar un documento incluso a quien solo quería aclarar una duda.", "Dar lugar a una pregunta, a una lectura y a un espacio. Mantener la hoja en blanco a un clic de la acción de crear.", "¿Adónde irías con una foto de la pizarra y sin un título?"),
 ("01_home_light", "Inicio", "La misma jerarquía en claro", "En el escritorio conviven formularios, selectores del sistema y controles de distintas épocas.", "Una familia de superficies, etiquetas visibles y una ilustración que solo aparece al inicio. El ejemplo se reconoce antes de abrirlo.", "¿Distingues una muestra de tu propio trabajo?"),
 ("02_space", "Organización", "Crear un espacio", "Los tipos académicos aparecían bajo la clasificación del mapa. Era difícil saber qué se iba a crear.", "Cuatro opciones legibles y un campo vacío. Una elección independiente permite empezar con un cuaderno de igual nombre.", "¿Cuántos cuadernos esperas encontrar si desmarcas la casilla?"),
 ("03_materials", "Preparación", "Primero, las fuentes", "El salto a la hoja dejaba sin orientación a quien ya había reunido material de clase.", "Ofrecer adjuntos al crear. Dejar a la vista la ruta directa al documento. Poder volver a esta superficie en cualquier momento.", "¿Puedes empezar a escribir sin elegir ningún archivo?"),
 ("04_inventory", "Preparación", "Referencias fuera de la hoja", "Vincular una lectura, insertar una figura y añadir un archivo al proyecto producen efectos distintos.", "Mostrar cada origen y su localizador. Ofrecer la revisión donde se detectó una duda. El material no se imprime por estar adjunto.", "¿Qué se ha incorporado al texto hasta este momento?"),
 ("05_handwriting", "Apuntes a mano", "Leer antes de corregir", "Un trazo ambiguo puede cambiar el significado de una deducción.", "Comparar el signo con la imagen, ampliar la región en el producto y dejar una lectura sin resolver. El mentor debe respetar esa incertidumbre.", "¿Cambiarías la lectura del signo o el razonamiento?"),
 ("06_latex", "Apuntes a mano", "Una lectura, varias salidas", "El estudiante puede necesitar escribir una expresión científica sin conocer la sintaxis.", "Presentar una versión legible junto a la representación elegida. Conservar la zona original y advertir de pérdidas antes de convertir.", "¿Podrías recuperar la foto tras editar el texto?"),
 ("07_context", "Permisos", "Qué puede revisar el mentor", "Tener acceso a la biblioteca y remitir un pasaje a un proveedor son decisiones distintas.", "En este ejemplo se puede excluir el programa. El ensayo evita cualquier envío. El producto tendría que identificar también el destino y el coste.", "Si apartas el código, ¿qué observaciones deberían desaparecer?"),
 ("08_audit", "Contraste", "Dos afirmaciones compatibles", "Una diapositiva y un apunte pueden parecer contradictorios porque emplean condiciones diferentes.", "Conservar los dos fragmentos a la vista. El mentor pregunta por la pendiente y espera antes de revelar una solución.", "¿En qué se distingue un valor puntual de una función constante?"),
 ("09_critique", "Contraste", "Cuestionar el orden", "El orden de exposición puede ser discutible sin que exista un error lógico.", "Señalar la consecuencia de mover o retirar un elemento. Admitir otra estrategia y dejar la objeción a juicio del estudiante.", "Si se elimina el código, ¿la explicación sigue en pie?"),
 ("10_structure", "Estructura", "Defender otra organización", "Aceptar un índice generado puede ocultar por qué una idea debe preceder a otra.", "Probar dos recorridos editables y un tercero propio. Conservar el trabajo al comparar y dejar que el estudiante decida qué llevar al borrador.", "¿Qué moverías si tuvieras que exponerlo en un laboratorio?"),
 ("11_draft", "Escritura", "Un borrador propio", "Una fuente, una duda pendiente y una sección aprobada necesitan lugares diferentes.", "Incorporar los títulos elegidos y mantener las referencias al lado. Esta escena ilustra el traspaso al editor. La revisión se guarda aparte.", "¿Dónde buscarías una objeción que todavía no quieres resolver?"),
 ("12_question", "Otra entrada", "Conservar una pregunta", "Tener que clasificar una idea puede hacer que se pierda antes de empezar.", "Abrir un espacio provisional para probar una explicación, estudiar material o crear un cuaderno más tarde. La pregunta puede seguir abierta.", "¿Qué harías si hoy solo quisieras conservar la duda?")
)
#let num(i) = if i < 9 { "0"+str(i+1) } else {str(i+1)}
#let dest(i) = label("scene"+str(i))
#let tag(t,c:purple) = text(fill:c,size:12pt,weight:800,tracking:1.15pt, upper(t))
#let title(t,size:27pt) = text(size:size,weight:800,tracking:-.25pt,t)
#let linebreakspace() = v(13pt)
#let shot(i, width) = box(width:width,radius:10pt,stroke:.8pt+border,clip:true)[#image("screens/"+scenes.at(i).at(0)+".png",width:100%,alt:scenes.at(i).at(2))]
#let foot(t) = place(bottom+left,block(width:100%)[
  #line(length:100%,stroke:.7pt+border)
  #v(10pt)
  #text(fill:muted,size:13pt)[Propuesta de diseño   /   Datos de ejemplo   /   Sin procesamiento real]#h(1fr)#t
])
#block(width:100%)[#tag("U-MindFlow     /     Diseño de escritorio")#h(1fr)#text(fill:muted,size:14pt)[30 de diciembre de 2026]] <start>
#v(24pt)
#title("Antes del primer párrafo",size:39pt)
#v(9pt)
#text(fill:muted,size:18pt)[Del material de clase a una explicación propia. Selecciona una vista para explorar la propuesta.]
#v(25pt)
#grid(columns:(680pt,1fr),gutter:38pt,
[ #link(dest(0),shot(0,680pt)) ],
[ #for (i,s) in scenes.enumerate(){
  block(width:100%,height:34.5pt)[
    #link(dest(i))[#text(size:13pt,weight:700,fill:purple,num(i))#h(13pt)#text(size:15pt,weight:650,s.at(2))]
  ]
}])
#foot(text(fill:purple,size:13pt,weight:700)[Auditoría de U-MindFlow 0.15.1   /   13 vistas])
#for (i,s) in scenes.enumerate() {
  pagebreak()
  [#block(width:100%)[#link(<start>,tag("U-MindFlow    /    Volver al índice"))#h(1fr)#tag(num(i)+"    /    "+s.at(1), c:teal)]#dest(i)]
  v(28pt)
  grid(columns:(818pt,1fr),gutter:30pt,
    [#shot(i,818pt)],
    [
      #v(3pt)
      #title(s.at(2))
      #v(26pt)
      #tag("Observación")
      #v(9pt)
      #text(fill:muted,s.at(3))
      #v(24pt)
      #tag("Propuesta")
      #v(9pt)
      #text(fill:ink,s.at(4))
      #v(25pt)
      #block(width:100%,inset:15pt,fill:rgb("#e6e5fb"),radius:10pt)[#text(weight:700,fill:purple,s.at(5))]
    ]
  )
  foot(text(fill:purple,size:14pt,weight:700)[#if i > 0 {link(dest(i - 1))[← Anterior] }#h(24pt)#if i < scenes.len() - 1 {link(dest(i+1))[Siguiente →]} else {link(<start>)[Inicio ↑]}])
}
