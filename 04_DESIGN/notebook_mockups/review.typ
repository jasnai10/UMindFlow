// Índice de las dos series y navegación entre versiones de una misma vista.
#set document(title: "U-MindFlow · El cuaderno y el mentor", author: "U-MindFlow")
#set text(font: "Lato", size: 14pt, lang: "es")
#set page(width: 1160pt, height: 880pt, margin: (x: 40pt,y: 30pt), fill: rgb("#f3f4fa"))
#let accent = rgb("#554ccc")
#let ink = rgb("#1b2036")
#let quiet = rgb("#596178")
#let scenes = json("screens.json")
#let number(i) = if i < 9 {"0"+str(i+1)} else {str(i+1)}
#let path(i, dark) = "screens/" + (if dark {"dark"} else {"light"}) + "/" + number(i) + "_" + scenes.at(i).first() + ".png"
#let target(i,dark) = label("view"+str(i)+repr(dark))
#let title(name, size: 31pt) = text(fill:ink, font:"Noto Serif", size:size, weight:700, name)
#let nav(tag, name, bg: white, fg: accent) = link(tag)[#box(fill:bg, radius:7pt, inset:(x:14pt,y:8pt))[#text(fill:fg,weight:700, size:13pt, name)]]
#let separator() = line(length:100%,stroke:.7pt+rgb("#d9ddeb"))
#let shot(i, dark) = box(stroke: .8pt+rgb("#d5d9e4"),width:100%,radius:7pt,clip:true)[#image(path(i,dark),width:100%,alt:scenes.at(i).at(1))]
#set par(spacing: 0pt)
#place(top+left)[#box()[#text(fill:accent,weight:800,tracking:1.2pt)[U-MINDFLOW]] <index>]
#place(top+right)[#text(fill:quiet)[Diseño de escritorio    /    Electromagnetismo    /    29 dic. 2026]]
#v(49pt)
#title("El cuaderno y el mentor",size:38pt)
#v(19pt)
#text(fill:quiet,size:16pt)[Catorce escenas con datos de ejemplo. Elige una vista para abrirla y cambia de tema en la misma página.]
#v(29pt)
#grid(columns:(.88fr,1fr),column-gutter:43pt,
 [
  #link(target(1,false))[#shot(1,false)]
  #v(17pt)
  #link(target(4,true))[#shot(4,true)]
 ],
 [
  #v(8pt)
  #for (i, item) in scenes.enumerate() {
    block(height:47.6pt,spacing:0pt,width:100%)[
      #separator()
      #v(8pt)
      #grid(columns:(32pt,1fr,68pt,78pt),align:(left+horizon,left+horizon,right+horizon,right+horizon),
        text(fill:accent,weight:700,number(i)),
        link(target(i,false),text(fill:ink,weight:700,size:15pt,item.at(1))),
        nav(target(i,false),"Claro"),
        nav(target(i,true),"Oscuro",bg:ink,fg:white))
    ]
  }
 ])
#for (i, item) in scenes.enumerate(){
 for dark in (false,true){
   pagebreak()
   let other = if dark {"Ver en claro"} else {"Ver en oscuro"}
   let theme = if dark {"Oscuro"} else {"Claro"}
   [#box(width:100%,height:37pt)[
      #text(fill:accent,weight:800,size:15pt)[#number(i)    /    14]
      #h(18pt)
      #title(item.at(1),size:25pt)
      #h(1fr)
      #nav(<index>,"Índice")
      #h(6pt)
      #nav(target(i,not dark),other,bg:accent,fg:white)
   ]#target(i,dark)]
   v(6pt)
   shot(i,dark)
   v(9pt)
   grid(columns:(1fr, auto),column-gutter:18pt,align:(left+horizon,right+horizon),
      text(fill:quiet,size:14pt,item.at(2)),
      text(fill:accent,weight:700,size:12pt)[U-MindFlow   /   #theme])
 }
}
