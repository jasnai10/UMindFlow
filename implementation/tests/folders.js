// Tres procesos en la misma biblioteca temporal, con el ratón de Xvfb.
(async()=>{
const one = s => document.querySelector(s)
const report = line => window.__TAURI_INTERNALS__.invoke("report",{line})
const pause = ms => new Promise(resolve=>setTimeout(resolve,ms))
const by = text => '[aria-label="'+text+'"]'
const check = (value,message)=>{if(!value)throw Error(message)}
async function until(fn,label){
  for(let i=0;i<150;i++){if(fn())return;await pause(70)}
  throw Error(label+" "+(one("[role=alert]")?.textContent??"")+" "+one("#notice")?.textContent)
}
async function click(selector){
  await until(()=>one(selector)&&!one(selector).matches(":disabled"),selector)
  one(selector).click()
  await pause(85)
}
async function type(selector,text){
  await until(()=>one(selector),selector)
  const field=one(selector)
  field.focus()
  Object.getOwnPropertyDescriptor(Object.getPrototypeOf(field),"value").set.call(field,text)
  field.dispatchEvent(new Event(field.tagName==="SELECT"?"change":"input",{bubbles:true}))
  await pause(75)
}
async function shot(name){await pause(250);await report(name);await pause(320)}
const folder=title=>one(by("Organizar carpeta "+title))?.closest(".shelf").querySelector("details")
const book=title=>one('[data-book][title="'+title+'"]')
async function menu(label,action){
  await click(by("Organizar "+label))
  await click('.library-menu [data-action="'+action+'"]')
}
async function drag(from,to,label){
  const center=node=>{
    const r=node.getBoundingClientRect()
    const x=Math.floor(r.left+Math.min(65,r.width/2))
    const y=Math.floor(r.top+r.height/2)
    check(node.contains(document.elementFromPoint(x,y)),label+" visible "+x+" "+y)
    return [x+window.screenX,y+window.screenY]
  }
  await pause(160)
  await report(["DRAG",label,...center(from),...center(to)].join(" "))
  await until(()=>one(".library-ghost"),"puntero "+label)
  await until(()=>!one(".library-ghost")&&!one("#knowledge-map").disabled,"soltar "+label)
  await pause(150)
}
const summary=title=>folder(title).querySelector("summary")
async function confirmFolder(){
  await click("#confirm-folder")
  await until(()=>!one(".folder-form"),"confirmar carpeta")
}
async function add(title,inside){
  await click(inside?by("Nueva subcarpeta en "+inside):"#new-library-folder")
  await type("#folder-title",title)
  check(one("#folder-parent").value===(inside?folder(inside).dataset.folder:""),"destino de carpeta")
  await confirmFolder()
  return folder(title).dataset.folder
}
async function notebook(title,inside){
  if(inside)await click(by("Nuevo cuaderno en "+inside))
  else if(one(".new-book"))await click(".new-book summary")
  check(one("#book-folder").value===(inside?folder(inside).dataset.folder:""),"destino de libro")
  await type("#title",title)
  await click("#create")
  await until(()=>one("h1").textContent===title&&one(".ProseMirror")&&!one("#knowledge-map").disabled,"crear "+title)
}
try{
  await until(()=>one(".online")&&!one("#knowledge-map").disabled,"inicio")
  if(!folder("Física")&&book("Probabilidades")){
    check(!book("Electrostática")&&!book("Magnetostática"),"rama en la papelera tras reinicio")
    await click("#open-trash")
    await shot("TRASH")
    await click(by("Restaurar Física"))
    await confirmFolder()
    await click(by("Desplegar divisiones de Electrostática"))
    await click(by("Ley de Gauss · Electrostática"))
    await until(()=>one(".ProseMirror")?.textContent.includes("flujo eléctrico"),"borrador tras restaurar")
    check(folder("Física").contains(book("Magnetostática")),"rama restablecida")
    check(one(".library-route").textContent.includes("Física / Electromagnetismo"),"ruta recuperada")
    await report("PASS restored")
    return
  }
  if(book("Magnetostática")){
    check(folder("Física").contains(folder("Electromagnetismo")),"conservar carpeta anidada")
    check(folder("Electromagnetismo").contains(book("Electrostática")),"libro guardado")
    check(!book("Probabilidades").closest(".shelf"),"libro suelto")
    await click(by("Desplegar divisiones de Electrostática"))
    await click(by("Ley de Gauss · Electrostática"))
    await until(()=>one(".ProseMirror").textContent.includes("flujo eléctrico"),"recuperar borrador de la división")
    check(one(".library-route").textContent.includes("Física / Electromagnetismo"),"ruta de la división")
    await menu("carpeta Física","move")
    check(one("#folder-parent").options.length===2,"impedir destino propio y descendientes")
    await click("dialog .dialog-title button")
    folder("Sexto ciclo").open=false
    folder("Mecánica").open=false
    one(".library").scrollTop=0
    await drag(summary("Física"),summary("Electromagnetismo"),"CYCLE")
    check(folder("Física").contains(folder("Electromagnetismo")),"rechazar ciclo")
    await drag(book("Electrostática"),summary("Mecánica"),"DRAGBOOK")
    check(folder("Mecánica").open&&folder("Mecánica").contains(book("Electrostática")),"arrastre a carpeta y expansión")
    check(one("h1").textContent==="Electrostática"&&one(".ProseMirror").textContent.includes("flujo eléctrico"),"mismo editor tras arrastre")
    await drag(book("Electrostática"),one(".library-panel > summary"),"DRAGROOT")
    check(!book("Electrostática").closest(".shelf"),"sacar a la raíz")
    folder("Mecánica").open=false
    one(".library").scrollTop=0
    await drag(book("Electrostática"),summary("Electromagnetismo"),"DRAGBACK")
    check(folder("Electromagnetismo").contains(book("Electrostática")),"volver a anidar")
    await drag(summary("Electromagnetismo"),summary("Mecánica"),"DRAGFOLDER")
    check(folder("Mecánica").contains(book("Electrostática")),"mover rama con cuaderno")
    await drag(summary("Electromagnetismo"),summary("Física"),"DRAGRETURN")
    check(folder("Electromagnetismo").parentElement.closest("details")===folder("Física"),"mover rama al abuelo")
    book("Electrostática").dispatchEvent(new MouseEvent("contextmenu",{bubbles:true,cancelable:true}))
    await shot("MENU")
    await click('.library-menu [data-action="rename"]')
    await type("#folder-title","Campos eléctricos")
    await confirmFolder()
    check(one("h1").textContent==="Campos eléctricos","título actualizado")
    book("Campos eléctricos").dispatchEvent(new KeyboardEvent("keydown",{key:"F2",bubbles:true}))
    await type("#folder-title","Electrostática")
    await confirmFolder()
    book("Magnetostática").dispatchEvent(new KeyboardEvent("keydown",{key:"Delete",bubbles:true}))
    await click(".folder-controls button[type='button']")
    check(!!book("Magnetostática"),"cancelación")
    await menu("cuaderno Magnetostática","delete")
    await confirmFolder()
    check(!book("Magnetostática")&&one("h1").textContent==="Electrostática","retirar solo el cuaderno elegido")
    await click("#open-trash")
    await click(by("Restaurar Magnetostática"))
    check(one("#folder-parent").value===folder("Electromagnetismo").dataset.folder,"restaurar en origen")
    await confirmFolder()
    await menu("carpeta Física","delete")
    check(one(".library-subject").textContent.includes("2 subcarpetas y 2 cuadernos"),"advertencia con alcance")
    await shot("CONFIRM")
    await confirmFolder()
    check(!folder("Física")&&!one(".ProseMirror"),"cerrar la edición al eliminar la rama")
    await report("PASS reopened")
    return
  }
  await notebook("Probabilidades")
  one(".ProseMirror").focus()
  document.execCommand("insertText",false,"Una variable aleatoria")
  book("Probabilidades").dispatchEvent(new KeyboardEvent("keydown",{key:"Delete",bubbles:true}))
  await confirmFolder()
  check(!book("Probabilidades")&&!one(".ProseMirror")&&one("#title"),"biblioteca sin cuadernos")
  await click("#open-trash")
  await click(by("Restaurar Probabilidades"))
  await confirmFolder()
  await click('[data-book][title="Probabilidades"]')
  await until(()=>one(".ProseMirror")?.textContent.includes("variable aleatoria"),"recuperar edición inmediata")
  const em=await add("Electromagnetismo")
  const physics=await add("Ciencias")
  await menu("carpeta Ciencias","rename")
  await type("#folder-title","Física")
  await confirmFolder()
  await menu("carpeta Electromagnetismo","move")
  await type("#folder-parent",physics)
  await confirmFolder()
  check(folder("Física").contains(folder("Electromagnetismo")),"mover una carpeta")
  await add("Mecánica","Física")
  await click('[data-folder="'+folder("Mecánica").dataset.folder+'"] > summary')
  await add("Sexto ciclo")
  await notebook("Ciberseguridad","Sexto ciclo")
  await click('[data-folder="'+folder("Sexto ciclo").dataset.folder+'"] > summary')
  await notebook("Electrostática","Electromagnetismo")
  await click(by("Nueva división en Electrostática"))
  await type("#division-name","Ley de Gauss")
  await click("#confirm-division")
  await until(()=>one(".tab-tag")?.textContent==="Ley de Gauss","separador")
  one(".ProseMirror").focus()
  document.execCommand("insertText",false,"El flujo eléctrico a través de una superficie cerrada depende de la carga encerrada.")
  await pause(170)
  await menu("cuaderno Electrostática","move")
  await type("#folder-parent","")
  await confirmFolder()
  check(!book("Electrostática").closest(".shelf")&&one(".ProseMirror").textContent.includes("flujo eléctrico"),"mover con borrador")
  await menu("cuaderno Electrostática","move")
  await type("#folder-parent",em)
  await confirmFolder()
  await notebook("Magnetostática","Electromagnetismo")
  await add("Temporal","Electromagnetismo")
  await menu("carpeta Temporal","delete")
  await confirmFolder()
  check(!folder("Temporal"),"eliminar solo vacía")
  await click('[data-book][title="Electrostática"]')
  await until(()=>one(".ProseMirror").textContent.includes("flujo eléctrico")&&one(".tab-tag")?.textContent==="Ley de Gauss","volver a Electrostática")
  await click(by("Nueva división en Electrostática"))
  await type("#division-name","Potencial eléctrico")
  await click("#confirm-division")
  await click(by("Ley de Gauss · Electrostática"))
  await until(()=>one("#draft-status")?.textContent.includes("protegido"),"proteger borrador")
  one(".library").scrollTop=0
  await shot("FOLDERS")
  await click(by("Nueva subcarpeta en Física"))
  await type("#folder-title","Termodinámica")
  await shot("SUBFOLDER")
  await click("dialog .dialog-title button")
  await report("PASS folders")
}catch(e){await report("FAIL "+e+" "+e.stack)}
})()
