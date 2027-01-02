// Solo en native-test. El ejecutor crea una biblioteca sintética en un directorio temporal.
(async () => {
  const invoke = window.__TAURI_INTERNALS__.invoke;
  const report = (line) => invoke("report", { line });
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const one = (selector) => document.querySelector(selector);
  const many = (selector) => Array.from(document.querySelectorAll(selector));
  const require = (ok, label) => {
    if (!ok) throw new Error(label);
  };
  const until = async (check, label) => {
    const start = performance.now();
    while (!check()) {
      require(performance.now() - start < 12000, label +
        " | " +
        (one("[role=alert]")?.textContent ||
          one("#notice")?.textContent ||
          ""));
      await wait(50);
    }
  };
  const click = async (selector) => {
    await until(
      () => one(selector) && !one(selector).matches(":disabled"),
      selector,
    );
    one(selector).click();
    await wait(110);
  };
  const capture = async (name) => {
    await document.fonts.ready;
    await wait(250);
    await report("SHOT " + name);
    await wait(550);
  };
  const choose = async (id, value) => {
    const field = one(".paper-controls #" + id);
    require(field && !field.disabled, "control de vista " + id);
    field.value = value;
    field.dispatchEvent(new Event("change", { bubbles: true }));
    await until(() => one("#" + id)?.value === value, id + " en " + value);
    await wait(120);
  };
  const paper = ".paper-stage > .paper-document";
  const leaves = () => many(paper + " .paper-leaf");
  const hasEdges = (page) => {
    const style = getComputedStyle(page);
    return (
      parseFloat(style.borderLeftWidth) > 0 ||
      style.boxShadow !== "none" ||
      style.outlineStyle !== "none"
    );
  };
  const textRects = (paragraph) => {
    const range = document.createRange();
    range.selectNodeContents(paragraph);
    return Array.from(range.getClientRects()).filter((r) => r.width > 0);
  };
  const checkPages = (lines) => {
    const rects = leaves().map((el) => el.getBoundingClientRect());
    require(rects.length >= 2 &&
      leaves().every(hasEdges), "bordes de cada hoja");
    for (let i = 1; i < rects.length; i++)
      require(rects[i].top > rects[i - 1].bottom, "separación de hojas");
    const paragraphs = many(paper + " .ProseMirror > p");
    require(paragraphs.length === lines.length, "mismo número de párrafos");
    const used = new Set();
    paragraphs.forEach((p, index) => {
      const fragments = textRects(p);
      require(p.textContent === lines[index] &&
        fragments.length > 0, "párrafo visible " + (index + 1));
      for (const line of fragments) {
        const page = rects.findIndex(
          (r) => line.top >= r.top - 1 && line.bottom <= r.bottom + 1,
        );
        require(page >= 0, "texto fuera de la hoja en el párrafo " +
          (index + 1));
        used.add(page);
      }
    });
    require(used.size >= 2, "texto repartido entre las hojas");
  };
  const key = (el, name) => el.dispatchEvent(new KeyboardEvent("keydown", {bubbles:true,cancelable:true,key:name}));
  const changeChoice = async (query, value) => {
    const el = one(query);
    require(el && !el.disabled, query + " disponible");
    el.value = value;
    el.dispatchEvent(new Event("change",{bubbles:true}));
    await wait(130);
  };
  const enterMeasure = async (id,value)=>{
    const field=one("#"+id+"-input");
    require(field?.offsetWidth && !field.disabled,id+" editable");
    field.focus();
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set.call(field,String(value));
    field.dispatchEvent(new Event("input",{bubbles:true}));
    key(field,"Enter");
    await wait(180);
  };
  const resize = async (pane, query, shot) => {
    const handle = one('[data-resize="'+pane+'"]');
    const width = () => one(query).getBoundingClientRect().width;
    require(handle?.offsetWidth && handle.getAttribute("role") === "separator","separador "+pane);
    const base = width();
    const x = handle.getBoundingClientRect().left+5;
    const step = pane === "library" ? 70 : -70;
    const pointer = (type,clientX) => handle.dispatchEvent(new PointerEvent(type,{clientX,button:0,pointerId:3,bubbles:true,cancelable:true}));
    pointer("pointerdown", x);
    pointer("pointermove", x+step);
    pointer("pointerup", x+step);
    await wait(180);
    require(width()>base+60, "arrastrar "+pane+" "+[base,width(),handle.getAttribute("aria-valuenow"),getComputedStyle(handle.parentElement).gridTemplateColumns].join(" / "));
    require(localStorage.getItem("umf.pane."+pane), "recordar "+pane);
    key(handle,pane==="library"?"ArrowLeft":"ArrowRight");
    await until(()=>Math.abs(width()-base-54)<2,"teclado "+pane);
    if (shot) await capture(shot);
    handle.dispatchEvent(new MouseEvent("dblclick",{bubbles:true}));
    await until(()=>Math.abs(width()-base)<2, "restablecer "+pane);
  };
  async function checkScroll(barSelector,viewport) {
    await until(()=>one(barSelector)?.offsetWidth,"desplazamiento "+barSelector);
    const bar=one(barSelector), area=one(viewport);
    require(bar.getBoundingClientRect().bottom<=one("main").getBoundingClientRect().bottom+1 &&
       bar.getBoundingClientRect().top>one(".editor-tools").getBoundingClientRect().bottom,"barra visible "+barSelector);
    key(bar,"End");
    await until(()=>Math.abs(area.scrollLeft+area.clientWidth-area.scrollWidth)<=1,"borde derecho");
    key(bar,"Home");
    await until(()=>Math.abs(area.scrollLeft)<1,"borde izquierdo");
  }
  const layoutJourney = async () => {
    await resize("library",".desk > aside");
    await click('[data-notebook="em"] [data-division="waves"]');
    await until(()=>one("#section-waves-context .ProseMirror"),"ejemplo con títulos");
    one("main").scrollTop=0;
    await choose("paper-zoom","fit");
    const parent = "#section-waves-intro";
    const body = "#section-waves-body";
    require(!one(".source-reference") && one(body+" textarea")?.value==="Ondas","editar el encabezado Typst de una revisión anterior");
    require(!one(".insert-menu #view-pages") && !one(parent+" .arrows") && one(parent+" h2").isContentEditable,"vista fuera de Insertar y título directo");
    require([body+" .trash-block",parent+" .trash-section"].every(q=>one(q)?.offsetWidth && getComputedStyle(one(q)).opacity==="1"),"papeleras visibles");
    await click(body+" .block-down");
    require(one(parent+" textarea")?.value==="Ondas","bajar a Introducción");
    await click(parent+" .block-up");
    require(one(body+" textarea")?.value==="Ondas","subir antes de Introducción");
    await click("#undo");await click("#undo");
    one(parent+" h2").focus();
    await wait(120);
    await click(".construction-toggle");
    await click(".structure-tab");
    await click(".insert-before");
    await until(()=>one(body+" .ProseMirror")?.contains(document.activeElement),"insertar antes de Introducción");
    document.execCommand("insertText",false,"Texto inicial.");
    await wait(180);
    require(one(body+" .ProseMirror")?.textContent==="Texto inicial.","escribir antes de Introducción");
    await click(".construction-toggle");
    for(let i=0;i<3&&!one("#save").disabled;i++)await click("#undo");
    await click(parent+" .trash-section");
    await capture("section_delete");
    await click("dialog .dialog-title button");
    require(one(parent),"cancelar eliminación");
    await click(parent+" .trash-section");
    await click("#confirm-delete-section");
    require(!one(parent)&&!one("#section-waves-concept")&&one("#section-waves-context"),"eliminar solo la rama seleccionada");
    document.activeElement.dispatchEvent(new KeyboardEvent("keydown",{key:"z",ctrlKey:true,bubbles:true,cancelable:true}));
    await until(()=>one(parent)&&one("#section-waves-concept"),"recuperar la rama completa con Ctrl+Z");
    await click("#view-pages");
    await until(()=>one(".mirror-body .paper-leaf") && one("#mirror-zoom"),"vista paginada de escritura");
    await capture("layout_pair");
    await resize("pages",".live-preview","layout_resized");
    await choose("paper-zoom","100");
    await choose("mirror-zoom","100");
    const first=one("#section-waves-intro h2");
    const second=one("#section-waves-concept h2");
    const normal=one("#section-waves-context .writing p");
    const height=(el)=>parseFloat(getComputedStyle(el).fontSize);
    require(height(first)>40 && height(second)>35 && height(second)<height(first) && height(normal)>18,"tipografía de escritura "+[height(first),height(second),height(normal)]);
    require(Math.abs(leaves()[0].getBoundingClientRect().width-one(".mirror-body .paper-leaf").getBoundingClientRect().width)<2,"misma escala al 100 %");
    await enterMeasure("paper-zoom",187);
    await enterMeasure("mirror-zoom",173);
    require(one("#paper-zoom-input").value.includes("187") && one("#mirror-zoom-input").value.includes("173"),"zoom manual");
    await choose("paper-zoom","200");
    await choose("mirror-zoom","200");
    await checkScroll("#paper-scrollbar","main .paper-stage");
    await checkScroll(".live-preview .paper-scrollbar",".live-preview .paper-stage");
    await capture("layout_zoom");
    await choose("paper-zoom","fit");
    await choose("mirror-zoom","fit");
    await until(()=>!one("#paper-scrollbar")&&!one(".live-preview .paper-scrollbar"),"sin barras al ajustar");
    const heading=one("#section-waves-body textarea");
    heading.focus();
    heading.select();
    await wait(170);
    require(!one(".block-menu") && one("#section-waves-body .trash-block:enabled"),"eliminar sin menú por bloque");
    await enterMeasure("font-size",41);
    require(Math.abs(height(heading)-41*4/3)<0.2,"tamaño manual en título");
    await changeChoice("#font-size","24");
    await click(".writing-tools .bold-tool");
    await click('.writing-tools [aria-label="Centrar"]');

    await click('.writing-tools .palette-trigger');
    await capture("styles_palette");
    await click('.writing-tools [data-color="#2563eb"]');
    await capture("styles_title");
    const match=(a,b) => ["fontSize","fontFamily","fontWeight","color","textAlign","fontStyle","textDecorationLine"].every(k=>getComputedStyle(a)[k]===getComputedStyle(b)[k]);
    const h=getComputedStyle(heading);
    require(Math.abs(height(heading)-32)<0.2 && h.textAlign==="center" && h.fontWeight==="400" && h.color==="rgb(37, 99, 235)" && match(heading,one("#mirror-flow textarea")),"mismo título en papel "+[height(heading),h.textAlign,h.fontWeight,h.color]);
    first.focus();
    await wait(120);
    await changeChoice("#font-size","26");
    await click('.writing-tools [aria-label="Cursiva"]');
    require(many(".layout-tools .align-tool").filter(b=>b.offsetWidth>0).length===4,"cuatro alineaciones visibles");
    await click(".paragraph-menu");
    await click(".style-group summary");
    await changeChoice(".format-dialog .family-picker","Lato");
    await changeChoice(".layout-tools .spacing-picker","1.5");
    await click('.layout-tools [aria-label="Aumentar sangría"]');
    require(getComputedStyle(first).fontFamily.includes("Lato") && parseFloat(getComputedStyle(first).paddingLeft)>1 && Math.abs(parseFloat(getComputedStyle(first).lineHeight)-52)<1,"fuente, interlineado y sangría en la sección");
    await capture("styles_section");
    require(height(first)>34 && height(first)<35 && height(second)>35 && getComputedStyle(first).fontStyle==="italic" && match(first,one("#mirror-flow .sheet-title h2")),"cambiar únicamente una sección");
    await click(".construction-toggle");
    await click(".page-tab");
    const header=one('.page-label input[aria-label="Encabezado de página"]');
    header.focus();
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set.call(header,"Física • Ondas");
    header.dispatchEvent(new Event("input",{bubbles:true}));
    await wait(130);
    await click('.page-label [aria-label="Formato de Encabezado de página"]');
    await changeChoice('.page-label [aria-label="Tamaño de Encabezado de página"]',"12");
    await changeChoice('.page-label [aria-label="Alineación de Encabezado de página"]',"right");
    require(one(".page-header").textContent==="Física • Ondas" && getComputedStyle(one(".page-header")).textAlign==="right" && match(one(".page-header"),one(".mirror-body .page-header")),"cabecera personalizada");
    await capture("styles_header");
    await click(".construction-toggle");
    one("aside").dispatchEvent(new PointerEvent("pointerdown",{bubbles:true}));
    require(!one(".editor-tools details[open]"),"clic fuera del cuaderno");
    await click('.live-preview [aria-label="Ver PDF de Typst"]');
    await until(()=>one(".live-preview #source-pdf:enabled") && one(".source-paper img")?.naturalWidth,"PDF de los títulos");
    await enterMeasure("source-zoom",87);
    await capture("styles_pdf");
    await click(".live-preview .close-preview");
    require(!one(".live-preview"),"cerrar el PDF con la X");
    for(let i=0;i<18&&!one("#save").disabled;i++)await click("#undo");
    await until(()=>one("#save").disabled && height(first)>40,"deshacer tamaños de títulos");
    const text=one("#section-waves-context .ProseMirror");
    text.focus();
    const range=document.createRange();
    const node=text.querySelector("p").firstChild;
    range.setStart(node,0);
    range.setEnd(node,18);
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    document.dispatchEvent(new Event("selectionchange"));
    await wait(120);
    one("#font-size").focus();
    await changeChoice("#font-size","18");
    await until(()=>text.querySelector("p span")?.textContent==="El campo eléctrico" && text.contains(document.activeElement),"cambiar selección a 18 pt");
    require(height(text.querySelector("p span"))===24,"tamaño en puntos");
    await click("#view-pages");
    await until(()=>one("#mirror-flow .writing p span")?.textContent==="El campo eléctrico","duplicar el nuevo tamaño");
    await capture("layout_size");
    await click(".live-preview .close-preview");
    await click("#undo");
    await until(()=>one("#save").disabled,"deshacer tamaño del texto");
    await click('[data-notebook="em"] [data-division=""]');
    await until(()=>one(section + " .figure img")?.naturalWidth,"volver a Electrostática");
  };
  const paperJourney = async () => {
    await click('[data-notebook="em"] [data-division="magnet"]');
    await until(
      () =>
        one('[data-division="magnet"][aria-current="page"]') &&
        one(paper + " .ProseMirror p"),
      "abrir Magnetostática",
    );
    const noTree = () => !one(".index-nav")?.getClientRects().length;
    require(noTree(), "una división vacía no muestra el árbol anterior");
    await capture("paper_blank");
    await choose("paper-view", "paged");
    await until(
      () => one(paper + '[data-view="paged"]') && leaves().length === 1,
      "primera hoja de la división",
    );
    require(hasEdges(leaves()[0]), "borde de hoja vacía");
    await capture("paper_page");
    require(one("#save").disabled &&
      one("#undo").disabled, "cambiar de vista conserva el estado guardado");

    // El pegado se deshace en una sola operación, sin guardar otra revisión.
    const lines = Array.from(
      { length: 84 },
      (_, i) =>
        "Observación " +
        (i + 1) +
        ". Se registra la intensidad del campo a distintas distancias del conductor.",
    );
    const editor = one(paper + " .ProseMirror");
    editor.focus();
    const transfer = new DataTransfer();
    transfer.setData("text/plain", lines.join("\n"));
    editor.dispatchEvent(
      new ClipboardEvent("paste", {
        clipboardData: transfer,
        bubbles: true,
        cancelable: true,
      }),
    );
    await until(
      () =>
        leaves().length >= 2 &&
        one("#undo:enabled") &&
        many(paper + " .ProseMirror > p").length === lines.length,
      "varias hojas con párrafos editables",
    );
    require(noTree(), "el texto sin encabezados no crea ramas");
    await click("#view-pages");
    await until(()=>many(".mirror-body .paper-leaf").length>=2 && many("#mirror-flow .ProseMirror > p").length===lines.length,"páginas del panel de lectura");
    await choose("paper-zoom","100");
    await choose("mirror-zoom","100");
    const positions = root => {
      const y=one(root).getBoundingClientRect().top;
      return many(root+" .ProseMirror > p").map(p=>Math.round(p.getBoundingClientRect().top-y));
    };
    await until(()=>{
      const expected=positions("#paper-flow"), actual=positions("#mirror-flow");
      return expected.length===actual.length && actual.every((y,i)=>Math.abs(y-expected[i])<2);
    },"posición de todos los párrafos entre varias páginas");
    await click("#view-pages");
    await choose("paper-zoom","fit");
    await click(".construction-toggle");
    await click(".page-tab");
    one("main").scrollTop = 0;
    await wait(180);
    const limit = leaves()[0].getBoundingClientRect().bottom;
    const onFirst = Array.from(editor.querySelectorAll("p"),p=>p.getBoundingClientRect().top < limit);
    require(onFirst.includes(true)&&onFirst.includes(false),"muestra de varias hojas");
    await changeChoice('[aria-label="Alcance de columnas"]',"current");
    await changeChoice('[aria-label="Columnas en esta página"]',"2");
    require(Array.from(editor.querySelectorAll("p")).every((p,i)=>p.dataset.columns===(onFirst[i]?"2":"1")),"columnas solo en la primera hoja");
    await capture("page_columns");
    await click("#undo");
    await click(".page-tab");
    await click(".construction-toggle");
    await until(()=>editor.querySelectorAll("p[data-inherit-columns]").length===lines.length,"deshacer columnas por hoja");
    const gap = () => {
      const main = one("main");
      main.scrollTop +=
        leaves()[0].getBoundingClientRect().bottom -
        main.getBoundingClientRect().top -
        main.clientHeight / 2;
    };
    gap();
    await capture("paper_break");
    checkPages(lines);
    await click("#theme");
    await capture("paper_dark");
    checkPages(lines);
    await click("#theme");
    await choose("paper-zoom", "100");
    // Medir la misma palabra independientemente del ajuste de línea.
    const width = () => {
      const text = one(paper + " .ProseMirror > p").firstChild;
      const word = document.createRange();
      word.setStart(text, 0);
      word.setEnd(text, "Observación".length);
      return word.getBoundingClientRect().width;
    };
    const normal = width();
    const originalPages = leaves().length;
    await click("#paper-zoom-in");
    await until(() => width() > normal + 1, "ampliación del texto");
    gap();
    await capture("paper_zoom");
    require(leaves().length ===
      originalPages, "el zoom respeta los saltos de hoja");
    checkPages(lines);
    await click("#paper-zoom-out");
    await until(
      () => Math.abs(width() - normal) < 1,
      "recuperar escala del texto",
    );
    await choose("paper-zoom","200");
    await checkScroll("#paper-scrollbar",".paper-stage");
    await choose("paper-zoom", "page");
    const main = one("main");
    main.scrollTop = 0;
    await capture("paper_full");
    const first = leaves()[0].getBoundingClientRect();
    require(first.top > one(".editor-tools").getBoundingClientRect().bottom &&
      first.bottom <
        main.getBoundingClientRect().bottom, "página entera con ambos bordes");
    await choose("paper-view", "continuous");
    await until(() => leaves().length === 1, "volver al lienzo continuo");
    await choose("paper-zoom", "100");
    const continuous = width();
    await click("#paper-zoom-out");
    await until(() => width() < continuous - 1, "alejar el lienzo continuo");
    await choose("paper-zoom", "fit");
    require(editor === one(paper + " .ProseMirror") &&
      editor.isContentEditable &&
      editor.textContent ===
        lines.join(""), "el cambio de vista mantiene el editor y su texto");
    await click("#undo");
    await until(
      () => !one(paper + " .ProseMirror")?.textContent && one("#save:disabled"),
      "deshacer el pegado tras cambiar de vista",
    );
    await click(".construction-toggle");
    if(!one(".add-heading"))await click(".structure-tab");
    await click(".add-heading");
    const label = one(paper + ' [data-format="h2"] textarea');
    require(label && noTree(), "ignorar encabezados vacíos");
    Object.getOwnPropertyDescriptor(
      HTMLTextAreaElement.prototype,
      "value",
    ).set.call(label, "Campo en un solenoide");
    label.dispatchEvent(new Event("input", { bubbles: true }));
    await until(
      () =>
        many(".index-nav .jump").length === 1 &&
        one('.index-nav .jump[title="Campo en un solenoide"]') &&
        !one(".index-nav .jump small"),
      "detectar un encabezado local sin crear una sección numerada",
    );
    await click("#undo");
    require(noTree(), "retirar el árbol al deshacer el último encabezado");
    await click("#undo");
    await until(() => one("#save:disabled"), "volver a la división vacía");
    const inputText=async (field,value)=>{
      Object.getOwnPropertyDescriptor(Object.getPrototypeOf(field),"value").set.call(field,value);
      field.dispatchEvent(new Event("input",{bubbles:true}));
      await wait(150);
    };
    const addTopic=async(title, nested=false)=>{
      if(!one(".add-section"))await click(".structure-tab");
      await click(nested?".add-subsection":".add-section");
      await until(()=>one("#section"),"pedir título");
      await inputText(one("#section"),title);
      await click("#add");
    };
    await addTopic("Introducción");
    const title=one("#paper-flow .sheet-title h2");
    title.focus();
    const caret=document.createRange();
    caret.setStart(title.firstChild,0);
    caret.collapse(true);
    getSelection().removeAllRanges();
    getSelection().addRange(caret);
    key(title,"Enter");
    await until(()=>many("#paper-flow .sheet").length===2 && one("#paper-flow .ProseMirror").contains(document.activeElement),"Intro al comienzo del primer título");
    await click("#undo");
    if(!one(".add-heading"))await click(".structure-tab");
    await click(".add-heading");
    await inputText(one('#paper-flow [data-format="h2"] textarea'),"Magnetostática");
    await click("#paper-flow .block-up");
    const moved=one("#paper-flow textarea");
    require(moved?.value==="Magnetostática" && !moved.closest(".sheet").querySelector("h2"),"subir al inicio del cuaderno");
    require(parseFloat(getComputedStyle(moved).fontSize)>parseFloat(getComputedStyle(title).fontSize),"encabezado inicial mayor que sección");
    await enterMeasure("font-size",41);
    title.focus();
    await wait(160);
    await addTopic("¿Qué es la magnetostática?",true);
    await addTopic("Contexto");
    await click(".construction-toggle");
    const checkActions = () => {
      const flow = one("#paper-flow");
      const bounds = flow.getBoundingClientRect();
      const scale = bounds.width / flow.offsetWidth;
      const textLeft = one("#paper-flow .sheet-title h2").getBoundingClientRect().left;
      const margin = (textLeft - bounds.left) / scale;
      const groups = many("#paper-flow .item-actions");
      require(groups.length === 4, "acciones del encabezado y las tres secciones");
      for (const group of groups) {
        const box = group.getBoundingClientRect();
        const outer = (bounds.right - box.right) / scale;
        require(margin >= 76 && Math.abs(margin - outer) < 2, "márgenes simétricos entre los títulos y las acciones");
        const content = group.parentElement.querySelector("h2, textarea");
        require(box.bottom <= content.getBoundingClientRect().top, "acciones por encima del texto");
      }
    };
    await choose("paper-zoom","100");
    checkActions();
    await capture("margin");
    one("#paper-flow .ProseMirror").focus();await wait(90);
    await click("button.insert-menu");
    await capture("insert_wide");
    await click(".insert-dialog .close-dialog");
    await choose("paper-zoom","200");
    checkActions();
    await choose("paper-zoom","fit");
    one("main").scrollTop=0;
    await click("#view-pages");
    await until(()=>one("#mirror-flow textarea")?.value==="Magnetostática","mismo encabezado en lectura");
    await choose("mirror-zoom","fit");
    const stages = [one("#paper-stage"),one(".mirror-body .paper-stage")];
    const scale = el=>el.style.getPropertyValue("--zoom");
    await until(()=>scale(stages[0])===scale(stages[1]),"zoom ajustado en paneles iguales");
    await report("Ajuste de página "+JSON.stringify(stages.map(el=>[el.clientWidth,el.parentElement.offsetWidth,scale(el)])));
    await until(()=>Math.abs(one("#paper-flow textarea").getBoundingClientRect().height-one("#mirror-flow textarea").getBoundingClientRect().height)<1,"tamaño de Magnetostática al ajustar");
    checkActions();
    await capture("typography_visual");
    await click(".close-preview");
    await click("#source-mode");
    await until(()=>one(".source-paper img")?.naturalWidth && one("#source-pdf:enabled"),"PDF de Magnetostática");
    require(one(".cm-content").textContent.includes("41pt"),"tamaño manual en Fuente");
    await capture("typography_source");
    await click(".source-proof .close-preview");
    await until(()=>one(".source-pair.solo"),"cerrar PDF junto al código");
    await click("#visual-mode");
    await until(()=>one("#paper-flow textarea")?.value==="Magnetostática","recuperar título en Visual");
    for(let i=0;i<12&&!one("#save").disabled;i++)await click("#undo");
    await until(()=>one("#save:disabled")&&noTree(),"restaurar división tras la prueba de Magnetostática");
    await click('[data-notebook="em"] [data-division=""]');
    await until(
      () => one('.index-nav .jump[title="Mi hipótesis"]'),
      "recuperar el árbol de Electrostática",
    );
    await click('[data-book="probability"]');
    await until(
      () => one('[data-book="probability"][aria-current="true"]'),
      "abrir Probabilidades",
    );
    require(noTree(), "el árbol no se comparte entre cuadernos");
    await click('[data-book="em"]');
    await until(
      () => one('.index-nav .jump[title="Mi hipótesis"]'),
      "volver al cuaderno original",
    );
  };
  const section = "#section-potential-field";
  const jump = async () => {
    await click('.index-nav .jump[title="Campo y potencial"]');
    await wait(160);
    // La última zona de un documento corto puede quedar lejos del borde superior.
    await until(() => {
      const node = one(section);
      const main = node?.closest("main");
      if (!main || document.activeElement !== node) return false;
      const heading = node.querySelector(".sheet-title").getBoundingClientRect();
      const top = one(".editor-tools").getBoundingClientRect().bottom;
      return heading.top >= top - 1 && heading.bottom <= main.getBoundingClientRect().bottom &&
        one('.index-nav [aria-current="location"]')?.textContent.includes("Campo y potencial");
    }, "sección 3.1 enfocada y visible").catch(async (error) => {
      await report("NAV " + JSON.stringify([one(section)?.getBoundingClientRect()?.top,one(section+" .sheet-title")?.getBoundingClientRect()?.top,one(".editor-tools")?.getBoundingClientRect()?.bottom,document.activeElement?.id]));
      await capture("navigation_failure");
      throw error;
    });
  };
  const selectHypothesis = async () => {
    const paragraph = many(section + " .ProseMirror").find((el) =>
      el.textContent.startsWith("En el punto medio"),
    );
    require(paragraph, "hipótesis editable");
    paragraph.focus({ preventScroll: true });
    const range = document.createRange();
    range.selectNodeContents(paragraph.querySelector("p"));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    document.dispatchEvent(new Event("selectionchange"));
    await wait(180);
  };
  // Líneas del campo de dos cargas opuestas. Mismo dibujo matemático del recorrido de diseño.
  function dipole() {
    const canvas = document.createElement("canvas");
    canvas.width = 1416;
    canvas.height = 500;
    const ctx = canvas.getContext("2d");
    ctx.scale(2, 2);
    function disc(x, y, r, color) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    // El fondo transparente permite verificar el soporte claro y oscuro de la figura.
    for (let i = 1; i < 708; i += 15)
      for (let j = 1; j < 250; j += 15) disc(i, j, 0.84, "#9399cd55");
    const a = 127,
      center = 354,
      mid = 125;
    for (const sign of [-1, 1]) {
      const x = center + sign * a;
      const glow = ctx.createRadialGradient(x, mid, 0, x, mid, 150);
      glow.addColorStop(0, sign < 0 ? "#fb875838" : "#7164ed38");
      glow.addColorStop(1, "transparent");
      disc(x, mid, 150, glow);
    }
    const line = ctx.createLinearGradient(0, 0, 708, 0);
    for (const [offset, color] of [
      [0, "#777acf0b"],
      [0.17, "#777acf"],
      [0.83, "#777acf"],
      [1, "#777acf0b"],
    ])
      line.addColorStop(offset, color);
    for (let deg = 0; deg < 180; deg += 18) {
      const t = (deg * Math.PI) / 180;
      let x = -a + 17 * Math.cos(t),
        y = 17 * Math.sin(t);
      const pts = [];
      while (x < 0 && x > -376 && y < 145 && pts.length < 850) {
        pts.push([x, y]);
        const d1 = Math.hypot(x + a, y) ** 3,
          d2 = Math.hypot(x - a, y) ** 3;
        const ex = (x + a) / d1 - (x - a) / d2,
          ey = y / d1 - y / d2;
        const step = 1.3 / Math.hypot(ex, ey);
        x += step * ex;
        y += step * ey;
      }
      if (x >= 0) pts.push([0, y]);
      for (const sx of [1, -1])
        for (const sy of deg === 0 ? [1] : [1, -1]) {
          ctx.beginPath();
          for (const [u, v] of pts) ctx.lineTo(center + u * sx, mid + v * sy);
          ctx.lineWidth = 1.22;
          ctx.strokeStyle = line;
          ctx.stroke();
          const i = Math.floor(pts.length * (deg < 65 ? 0.49 : 0.54));
          const from = pts[i],
            to = pts[i + 2];
          ctx.save();
          ctx.translate(center + from[0] * sx, mid + from[1] * sy);
          ctx.rotate(Math.atan2((to[1] - from[1]) * sy * sx, to[0] - from[0]));
          ctx.fillStyle = "#5055ae";
          ctx.beginPath();
          ctx.moveTo(5, 0);
          ctx.lineTo(-4, -3);
          ctx.lineTo(-2, 0);
          ctx.lineTo(-4, 3);
          ctx.fill();
          ctx.restore();
        }
    }
    ctx.strokeStyle = "#656d83";
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 5]);
    ctx.beginPath();
    ctx.moveTo(354, 0);
    ctx.lineTo(354, 250);
    ctx.stroke();
    disc(center, mid, 6.75, "#f8f9fe");
    disc(center, mid, 4.25, "#1b2036");
    ctx.font = "italic bold 19px Georgia, serif";
    ctx.strokeStyle = "#ffffffbd";
    ctx.lineWidth = 2;
    ctx.setLineDash([]);
    ctx.strokeText("P", 364, 115);
    ctx.fillText("P", 364, 115);
    for (const sign of [-1, 1]) {
      const x = center + sign * a;
      disc(x, mid, 21.5, "#f8f9fe");
      disc(x, mid, 18.5, sign < 0 ? "#ee724d" : "#5c57dc");
      ctx.fillStyle = "white";
      ctx.fillRect(x - 7, mid - 1.3, 14, 2.6);
      if (sign < 0) ctx.fillRect(x - 1.3, mid - 7, 2.6, 14);
    }
    return canvas.toDataURL("image/png").split(",")[1];
  }
  try {
    await until(
      () => one(".online") && innerWidth >= 1500 && innerHeight >= 980,
      "apertura 1536 × 1024",
    );
    if (!one("[data-revision]")) {
      await invoke("put_figure", { notebookId: "em", data: dipole() });
      await report("PASS figure");
      return;
    }
    require(many("[data-revision]").length === 8, "historial de la muestra");
    if (document.documentElement.dataset.theme !== "light")
      await click("#theme");
    await until(
      () => one(section + " .figure img")?.naturalWidth === 1416,
      "figura recuperada de SQLite",
    );
    const term = one('[data-folder="term"]');
    if (term?.open) term.querySelector("summary").click();
    await choose("paper-view", "continuous");
    await choose("paper-zoom", "fit");
    await layoutJourney();
    await click('.index-nav .jump[title="Mi hipótesis"]');
    await until(
      () =>
        one(section + ' [data-block-index="2"]')?.contains(
          document.activeElement,
        ),
      "navegar al encabezado sin numeración",
    );
    await jump();
    require(one('.index-nav [aria-current="location"]')?.textContent.includes(
      "Campo y potencial",
    ), "sección activa en el árbol");
    const tools = one(".editor-tools");
    const bounds = one(section).getBoundingClientRect();
    const leaf = leaves()[0];
    require(one(paper + '[data-view="continuous"]') &&
      leaves().length === 1 &&
      hasEdges(leaf), "hoja continua con borde");
    const page = leaf.getBoundingClientRect();
    require(bounds.width > 800 &&
      bounds.left > page.left &&
      bounds.right < page.right &&
      bounds.top >=
        tools.getBoundingClientRect().bottom -
          1, "aprovechar el lienzo conservando márgenes y cabecera visibles");
    await capture("01_notebook");
    require(tools.clientHeight <= 54 &&
      tools.scrollWidth <= tools.clientWidth, "una fila de herramientas "+[tools.clientWidth,tools.scrollWidth,tools.clientHeight]);
    await click("#theme");
    require(document.documentElement.dataset.theme === "dark", "tema oscuro");
    await capture("01_notebook_dark");
    await click("#theme");
    await selectHypothesis();
    await click("#queries");
    await until(
      () =>
        one(".mentor-selection .fragment")?.textContent.startsWith(
          "En el punto medio",
        ),
      "selección en el mentor",
    );
    const message = one(".mentor-entry textarea");
    Object.getOwnPropertyDescriptor(
      HTMLTextAreaElement.prototype,
      "value",
    ).set.call(message, "¿Tiene sentido mi hipótesis? Solo dame una pista.");
    message.dispatchEvent(new Event("input", { bubbles: true }));
    await wait(80);
    await click("#prepare-assistance");
    await until(
      () => one("#provider")?.options.length === 7,
      "catálogo de prueba",
    );
    const provider = one("#provider");
    provider.value = "fixture";
    provider.dispatchEvent(new Event("change", { bubbles: true }));
    await wait(100);
    require(provider.value === "fixture" &&
      !one(".consent"), "solo prueba determinista local");
    await click("#send-assistance");
    await until(
      () => one('.answer[data-result="completed"][data-provider="fixture"]'),
      "respuesta de prueba",
    );
    require(one(".mentor-settings select").value ===
      "hint", "pista reconocida");
    require(one(section + " .mentor-highlight")?.textContent.includes(
      "punto medio",
    ), "resaltar selección sin editar");
    await resize("side",".mentor-slot","layout_mentor");
    await capture("02_mentor");
    await click(".mentor-mode summary");
    require(many(".mentor-mode button").length ===
      5, "cinco opciones de participación");
    await capture("03_modes");
    await click(".mentor-mode summary");
    await click("#mentor-attachment");
    await capture("04_scope");
    await click(".mentor-confirm button");
    await click(".mentor-quick button:nth-child(2)");
    await until(
      () => one("#resume-mentor .mentor-paused"),
      "pausa fuera del panel",
    );
    await capture("06_pause");
    await click(".mentor-paused button");
    await click('[aria-label="Historial de consultas"]');
    await until(() => one(".mentor-list button"), "consultas del cuaderno");
    await capture("08_threads");
    await click("#close-mentor");
    await jump();
    await click("#source-mode");
    await until(
      () =>
        one("#source-pdf:enabled") && one(".source-paper img")?.naturalWidth,
      "compilación Typst",
    );
    await click('[data-path="capitulos/potencial.typ"]');
    await until(
      () => one(".cm-content")?.textContent.includes("Campo y potencial"),
      "archivo de capítulo",
    );
    await resize("source",".source-pair > .source-proof");
    await capture("14_source");
    await click("#theme");
    await capture("14_source_dark");
    await click("#theme");
    await click("#visual-mode");
    await until(() => one(section + " .figure img")?.naturalWidth, "figura al volver a Visual");
    await jump();
    await selectHypothesis();
    document.execCommand(
      "insertText",
      false,
      "En el punto medio P, el potencial es cero y el campo eléctrico apunta hacia la carga negativa.",
    );
    await until(
      () =>
        one(section)?.textContent.includes("apunta hacia la carga negativa."),
      "corrección del estudiante",
    );
    await click("#save");
    await until(() => many("[data-revision]").length === 9, "R9 guardada");
    await click("#toggle-history");
    await click('[data-revision="r8"]');
    await until(
      () => one("#compare") && one(section + " .figure img")?.naturalWidth,
      "inspección histórica",
    );
    await jump();
    await capture("10_history");
    await click("#compare");
    await until(
      () => one(".difference") && one(".revision-actions button.primary"),
      "comparación R8/R9",
    );
    require(many(".difference").length === 1, "un cambio en el texto");
    await capture("11_compare");
    await click(".revision-actions button.primary");
    await until(
      () => one("#confirm-restore:enabled"),
      "recuperación revisable",
    );
    await capture("12_restore");
    await click("dialog .restore-actions button");
    await click(".revision-actions button:first-child");
    require(many("[data-revision]").length === 9, "cancelar sin sobrescribir");
    await click("#back");
    await paperJourney();
    await click('[data-notebook="em"] [data-division="waves"]');
    await until(()=>one("#section-waves-body textarea"),"reabrir división");
    await click("#section-waves-body .trash-block");
    await until(()=>!one("#section-waves-body textarea"),"retirar el título");
    await click("#undo");
    await until(()=>one("#section-waves-body textarea")?.value==="Ondas","recuperar con deshacer");
    const local=one("#section-waves-body textarea");
    local.focus();
    await wait(120);
    await click(".writer-more summary");
    local.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true}));
    require(!one(".writer-more").open,"clic sobre el texto cierra el menú del cuaderno");
    await changeChoice("#font-size","28");
    one("#section-waves-intro h2").focus();
    await wait(120);
    await click(".writing-tools .bold-tool");
    await click("#save");
    await until(()=>many("[data-revision]").length===10,"guardar los dos estilos en R10");
    await click('[data-notebook="em"] [data-division=""]');
    await until(()=>one(section + " .figure img")?.naturalWidth,"volver al dipolo");
    await report("NARROW");
    await until(() => innerWidth === 760, "ventana compacta");
    await jump();
    const fits = () =>
      [".editor-tools", ".desk-top", ".desk-status"].every(
        (s) => one(s).scrollWidth <= one(s).clientWidth + 1,
      );
    await capture("compact");
    require(fits(), "barras en 760 px");
    require(one("aside header strong").offsetHeight < 32, "marca a una línea");
    require(one(".index-nav .outline").getBoundingClientRect().top + 32 <
      one(".library-footer").getBoundingClientRect().top, "árbol accesible");
    require(one('.construction-toggle[aria-expanded="false"]')?.offsetWidth,"herramientas recogidas al cambiar de división");
    const naturalWidth=one("#paper-flow").offsetWidth;
    require(one(".construction-toggle").getBoundingClientRect().right<=one(".paper-leaf").getBoundingClientRect().left,"flecha fuera del papel");
    await click(".construction-toggle");
    await click(".structure-tab");
    await choose("paper-zoom","fit");
    await capture("rail_compact");
    require(one("#paper-flow").offsetWidth===naturalWidth,"abrir herramientas conserva la medida del texto");
    require(one(".construction-panel").getBoundingClientRect().right<=one(".paper-leaf").getBoundingClientRect().left,"panel al lado del papel");
    for (const selector of [".construction-toggle",".add-section",".add-heading"]) {
      const button = one(selector), r = button.getBoundingClientRect();
      require(button.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)), "acceso en 760 px " + selector);
    }
    await click(".construction-toggle");
    one("#paper-flow .ProseMirror").focus();await wait(90);
    await click("button.insert-menu");
    require(one(".add-table").offsetWidth > 0, "insertar tabla desde el menú");
    await capture("insert");
    await click(".insert-dialog .close-dialog");
    await click("button.paragraph-menu");
    require(one(".paragraph-tools").offsetWidth >
      0, "alineación siempre visible");
    await capture("paragraph");
    await click(".format-dialog .close-dialog");
    await click("#queries");
    await capture("compact_mentor");
    require(fits(), "barras con mentor en 760 px");
    await click("#close-mentor");
    await click("#quick-create");
    await capture("new_book");
    require(one("#title").offsetWidth > 0, "crear desde la biblioteca");
    await report("PASS workbench");
  } catch (e) {
    await report("FAIL " + String(e));
  }
})();
