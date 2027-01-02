
'use strict'
// Cada escena es una maqueta con material ficticio. El estado vive solo en la pestaña.
const scenes=[
  ['notebook','Escritura visual','Una hoja continua con las herramientas de edición en un solo lugar. La biblioteca, las divisiones y el índice tienen funciones distintas.'],
  ['mentor','Una pista en el margen','Al señalar una hipótesis, la conversación parte del fragmento elegido. El estudiante conserva la iniciativa.'],
  ['modes','Participación del mentor','Auto responde al ritmo del diálogo. Las cuatro preferencias permiten fijar cuánto interviene el mentor y cambiar de idea cuando haga falta.'],
  ['scope','Antes de hablar','Activar el micrófono, compartir un fragmento y guardar una grabación son decisiones distintas. El permiso mostrado es para un turno simulado.'],
  ['voice','Conversación por voz','El estudiante puede interrumpir, revisar la transcripción o continuar con el teclado en el mismo hilo. El audio es una simulación.'],
  ['pause','Espacio para pensar','«Déjame probar» silencia las intervenciones. El mentor permanece disponible y conserva el hilo. Una pausa al escribir no lo reactiva.'],
  ['guided','Varias dudas seguidas','Al pedir más guía, el estudiante pasa de una pista a una explicación paso a paso sin configurar otro modo. El texto sigue intacto.'],
  ['threads','Conversaciones','Las preguntas se recuperan por su contenido y su contexto. Una conversación por sí sola no genera una revisión del cuaderno.'],
  ['review','Integración selectiva','El estudiante elige qué incorporar y ve el resultado antes de guardar. Puede mantener su explicación o escribir una alternativa.'],
  ['history','Historial del cuaderno','Las revisiones indican su procedencia. Consultar una versión anterior conserva la escritura actual.'],
  ['compare','Comparar revisiones','Se distinguen la frase anterior, el cambio elegido y el contenido común. El historial abarca el cuaderno completo.'],
  ['restore','Recuperar sin sobrescribir','La restauración conserva todas las versiones intermedias y genera una nueva revisión del cuaderno.'],
  ['conflict','Una propuesta llega tarde','En este recorrido alternativo, el estudiante escribió su propia R9. La sugerencia basada en R8 debe contrastarse con el texto más reciente.'],
  ['source','Fuente y publicación','La vista de Typst separa los archivos del proyecto del índice. El código y la vista paginada ilustran la misma división.']
]
const app=document.querySelector('#app'),tour=document.querySelector('#tour'),dialog=document.querySelector('#dialog')
const capture=new URLSearchParams(location.search).has('capture')
if(capture)document.body.classList.add('capture')
const pad=n=>String(n).padStart(2,'0')
const escapeHtml=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const modes=[
 ['Auto','Ajusta la ayuda a lo que vas pidiendo.','¿Te serviría una pista o prefieres comparar los dos casos paso a paso?','spark'],
 ['Asistida','Propone un recorrido y explica sus decisiones.','Te propongo empezar por la simetría, calcular el potencial y después dibujar los vectores. Así separas dos sumas distintas.','light'],
 ['Colaborativa','Construye contigo y contrasta alternativas.','Podemos empezar dibujando las flechas o sumando potenciales. ¿Cuál de los dos caminos te ayuda a explicar el punto P?','chat'],
 ['Supervisada','Espera tu intento y después lo revisa.','Cuando tengas tu argumento, compártelo. Revisaré si el dibujo y la suma que usaste llevan a la misma conclusión.','check'],
 ['Independiente','Solo interviene cuando tú lo llamas.','Me quedo en silencio. Escríbeme o llámame cuando quieras revisar algo.','pen']
]
const original='En el punto medio P, el potencial y el campo eléctrico se anulan.'
const correction='En el punto medio P, el potencial es cero y el campo eléctrico apunta hacia la carga negativa.'
const reason='Los potenciales se cancelan por sus signos opuestos. Los campos se suman porque apuntan en el mismo sentido.'
const manual='En P, los potenciales se cancelan. Me falta comprobar el sentido de cada campo.'
let state,scene,themeOverride=new URLSearchParams(location.search).get('theme')==='dark',noticeTimer
const baseRevision=n=>n===state.rev&&state.restoredFrom?state.restoredFrom:n
const clause=()=>state.edited || (state.take[0]?correction:original)
const extra=()=>state.take[1]?state.reason:''
function button(action,label,style='',title=''){
 return `<button type="button" data-do="${action}" class="${style}" ${title?`title="${title}" aria-label="${title}"`:''}>${label}</button>`
}
const tool=(name,title,action='demo',style='')=>button(action,icon(name),'tool '+style,title)
const go=(name,content,style='',title='')=>button('go-'+name,content,style,title)
const gap='<span class="gap"></span>',bar='<i class="bar"></i>'
const row=(ico,txt,action='demo',css='')=>button(action,icon(ico,17)+txt,'row '+css)
const closePanel=()=>tool('close','Cerrar el panel','go-notebook')
const brand=()=>`<div class="brand">${mark()}U-MindFlow${gap}${tool('panel','Plegar biblioteca','sidebar')}</div>`
const miniIcon=(ico,txt,action)=>button(action,icon(ico,16)+txt,'mini')
function getScene(){
 const id=location.hash.slice(1), index=scenes.findIndex(([s])=>s===id)
 return Math.max(0,index)
}
function start(){
 const n=getScene()
 scene=scenes[n][0]
 state={n,side:scene!=='pause',focus:scene==='pause',dark:themeOverride,
   mode:0,modes:scene==='modes',take:[true,false],reason,edited:'',rev:['history','compare','restore','conflict'].includes(scene)?9:8,
   selected:9,speaking:true,muted:false,scope:scene==='scope',format:'normal',fold:{},thread:0,file:1}
 render()
 if(scene==='restore')restorePrompt()
}
function show(id,keep={}){
 dialog.close()
 if(location.hash!=='#'+id)history.pushState(null,'','#'+id)
 start()
 if(Object.keys(keep).length){ Object.assign(state,keep);render() }
}
function notify(msg){
 const el=document.querySelector('#notice');el.innerText=msg;el.classList.add('visible')
 clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>el.classList.remove('visible'),3100)
}
function modal(title,content,cls=''){
 dialog.className=cls
 dialog.innerHTML=`<header><h2 id="dialogTitle">${title}</h2>${gap}${tool('close','Cerrar','dismiss')}</header>${content}`
 if(!dialog.open)dialog.showModal()
}
function sceneNav(){
 const {n}=state
 return `${button('gallery',icon('grid',16)+'Todas las vistas','')}<span class="tourmeta">Maqueta interactiva · Datos de ejemplo</span>
 ${gap}${tool('left','Vista anterior','prev')}${button('gallery',`<span>${pad(n+1)} / ${scenes.length}</span> ${scenes[n][1]} ${icon('up',14)}`,'step')}${tool('right','Siguiente vista','next')}${gap}
 ${button('about',icon('help',16)+'Acerca de esta vista')}`
}
function gallery(){
 modal('Recorrido del cuaderno',`<div class="cards">${scenes.map(([id,name],n)=>go(id,
   `<img alt="" src="screens/${state.dark?'dark':'light'}/${pad(n+1)}_${id}.png"><span>${pad(n+1)} &nbsp; ${name}</span>`,scene===id?'chosen':'')).join('')}</div>`,'gallery')
}
function header(){
 const {side,rev,dark,focus}=state
 const strip=['compare','restore','conflict','review'].includes(scene)
 const historyView=['history','compare','restore'].includes(scene)
 return `<header class="top">
 ${strip?button('return',mark()+'U-MindFlow','miniBrand'):side?brand():tool('panel','Mostrar biblioteca','sidebar')}
 <div class="crumbs">${icon('book',17)}<b>Electromagnetismo</b>${icon('right',15)}<span>Electrostática</span></div>
 ${gap}
 ${go('history',icon('clock',17)+'<span>Historial</span>'+`<b class="rev">R${rev}</b>`,historyView?'toplink selected':'toplink','Historial de versiones')}
 ${bar}${tool('export','Publicar y exportar','publish')}${tool(focus?'panel':'focus',focus?'Salir de concentración':'Concentración','focus')}${tool(dark?'sun':'moon',dark?'Usar tema claro':'Usar tema oscuro','theme')}
 ${button(mentorScenes.includes(scene)?'go-notebook':'go-mentor',icon('mentor',21)+'Mentor','mentorBtn '+(mentorScenes.includes(scene)?'on':''))}
 </header>`
}
function library(){
 const fold=state.fold
 const file=scene==='source'
 const tree=(id,name,ico,active='')=>button('toggle-'+id,icon(fold[id]?'right':'down',14)+icon(ico,17)+name,'row tree '+active)
 const section=(text,id)=>button('toggle-'+id,`${text}${gap}${icon(fold[id]?'right':'down',15)}`,'label')
 const division=(name,color,action='demo',cls='')=>button(action,`<i class="divider" style="background:${color}"></i>${name}`,'row '+cls)
 const contents=[
   ['1','Cargas y fuerzas'],['2','Campo eléctrico'],['3','Potencial eléctrico'],['3.1','Campo y potencial'],['3.2','Trabajo y energía'],['4','Ley de Gauss']]
 return `<aside class="library">
 <div class="libraryhead">${row('search',`Buscar ${gap}<kbd>Ctrl K</kbd>`,'search','find')}${tool('plus','Nuevo cuaderno','new','square')}</div>
 <div class="libScroll">
 ${section('Biblioteca','lib')}
 ${fold.lib?'':`<div class="shelf">
 ${tree('physics','Física',fold.physics?'folder':'folderOpen')}
 ${fold.physics?'':`<div class="nest">
 ${tree('em','Electromagnetismo','book','bookActive')}
 ${fold.em?'':`<div class="nest books">
 ${division('Electrostática','#645dea','go-notebook','here')}
 ${division('Magnetostática','#199983')}
 ${division('Ondas','#df9850')}</div>`}
 ${row('book','Mecánica','demo','sibling')}</div>`}
 ${row(fold.cycle?'down':'right',icon('folder',17)+'Sexto ciclo','toggle-cycle','tree')}${fold.cycle?row('book','Redes','demo','sibling'):''}
 ${row('book','Probabilidades','demo','sibling')}</div>`}
 <div class="rule"></div>
 ${file?fileTree():`${section('Índice de la división','index')}${fold.index?'':contents.map(([n,text],i)=>button(i===3?'go-notebook':'demo',`<span>${n}</span>${text}`,'row idx '+(i===3?'active ':'')+(n.length>1?'sub':''))).join('')}`}
 </div><div class="shelfBottom">
 ${row(file?'list':'code',file?'Volver al índice':'Archivos del proyecto',file?'go-notebook':'go-source')}
 ${row('delete','Papelera')}
 </div></aside>`
}
function toolbar(){
 const {rev}=state
 if(scene==='source')return `<div class="toolbar">${toggleCode()}${bar}<b>Typst</b>${gap}${tool('folderOpen','Mostrar archivos','sidebar')}${miniIcon('export','Exportar proyecto','publish')}</div>`
 if(scene==='history'||scene==='compare'||scene==='restore'||scene==='conflict'||scene==='review'){
  return `<div class="toolbar context">${miniIcon('back','Volver al cuaderno','return')}${bar}<span>${scene==='conflict'?'Revisión en conflicto':scene==='review'?'Revisar propuesta':scene==='history'?'Historial de versiones':'Comparar revisiones'}</span>${gap}<span class="fine">Actual · R${rev}</span></div>`
 }
 return `<div class="toolbar">${toggleCode()}${bar}
 ${button('insert',icon('plus',16)+'Insertar'+icon('down',14),'insert')}${bar}
 ${button('styles','Párrafo'+icon('down',14),'styleSelect')}
 ${button('bold','<strong>N</strong>','tool','Negrita')}${button('italic','<em>C</em>','tool','Cursiva')}
 ${button('underline','<u>S</u>','tool extra','Subrayado')}
 ${tool('align','Alineación','styles')}${tool('list','Listas','styles')}${tool('link','Enlace','insert','extra')}${button('equation','∑','tool formula','Ecuación')}${tool('more','Más formatos','styles')}${gap}
 <span class="smallTools">${bar}${tool('undo','Deshacer','undo')}${tool('redo','Rehacer','redo')}</span></div>`
}
function toggleCode(){
 return `<div class="toggle">${go('notebook','Visual',scene==='source'?'':'current')}${go('source',icon('code',16)+'Fuente',scene==='source'?'current':'')}</div>`
}
function fileTree(){
 return `<div class="label">Archivos ${gap}${tool('plus','Crear archivo o carpeta','new')}</div>
 ${row('folder','figuras','toggle-figs')}${state.fold.figs?row('image','dipolo.svg','demo','sibling'):''}
 ${row('folderOpen','capitulos','toggle-ch')}${state.fold.ch?'':row('sheet','potencial.typ','chapter','sibling '+(state.file?'here':''))}
 ${row('sheet','main.typ','main',''+(!state.file?'here':''))}`
}
function status(){
 return `<footer class="status"><span class="saveDot"></span> Guardado local ${bar} R${state.rev} ${gap}${scene==='source'?'UTF-8':'Español'} ${bar} Typst</footer>`
}
function figure(id='a'){
 return `<figure>${dipole(id)}<figcaption><b>Fig. 3.1</b> &nbsp;Líneas de campo de un dipolo eléctrico. <i>P</i> es el punto medio.</figcaption></figure>`
}
const intro=`Dos cargas de igual magnitud y signo opuesto forman un <strong>dipolo eléctrico</strong>. ¿Qué ocurre justo a mitad de camino entre ambas?`
function phrase(){
 if(state.restoredFrom)return escapeHtml(state.recovered||original)
 if(state.rev===9)return escapeHtml(state.manual?manual:clause())
 if(mentorScenes.includes(scene)||scene==='pause')return `En el punto medio P, <mark>el potencial y el campo eléctrico se anulan.</mark>`
 return original
}
function paper(){
 const pause=scene==='pause',rev=state.rev
 return `<article class="paper ${pause?'solo':''}">
 <div class="kicker"><b>3.1</b> <i></i> Potencial eléctrico</div>
 <h1>Campo y potencial</h1>
 <p>${intro}</p>
 ${baseRevision(rev)>=7?figure():''}
 ${baseRevision(rev)>=8?`<h2>${baseRevision(rev)===9?'Mi explicación':'Mi hipótesis'}</h2>
 ${button('go-mentor',phrase(),'hyp','Preguntar al mentor sobre esta frase')}`:''}
 ${rev===9&&extra()&&!state.restoredFrom?`<p>${escapeHtml(extra())}</p>`:''}
 <h2>Comprobación por simetría</h2>
 <p>Si ambas cargas están a distancia <i>r</i> del punto <i>P</i>, puedo calcular por separado el aporte de cada una.</p>
 <div class="math">V(P) = k <span class="fraction"><span>q</span><span>r</span></span> + k <span class="fraction"><span>−q</span><span>r</span></span> = 0</div>

 </article>${pause?`<aside class="mutebar">${icon('noMic',18)} Mentor en pausa ${bar} ${miniIcon('play','Retomar la conversación','go-guided')}</aside>`:''}`
}


