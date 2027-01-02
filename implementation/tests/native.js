// Este archivo solo se integra con la función de compilación native-test.
(async () => {
  const invoke = window.__TAURI_INTERNALS__.invoke;
  const report = (line) => invoke("report", { line });
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const one = (selector) => document.querySelector(selector);
  const many = (selector) => Array.from(document.querySelectorAll(selector));
  const count = () => many("[data-revision]").length;
  const job = () => one("#job")?.dataset.status;
  const message = () => one("[role=alert]")?.textContent ?? "";
  const require = (ok, label) => {
    if (!ok) throw Error(label);
  };
  async function until(check, label, timeout = 5000) {
    const start = performance.now();
    while (!check()) {
      require(performance.now() - start < timeout, label +
        " | " +
        message() +
        " | " +
        one("#notice")?.textContent);
      await wait(25);
    }
  }
  async function click(selector) {
    await until(
      () => one(selector) && !one(selector).matches(":disabled"),
      "botón " + selector,
    );
    one(selector).click();
    await wait(30);
  }
  async function type(selector, text) {
    await until(()=>one(selector)&&!one(selector).disabled,"campo "+selector);
    const field = one(selector);
    require(field && !field.readOnly && !field.disabled, "edición " + selector);
    field.focus();
    Object.getOwnPropertyDescriptor(
      Object.getPrototypeOf(field),
      "value",
    ).set.call(field, text);
    field.dispatchEvent(new Event("input", { bubbles: true }));
    await wait(25);
  }
  const saved = async (n) => {
    await click("#save");
    await until(() => count() === n, "R" + n);
  };
  const choose = async (side, number) => {
    const field = many(".selectors select")[side];
    field.selectedIndex = field.options.length - number;
    field.dispatchEvent(new Event("change", { bubbles: true }));
    await until(
      () =>
        field.selectedIndex === field.options.length - number &&
        !field.disabled,
      "seleccionar revisión " + number,
    );
  };
  const content = 'textarea[aria-label="Contenido de Definición"]';
  async function selectValue(selector, value) {
    await until(() => one(selector)?.options.length && !one(selector).matches(":disabled"), "selector " + selector);
    const node = one(selector);
    node.value = value;
    require(node.value === value, "opción " + value);
    node.dispatchEvent(new Event("change", { bubbles: true }));
    await wait(40);
  }
  try {
    await until(() => one(".online"), "apertura", 12000);
    const selectText=async (element,n)=>{
      element.focus();
      const node=element.querySelector("p").firstChild;
      const range=document.createRange();range.setStart(node,0);range.setEnd(node,n);
      window.getSelection().removeAllRanges();window.getSelection().addRange(range);
      document.dispatchEvent(new Event("selectionchange"));await wait(150);
    }
    if((await invoke("archive_catalog")).active){
      await until(()=>one(".figure img")?.naturalWidth>0 && one("#draft-status")?.textContent.includes("recuperado"),"recuperar figura y borrador");
      require(one('[data-format="typst"] textarea').value==="#read(1)"&&count()===2,"versión publicada intacta");
      const result=await invoke("exchange",{operation:"get_learning_profile",request:{contractVersion:1,payload:{notebookId:(await invoke("exchange",{operation:"list_notebooks",request:{contractVersion:1,payload:{}}})).data.notebooks.at(-1).notebookId}}});
      require(result.data.attempts[0].assessments===3,"perfil recuperado");
      await type('[data-format="typst"] textarea',"x^2");await saved(3);
      await click("#practice");await click("[data-attempt=submitted]");await click(".explore");
      await until(()=>one(".finding[data-outcome=procedure]"),"interpretación recuperada");
      await click(".back-attempt");
      await until(()=>one(".source-copy"),"revisión histórica del intento");
      await report("PASS restored");
      return;
    }
    if(one("h1")?.textContent==="Electromagnetismo"){
      await until(()=>one(".figure img")?.naturalWidth>0,"figura recuperada");
      require(one(".organize").textContent.includes("Curso en el mapa"),"ubicación del cuaderno recuperada");
      require(one(".writing strong")&&one(".writing [data-prefix='- ']"),"formato visual recuperado");
      await click("#practice");
      await click("[data-attempt=open]");
      await until(()=>one("#activity-answer")?.value==="12"&&one("[data-help=hint]"),"reapertura de respuesta y pista");
      await type("#activity-answer","−12");
      await type("#activity-reasoning","El campo apunta hacia el potencial decreciente.");
      await click("#submit-attempt");
      await click("#assess");
      await until(()=>one("[data-result=supported]"),"valoración acotada");
      await click("#reassess");
      await until(()=>one("[data-result=discrepancy]"),"primera respuesta contrastada");
      require(many(".assessment").length===2 && one("[data-result=supported]").textContent.includes("Pista entregada"),"asistencia visible");
      await click("#check-sign");
      await until(()=>many(".assessment").length===3,"mismo envío con otro criterio");
      require(one(".assessment").textContent.includes("Solo el signo"),"criterio indicado");
      await wait(300);await report("LEARNING");await wait(250);
      await click(".explore");
      await until(()=>one(".origin")?.textContent.includes("12"),"discrepancia previa a la pista");
      await click('input[name=first][value=a]');await click('input[name=second][value=b]');
      await click(".foundation summary");
      await type(".contrast-end textarea","Revisar el sentido del recorrido.");
      await click("#answer-contrast");
      await until(()=>one(".finding[data-outcome=procedure]"),"hipótesis revisable");
      one("dialog").scrollTo(0,0);
      await wait(220);await report("DIAGNOSIS");await wait(250);
      await click(".back-attempt");await until(()=>many(".assessment").length===3,"retorno al intento");
      await click("dialog .dialog-title button");
      await click("#reading");
      require(many(".sheet h2").length===2&&one(".sheet h4")&&one(".sheet li")&&one(".note"),"estructura científica");
      await click("#export");
      await until(()=>one("#notice").textContent.includes(".md"),"exportar Markdown con figuras")
      await click("#book");
      await until(()=>one(".folio img")?.naturalWidth>0,"componer libro",15000);
      await type(".publication-tools input","Electromagnetismo");await click(".book-index input");
      await type(".publication-tools textarea","Este cuaderno explora la relación entre el potencial eléctrico y el campo. Incluye una hipótesis, un diagrama de ejemplo y una comprobación de los supuestos del modelo.");
      require(one("#save-pdf").disabled,"portada pendiente");
      await click("#recompile");
      await until(()=>one("#save-pdf")&&!one("#save-pdf").matches(":disabled"),"actualizar portada",15000);
      require(!one(".publication .warning"),"sin advertencias matemáticas");
      await click("#save-pdf");
      await until(()=>one(".publication output")?.textContent.includes(".pdf"),"exportar PDF");
      await click("#save-typst");
      await until(()=>one(".publication output")?.textContent.includes("book.typ"),"exportar Typst");
      for(let page=2;page<=3;page++){
        await click("#next-page");
        await until(()=>one(".proof span").textContent.includes("Página "+page),"página "+page);
      }
      await wait(300);await report("BOOK");await wait(250)
      await click("dialog .dialog-title button");
      await click("#reading");
      await click("#markdown-mode");
      const original=one('[data-format="paragraph"] textarea').value;
      const formula="**Vectores**\n- Producto\n\\(\n\\vec{A}\\times\\vec{B}=a b\\sin\\theta\\,\\^{n}\n\\)\n- Integrales";
      await type('[data-format="paragraph"] textarea',formula);
      await click("#visual-mode");
      await until(()=>one(".ProseMirror .equation math")&&!one(".ProseMirror .invalid-math"),"ecuación de vector entre dos viñetas");
      await click("#reading");
      await until(()=>one(".sheet p .equation math"),"lectura multilínea");
      await click("#reading");await click("#markdown-mode");
      require(one('[data-format="paragraph"] textarea').value===formula,"conservar notación de la fórmula");
      await type('[data-format="paragraph"] textarea',original);
      await click("#visual-mode");
      await type('[data-format="typst"] textarea',"#read(1)")
      await click("#book")
      await until(()=>one(".publication .warning")&&one(".folio img"),"mostrar fórmula como fuente literal",12000)
      await click("dialog .dialog-title button")
      await click("#archive");await click("#backup");
      await until(()=>one(".archive-result")?.textContent.includes(".umf"),"copia verificada",12000);
      await click("#restore-copy");await until(()=>one("#open-copy"),"espacio recuperado",12000);
      await wait(220);await report("ARCHIVE");await wait(250);
      await report("PASS studio");
      return;
    }
    if(one("#markdown-mode"))await click("#markdown-mode")
    if (!count()) {
      await report("Creación "+["#book-folder","#title","#create"].map(selector=>{const r=one(selector).getBoundingClientRect();return [selector,r.left+r.width/2,r.top+r.height/2]}))
      await click("#version");
      await until(
        () => one("#notice").textContent.includes("INCOMPATIBLE_SCHEMA"),
        "versión",
      );
      await report("02 v1 OK, v2 INCOMPATIBLE_SCHEMA");
      await type("#title", "Señales");
      await click("#create");
      await until(() => one(".ProseMirror"), "cuaderno");
      require(!one("#section")&&!one(".sheet-title"),"lienzo libre");
      await click("#new-section");
      await report("Sección "+one("#section").getBoundingClientRect().y)
      for (const title of ["Definición", "Ejemplo"]) {
        if(!one("#section"))await click("#new-section");
        await type("#section", title);
        await click("#add");
        if (title==="Definición") await report("Geometría "+["#save","#export",".ProseMirror"].map(selector=>{const r=one(selector).getBoundingClientRect();return [selector,r.left+r.width/2,r.top+r.height/2]}))
      }
      await click("#markdown-mode");await type(content, "Primera explicación");
      await type("#title", "Otro cuaderno");
      await saved(1);
      require(one("#title").value ===
        "Otro cuaderno", "conservar título pendiente");
      await type("#title", "");
      await report("PASS root");
    } else if (count() === 1) {
      require(one(content).value ===
        "Primera explicación", "lectura en nuevo proceso");
      const ids = many(".sheet").map((s) => s.dataset.id);
      await click('[aria-label="Subir Ejemplo"]');
      await saved(2);
      require(many(".sheet").every(
        (s, i) => s.dataset.id === ids[1 - i],
      ), "identidad al mover");
      const start = performance.now();
      await click("#task");
      await until(() => job() === "running", "inicio");
      const active = performance.now();
      await type(content, "Explicación revisada");
      await new Promise((r) =>
        requestAnimationFrame(() => requestAnimationFrame(r)),
      );
      const visible = performance.now();
      const box = one(content).getBoundingClientRect();
      require(one(content).value === "Explicación revisada" &&
        box.top >= 0 &&
        box.bottom <= innerHeight &&
        job() === "running", "edición visible");
      await saved(3);
      const committed = performance.now();
      require(job() === "running", "confirmación durante tarea");
      await report("CAPTURE");
      await wait(300);
      await type(content, "Borrador aparte");
      await click("#compare");
      await until(() => many(".difference").length === 1, "comparar R2 y R3");
      require(one(".before p").textContent === "Primera explicación" &&
        one(".after p").textContent ===
          "Explicación revisada", "texto R2 y R3");
      await choose(0, 1);
      await until(() => many(".difference").length === 3, "comparar R1 y R3");
      require(many(".difference h2").filter(
        (h) => h.textContent === "Cambio de posición",
      ).length === 2 && job() === "running", "reordenación durante tarea");
      await wait(150);
      await report("COMPARISON");
      await wait(300);
      await choose(1, 2);
      await until(
        () => many(".difference").length === 2,
        "dos revisiones anteriores",
      );
      await click("#end-compare");
      require(one(content).value === "Borrador aparte" &&
        count() === 3, "borrador tras comparar");
      await until(() => job() === "completed", "fin", 13000);
      await report(
        "10 ms running/edit/commit/completed " +
          [active, visible, committed, performance.now()]
            .map((v) => Math.round(v - start))
            .join("/"),
      );
      await click("#task");
      await until(() => job() === "running", "cancelable");
      await click("#task");
      await until(() => job() === "cancelled", "cancelada");
      await report("FAULT");
      await wait(500);
      await type(content, "Edición sin guardar");
      await click("#save");
      await until(() => message().includes("update_head"), "error controlado");
      require(one(content).value === "Edición sin guardar" &&
        count() === 3, "conservar edición");
      await report("07 edición conservada");
      await report("CLOSE");
      await until(() => one('[role="dialog"]'), "advertencia de cierre");
      await click("#resume-editing");
      require(one(content).value === "Edición sin guardar", "cancelar cierre");
      await report("07 cierre cancelado, edición conservada");
      await click("#task");
      await until(() => job() === "running", "interrumpible");
      await until(()=>one("#draft-status")?.textContent.includes("protegido"),"borrador previo al cierre");
      await report("PASS interrupted");
    } else if (count() === 4 && one("h1").textContent === "Mecánica") {
      await click("#only-outline");
      const entries = () => many(".full .branch").map((row) =>
        [row.dataset.level, row.querySelector(".jump").title].join(" "),
      );
      const tree = entries();
      require(tree.length === 4 && tree[0] === "1 Movimiento" &&
        tree[1] === "2 Velocidad media" && tree[2].startsWith("1 ") &&
        tree[3] === "2 Sistema internacional" && !one("textarea"),
        "estructura con encabezado importado " + JSON.stringify(tree));
      await wait(220);
      await report("INDEX");
      await wait(250);
      await click(".full .fold");
      require(entries().join("|") === [tree[0], tree[2], tree[3]].join("|"),
        "plegar Movimiento conserva el encabezado de la otra rama");
      await click(".full .fold");
      await click(".full .branch:nth-child(2) .jump");
      await until(
        () => document.activeElement?.dataset.depth === "2",
        "ir a subsección",
      );
      const heading = "Operaciones y elementos diferenciales clave:";
      await type("textarea", heading + "\nDistancia\nTiempo");
      one("textarea").setSelectionRange(0, heading.length);
      await click(".bold-tool");
      await until(
        () => one(".inline-preview strong")?.textContent === heading,
        "negrita",
      );
      const node = one("textarea");
      node.setSelectionRange(
        node.value.indexOf("Distancia"),
        node.value.length,
      );
      await click(".bullet-tool");
      await until(
        () => many(".sheet:first-of-type .inline-preview li").length === 2,
        "viñetas",
      );
      node.setSelectionRange(node.value.length, node.value.length);
      const enter = () =>
        node.dispatchEvent(
          new KeyboardEvent("keydown", {
            key: "Enter",
            bubbles: true,
            cancelable: true,
          }),
        );
      enter();
      await until(() => node.value.endsWith("\n• "), "continuar lista");
      await wait(60);
      enter();
      await until(() => node.value.endsWith("Tiempo\n"), "salir de lista");
      await saved(5);
      await click("#reading");
      await until(() => many(".sheet li").length === 4, "lista en lectura");
      one("main").scrollTop = 0;
      await wait(250);
      await report("OUTLINE");
      await wait(250);
      await click("#reading");
      await click("#new-proposal");
      await click(".candidate:nth-of-type(1) .pick-block");
      await type(".suggestion", "**Magnitudes**\n• Distancia\n• Tiempo");
      await click(".candidate:nth-of-type(2) .pick-block");
      await type(
        ".candidate:nth-of-type(2) .suggestion",
        "Para un intervalo positivo, calcula la velocidad.",
      );
      await click(".candidate:nth-of-type(3) .pick-block");
      await click(".candidate:nth-of-type(3) .remove-block");
      await click("#submit-proposal");
      await click('.review:nth-of-type(1) [data-choice="accept"]');
      await click('.review:nth-of-type(2) [data-choice="edit"]');
      await type(
        ".manual-result",
        "Con " + "\\(t>0\\)" + " calculo la velocidad media.",
      );
      await click('.review:nth-of-type(3) [data-choice="reject"]');
      one("main").scrollTop = 0;
      await wait(240);
      await report("PROPOSAL");
      await wait(250);
      await click("#preview-merge");
      await until(() => one(".merged-preview math"), "previsualizar");
      require(one(".merged-preview").textContent.includes(
        "calculo la velocidad",
      ) &&
        many(".merged-preview .equation").length ===
          1, "edición y retirada rechazada");
      await click("#confirm-merge");
      await until(() => count() === 6, "integrar dos cambios");
      await report("PASS proposal");
    } else if (count() === 6 && one("h1").textContent === "Mecánica") {
      await click("[data-revision]");
      await click(".preview button:last-child");
      await until(() => one(".resolved"), "procedencia tras reinicio");
      require(many(".review .badge")
        .map((e) => e.textContent)
        .join(",") === "Aceptado,Editado a mano,Rechazado", "tres decisiones");
      await click("#back-proposals");
      await click("#back");
      await click("#new-proposal");
      await click("#simulate");
      await click(".pick-block");
      await click("#submit-proposal");
      await until(
        () => one('[data-proposal="requested"]'),
        "solicitar sobre R6",
      );
      await type("textarea", "Distancia y tiempo medidos en el laboratorio.");
      require(one('[data-proposal="requested"]').disabled, "proteger borrador");
      await saved(7);
      await report("PASS requested");
    } else if (count() === 7 && one("h1").textContent === "Mecánica") {
      await click('[data-proposal="requested"]');
      await click("#receive");
      await until(
        () => one(".review .warning") && one("#divergence"),
        "divergencia",
      );
      require(many(".fragment").length === 3, "comparar tres estados");
      await click('[data-choice="edit"]');
      const combined =
        "Distancia y tiempo medidos en el laboratorio. ¿En qué condiciones se cumple?";
      await type(".manual-result", combined);
      one("main").scrollTop = 0;
      await wait(200);
      await report("CONFLICT");
      await wait(250);
      await click("#preview-merge");
      await until(() => one("#confirm-merge"), "conciliación");
      const exchange = async (operation, payload) =>
        (
          await invoke("exchange", {
            operation,
            request: { contractVersion: 1, payload },
          })
        ).data;
      const space = await exchange("open_workspace", {
        requestId: crypto.randomUUID(),
        workspaceId: "b00",
      });
      const notebookId = space.notebookIds.at(-1);
      const book = await exchange("get_notebook", { notebookId });
      const concurrent = await exchange("commit_revision", {
        requestId: crypto.randomUUID(),
        notebookId,
        expectedRevisionId: book.headRevisionId,
        changes: [
          {
            operation: "renameSection",
            sectionId: book.snapshot.sections[0].sectionId,
            title: "Cinemática",
          },
        ],
      });
      require(!!concurrent, "segundo escritor");
      await click("#confirm-merge");
      await until(
        () => message().includes("Conservamos") && !one("#confirm-merge"),
        "invalidar conciliación",
      );
      require(one(".manual-result").value ===
        combined, "preservar ajuste manual");
      await click("#preview-merge");
      await until(
        () => one(".merged-preview")?.textContent.includes("Cinemática"),
        "nueva cabecera",
      );
      await click("#confirm-merge");
      await until(() => count() === 9, "integración posterior");
      await report("PASS reconcile");
    } else if (count() === 9 && one("h1").textContent === "Mecánica") {
      require(one("textarea").value.includes("medidos") &&
        one(".sheet-title").textContent.includes(
          "Cinemática",
        ), "historial conciliado");
      await click("#new-proposal");
      await click(".pick-block");
      await click(".remove-block");
      await click("#submit-proposal");
      await click("#reject-all");
      await click("#confirm-reject");
      await until(
        () => one('[data-proposal="rejected"]') && count() === 9,
        "rechazo sin revisión",
      );
      await click("[data-revision]:nth-last-child(7)");
      await click("#restore");await click("#confirm-restore");
      await until(() => count() === 10, "restaurar R7");
      require(one("textarea").value ===
        "Distancia y tiempo medidos en el laboratorio.", "contenido de R7");
      await report("PASS provenance");
    } else if (count() === 10) {
      for (const provider of ["invalid","offline","limited","fixture"]) {
        one("textarea").setSelectionRange(0,9);
        await click(".assist");
        await until(()=>one("#provider")?.options.length===7,"proveedores");
        require(one(".mentor-scope").hidden,"alcance bajo demanda");
        await click("#mentor-attachment");
        require(!one(".mentor-scope").hidden,"abrir contexto y permisos");
        await selectValue("#provider", "openai");
        require(one("#send-assistance").disabled && one(".lab-form .fragment").textContent==="Distancia","consentimiento y selección");
        if(provider==="invalid"){
          await click(".consent input");
          require(!one("#send-assistance").disabled,"autorizar el fragmento");
          await click(".mentor-confirm button");
          await click(".mentor-mode summary");
          await click('[data-mode="together"]');
          await click("#prepare-assistance");
          require(one("#send-assistance").disabled && one(".mentor-compose .mentor-source").textContent.includes("Colaborativa"),"cambiar participación renueva el consentimiento");
          await click(".consent input");
          await click(".mentor-confirm button");
          await type(".lab-form textarea","Nueva instrucción");
          await click("#prepare-assistance");
          require(one("#send-assistance").disabled,"renovar consentimiento");
          await selectValue("#provider","gemini");
          require(one("#send-assistance").disabled&&!one(".consent"),"proveedor sin clave");
        }
        await click(".mentor-confirm button");
        await type(".lab-form textarea", "Precisar las condiciones del movimiento");
        await click("#prepare-assistance");
        await selectValue("#provider", provider);
        await selectValue("#assistance-action", "proposeRevision");
        await click("#send-assistance");
        const status=provider==="fixture"?"completed":"failed";
        await until(()=>one(".answer")?.dataset.result===status && one(".answer")?.dataset.provider===provider,provider);
        require(count()===10,"no aplicar automáticamente");
        if(provider==="fixture") {
          await wait(220);
          await report("ASSISTANCE");
          await wait(250);
          await click(".answer button");
        } else {
          await click("#close-mentor");
        }
      }
      await click('[data-choice="accept"]');
      await click("#preview-merge");
      await click("#confirm-merge");
      await until(()=>count()===11,"integración determinista");
      require(one("textarea").value.endsWith(" y tiempo medidos en el laboratorio."),"sufijo fuera de la selección");
      await report("PASS assistance");
    } else if (count() === 11) {
      await click("#knowledge-map");
      await until(()=>one(".map-body")&&!one(".map-body").disabled,"mapa");
      const create = async (name,kind="course")=>{
        const n=many("[data-collection]").length;
        await selectValue("select[name=kind]",kind);
        await type(".map-line input[name=title]",name);
        await click("#create-collection");
        await until(()=>many("[data-collection]").length===n+1,"crear "+name);
      };
      const anchor = async (name,section)=>{
        await report("Anclaje " + name + " · " + one(".inspector h3")?.textContent);
        await click("#anchor");
        const selector="select[name=index]";
        const opt=Array.from(one(selector).options).find(o=>o.textContent.includes(section));
        require(!!opt,"sección "+section);
        await selectValue(selector,opt.value);
        await type("input[name=name]",name);
        await click(".inspector form button");
        await until(()=>one(".inspector h3")?.textContent===name,"vincular "+name);
      };
      const share=async()=>{
        await click("#share");
        await click(".inspector form button");
        await until(()=>one("#open-element"),"referencia compartida");
      };
      await create("Física I");
      await anchor("Desplazamiento","Movimiento");
      await create("Cálculo");
      await share();
      await create("Historia de la ciencia");
      await create("Laboratorio de movimiento","project");
      await share();
      await click("[data-collection]");
      await anchor("Rapidez","Velocidad media");
      await type("input[name=reason]","Se interpreta a partir de la distancia recorrida y el tiempo.");
      await click("#add-relation");
      await until(()=>one(".edge"),"relación explícita");
      require(many("[data-element]").length===2&&many(".map-plot path").length===4,"sin duplicar");
      await click("[data-element]");
      await wait(250);
      await report("MAP");
      await wait(250);
      await click("#open-element");
      await until(()=>document.activeElement?.classList.contains("sheet"),"foco de la sección");
      await click('[aria-label="Bajar Movimiento"]');
      await saved(12);
      await click("#impacts");
      await until(()=>one("#impact-pair")?.options.length===11,"revisiones del origen");
      await selectValue("#impact-pair",one("#impact-pair").options[1].value);
      await until(()=>one("[data-impact=candidate]"),"dependencia explicada");
      require(one(".impact-path").textContent.includes("Rapidez")&&one(".impact-path").textContent.includes("Desplazamiento"),"dirección");
      await click(".mark-impact");
      await until(()=>one("[data-impact=reviewRequired]"),"decisión guardada");
      await wait(200);await report("IMPACT");await wait(250);
      await click("dialog .dialog-title button");
      await report("PASS graph");
    } else if (count() === 12) {
      await click("#impacts");
      await click(".study-link");
      await until(()=>one("[data-impact=reviewRequired]"),"decisión recuperada");
      await click("dialog .dialog-title button");
      await click("#queries");
      await click('[aria-label="Historial de consultas"]');
      await until(()=>many(".mentor-list button").length===4,"consultas tras reinicio");
      await click(".mentor-list button");
      await until(()=>one(".answer [data-instruction]")?.textContent.includes("Colaborativa"),"procedencia recuperada");
      await click("#close-mentor");
      await click("#knowledge-map");
      await until(()=>many("[data-collection]").length===4&&one(".edge"),"colecciones recuperadas");
      require(many(".edge").length===1&&many("[data-element]").length===2,"grafo recuperado");
      await type('dialog input[type=search]',"medidos en el laboratorio");
      await until(()=>one(".matches button"),"búsqueda por contenido");
      await click("[data-element]");
      await click("#open-element");
      await until(()=>document.activeElement===many(".sheet")[1],"referencia tras reordenar");
      require(document.activeElement.textContent.includes("Movimiento"),"destino original");
      await click(".organize");
      await until(()=>one("#map-location")?.options.length>=6,"organizar cuaderno anterior");
      await selectValue("#map-location","discipline");
      await type(".map-notebooks input","Física");
      await click("#link-notebook");
      await until(()=>one(".location-tags")?.textContent.includes("Disciplina"),"vincular sin duplicar");
      await click("dialog .dialog-title button")
      await type("#title","Electromagnetismo");
      require(!one("#create").disabled,"basta con el nombre");
      await click(".academic summary");await click("[data-kind=course]");await click("#create");
      await until(()=>one("h1").textContent==="Electromagnetismo","cuaderno de curso");
      await click("#new-section");await type("#section","Campo y potencial");await click("#add");await click("#visual-mode");
      const paper=one(".ProseMirror");
      paper.focus();document.execCommand("insertText",false,"El campo eléctrico se dirige hacia potenciales decrecientes.");
      await wait(150);await selectText(one(".ProseMirror"),8);
      await click("#queries");await click("#save-and-ask");
      await until(()=>count()===1&&one("#provider")&&one(".mentor-selection .fragment"),"guardar y preparar la primera consulta")
      require(one(".lab-form .fragment").textContent==="El campo","selección tras la primera revisión");
      await type(".mentor-entry textarea","Déjame probar");
      await click("#prepare-assistance");
      require(one(".mentor-paused") && !one(".answer"),"pausa sin consultar al proveedor");
      await click(".mentor-paused button");
      await type(".mentor-entry textarea","Solo una pista");
      await click("#close-mentor");
      await selectText(one(".ProseMirror"),8);
      await click("#queries");
      await until(()=>one("#provider")?.options.length===7,"consulta directa");
      require(one(".lab-form .fragment").textContent==="El campo","selección visual en el lateral");
      require(one(".mentor-entry textarea").value==="Solo una pista" && one(".mentor-settings select").value==="hint","borrador y ayuda breve al reabrir");
      await click("#check-reasoning");await click("#prepare-assistance");await selectValue("#provider","fixture");await click("#send-assistance")
      await until(()=>one(".follow-up"),"continuación guiada");
      await click(".follow-up");require(one("#assistance-action").value==="proposeRevision"&&one(".lab-form textarea").value.includes("observaciones"),"propuesta revisable");
      await click(".mentor-citation button");
      require(!one(".mentor-scope").hidden&&one(".mentor-excerpt textarea").value.length>0,"cita visible antes de enviar la propuesta");
      await click(".mentor-confirm button");
      await click("#close-mentor");
      await selectText(one(".ProseMirror"),18);await click(".writing-tools .bold-tool");
      await until(()=>one(".ProseMirror strong"),"negrita visual")
      await click(".construction-toggle");
      await click(".structure-tab");
      await click(".add-heading");await type('[data-format="h2"] textarea',"Operaciones y elementos diferenciales clave");
      await click(".add-list");
      const bullet=many(".ProseMirror").at(-1);bullet.focus();document.execCommand("insertText",false,"Gradiente del potencial en un campo electrostático.");
      await wait(120);
      await click("button.insert-menu");await click(".insert-dialog .add-equation");
      await until(()=>one('[data-format="typst"] textarea:focus'),"ecuación del perfil recomendado")
      await click("button.paragraph-menu");await click(".format-dialog .style-group > summary");
      require(one('.current-block-tools select')?.value==="typst","selector del bloque activo en Formato");
      await click(".format-dialog .close-dialog");
      await type('[data-format="typst"] textarea',"arrow(E) = -nabla V");
      await until(()=>one(".equation math"),"matemática Typst");
      await click(".add-note");await selectValue('[aria-label="Clase de nota"]',"hypothesis");
      await type('[data-format="note"] textarea',"El potencial depende de la posición y las cargas permanecen en reposo.");
      const canvas=document.createElement("canvas");canvas.width=850;canvas.height=350;
      const ctx=canvas.getContext("2d");ctx.fillStyle="#f3f7fa";ctx.fillRect(0,0,850,350);
      for(let j=0;j<2;j++){
        ctx.fillStyle=j?"#115f5c":"#943c24";ctx.fillRect(150+j*520,40,20,270)
        ctx.font="bold 30px serif";ctx.fillText(j?"−":"+ ",108+j*610,190)
      }
      ctx.lineWidth=3;ctx.strokeStyle="#243d5c"
      for(let y=75;y<=280;y+=50){
        ctx.beginPath();ctx.moveTo(194,y);ctx.lineTo(640,y);ctx.lineTo(626,y-8);ctx.moveTo(640,y);ctx.lineTo(626,y+8);ctx.stroke()
      }
      const transfer=new DataTransfer()
      transfer.items.add(new File([await new Promise(r=>canvas.toBlob(r))],"sample.png",{type:"image/png"}))
      await click("button.insert-menu");
      const field=one(".insert-dialog .add-image input");field.files=transfer.files;field.dispatchEvent(new Event("change",{bubbles:true}))
      await until(()=>one(".figure img")?.naturalWidth>0,"figura PNG");
      await type('[data-format="image"] textarea',"Dirección del campo entre dos placas paralelas. Esquema idealizado.");
      await click(".add-subsection");await type("#section","Comprobación");await click("#add");
      const last=many(".ProseMirror").at(-1);last.focus();document.execCommand("insertText",false,"¿Qué ocurre si se intercambian las placas?");await wait(150)
      await saved(2);
      document.querySelector("main").scrollTo(0,0);await wait(200);await report("VISUAL");await wait(200)
      await click("#practice");
      await until(()=>one("#activity-template")?.options.length===5,"instrumentos");
      require(one(".study-rail").textContent.includes("Sin valoraciones"),"sin inferencia por edición");
      await selectValue("#activity-template","potential");
      await until(()=>one("#activity-template")?.value==="potential"&&one(".study-pane").textContent.includes("electrostático"),"confirmar instrumento de potencial");
      await click("#start-activity");
      await type("#activity-answer","12");
      await type("#activity-reasoning","Multipliqué distancia por campo.");
      require(!one(".study-pane").textContent.includes("-12"),"sin solución previa");
      await click("dialog .dialog-title button");
      await until(()=>one("dialog [role=alert]"),"advertencia de avance sin guardar");
      await click("dialog [role=alert] button");
      await click("#hint");
      await until(()=>one("[data-help=hint]"),"pista sin perder respuesta");
      await report("PASS recovery");
    } else if (count() === 7) {
      await type("#title", "Mecánica");
      await click("#create");
      await until(() => count() === 0, "segundo cuaderno");
      await click("#markdown-mode");await click("#new-section");await type("#section", "Movimiento");
      await click("#add");
      await type("textarea", "Distancia y tiempo");
      await click('[aria-label="Añadir subsección de Movimiento"]');
      await type("#section", "Velocidad media");
      await click("#add");
      const sub = '[data-depth="2"] ';
      const format = (value) => {
        const field = one(sub + "select");
        field.value = value;
        field.dispatchEvent(new Event("change", { bubbles: true }));
      };
      format("equation");
      await wait(60);
      await type(sub + "textarea", "\\frac{");
      await until(() => one(".invalid-math"), "aviso de fórmula incompleta");
      await type(sub + "textarea", "v=\\frac{d}{t}");
      await until(() => one(".equation math"), "fórmula local");
      await click(sub + ".sheet-actions button");
      await type(
        sub + 'textarea[aria-label$="· 2"]',
        "Si \\(t>0\\), el cociente está definido.",
      );
      await until(() => one(".inline-math math"), "fórmula en línea");
      await click('[aria-label="Subir bloque 2 de Velocidad media"]');
      const input = one("#markdown-file");
      const put = (body) => {
        const data = new DataTransfer();
        data.items.add(
          new File([body], "Unidades.md", { type: "text/markdown" }),
        );
        input.files = data.files;
        input.dispatchEvent(new Event("change", { bubbles: true }));
      };
      put("$$\nx");
      await until(
        () => message().includes("Falta cerrar"),
        "importación inválida",
      );
      require(many(".sheet").length === 2, "importación atómica");
      put("## Sistema internacional\n\n- Metro\n- Segundo");
      await until(() => many(".sheet").length === 3, "importación de lista");
      await click("#undo");
      require(many(".sheet").length === 2, "deshacer importación");
      await click("#redo");
      await saved(1);
      one("textarea").setSelectionRange(9, 9);
      await click(".block-tools .divide");
      await until(
        () => many(".sheet")[0].querySelectorAll("textarea").length === 2,
        "dividir",
      );
      await saved(2);
      await report("PASS editor");
    } else if (count() === 2) {
      require(one("h1").textContent ===
        "Mecánica", "reabrir cuaderno científico");
      await click(".block-tools .join");
      await until(() => one("textarea").value === "Distancia y tiempo", "unir");
      await saved(3);
      await click("#reading");
      await until(
        () => one(".equation math") && one(".inline-math math"),
        "reabrir fórmulas",
      );
      require(one("h4").textContent === "Sistema internacional" &&
        many("li").length === 2, "encabezado y lista");
      await wait(250);
      await report("EDITOR");
      await wait(350);
      await click("#export");
      await until(
        () => one("#notice").textContent.includes(".md"),
        "archivo de salida",
      );
      await click("[data-revision]:last-child");
      await until(
        () => one("#restore") && one(".equation math"),
        "historia científica",
      );
      await click("#restore");
      await click(".restore-actions button");
      require(count()===3 && !one("#confirm-restore") && !!one("#back"),"cancelar conserva R3 y la vista histórica");
      await click("#restore");await click("#confirm-restore");
      await until(() => count() === 4, "restauración científica");
      await report("PASS reopen");
    } else {
      require(one(content).value==="Edición sin guardar"&&one("#draft-status")?.textContent.includes("recuperado"),"borrador después de interrupción");
      window.confirm=()=>true;
      await click("#discard-draft");
      await until(()=>!one("#draft-status"),"descartar borrador");
      require(count() === 3 &&
        job() === "failed" &&
        one(content).value ===
          "Explicación revisada", "recuperación de tarea y R3");
      await report("11 failed, R3");
      const r3 = one("[data-revision]").dataset.revision;
      await click("[data-revision]:last-child");
      await until(
        () => one(".text")?.textContent === "Primera explicación",
        "vista R1",
      );
      await click("#restore");
      await click(".restore-actions button");
      require(count()===3 && !one("#confirm-restore") && !!one("#back"),"cancelar conserva R3 y la vista histórica");
      await click("#restore");await click("#confirm-restore");
      await until(() => count() === 4, "R4");
      await click('[data-revision="' + r3 + '"]');
      await click("#restore");await click("#confirm-restore");
      await until(() => count() === 5, "R5");
      require(one(content).value === "Explicación revisada", "restaurar R3");
      await click("#new-section");await type("#section", "Otra sección");
      await click("#add");
      await type(
        'textarea[aria-label="Contenido de Otra sección"]',
        "Un ejemplo",
      );
      await saved(6);
      await click("#compare");
      await until(
        () => many(".absent").length === 2,
        "sección y párrafo añadidos",
      );
      require(one(".difference h2").textContent === "Sección añadida", "alta");
      await click("#swap");
      await until(
        () => one(".difference h2").textContent === "Sección eliminada",
        "baja",
      );
      require(many(".before p")[1].textContent ===
        "Un ejemplo", "contenido retirado");
      await choose(0, 3);
      await until(
        () =>
          one(".comparison [role=status]").textContent.includes(
            "mismo contenido",
          ),
        "R3 idéntica a R5",
      );
      await click("#end-compare");
      require(count() === 6, "historial sin mutación");
      await report(
        "REL-006 orden, texto, altas, bajas, restauración y borrador",
      );
      await type(content, "Edición perdedora");
      const exchange = (operation, payload) =>
        invoke("exchange", {
          operation,
          request: { contractVersion: 1, payload },
        });
      const { data: space } = await exchange("open_workspace", {
        workspaceId: "b00",
        requestId: crypto.randomUUID(),
      });
      const notebookId = space.notebookIds[0];
      const { data: book } = await exchange("get_notebook", { notebookId });
      const result = await exchange("commit_revision", {
        notebookId,
        requestId: crypto.randomUUID(),
        expectedRevisionId: book.headRevisionId,
        changes: [
          {
            operation: "replaceBlock",
            targetBlockId: book.snapshot.sections[1].blocks[0].blockId,
            newContent: { type: "paragraph", text: "Otra edición" },
          },
        ],
      });
      require(result.status === "success", "segundo escritor");
      await click("#save");
      await until(() => message().includes("REVISION_CONFLICT"), "conflicto");
      require(one(content).value ===
        "Edición perdedora", "conservar conflicto");
      await report("PASS restore-conflict");
    }
  } catch (e) {
    if (one("dialog")) await report("Diálogo " + one("dialog").innerText.slice(0,600));
    await report("FAIL " + String(e));
  }
})();
