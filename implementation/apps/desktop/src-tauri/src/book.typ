// El contenido editorial se lee como datos, sin interpretar código de los párrafos.
#import "equations.typ": equations
#let book = json("data.json")
#let ink = rgb("#152f45")
#let accent = rgb("#16736e")
#let rule = rgb("#bacccf")
#let small-label(s) = text(size: 8.5pt, weight: "bold", tracking: 1.4pt, fill: accent, upper(s))
#set document(title: book.title, author: book.author)
#set text(font: "Libertinus Serif", lang: "es", size: 11.5pt, fill: rgb("#20272b"))
#set page(paper: "a4", margin: (x: 25mm, top: 25mm, bottom: 24mm))
#set par(justify: true, leading: 0.76em)
#if book.at("cover", default: true) [
#align(center)[
  #v(12mm)
  #small-label(if book.subtitle == "" { "Cuaderno de estudio" } else { book.subtitle })
  #v(15mm)
  #box(width: 46mm, height: 38mm)[
    #for i in range(8) {
      place(center + horizon, rotate(i * 22.5deg, ellipse(width: 35mm, height: 13mm, stroke: (0.5pt + accent))))
    }
    #place(center + horizon, circle(radius: 1.2mm, fill: ink))
  ]
  #v(10mm)
  #line(length: 28mm, stroke: 0.8pt + accent)
  #v(5mm)
  #text(size: 29pt, weight: "bold", fill: ink, book.title)
  #v(5mm)
  #if book.author != "" { text(size: 15pt, book.author) }
]
#v(1fr)
#if book.summary != "" {
  block(width: 100%, inset: 14pt, fill: rgb("#f2f6f6"), stroke: (left: accent + 1.6pt))[
    #small-label("Resumen")
    #parbreak()
    #text(book.summary)
  ]
}
#v(1fr)
#align(center, small-label("U-MindFlow"))
#pagebreak()
]
#set page(
  header: if book.at("header",default:"") != "" { context [ 
    #set text(size: 9pt, fill: ink)
    #grid(columns: (1fr, auto), column-gutter: 8pt,
      box(height: 12pt, clip: true, text(book.header)),
      small-label(if calc.odd(counter(page).get().first()) { "Cuaderno" } else { "U-MindFlow" }),
    )
    #v(-2pt)
    #line(length: 100%, stroke: rule + 0.4pt)
  ] },
  footer: context [
    #line(length: 100%, stroke: rule + 0.4pt)
    #v(-4pt)
    #align(center, text(size: 9.5pt, fill: ink, book.at("footer", default: "") + "    " + counter(page).display("1 de 1", both: true)))
  ]
)
#set heading(numbering: "1.1")
#show heading: set text(fill: ink)
#show heading.where(level: 1): set text(size: 19pt)
#show heading.where(level: 2): set text(size: 14pt)
#show heading: set block(above: 1.4em, below: 0.75em)
#show figure.caption: set text(size: 10pt, fill: ink)
#set math.equation(numbering: "(1)")
#if book.at("outline", default: true) and book.rows.any(r => r.kind in ("section", "image")) [
#if book.rows.any(r => r.kind == "section") { outline(title: [Índice general], indent: auto) }
#if book.rows.any(r => r.kind == "image") {
  outline(title: [Índice de figuras], target: figure.where(kind: image))
}
#pagebreak()
]
#let count = book.at("columns", default: 1)
#let page-columns = if count in (2, 3, 4, 5, 6) { count } else { 1 }
#let mixed = book.rows.any(r => r.at("style", default: none) != none and "columns" in r.style)
#set page(columns: if mixed { 1 } else { page-columns })
#let rich(r) = {
  for span in r.spans {
    let color = span.at("color", default: none)
    let size = span.at("size", default: none)
    set text(fill: rgb(color)) if color != none
    set text(size: size * 1pt) if size != none
    show: it => if span.at("underline", default: false) { underline(it) } else { it }
    if span.style == "strong" { strong(text(span.text)) }
    else if span.style == "em" { emph(text(span.text)) }
    else if span.style == "math" { equations.at(span.index) }
    else { text(span.text) }
  }
}
#for r in book.rows {
  let style = r.at("style",default: none)
  if style != none {
    let paragraph = block(width: 100%, inset: (left: style.indent * 1.5em))[
      #set align(if style.align == "center" { center } else if style.align == "right" { right } else { left })
      #set par(justify: style.align == "justify", leading: (style.spacing - 0.55) * 1em)
      #if r.kind == "bullet" { list(marker: text(r.label), rich(r)) } else { rich(r) }
    ]
    let n = style.at("columns", default: if mixed { page-columns } else { 1 })
    if n > 1 and n <= 6 {
      layout(size => {
        let gap = 0.95em
        let width = (size.width - (n - 1) * gap) / n
        let height = measure(paragraph, width: width).height
        let line = measure([M #linebreak() M]).height - measure([M]).height
        let target = calc.ceil(height / line / n) * line + 0.25em
        let region = columns(n, gutter: gap, paragraph)
        if height / n > 470pt { region }
        else { block(width: 100%, height: target, breakable: false, region) }
      })
    } else { paragraph }
  } else if r.kind == "section" {
    heading(level: r.depth, text(r.label))
  } else if r.kind == "heading" {
    block(sticky: true, above: 1em, below: 0.45em, text(size: (16pt, 13pt, 11.5pt).at(r.depth - 1), weight: "bold", fill: ink, rich(r)))
  } else if r.kind == "bullet" {
    list.item(rich(r))
  } else if r.kind == "equation" {
    align(center, rich(r))
  } else if r.kind == "note" {
    block(fill: rgb("#f2f6f6"), width: 100%, inset: 11pt, stroke: (left: accent + 1.4pt))[
      #small-label(r.label)
      #parbreak()
      #rich(r)
    ]
  } else if r.kind == "table" {
    table(columns: r.depth, fill: (_, y) => if y == 0 { rgb("#e4f1ef") }, stroke: 0.45pt + rule, ..r.spans.map(s => text(size: 9.5pt, s.text)))
  } else if r.kind == "code" {
    block(width: 100%, fill: rgb("#f1f5f7"), inset: 8pt, raw(r.spans.first().text, lang: r.label, block: true))
  } else if r.kind == "image" {
    figure(image(r.asset, alt: if r.label == "" { none } else { r.label }, width: 86%, height: 66mm, fit: "contain"), caption: text(r.label))
  } else {
    par(rich(r))
  }
}