const mentorScenes=['mentor','modes','scope','voice','guided','threads']
const agentTag=()=>`<strong class="agentTag">${icon('mentor',20)} Mentor</strong>`
const message=(body,meta='')=>`<div class="answer"><header>${agentTag()}<small>${meta}</small></header>${body}</div>`
const user=text=>`<div class="bubble">${text}</div>`
const selection=()=>`<div class="selection">${icon('quote',18)}<div><b>Mi hipótesis · R8</b><p>${original}</p></div></div>`
function modeMenu(){
 return `<section class="modeMenu"><h3>Participación del mentor</h3>
 ${modes.map(([name,desc,_,ico],i)=>button('mode-'+i,icon(ico,19)+`<span><b>${name}</b><small>${desc}</small></span>`+(i===state.mode?icon('check',18):''),state.mode===i?'current':'')).join('')}
 <footer>Puedes cambiar de preferencia en cualquier momento.</footer></section>`
}
function mentorPanel(){
 const {mode,scope,speaking,muted}=state
 const voice=scene==='voice',guided=scene==='guided'
 if(scene==='threads')return threads()
 return `<aside class="rail mentor">
 <header class="panelHeader">${icon('mentor',25)}<h2>Mentor</h2>${gap}${tool('clock','Conversaciones anteriores','go-threads')}${tool('plus','Nueva conversación','newChat')}${closePanel()}</header>
 <div class="modeLine">${button('modes',icon(modes[mode][3],16)+modes[mode][0]+icon('down',15),'modeBtn','Participación del mentor')}
 <span>${mode===0?(guided?'Paso a paso':'Solo una pista'):'En esta conversación'}</span>${state.modes?modeMenu():''}</div>
 ${voice?`<div class="voiceBody">
 <div class="violetText">${icon('sound',18)} Voz · Simulación</div>
 ${orb()}
 <h2>${speaking?'El mentor está hablando':'Respuesta interrumpida'}</h2>
 <div class="voiceCaption">${speaking?'Puedes interrumpir cuando quieras.':'Sigue por escrito o vuelve a hablar.'}</div>
 <div class="transcript"><small>Tú · Transcripción</small>${button('editSpeech',escapeHtml(state.speech||'¿Por qué importa la dirección si las dos cargas tienen el mismo valor absoluto?')+icon('pencil',15),'speech')}
 ${message('<p>Dibuja una flecha en P para cada carga. ¿Hacia dónde apunta la primera?</p>')}</div></div>
 <div class="voiceActions">
 ${button('mute',icon(muted?'noMic':'mic',21)+'<span>'+(muted?'Activar':'Silenciar')+'</span>')}
 ${button('interrupt',icon(speaking?'pause':'play',24)+`<span>${speaking?'Interrumpir':'Continuar'}</span>`,'mainTalk')}
 ${button('toChat',icon('chat',21)+'<span>Ir al chat</span>')}
 </div>${go('pause','Terminar voz','endVoice')}`:
 `<div class="scrollChat">
 ${selection()}
 ${state.modeChange?user('¿Cómo organizo esta explicación?')+message('<p>'+modes[mode][2]+'</p>'):
 state.fresh?`<p>Puedes hacer una pregunta sobre la selección.</p>`:
 guided?`${user('Si el potencial se anula, ¿por qué no se anula el campo? ¿Lo vemos paso a paso?')}
 ${message(`<p>Veamos las dos sumas en P.</p><div class="steps"><b>1</b><div><strong>Potencial</strong><p>Los valores tienen signos opuestos. Al sumarlos, dan cero.</p></div>
 <b>2</b><div><strong>Campo eléctrico</strong><p>La carga positiva empuja una carga de prueba positiva hacia la derecha. La negativa la atrae hacia la derecha.</p></div></div>
 <div class="vectors">E<sub>+</sub> &nbsp;→ &nbsp;&nbsp; E<sub>−</sub> &nbsp;→</div>
 <p>¿Cómo lo dirías ahora con tus palabras?</p>`,'Más guía')}`:
 `${user('¿Tiene sentido mi hipótesis? Solo dame una pista.')}
 ${message('<p>Piensa en una carga de prueba positiva en <i>P</i>. Dibuja por separado lo que le haría cada carga del dipolo.</p><p>¿En qué dirección apunta cada flecha?</p>','Pista')}
 ${scope?'':user('¿Y si las dos flechas apuntan hacia el mismo lado?')+message('<p>¿Qué pasa cuando sumas dos vectores con la misma dirección y sentido?</p>')}`}
 ${state.voiceChat?`<div class="dividerNote">Turno de voz</div>${user(escapeHtml(state.speech||'¿Por qué importa la dirección?'))}${message('<p>Dibuja una flecha en P para cada carga. ¿Hacia dónde apunta la primera?</p>')}`:''}
 ${state.typed?user(escapeHtml(state.typed))+'<small>Mensaje de muestra · Sin envío</small>':''}
 </div>
 ${scope?scopePanel():`<div class="composer">
 <div class="quick">
 ${guided?go('review',icon('pencil',15)+'Revisar propuesta','suggest'):go('guided','Paso a paso','suggest')}
 ${go('pause','Déjame probar','suggest')}
 </div>
 <div class="entry"><textarea rows="2" aria-label="Mensaje de muestra" placeholder="Pregúntame algo…"></textarea>
 <div>${button('context',icon('attach',16)+'1 fragmento','attachment')}${gap}${tool('arrowUp','Preparar mensaje simulado','prepare')}${button('go-scope',icon('sound',19)+'Voz','primary','Conversar por voz')}</div>
 </div></div>`}`}
 </aside>`
}
function scopePanel(){
 const writing=Boolean(state.typed)
 return `<section class="scope"><h3>${icon(writing?'chat':'mic',20)}${writing?'Revisar mensaje':'Hablar con el mentor'}</h3>
 <p>${writing?'Este mensaje':'Tu pregunta de voz'} y la hipótesis de R8 se compartirían con OpenAI. Puede haber un coste de API.</p>
 ${button('context','Ver contexto'+icon('right',15),'textAction')}
 <div class="shield">${icon('shield',17)}<span>${writing?'El resto del cuaderno queda fuera.':'Un turno de voz · Sin guardar el audio'}</span></div>
 <div class="rowActions">${button('cancelScope','Cancelar','lined')}${button(writing?'simulate':'go-voice',writing?'Simular envío':'Simular turno', 'primary')}</div>
 </section>`
}
function threads(){
 return `<aside class="rail mentor"><header class="panelHeader">${tool('back','Conversación actual','go-mentor')}<h2>Conversaciones</h2>${gap}${closePanel()}</header>
 <div class="threadList">
 <div class="fakeSearch">${icon('search',16)}<input data-query="threads" placeholder="Buscar en conversaciones" aria-label="Buscar en conversaciones"></div>
 <span class="label">Hoy</span>
 ${[
   ['chat','Campo y potencial en P','Solo dame una pista.','10:35','2 pistas','mentor'],
   ['sound','Dos flechas en el mismo sentido','¿Por qué importa la dirección?','10:21','Voz y texto','voice'],
   ['light','Suma de potenciales','¿Lo vemos paso a paso?','09:12','Explicación','guided']
 ].map(([ico,t,body,h,meta,target])=>go(target,`${icon(ico,18)}<span><b>${t}</b><p>${body}</p><small>${h} &nbsp;·&nbsp; ${meta} &nbsp;·&nbsp; R8</small></span>`,'thread')).join('')}
 <span class="label">Ayer</span>
 ${button('threadOld',icon('pen',18)+'<span><b>Elegir el origen del potencial</b><p>¿Puedo tomar otro cero?</p><small>17:18 &nbsp;·&nbsp; Repaso &nbsp;·&nbsp; R7</small></span>','thread')}
 </div>
 <div class="railBottom">${go('history',icon('clock',16)+'Ver versiones del cuaderno','lined full')}</div></aside>`
}
const historyData=[
 ['R10','Restaurada desde R8','10:52','Recuperación'],
 ['R9','Precisión de la hipótesis','10:44','Integración parcial'],
 ['R8','Hipótesis del dipolo','10:16','Edición propia'],
 ['R7','Diagrama de campo','17:12','Edición propia'],
 ['R6','Potencial eléctrico','16:38','Edición propia']
]
function timeline(){
 const {rev,selected}=state
 return `<aside class="rail timeline">
 <header class="panelHeader">${icon('clock',21)}<h2>Historial</h2>${gap}${tool('close','Cerrar historial','return')}</header>
 <div class="historyBody"><div class="label">Hoy · 29 dic.</div>
 ${historyData.slice(10-rev).map(([r,title,time,origin],i)=>{
   const current=rev===Number(r.slice(1))
   return `${r==='R7'?'<div class="label">Ayer · 28 dic.</div>':''}<div class="timelineRow ${current?'latest':''}">${button('version-'+r.slice(1),`<div><b>${r}</b> ${current?'<strong>Actual</strong>':''}${gap}<small>${time}</small></div><p>${current&&state.restoredFrom?'Restaurada desde R'+state.restoredFrom:r==='R9'&&state.customTitle?state.customTitle:title}</p><small>${current&&state.restoredFrom?'Recuperación':r==='R9'&&state.customTitle==='Mi propia explicación'?'Edición propia':r==='R9'&&state.take.every(Boolean)?'Integración':origin}</small>`,Number(r.slice(1))===selected?'highlight':'')}</div>`
 }).join('')}
 </div>
 <div class="railBottom">${button('compare',icon('compare',17)+'Comparar revisiones','primary full')}${button('restore',icon('undo',17)+'Recuperar R'+(selected===rev?rev-1:selected)+' como nueva','subtle full')}</div></aside>`
}
function versionPage(){
 const current=state.selected===state.rev,n=baseRevision(state.selected)
 return `<article class="paper historyPage">
 <div class="kicker"><b>R${state.selected}</b><i></i>${current?'Versión actual':'Solo lectura'}</div>
 <h1>Campo y potencial</h1><p>${intro}</p>
 ${n>=7?figure('past'):''}
 ${n>=8?`<h2>${n===9?'Mi explicación':'Mi hipótesis'}</h2><p>${n===9?`<ins>${escapeHtml(clause())}</ins> ${escapeHtml(extra())}`:original}</p>`:''}
 ${n===9&&!state.customTitle?`<div class="provenance">${icon('mentor',19)}${state.take.every(Boolean)?'Propuesta integrada':'Propuesta integrada en parte'} · Aceptada por ti ${gap}${go('threads','Ver conversación '+icon('right',15),'textAction')}</div>`:''}
 </article>`
}
function reviewPanel(){
 return `<aside class="rail decisions">
 <header class="panelHeader">${icon('mentor',24)}<h2>Propuesta del mentor</h2>${gap}${closePanel()}</header>
 <div class="parts">
 <span class="label">Dos cambios en el mismo párrafo</span>
 ${['Precisar la hipótesis','Añadir la justificación'].map((item,i)=>button('take-'+i,`<span class="check">${state.take[i]?icon('check',16):''}</span><span><b>${item}</b><p>${i?'Explicar por qué se suman los campos.':'Distinguir el valor del potencial y la dirección del campo en P.'}</p></span>`,state.take[i]?'part picked':'part')).join('')}
 ${go('guided',icon('chat',16)+'Ver conversación','textAction')}
 </div>
 <div class="railBottom"><p>El cuaderno sigue en R8.</p>${button('apply',icon('save',17)+'Guardar selección como R9','primary full')}${button('discard','Descartar propuesta','subtle full')}</div>
 </aside>`
}
function reviewPage(){
 return `<article class="reviewPage">
 <div class="kicker"><b>R8</b><i></i> Campo y potencial</div>
 <h1>Revisar mi hipótesis</h1>
 <p class="lead">Elige qué partes conservar en tu explicación.</p>
 <div class="changeBlock">
 <span class="label">01 &nbsp; Corrección</span>
 <p>En el punto medio P, el potencial <del>y el campo eléctrico se anulan.</del> <ins>es cero y el campo eléctrico apunta hacia la carga negativa.</ins></p>
 <span class="label">02 &nbsp; Explicación adicional</span>
 <p class="${state.take[1]?'':'unused'}"><ins>${reason}</ins></p></div>
 <div class="result">
 <header><strong>Así quedaría en R9</strong>${gap}${miniIcon('pencil','Editar','edit')}</header>
 <p>${escapeHtml(clause())} ${escapeHtml(extra())}</p></div>
 </article>`
}
function comparePage(){
 const conflict=scene==='conflict'
 const from=state.from||8,to=state.rev
 const body=n=>n===state.rev&&state.restoredFrom?state.restoredFrom<8?'':escapeHtml(state.recovered||original):n===9?`${escapeHtml(clause())} ${escapeHtml(extra())}`:n<8?'':original
 const card=(num,desc,txt,css,id)=>`<section class="cmpCard"><header><b class="rev">${num}</b><strong>${desc}</strong></header>
 <article><h2>Campo y potencial</h2>${baseRevision(Number(num.slice(1)))>=7?figure(id):''}
 <h3>${baseRevision(Number(num.slice(1)))===9&&!conflict?'Mi explicación':'Mi hipótesis'}</h3>
 <p>${txt?`<${css}>${txt}</${css}>`:'Sin hipótesis en esta revisión.'}</p></article></section>`
 return `<div class="comparison">
 <div class="kicker">${icon(conflict?'warn':'compare',17)} ${conflict?'Propuesta pendiente':'Historial del cuaderno'}</div>
 <h1>${conflict?'Tu texto cambió durante la consulta':'Comparar revisiones'}</h1>
 ${conflict?`<p>El mentor partió de R8. Mientras respondía, escribiste tu propia explicación en R9.</p>`:`<p>Electrostática &nbsp; / &nbsp; 3.1 Campo y potencial &nbsp; · &nbsp; ${from===state.restoredFrom?'Mismo contenido':from<8?'Cambios de contenido':'1 párrafo modificado'}</p>`}
 <div class="cmpGrid">${conflict?card('R9','Tu texto actual',manual,'span','a')+card('R8','Propuesta del mentor',correction,'ins','b'):
 card('R'+from,'Versión anterior',body(from),'del','a')+card('R'+to,'Versión actual',body(to),'ins','b')}</div>
 <div class="cmpActions">${conflict?`${button('base','Ver texto original de R8','textAction')}${gap}${button('keep','Conservar mi texto','lined')}${button('merge','Combinar manualmente','primary')}`:
 `${button('history',icon('clock',16)+'Ver historial','lined')}${gap}${button('restore',icon('undo',17)+'Recuperar R'+from+' como nueva','primary')}`}</div>
 </div>`
}
function restorePrompt(){
 const from=state.from??(state.rev-1)
 modal('Recuperar R'+from,`<p>Se creará <strong>R${state.rev+1}</strong> con el contenido de R${from} para todo el cuaderno <strong>Electromagnetismo</strong>, incluidas sus divisiones.</p>
 <div class="restorePath"><b>R${from}</b>${icon('next')}<b>R${state.rev}</b>${icon('next')}<b>R${state.rev+1}</b></div>
 <p>Podrás volver a R${state.rev} desde el historial. Las conversaciones se mantienen aparte.</p>
 <div class="rowActions">${tool(state.dark?'sun':'moon','Cambiar tema','theme')}${gap}${button('dismiss','Cancelar','lined')}${button('confirmRestore','Crear R'+(state.rev+1),'primary')}</div>`)
}


