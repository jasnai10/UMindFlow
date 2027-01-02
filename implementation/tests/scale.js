// Solo se inyecta en un binario native-test que ya verificó el directorio temporal.
(async()=>{
 const one=s=>document.querySelector(s);
 const all=s=>Array.from(document.querySelectorAll(s));
 const invoke=window.__TAURI_INTERNALS__.invoke;
 const report=line=>invoke("report",{line});
 const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
 const results={};
 async function until(test,label){
   const start=performance.now();
   while(!test()){
     if(performance.now()-start>30000)throw Error(label+" · "+one('[role="alert"]')?.textContent);
     await frame();
   }
   await frame();
 }
 async function measure(name,work,test){
   const start=performance.now();
   work();
   await until(test,name);
   results[name]=performance.now()-start;
 }
 function text(node,value){
   Object.getOwnPropertyDescriptor(Object.getPrototypeOf(node),"value").set.call(node,value);
   node.dispatchEvent(new Event("input",{bubbles:true}));
 }
 try{
  await until(()=>one(".online")&&one(".ProseMirror[contenteditable=true]")&&!one("#knowledge-map").disabled,"inicio");
  await report("INTERACTIVE");
  await measure("open",()=>one('.library [data-book][title="Cuaderno 0"]').click(),()=>one("h1")?.textContent==="Cuaderno 0"&&one(".ProseMirror[contenteditable=true]")&&!one("#knowledge-map").disabled);
  const editor=one(".ProseMirror");editor.focus();
  const prior=editor.textContent;
  await measure("input",()=>document.execCommand("insertText",false,"x"),()=>editor.textContent!==prior&&!one("#save").disabled);
  const previous=one("[data-revision]").dataset.revision;
  await measure("save",()=>one("#save").click(),()=>one("[data-revision]")?.dataset.revision!==previous&&!one("#compare")?.disabled&&one(".ProseMirror[contenteditable=true]"));
  const source=one("[data-revision]").dataset.revision;
  await measure("compare",()=>one("#compare").click(),()=>one(".difference")&&!one("#end-compare").disabled);
  one("#end-compare").click();
  await until(()=>one(".ProseMirror[contenteditable=true]"),"volver");
  await measure("map",()=>one("#knowledge-map").click(),()=>one(".edge")&&one("[data-element]")&&!one(".map-body").disabled);
  const field=one("dialog input[type=search]");
  await measure("search",()=>text(field,"testigo longitudinal"),()=>one(".matches button"));
  text(field,"");
  await until(()=>!one(".matches"),"limpiar búsqueda");
  const choice=one('[aria-label="Perspectiva"]');
  await measure("perspective",()=>{choice.value="course";choice.dispatchEvent(new Event("change",{bubbles:true}))},()=>!one(".inspector")&&choice.value==="course");
  one("dialog .dialog-title button").click();
  await until(()=>!one("dialog")&&!one("#book").disabled,"salir mapa");
  const start=performance.now();
  const result=await invoke("exchange",{operation:"find_impacts",request:{contractVersion:1,payload:{rootElementId:"e0",previousRevisionId:previous,sourceRevisionId:source,maxDepth:2,maxResults:25}}});
  if(result.status!=="success"||!result.data.candidates.length)throw Error("expansión "+JSON.stringify(result.error));
  results.expand=performance.now()-start;
  await measure("book",()=>one("#book").click(),()=>one(".folio img")?.naturalWidth>0);
  one("dialog .dialog-title button").click();
  await until(()=>!one("dialog"),"cerrar libro");
  await report("PASS "+JSON.stringify(results));
 }catch(e){await report("FAIL "+String(e))}
})();
