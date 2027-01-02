// El ejecutor native-test usa un perfil sintético distinto al del estudiante.
(async()=>{
 const report=line=>window.__TAURI_INTERNALS__.invoke("report",{line});
 const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 const one=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
 const check=(ok,why)=>{if(!ok)throw Error(why)};
 const until=async(fn,why)=>{for(let i=0;i<110;i++){if(fn())return;await wait(80)}throw Error(why)};
 const click=async s=>{await until(()=>one(s)&&!one(s).matches(":disabled"),s);one(s).click();await wait(140)};
 const shot=async name=>{await wait(260);await report("SHOT "+name);await wait(480)};
 const change=async (s,value)=>{
   const el=one(s);
   check(el&&!el.matches(":disabled"),"campo activo "+s);
   Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el),"value").set.call(el,value);
   el.dispatchEvent(new Event(el.tagName==="SELECT"?"change":"input",{bubbles:true}));
   await wait(160);
 };
 const pointer=(el,event,x,y)=>el.dispatchEvent(new PointerEvent(event,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:18,pointerType:"mouse",isPrimary:true,buttons:event==="pointerup"?0:1}));
 const drag=async (source,dest,edge="after",capture,hold=false)=>{
   const from=one(source),to=one(dest);
   check(from&&to&&from.offsetWidth&&to.offsetWidth,"origen y destino "+source+" "+dest);
   const a=from.getBoundingClientRect(), b=to.getBoundingClientRect();
   const x=b.left+b.width*.42, y=edge==="before"?b.top+2:b.bottom-2;
   if(hold || source===".add-section" || source==="#paper-flow .block-grip"){
     const coords=[a.left+10,a.top+a.height/2,x,y].map(Math.round);
     await report("DRAG "+coords.join(" ")+" "+(hold?580:90));
     await until(()=>one(".placement-line"),"arrastre de ratón "+source);
     await until(()=>!one(".placement-line"),"soltar "+source);
     await wait(160);
     return;
   }
   pointer(from,"pointerdown",a.left+8,a.top+7);

   pointer(window,"pointermove",x,y);
   await wait(120);
   check(one(".placement-line"),"línea de destino "+source+" a "+dest+" "+[x,y,document.elementFromPoint(x,y)?.className]);
   if(capture)await shot(capture);
   pointer(window,"pointerup",x,y);
   await wait(200);
   check(!one(".placement-line"),"limpiar línea");
 };
 const body="#paper-flow .ProseMirror";
 const heading="#paper-flow [data-format=h2] textarea";
 const title="#paper-flow .sheet-title";
 const text=()=>all("#paper-flow .ProseMirror p").map(p=>p.textContent);
 const focus=async s=>{one(s).focus();await wait(160)};
 const rail=".construction-toggle";
 const tabs=[".structure-tab","#templates",".page-tab"];
 const visible=s=>!!one(s)?.getClientRects().length;
 const checkRail=()=>{
   const left=one(".desk > aside").getBoundingClientRect().right;
   const right=one("#paper-stage .paper-leaf").getBoundingClientRect().left;
   const boxes=tabs.map(s=>one(s).getBoundingClientRect());
   check(boxes.every((r,i)=>r.width&&r.height&&r.left>=left-1&&r.right<=right+1&&
     (!i||r.top>=boxes[i-1].bottom-1)&&Math.abs(r.left+r.width/2-boxes[0].left-boxes[0].width/2)<2&&
     one(tabs[i]).contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))),
     "herramientas visibles en vertical entre la biblioteca y la hoja");
 };
 const paragraphColumns=async n=>{
   await click(".paragraph-menu");
   await click(".columns-group summary");
   await change(".column-choice",String(n));
 };
 try{
   await until(()=>one(".online")&&one(body)&&visible(rail),"apertura");
   check(one(rail).getAttribute("aria-expanded")==="false"&&!tabs.some(visible),"herramientas recogidas al iniciar");
   await click(rail);
   await until(()=>tabs.every(visible)&&one(rail).getAttribute("aria-expanded")==="true","desplegar herramientas");
   check(!visible(".construction-panel"),"sin panel seleccionado al abrir por primera vez");
   if(one("[data-revision]")){
     await until(()=>all(title).length===2,"estructura después de abrir");
     check(one(heading)?.value==="Magnetostática","encabezado recuperado");
     await click("#templates");
     await until(()=>one(".add-personal"),"plantilla persistente");
     await click(".remove-template");
     await click(".confirm-template button:last-child");
     check(!one(".add-personal")&&all(title).length===2,"la plantilla es independiente del cuaderno");
     await report("PASS reopen");
     return;
   }
   check(one(".insert-menu:disabled")&&one(".paragraph-menu:disabled")&&!one(".writing-tools>.family-picker"),"sin selección");
   if(document.documentElement.dataset.theme!=="light")await click("#theme");
   await click(".structure-tab");
   await drag(".add-section",body);
   await until(()=>one(title+" h2"),"crear sección");
   check(all("#paper-flow .sheet").length===1,"sin sección fantasma");
   document.execCommand("insertText",false,"Introducción");await wait(160);
   check(one(title+" h2").textContent==="Introducción","renombrar en línea");
   await drag(".add-heading",title,"before","drag_heading");
   await change(heading,"Magnetostática");
   const id=one(heading).closest("[data-block-id]").dataset.blockId;
   await drag("#paper-flow .block-grip",title);
   check(one(heading).closest(".sheet").querySelector("h2"),"bajar encabezado al cuerpo");
   await drag(heading,title,"before",undefined,true);
   check(!one(heading).closest(".sheet").querySelector("h2")&&one(heading).closest("[data-block-id]").dataset.blockId===id,"mover por pulsación larga sin recrear");
   await drag(".add-subsection",title);
   check(all(title).length===2&&all(title)[1].closest(".sheet").dataset.depth==="2","crear subsección");
   document.execCommand("insertText",false,"Campo magnético");await wait(160);
   await focus(body);
   document.execCommand("insertText",false,"El campo magnético describe la interacción entre las corrientes. Para representarlo, trazamos líneas que indican su dirección en cada punto.");await wait(200);
   await paragraphColumns(1);
   await drag(".add-paragraph",body,"after","drag_paragraph");
   document.execCommand("insertText",false,"Consideremos una espira circular por la que circula una corriente constante. Sobre su eje, las componentes transversales del campo se cancelan por simetría.");await wait(200);
   check(text()[0].startsWith("El campo")&&text()[1].startsWith("Consideremos"),"párrafos distintos "+text());
   await paragraphColumns(2);
   await click(".page-tab");
   await change('[aria-label="Columnas del documento"]',"3");
   const counts=()=>all(body+" p").map(p=>getComputedStyle(p).columnCount);
   check(counts().slice(0,3).join(",")==="1,2,3","excepciones y base "+counts());
   await shot("mixed_columns");
   await change("#paper-view","paged");
   await change('[aria-label="Alcance de columnas"]',"current");
   await change('[aria-label="Columnas en esta página"]',"4");
   check(counts()[0]==="4"&&counts()[1]==="4","aplicar a una hoja "+counts());
   await click("#undo");
   check(counts()[0]==="1"&&counts()[1]==="2","deshacer por hoja");
   await click(rail);
   await until(()=>!tabs.some(visible)&&!visible(".construction-panel")&&one(rail).getAttribute("aria-expanded")==="false","recoger panel y herramientas");
   await shot("rail_closed");
   await click(rail);
   await until(()=>visible(".page-design")&&one(".page-tab")?.getAttribute("aria-expanded")==="true","recuperar Página al desplegar");
   await click(".page-tab");
   await shot("rail_vertical");
   checkRail();
   await click(".structure-tab");
   await drag(".add-footer",title);
   check(one('[aria-label="Pie de página"]')===document.activeElement,"editar pie");
   await change('[aria-label="Pie de página"]',"Apuntes de Física");
   await focus(body);
   await click(".insert-menu");
   check(all(".insert-dialog .add-table").length===1&&!one(".insert-dialog .add-heading"),"solo recursos");
   await shot("resources");
   await click(".insert-dialog .close-dialog");
   await click(".paragraph-menu");
   await shot("formatting");
   await click(".format-dialog .close-dialog");
   pointer(one("aside"),"pointerdown",100,18);await wait(100);
   check(one(".insert-menu:disabled")&&one(".paragraph-menu:disabled"),"clic fuera de la hoja");
   await click("#templates");
   await click(".save-template");
   await change(".name-template input","Ficha de estudio");
   await click(".name-template button[type=submit]");
   await shot("templates");
   await click("#theme");
   await shot("dark_templates");
   await click("#theme");
   await drag(".add-personal",title,"before");
   check(all(title).length===4&&text().filter(t=>t.includes("Consideremos")).length===1,"esquema personal sin copiar apuntes");
   await click("#undo");
   check(all(title).length===2,"deshacer plantilla completa");
   await drag(".add-index",title,"before");
   check(text().some(t=>t.includes("Referencias")),"índice editable");
   await click("#undo");
   await drag(".add-lab",title,"before");
   check(all(title).length===8,"plantilla de laboratorio");
   await drag("#paper-flow .section-movement .block-grip","#paper-flow .sheet:nth-of-type(3) .sheet-title");
   check(one(title+" h2").textContent==="Materiales y equipo","mover rama");
   await click("#undo");await click("#undo");
   check(all(title).length===2,"volver a la estructura original");
   await click(".structure-tab");
   await focus(body);
   const last=one(body).lastElementChild;
   getSelection().collapse(last,last.childNodes.length);
   document.dispatchEvent(new Event("selectionchange"));await wait(140);
   const more=async word=>{
     one(body).dispatchEvent(new KeyboardEvent("keydown",{bubbles:true,key:"Enter",keyCode:13,cancelable:true}));
     await wait(110);
     document.execCommand("insertText",false,word);await wait(130);
   };
   await more("Segunda idea");
   await more("Tercera idea");
   const firstLine="#paper-flow .sheet:nth-of-type(2) .ProseMirror > p";
   check(text()[1]==="Segunda idea","Intro y escritura dentro de un bloque "+text());
   await drag(firstLine+":nth-child(2)",firstLine,"before",undefined,true);
   check(text()[0]==="Segunda idea"&&text()[1].startsWith("El campo"),"mover solo el párrafo de Intro "+text());
   await drag(".add-heading",firstLine+":nth-child(2)","after");
   const sub=all(heading)[1];
   check(sub,"intercalar un encabezado entre dos párrafos");
   await change("#paper-flow .sheet:nth-of-type(2) [data-format=h2] textarea","Una idea más");
   check(text()[2]==="Tercera idea"&&text()[3].startsWith("Consideremos"),"orden tras separar el bloque "+text());
   await click("#save");
   await until(()=>one("[data-revision]"),"guardar");
   await report("PASS composer");
 }catch(e){
   await shot("composer_error");
   await report("FAIL "+String(e)+" "+e.stack+" "+one("[role=alert]")?.textContent+" "+one(".construction-warning")?.textContent);
 }
})();