function sourceView(){
 const code=state.file?[
 '= Campo y potencial','',intro.replaceAll('<strong>','*').replaceAll('</strong>','*'),'',
 '#figure(','  image("../figuras/dipolo.svg",','    width: 100%),','  caption: [Líneas de campo de un dipolo eléctrico. $P$ es el punto medio.],',')','',
 '== Mi hipótesis','',original,'','== Comprobación por simetría','',
 'Si ambas cargas están a distancia $r$ del punto $P$, puedo calcular por separado el aporte de cada una.','',
 '$ V(P) = k q/r + k (-q)/r = 0 $'
 ]:['#set page(','  paper: "a4",','  numbering: "1",','  header: [Electrostática],',')','#set text(lang: "es")','#set par(justify: true)','','#include "capitulos/potencial.typ"']
 return `<div class="split"><section><header>${icon('sheet',16)}${state.file?'capitulos/potencial.typ':'main.typ'}${gap}${button(state.file?'main':'chapter',state.file?'Ver main.typ':'Ver capítulo','textAction')}</header>
 <ol>${code.map(line=>`<li><code class="${line.startsWith('=')?'heading':''}">${line.replace(/(#[a-z]+)|("[^"]+")|(\$[^$]+\$)/g,(m,fn,str)=>`<span class="${fn?'fn':str?'str':'number'}">${m}</span>`)||' '}</code></li>`).join('')}</ol></section>
 <section class="proof"><header>${icon('sheet',16)} Vista paginada${gap}<small>1 / 1</small>${tool('minus','Reducir','smaller')}<span>${state.zoom||100} %</span>${tool('plus','Ampliar','bigger')}</header>
 <div class="preview"><article style="width:${(state.zoom||100)*.94}%"><div class="pageHead">Electrostática</div>
 <h1>Campo y potencial</h1><p>${intro}</p>${figure('print')}<h2>Mi hipótesis</h2><p>${original}</p>
 <h2>Comprobación por simetría</h2><p>Si ambas cargas están a distancia <i>r</i> del punto <i>P</i>, puedo calcular por separado el aporte de cada una.</p>
 <div class="math">V(P) = k <span class="fraction"><span>q</span><span>r</span></span> + k <span class="fraction"><span>−q</span><span>r</span></span> = 0</div><small>1</small></article></div></section></div>`
}
function render(){
 const {side,focus,dark}=state,cmp=['compare','restore','conflict'].includes(scene)
 document.body.dataset.theme=dark?'dark':'light'
 const withMentor=mentorScenes.includes(scene)
 const content=cmp?comparePage():scene==='history'?versionPage():scene==='review'?reviewPage():scene==='source'?sourceView():paper()
 const rail=withMentor?mentorPanel():scene==='history'?timeline():scene==='review'?reviewPanel():''
 const hideLibrary=!side||cmp||scene==='review'
 const before=app.dataset.scene===scene?(document.querySelector('.doc')?.scrollTop||0):0
 app.dataset.scene=scene
 app.classList.toggle('expanded',!!state.expanded)
 app.className=`${hideLibrary?'narrow':''} ${rail?'hasRail':''} ${focus?'focus':''} scene-${scene}`
 app.innerHTML=`${header()}<div class="work">
 ${hideLibrary?'':library()}
 <main>${focus?'':toolbar()}<div class="doc" tabindex="0">${content}</div>${status()}</main>
 ${rail}</div>`
 document.querySelector('.doc').scrollTop=before
 if(state.voiceChat||state.typed){const chat=app.querySelector('.scrollChat');if(chat)chat.scrollTop=chat.scrollHeight}
 if(!capture)tour.innerHTML=sceneNav()
 if(state.draft&&app.querySelector('textarea'))app.querySelector('textarea').value=state.draft
 document.title=scenes[state.n][1]+' · U-MindFlow'
}

function step(k){show(scenes[(state.n+k+scenes.length)%scenes.length][0])}
function older(n){
 if(n===9)return clause()+' '+extra()
 return n>=8?original:'Aún no hay hipótesis en esta versión.'
}
function dialogText(title,body,value,action,label){
 modal(title,`<p>${body}</p><textarea aria-label="${title}" maxlength="800">${escapeHtml(value)}</textarea>
 <div class="rowActions">${button('dismiss','Cancelar','lined')}${button(action,label,'primary')}</div>`)
}
function action(key){
 const [cmd,arg]=key.split('-')
 const value=dialog.querySelector('textarea')?.value.trim()
 const {rev,edited,take,mode,reason,customTitle,from,selected,recovered,restoredFrom}=state
 const book={rev,edited,take,reason,customTitle,recovered,restoredFrom}
 const current=scene==='conflict'?{rev:9,edited:manual,customTitle:'Mi propia explicación'}:book
 if(cmd==='go'){
   if(dialog.open&&dialog.classList.contains('gallery'))return show(arg)
   if(arg==='history')return show('history',{...current,selected:rev})
   if(arg==='notebook')return show('notebook',{...current,mode})
   if(arg==='guided'&&scene==='pause')return show('mentor',{mode,voiceChat:state.voiceChat,speech:state.speech})
   if(arg==='pause')return show('pause',{mode,voiceChat:scene==='voice'||state.voiceChat,speech:state.speech})
   if(arg==='mentor'&&scene==='notebook')return show('mentor',{mode})
   if(mentorScenes.includes(arg)&&mentorScenes.includes(scene)&&arg!=='threads')return show(arg,{mode,speech:state.speech,draft:state.draft})
   return show(arg)
 }
 if(cmd==='mode'){
   state.mode=Number(arg);state.modes=false;state.modeChange=true;state.fresh=false
   if(scene==='voice'||state.scope)return show('mentor',{mode:Number(arg),modeChange:true})
 }
 if(cmd==='toggle')state.fold[arg]=!state.fold[arg]
 if(cmd==='version')state.selected=Number(arg)
 if(cmd==='take'){state.take[arg]=!take[arg];if(arg==='0')state.edited=''}
 switch(key){
 case 'prev':return step(-1)
 case 'next':return step(1)
 case 'gallery':return gallery()
 case 'about':return modal(scenes[state.n][1],`<p>${scenes[state.n][2]}</p><p>Usa las flechas ← y → para recorrer las vistas. Con la tecla T cambias el tema. Pulsa G para ver la galería.</p><p>Maquetas independientes con datos de ejemplo. Sin acceso al micrófono, a la red ni a tus cuadernos.</p>`)
 case 'dismiss':return dialog.close()
 case 'theme':
   themeOverride=state.dark=!state.dark
   document.body.dataset.theme=state.dark?'dark':'light'
   if(dialog.classList.contains('gallery')&&dialog.open)gallery()
   if(dialog.open&&dialog.querySelector('[data-do="confirmRestore"]'))dialog.querySelector('[data-do="theme"]').innerHTML=icon(state.dark?'sun':'moon')
   app.querySelector('[data-do="theme"]').outerHTML=tool(state.dark?'sun':'moon',state.dark?'Usar tema claro':'Usar tema oscuro','theme')
   return
 case 'sidebar':
   if(innerWidth<=1120){state.expanded=!state.expanded;state.side=true}
   else state.side=!state.side
   break
 case 'focus':
   if(scene==='pause')return show('notebook')
   if(scene!=='notebook')return show('notebook',{...current,side:false,focus:true})
   state.focus=!state.focus;state.side=!state.focus;break
 case 'main': state.file=0;break
 case 'chapter':state.file=1;break
 case 'smaller':state.zoom=Math.max(50,(state.zoom||100)-10);break
 case 'bigger':state.zoom=Math.min(150,(state.zoom||100)+10);break
 case 'modes':state.modes=!state.modes;break
 case 'newChat':return show('mentor',{mode,fresh:true})
 case 'toChat':return show('mentor',{mode,voiceChat:true,speech:state.speech})
 case 'mute':state.muted=!state.muted;break
 case 'interrupt':state.speaking=!state.speaking;break
 case 'editSpeech':return dialogText('Revisar transcripción','Corrige lo que entendió el mentor.',state.speech||'¿Por qué importa la dirección si las dos cargas tienen el mismo valor absoluto?','speech','Usar corrección')
 case 'speech':
   if(!value)return
   state.speech=value;state.speaking=false;dialog.close();break
 case 'threadOld':return modal('Elegir el origen del potencial',`${user('¿Puedo tomar otro cero?')}${message('<p>¿Qué cantidad de tu cálculo cambiaría si sumaras la misma constante al potencial en todo el espacio?</p>')}<small>Conversación del 28 de diciembre · R7</small>`)
 case 'context':return modal('Contexto de este turno',`<p>Electromagnetismo · Electrostática · R8</p>${selection()}<p>Se incluirían únicamente la pregunta y el fragmento seleccionado. Puedes cancelar antes del envío.</p><small>Ejemplo local · No se transmite información</small>`)
 case 'prepare':{
   const input=app.querySelector('textarea')
   if(!input.value.trim()){input.focus();return notify('Escribe una pregunta de prueba.')}
   state.typed=input.value;state.scope=true;break
 }
 case 'cancelScope':return show('mentor',{draft:state.draft,mode})
 case 'simulate':{
   const cue=state.typed.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
   if(/dejame probar|en silencio|dame tiempo/.test(cue))return show('pause',{mode})
   if(/paso a paso|mas ayuda/.test(cue))return show('guided',{mode})
   if(/una pista/.test(cue))return show('mentor',{mode})
   state.draft='';state.scope=false;notify('Simulación local. No se envió ningún mensaje.');break
 }
 case 'edit':return dialogText('Editar la propuesta','Escribe cómo quieres que quede el párrafo.',clause()+' '+extra(),'replace','Ver resultado')
 case 'replace':
   if(!value)return
   state.edited=value;state.take=[true,false];dialog.close();break
 case 'apply':
   if(!take[0]&&!take[1])return notify('Sin selección. Puedes descartar la propuesta y seguir en R8.')
   if(!take[0])return modal('La explicación contradice la hipótesis',`<p>Has conservado «el campo eléctrico se anula» junto a «los campos se suman». Puedes ajustar tu explicación antes de guardar.</p><div class="rowActions">${button('edit','Editar','lined')}${button('anyway','Mantener ambas en R9','primary')}</div>`)
   return show('history',{...book,rev:9,selected:9})
 case 'anyway':return show('history',{...book,customTitle:'Hipótesis y contraste',rev:9,selected:9})
 case 'discard':show('notebook');return notify('Propuesta descartada. Se conserva R8.')
 case 'return':return show('notebook',current)
 case 'history':return show('history',{...current,selected:rev})
 case 'compare':return show('compare',{...book,from:selected===rev?rev-1:selected})
 case 'restore':
   if(rev===10||state.restoredFrom)return notify('Fin de esta simulación. Elige otra vista para iniciar un nuevo recorrido.')
   state.from=scene==='history'?(selected===rev?rev-1:selected):(from||rev-1)
   return restorePrompt()
 case 'confirmRestore':
   return show('history',{...book,rev:rev+1,selected:rev+1,recovered:older(from||8),restoredFrom:from||8})
 case 'base':return modal('Hipótesis de partida · R8',`<p>${original}</p>`)
 case 'keep':show('notebook',current);return notify('Tu explicación se mantiene en R9.')
 case 'merge':return dialogText('Preparar una nueva redacción',`Sugerencia recibida · ${correction}`,manual,'merged','Ver borrador')
 case 'merged':if(!value)return
   return modal('Borrador de la combinación',`<p>${escapeHtml(value)}</p><small>Vista de ejemplo. Tu R9 permanece intacta.</small><div class="rowActions">${button('keep','Volver a R9','primary')}</div>`)
 case 'search':return modal('Buscar en la biblioteca',`<div class="fakeSearch">${icon('search')}<input data-query="search" aria-label="Buscar" placeholder="Cuadernos y divisiones"></div>${row('book','Electromagnetismo','go-notebook','resultRow')}${row('bookmark','Electrostática · Campo y potencial','go-notebook','resultRow')}${row('sheet','potencial.typ','go-source','resultRow')}`)
 case 'publish':return modal('Publicar',`${row('sheet','Ver la edición de Typst','go-source')}${row('export','Libro en PDF')}${row('folder','Proyecto de fuentes')}`)
 case 'insert':return modal('Insertar en el cuaderno',`${row('image','Figura')}${row('table','Tabla')}${row('code','Código')}${row('typeset','Ecuación','equation')}${row('link','Enlace')}${row('sound','Audio o vídeo')}`)
 case 'styles':return modal('Formato de párrafo',`${row('typeset','Estilo de texto')}${row('align','Alineación y sangría')}${row('list','Viñetas y numeración')}${row('split','Interlineado')}${row('panel','Columnas de la selección')}`)
 case 'equation':return modal('Ecuación centrada','<div class="math">V(P) = kq/r − kq/r = 0</div><small>Ejemplo de composición · Typst</small>')
 case 'new':return modal('Crear',scene==='source'?row('sheet','Archivo')+row('folder','Carpeta'):row('book','Cuaderno')+row('folder','Carpeta')+row('bookmark','División en Electromagnetismo'))
 case 'bold':case 'italic':case 'underline':case 'undo':case 'redo':case 'demo':
   if(dialog.open)dialog.close()
   return notify('Vista ilustrativa. Usa «Todas las vistas» para explorar el recorrido.')
 }
 render()
}
document.addEventListener('click',event=>{
 const target=event.target.closest('[data-do]')
 if(target){action(target.dataset.do);return}
 if(state.modes&&!event.target.closest('.modeMenu')){state.modes=false;render()}
})
document.addEventListener('input',event=>{
 const el=event.target
 if(el.matches('.entry textarea'))state.draft=el.value
 if(el.dataset.query)document.querySelectorAll(el.dataset.query==='threads'?'.thread':'.resultRow').forEach(item=>item.hidden=!item.textContent.toLowerCase().includes(el.value.trim().toLowerCase()))
})
document.addEventListener('keydown',event=>{
 if(event.target.matches('input,textarea')){
   if(event.key==='Enter'&&!event.shiftKey&&event.target.matches('.entry textarea')){event.preventDefault();action('prepare')}
   return
 }
 if(event.ctrlKey||event.metaKey||event.altKey){
  if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();action('search')}
  return
 }
 if(event.key==='Escape'){if(!dialog.open&&state.modes)action('modes');return}
 if(event.key.toLowerCase()==='t')return action('theme')
 if(dialog.open&&!dialog.querySelector('[data-do="confirmRestore"]'))return
 if(event.key==='ArrowLeft')step(-1)
 if(event.key==='ArrowRight')step(1)
 if(event.key.toLowerCase()==='g')gallery()
})
window.addEventListener('hashchange',()=>{dialog.close();start()})
start()
