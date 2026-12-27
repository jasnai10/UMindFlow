# U-MindFlow

## Del diálogo al entendimiento

*Concepción de un cuaderno de estudio en el que una persona puede reunir lo que aprende, revisar cómo lo entiende y ponerlo a prueba.*

Edición 0.3 · Documento de diseño para estudiantes, colaboradores y responsables del desarrollo

<a id="inicio"></a>

Inés, una estudiante universitaria, termina de preparar un informe con ayuda de una herramienta de inteligencia artificial (IA). Antes de entregarlo, su compañero le hace una pregunta sencilla.

> —¿Por qué hemos elegido este procedimiento?  
> —Lo discutí hace unos días. Había una razón para descartar el otro.  
> —¿Recuerdas cuál?  
> —Puedo encontrar la respuesta. Lo que ya no sé es si la razón estaba en esa respuesta o en la corrección que hicimos después.

Inés recuerda el problema. Conserva sus cálculos. Tiene acceso a toda la conversación. El informe contiene el procedimiento definitivo. Aun así, para responder a su compañero necesita reconstruir una parte de su aprendizaje que ninguna de esas piezas conserva por sí sola.

Hay una dificultad todavía más interesante. Supongamos que encuentra la explicación y que, al leerla, todo vuelve a parecerle evidente. Su compañero cambia una condición del problema y le pregunta si seguirían utilizando el mismo procedimiento.

Esta vez, encontrar el mensaje correcto le sirve de poco.

**U-MindFlow (UMF) es una propuesta de aplicación de estudio para situaciones como esta.** Su espacio principal es un cuaderno que el estudiante puede escribir, reorganizar y corregir. En él puede reunir pasajes de distintas conversaciones, clases, libros y apuntes, conservar la razón de sus decisiones y ensayar qué es capaz de explicar o resolver cuando deja de tener la respuesta delante.

La primera dificultad de la estudiante era recuperar una razón. La segunda era decidir si esa razón seguía siendo válida. La distinción entre ambas explica gran parte del diseño.

La propuesta nace de una experiencia universitaria y, en su primera etapa, se dirige a quienes estudian matemáticas, física, computación e ingeniería. En esas materias suele ser posible construir un problema pequeño en el que una condición omitida cambia el resultado de manera comprobable. Este rasgo facilita investigar cómo se forma y se corrige una explicación. U-MindFlow es un proyecto personal en fase de diseño. Los ejemplos que siguen describen lo que se espera poder hacer.

### El recorrido de esta memoria

Conviene comenzar por un problema que el lector pueda resolver por sí mismo. Así podrá juzgar si el cuaderno conserva lo esencial, si una corrección está justificada y si la supuesta prueba de entendimiento realmente demuestra algo. Después ampliaremos la escala, desde una explicación hasta una materia, desde una materia hasta varios años de formación y desde la experiencia de una persona hasta el sistema que tendría que sostenerla.

El recorrido principal puede leerse sin conocimientos de programación. Los ejemplos de telecomunicaciones introducen los términos que necesitan. Los detalles de implementación, las hipótesis de investigación y las pruebas se reúnen en una segunda parte de consulta. Esto permite que un compañero entienda la propuesta antes de tener que evaluar las decisiones técnicas.

| Tramo | Lectura |
|---|---|
| De una conversación a una explicación que se pueda defender | [1. El problema de las buenas respuestas](#c1) · [2. Una página a partir de cuatro intercambios](#c2) · [3. Conservar y entender](#c3) |
| De una página a una formación propia | [4. Construir un índice](#c4) · [5. Relacionar cursos](#c5) · [6. Explicar y disentir](#c6) · [7. Volver a una pregunta meses después](#c7) |
| De la experiencia a una primera aplicación | [8. Conservar el trabajo](#c8) · [9. Reconocer un fracaso](#c9) · [10. Probar una primera versión](#c10) |
| Para desarrollar, evaluar o discutir una decisión concreta | [Cuadernos de consulta](#consulta) |

<a id="c1"></a>

## 1. El problema que aparece después de una buena respuesta

### Una conversación puede mejorar y volverse más difícil de utilizar

Una de las motivaciones de UMF surgió al comparar distintas explicaciones de un mismo asunto. En algunas era posible seguir el razonamiento incluso cuando la materia resultaba desconocida. El autor introducía una dificultad, explicaba por qué aparecía, proporcionaba el concepto necesario y lo utilizaba para dar el siguiente paso. En otras, cada párrafo parecía razonable al leerlo por separado, pero al terminar la lectura era difícil reconstruir el argumento.

La diferencia importaba por una razón práctica. Cuando se aprende algo nuevo, el lector todavía no sabe qué ideas son indispensables, qué detalles puede aplazar ni qué relación falta entre dos apartados. Si la explicación presupone precisamente esa capacidad, le encarga al principiante la parte del trabajo que más ayuda necesita para realizar.

El diálogo con una IA ofrece una oportunidad extraordinaria para corregir ese problema. Es posible detenerse en una frase, formular una objeción o preguntar por un paso que un libro da por supuesto. Sin embargo, cada aclaración añade otro fragmento. Una respuesta posterior puede explicar admirablemente el paso difícil y omitir el ejemplo que daba sentido al conjunto. Otra corrige una premisa, pero conserva más adelante una conclusión que dependía de ella. La persona tiene que decidir qué partes siguen siendo defendibles.

Esto se aprecia con especial claridad en la propia concepción de U-MindFlow.

En una primera exploración se imaginó la aplicación desde el lugar de un universitario. Aparecieron preguntas acerca de sus conocimientos anteriores, sus errores, su curiosidad y las posibilidades que le abriría aprender algo nuevo. También se propuso ahorrar tiempo en la organización de los materiales y ofrecer ayuda para afrontar evaluaciones próximas. Eran respuestas comprensibles a necesidades universitarias reales.

Un estudiante que había aprendido a orientarse en una materia desconocida con la ayuda de un buen índice planteó una objeción. Si la aplicación entrega siempre una estructura terminada, ¿en qué momento aprende el estudiante a estructurar una materia por sí mismo?

Esa pregunta modificó la propuesta. Antes de responder había que distinguir dos trabajos que la expresión «organizar los apuntes» había confundido. Renumerar treinta referencias después de mover un capítulo exige atención. Decidir si la explicación de un fenómeno debe preceder a su formulación matemática exige criterio. Es perfectamente razonable automatizar la numeración y reservar al estudiante la posibilidad de decidir el orden.

La explicación siguiente desarrolló esa distinción. Si se conservara únicamente la última intervención, se perderían preguntas de la primera que seguían siendo valiosas. Si se guardaran ambas una detrás de otra, el lector tendría que descubrir qué recomendación había cambiado y por qué. Pedir un resumen abriría una tercera posibilidad, aunque con un riesgo distinto. La IA podría decidir que una pregunta que el estudiante consideraba esencial era prescindible.

Lo que faltaba era **poder elegir qué conservar de cada etapa y leer el resultado como una sola explicación coherente**.

### Lo que un estudiante tiene derecho a esperar de su cuaderno

Imaginemos ahora a quien estudia sin utilizar ninguna IA. Hace un semestre entendió una demostración en clase. Hoy reconoce cada línea cuando la lee, pero, al enfrentarse a un problema parecido, no se le ocurre empezar por esa demostración. Abre sus apuntes y encuentra la deducción completa. Le falta una anotación que en su momento parecía innecesaria. ¿Qué señal del problema sugería utilizar ese procedimiento?

Otro estudiante tiene la intuición correcta y comete un error de cálculo. Un tercero entrega una solución impecable elaborada en grupo y no sabe defender la decisión que tomó su compañero. Los tres podrían acabar con páginas casi idénticas. Necesitan ayudas diferentes.

Quien va a invertir un semestre en esta herramienta podría expresar así lo que espera de ella.

> Si te muestro lo que intenté y dónde me detuve, ayúdame a reconocer qué parte me falta. Si mi explicación es incorrecta, quiero poder averiguar qué supuesto la hizo fallar. Si encuentro una idea mejor, quiero conservar la anterior el tiempo suficiente para entender la diferencia. Y si dentro de un año vuelvo a enfrentarme con el mismo problema, quiero disponer de algo más útil que la solución de entonces.

Hay dos trabajos relacionados. El primero es producir una explicación a la que valga la pena volver. El segundo es desarrollar el criterio necesario para juzgarla, modificarla y utilizarla por cuenta propia. La aplicación podría facilitar el primero mientras debilita el segundo. Esa posibilidad obliga a examinar por separado el orden que necesita un lector y el recorrido que hizo quien estaba aprendiendo.

### Tres órdenes para un mismo aprendizaje

Una conversación suele seguir el orden en que aparecieron las dudas. Una explicación se organiza para que alguien pueda comprenderla. Una revisión reconstruye por qué se abandonó o modificó una idea. Conviene detenerse en la diferencia.

Imaginemos que una persona descubre al final de una discusión que estaba usando dos significados de «organizar». La aclaración aparece al final de la conversación. En el documento que compartiría con sus compañeros, probablemente la colocaría al comienzo. Dentro del historial, en cambio, interesa conservarla en el momento preciso en que se descubrió, pues explica por qué cambió la recomendación inicial.

| Orden | Pregunta que permite responder | Lugar de la aclaración |
|---|---|---|
| De descubrimiento | ¿Cómo llegamos a distinguir los dos trabajos? | Después de la objeción del estudiante. |
| De exposición | ¿Qué debe comprender primero un lector nuevo? | Antes de recomendar qué automatizar. |
| De revisión | ¿Qué decisión cambió y qué consecuencias tuvo? | Junto a la recomendación anterior y su sustitución. |

Un cuaderno que respeta únicamente la cronología conserva el descubrimiento a costa de la exposición. Un documento que se reescribe cada vez puede ofrecer una exposición excelente y perder la historia. UMF debe permitir que el autor cambie el orden de lectura sin falsear el orden en que ocurrieron las cosas.

### Lo que puede aportar una clase, un libro o una conversación

El mismo problema aparece cuando un profesor corrige en la pizarra una simplificación de la semana anterior, cuando un libro introduce una condición al pie de una demostración o cuando dos integrantes de un grupo encuentran publicaciones que describen configuraciones diferentes. La explicación que el estudiante necesita puede estar distribuida entre una fotografía, un cálculo, una intervención oral y varias páginas de lectura.

El trabajo central consiste en formar una explicación que pueda sostenerse ante preguntas. ¿De dónde procede esta afirmación? ¿Qué tuve que suponer para llegar a ella? ¿Qué parte corregí? ¿Cuál de las dos interpretaciones descarté y por qué? ¿Qué cambiaría si eliminara ese supuesto?

Para precisar qué debería hacer la aplicación, necesitamos observar una situación en la que conservar la última respuesta produzca un error. El siguiente ejemplo es deliberadamente sencillo. Su dificultad reside en decidir qué información corresponde a cada conclusión.

<a id="c2"></a>

## 2. Cuatro intercambios y una sola página de estudio

### El primer cálculo

Inés debe enviar un archivo de 120 megabytes a su grupo de trabajo. Durante una parte del envío su conexión transmite 2 megabytes por segundo y durante otra transmite 6. La unidad MB/s expresa cuántos megabytes se transfieren en un segundo. Para el ejemplo supondremos que las velocidades indicadas corresponden a datos útiles y que en cada tramo permanecen constantes.

Inés consulta una IA. La conversación siguiente es ficticia. Se ha construido para que el lector pueda examinar cada decisión que habría de tomar UMF.

> **Inés.** Durante una transferencia observé 2 MB/s y después 6 MB/s. ¿Cuál fue la velocidad media?
>
> **IA.** La media es 4 MB/s. La forma de comprobar la velocidad media de una transferencia es dividir los datos enviados entre el tiempo empleado.

La respuesta contiene una definición útil y una conclusión todavía injustificada. Antes de continuar, merece la pena intentar identificar la información que falta.

Si la conexión hubiese transmitido durante un segundo a 2 MB/s y durante una hora a 6 MB/s, ¿tendría sentido dar exactamente la misma importancia a ambos valores?

La media de los dos números es 4. La velocidad media del envío depende de cuánto duró cada tramo. La primera oración presupuso una condición que la pregunta no incluía.

### La aclaración que cambia el resultado

> **Inés.** Cambió de velocidad cuando iba por la mitad del archivo. Los primeros 60 MB se enviaron a 2 MB/s y los demás a 6 MB/s.
>
> **IA.** El primer tramo duró 30 segundos y el segundo 10. En total se enviaron 120 MB en 40 segundos. La velocidad media fue de 3 MB/s.

La segunda respuesta resuelve el problema con los datos disponibles hasta ese momento. Sin embargo, Inés todavía quiere entender por qué la media habitual le llevó a otro número. Si dejara en su cuaderno solamente «120 dividido entre 40 es 3», podría resolver este ejercicio y volver a equivocarse en el siguiente.

> **Inés.** Entonces, ¿cuándo habría sido correcto el resultado de 4 MB/s?
>
> **IA.** Si las dos velocidades hubieran durado el mismo tiempo. En 15 segundos a 2 MB/s se transfieren 30 MB. En otros 15 segundos a 6 MB/s se transfieren 90 MB. Son los mismos 120 MB, ahora en 30 segundos.

La tercera respuesta recupera algo de la primera que parecía necesario eliminar. El número 4 vuelve a ser válido al cambiar la condición. Esta distinción es más importante para el aprendizaje que conservar cualquiera de los dos resultados por separado.

### La pregunta para la que hay dos respuestas defendibles

> **Inés.** Hubo también una pausa de 10 segundos durante la que no se transmitió nada. ¿Debo corregir el resultado de 3 MB/s?
>
> **IA.** Si el grupo necesita saber cuánto tardó en recibir el archivo desde que comenzó el envío, transcurrieron 50 segundos y la media fue de 2,4 MB/s. Si se quiere caracterizar únicamente el tiempo de transmisión activa, se mantienen los 3 MB/s. Conviene declarar qué intervalo se midió.

La última respuesta introduce un segundo criterio. La diferencia entre 3 y 4 dependía de qué magnitud se dividía en partes iguales. La diferencia entre 3 y 2,4 depende de qué tiempo se está contando.

Con los cuatro intercambios a la vista resulta fácil recordar el recorrido. Dentro de tres meses Inés querrá encontrar una sola página que le permita reconstruirlo sin volver a leer toda la conversación.

### Lo que Inés debería poder hacer en UMF

Inés selecciona los cuatro intercambios y el apartado de su cuaderno titulado «Velocidad media de una transferencia». También podría comenzar con una página vacía. Su propósito es preparar una explicación que su compañero pueda comprobar.

En lugar de elegir una respuesta ganadora, Inés marca la definición inicial y el ejemplo que no quiere perder. Pide reunir el resto. La aplicación prepara un borrador paralelo. Puede leerlo de principio a fin, señalar una frase dudosa y volver al lugar de la conversación del que procede. También puede escribir su propia transición si dos párrafos correctos dejan un salto en el argumento.

Las decisiones se muestran reunidas en la tabla para poder estudiarlas. En la aplicación, Inés podría detenerse en los pasajes que desea controlar o en las contradicciones que requieren su atención.

| Pasaje de origen | Decisión de Inés | Motivo |
|---|---|---|
| La definición que aparece al final de la primera respuesta. | Conservar y trasladar al principio. | Permite deducir todos los resultados. |
| La afirmación inicial de que la media es 4 MB/s. | Retirar la afirmación general y conservar el valor bajo una condición. | Faltaba saber si ambos tramos duraron lo mismo. |
| Su propia aclaración sobre los primeros 60 MB. | Incorporarla antes del cálculo. | Sin este dato el segundo resultado no está determinado. |
| Los cálculos de la segunda respuesta. | Conservar y mostrar las unidades. | Cualquier compañero podrá comprobarlos. |
| El ejemplo de los dos intervalos de 15 segundos. | Mantenerlo al lado del primer ejemplo. | Aísla la diferencia entre igual tiempo e igual volumen. |
| La pausa de 10 segundos. | Abrir un apartado sobre la finalidad de la medición. | Las dos definiciones del intervalo son útiles en preguntas distintas. |
| Una duda propia sobre lo que realmente mide la aplicación de envío. | Mantenerla abierta. | La conversación no documenta cómo se calculó la cifra que muestra el programa. |

Hay una decisión editorial sutil. La definición debe aparecer al principio aunque Inés solo haya entendido su importancia después de resolver los dos ejemplos. Y hay una decisión de autoría igualmente importante. El dato que resolvió el problema lo aportó ella. Un procedimiento que solo analice las respuestas de la IA perdería una de las premisas.

### La página que queda en el cuaderno

A continuación se reproduce la versión que Inés podría aprobar. La página debe poder entregarse a alguien que no haya leído este capítulo. Las referencias al diálogo se consultan desde el historial y no interrumpen la explicación.

---

#### Velocidad media de una transferencia

Para calcular la velocidad media se divide la cantidad total de datos transferidos entre la duración del intervalo que se quiere estudiar.

$$
\text{Velocidad media}=\frac{\text{datos transferidos}}{\text{tiempo considerado}}.
$$

Conocer dos velocidades sucesivas no basta para calcular la media del envío. También importa cuánto tiempo actuó cada velocidad. El mismo archivo de 120 MB permite comparar dos casos.

**Primera situación. Cada velocidad se utiliza durante la mitad del tiempo.** En 15 segundos a 2 MB/s se envían 30 MB. En otros 15 segundos a 6 MB/s se envían 90 MB. En total se transfieren 120 MB en 30 segundos. La velocidad media es 4 MB/s.

**Segunda situación. Cada velocidad se utiliza para enviar la mitad del archivo.** Los primeros 60 MB tardan 30 segundos a 2 MB/s. Los 60 MB restantes tardan 10 segundos a 6 MB/s. Se transfieren 120 MB en 40 segundos. La velocidad media es 3 MB/s.

El tramo lento ocupa tres cuartas partes del tiempo del segundo envío. Por eso influye más en el resultado. Promediar directamente 2 y 6 atribuiría la misma duración a los dos tramos.

**Efecto de una pausa.** Si el segundo envío incluye una pausa adicional de 10 segundos, la persona que espera el archivo experimenta una velocidad media de 120/50 = 2,4 MB/s. Al estudiar exclusivamente los intervalos de transmisión activa se obtienen 120/40 = 3 MB/s. Es necesario indicar qué intervalo se ha utilizado.

**Regla para otro caso.** Antes de elegir una fórmula, identificar qué cantidad se acumuló y durante qué intervalo se quiere medir. Después reconstruir los totales.

**Cuestión pendiente.** ¿La velocidad que muestra el programa de envío incluye los segundos durante los cuales la transferencia se interrumpe? Para averiguarlo hace falta conocer su método de medición o contrastar su comportamiento.

---

### Lo que hizo posible esta página

El lector ya puede verificar las operaciones sin consultar el diálogo original. Puede identificar por qué dos velocidades iguales a las anteriores producen otro resultado y qué información falta para responder a la última pregunta. La página conserva una duda precisamente porque está bien revisada.

Llamaremos **integración selectiva**, o *merge* cuando se utilice el término técnico, a la operación mediante la cual el usuario reúne aportaciones de distintos momentos en una revisión coherente de su cuaderno. Una revisión es un estado conservado al que se puede volver. Puede abarcar una frase, un apartado o una organización completa.

La integración exige más que seleccionar párrafos. Ha sido necesario trasladar una definición, limitar una afirmación, recuperar una premisa, comparar escenarios y formular una transición que nadie había escrito literalmente. Esa última frase merece especial atención. Si la redacta una IA, Inés debe poder verla como una propuesta nueva. Ningún mensaje anterior debe aparecer como fuente literal de una explicación añadida durante la integración.

Ahora es posible plantear la pregunta que dejó abierta el primer capítulo. **Si Inés acepta una página impecable, ¿qué sabemos sobre su entendimiento?**

<a id="c3"></a>

## 3. La diferencia entre conservar una explicación y entenderla

### Una prueba que el lector puede intentar

Un segundo archivo contiene 120 MB. Durante los primeros 10 segundos la conexión transmite a 2 MB/s. A continuación transmite a 6 MB/s hasta terminar. No hay pausas.

¿Cuál es la velocidad media? ¿Son iguales los tiempos, las cantidades o ninguna de las dos cosas?

Conviene formular primero una predicción. Si se recuerda únicamente que había dos respuestas posibles, 3 y 4, se tenderá a seleccionar una. Pero en los primeros 10 segundos solo se enviaron 20 MB. Quedaron 100 MB, que a 6 MB/s requieren 100/6 segundos. El tiempo total fue de 80/3 segundos. Por tanto,

$$
\bar v=\frac{120}{10+100/6}=4{,}5\ \mathrm{MB/s}.
$$

El resultado supera los 4 MB/s porque ahora el tramo rápido ocupa más tiempo que el lento. La página anterior contiene todo lo necesario para resolver el problema sin incluir de antemano su respuesta.

Supongamos que Inés había predicho 3 MB/s y, al ver su error, explica lo siguiente.

> Elegí la regla para dos mitades del archivo porque vi las mismas velocidades. Esta vez solo se ha fijado cuánto dura el primer tramo. Tengo que calcular cuántos datos quedan antes de decidir cuánto dura el segundo.

Esa explicación registra un cambio que desaparecería si el programa sustituyera el 3 por el 4,5 y guardara únicamente el resultado final.

### El sentido de «entendimiento» en esta propuesta

Una señal de que empezamos a entender algo es que ciertos pasos dejan de parecernos arbitrarios. Podemos reconocer por qué un paso conduce a otro, qué problema resuelve una definición y en qué circunstancias deberíamos cambiar de opinión. Esta experiencia es importante para la persona y difícil de observar desde fuera.

UMF necesita una interpretación operativa más modesta. Para una finalidad concreta, busca oportunidades de observar si una persona puede **reconstruir una razón, relacionarla con otra idea y utilizarla de manera pertinente cuando varían las condiciones**. Explicar, aplicar, predecir, derivar, diseñar, encontrar una excepción y reconocer que faltan datos son formas de aportar evidencia. Ninguna agota por sí sola el significado de entender.

Una demostración matemática, la selección de un modelo físico y la defensa de una decisión de ingeniería requieren criterios distintos. Incluso en el ejemplo de Inés es posible contestar bien una parte y mantener una idea equivocada en otra.

| Observación | Conclusión prudente | Pregunta todavía abierta |
|---|---|---|
| Inés reconoce que 120/40 es 3. | Comprueba un cálculo presentado. | ¿Habría elegido el intervalo correcto? |
| Explica por qué el tramo lento pesa más. | Relaciona duración y contribución a la media en ese caso. | ¿Sabe determinar cuál pesa más cuando cambian las cantidades? |
| Resuelve la variante de 4,5 sin consultar el desarrollo. | Ha adaptado el procedimiento a una distribución diferente del tiempo. | ¿Podría reconocer el mismo principio fuera de una transferencia? |
| Señala que falta conocer la definición utilizada por un programa. | Distingue una conclusión matemática de una pregunta sobre una implementación real. | ¿Sabría diseñar una comprobación adecuada? |

El estudiante puede consultar cada observación. Si el sistema interpreta mal un paso, puede objetar y aportar otra explicación. Si el registro es insuficiente, «todavía no se ha comprobado» es una respuesta informativa.

### Dos estudiantes y un documento idéntico

En un trabajo de grupo, Inés y Bruno conservan exactamente la misma explicación final. Inés reconstruyó los tiempos, se equivocó en una variante y después identificó por qué. Bruno revisó la redacción y todavía no ha intentado el problema.

Su documento compartido no permite diferenciarlos. Tampoco sería legítimo concluir que Bruno entiende menos. Solo se ha observado una actuación de Inés. El programa puede ofrecer a Bruno una situación propia, cuya respuesta quedará en su espacio privado si así lo desea.

Consideremos el caso inverso. Inés rechaza una corrección de la IA porque descubre que supone tiempos iguales. Defiende la objeción con el segundo cálculo. Al terminar, no ha cambiado una palabra del cuaderno. Ha producido, sin embargo, una actuación sumamente informativa.

De aquí se derivan tres registros que la aplicación debe conservar por separado.

1. **El contenido disponible.** Qué explicación existe y qué versión se está consultando.
2. **La actuación de la persona.** Qué intentó, qué produjo, qué condiciones conocía y qué apoyo estuvo disponible.
3. **La interpretación de esa actuación.** Qué conclusión parece razonable, quién la formuló, en qué se basó y dentro de qué límites.

Una respuesta a la pregunta «¿qué ha cambiado desde el mes pasado?» debería poder mostrar cada uno por separado. Recuperar una página anterior no restaura una mente anterior. Volver a evaluar la misma respuesta con un criterio más estricto tampoco demuestra que el alumno haya retrocedido.

### La utilidad de una vacilación

Si Inés dice «ahora no sé si 3 o 2,4 es la respuesta correcta», el sistema podría interpretar la duda como una deficiencia. Podría estar ocurriendo lo contrario. Antes aceptaba una sola cifra. Ahora ha identificado dos objetos de medición y necesita precisar qué experiencia quiere describir.

Una intervención útil sería preguntar «¿quién va a utilizar ese número y para tomar qué decisión?». Si el grupo necesita saber cuándo dispondrá del archivo, la pausa importa. Si se está analizando el rendimiento durante la transmisión activa, puede requerirse la otra medida.

Esto cambia el propósito de la evaluación. Uno de sus resultados más útiles puede ser **descubrir una distinción que la pregunta inicial no permitía ver**.

Hasta aquí hemos estudiado una página. Al ampliar la escala aparece otra capacidad. Inés necesita decidir en qué lugar de la materia situar esa distinción y en qué orden enseñársela a otra persona. El índice de su cuaderno empieza a formar parte de lo que está aprendiendo.

<a id="c4"></a>

## 4. Aprender a construir el índice de una materia

### El problema del principiante

Quien consulta un buen libro recibe dos ayudas a la vez. El texto desarrolla las ideas. El índice propone qué ideas vale la pena distinguir y cómo recorrerlas. Es posible aprovechar la primera durante años sin advertir cuánto trabajo intelectual contiene la segunda.

Pensemos en una persona que apenas conoce un tema y recibe cinco fuentes. Pedirle una organización completa desde el primer día puede exigirle que ya posea el criterio que desea adquirir. Entregarle siempre un índice perfecto puede privarla de la oportunidad de desarrollarlo.

La dificultad tiene una salida gradual. La aplicación puede proporcionar una primera organización y, al mismo tiempo, dejar visible una decisión auténtica que el estudiante está en condiciones de discutir. En la siguiente ocasión podrá asumir una parte mayor de ese trabajo.

### Dos índices defendibles para el mismo material

Inés quiere que una compañera de primer ciclo descubra por qué a veces falla el promedio habitual. Su grupo, en cambio, necesita un protocolo para comparar mediciones de dos programas. Ambos destinatarios utilizan los mismos cálculos.

| Orden | Explicación para una compañera | Procedimiento para el laboratorio |
|---|---|---|
| 1 | El resultado que parece evidente. | Qué cantidad se quiere medir y para qué. |
| 2 | Dos envíos con el mismo archivo y velocidades. | Dónde comienza y termina la medición. |
| 3 | Por qué cambian los tiempos. | Qué datos se registran y con qué unidades. |
| 4 | La regla que permite resolver ambos casos. | Cómo se reconstruyen y contrastan los totales. |
| 5 | Un ejemplo que obliga a revisar la regla aprendida de memoria. | Qué diferencias pueden atribuirse a pausas u otras condiciones. |

El primer índice introduce la definición después del conflicto intuitivo para que el lector perciba su necesidad. El segundo la establece antes de recoger datos porque dos equipos podrían realizar mediciones incomparables. La posición de la definición cambia por una razón que el estudiante puede explicar.

Esta distinción evita un error frecuente al representar conocimiento. Que un tema aparezca antes que otro no demuestra que sea un requisito lógico para estudiarlo. Una aplicación puede presentarse primero para despertar interés y necesitar herramientas que se desarrollarán después. **El orden de lectura, la relación entre las ideas y el camino elegido para aprenderlas pueden diferir.**

### Una forma concreta de enseñar a organizar

Supongamos que Inés pide ayuda para preparar el capítulo. En una modalidad asistida recibe ambos índices con sus motivos. En una modalidad colaborativa elige uno y decide si las pausas pertenecen al mismo apartado que los promedios. En una modalidad de revisión construye primero su índice y solicita objeciones. En modo independiente escribe sin recibir sugerencias hasta que decida solicitarlas.

Estas modalidades se eligen para una tarea. Una persona puede trabajar de forma independiente en cálculo y requerir orientación intensa en redes. No es necesario ascender por una escala ni completar niveles.

En lugar de asignar al índice una calificación numérica, UMF puede proponer cuatro operaciones.

**Eliminar.** Si quitamos la definición del intervalo, ¿puede el lector decidir si debe incluir la pausa?

**Intercambiar.** Si presentamos primero la fórmula más general, ¿qué gana un lector avanzado y qué pierde quien todavía no ha visto el problema?

**Separar.** ¿Conviene tratar «velocidad de transferencia» y «tiempo de espera» como dos asuntos distintos? ¿En qué situación llevarían a decisiones diferentes?

**Cambiar el propósito.** Si se desea diseñar una medición propia, ¿qué apartado falta aunque todos los cálculos anteriores sean correctos?

Una buena herramienta de estructuración debe poder reconocer que dos índices diferentes son válidos y explicar para qué lector funciona mejor cada uno. También debe permitir que el alumno ignore una sugerencia sin verse obligado a defender cada subtítulo. Justificar una distinción importante puede ser formativo. Justificar cincuenta desplazamientos triviales convertiría la reflexión en trabajo administrativo.

### Construir un capítulo a partir de cinco fuentes

Un índice parece más sencillo cuando ya se conocen las respuestas. Para estudiar cómo nace, volvamos al momento en que Inés aún no sabe por qué dos programas muestran una velocidad distinta para el mismo envío. Tiene cinco materiales. Uno es un apunte de clase sobre promedios. Otro, una tabla que ella preparó con los tiempos de transmisión. El tercero es una captura de pantalla. El cuarto es la descripción de un programa. El último es un mensaje de su compañero que recuerda una pausa durante el envío.

Supongamos que ordena el capítulo por procedencia. Primero el apunte, luego la tabla, después la captura, la documentación y el mensaje. Es un inventario útil para localizar los originales. Pero el lector que quiera resolver la discrepancia deberá ir de una fuente a otra para reconstruir el argumento.

Inés ensaya un criterio diferente. Escribe como título de cada apartado una pregunta cuya respuesta el lector necesitará para entender la siguiente.

| Apartado | Material que permite desarrollarlo | Límite de la respuesta |
|---|---|---|
| ¿Qué cantidad queremos comparar? | El apunte permite definir una media. La captura muestra el nombre que el programa da a su medida. | El nombre de una medida puede ser ambiguo. |
| ¿Qué ocurrió durante el envío? | La tabla da los tiempos activos. El mensaje atribuye diez segundos adicionales a una pausa. | El recuerdo del compañero aún necesita corroboración. |
| ¿Qué cifras se deducen bajo cada supuesto? | La definición y la tabla dan 3 MB/s de actividad. Con la pausa descrita se obtienen 2,4 MB/s de espera total. | La coincidencia numérica con una pantalla admite varias causas. |
| ¿Qué calcula efectivamente el programa? | La documentación disponible solo menciona una velocidad media. | No indica cuándo se inicia o se detiene el reloj. |
| ¿Cómo distinguir las alternativas? | Falta diseñar una medición en la que ambas explicaciones hagan predicciones diferentes. | Este apartado sigue sin respuesta. |

En el índice nuevo, un material aparece en más de un lugar y varias fuentes responden juntas a una sola pregunta. El último apartado todavía está vacío. Inés lo conserva porque acaba de identificar con precisión qué necesita averiguar. **Una estructura puede orientar el descubrimiento de algo que todavía no sabemos escribir.**

Hay un riesgo. Un índice convincente puede inducir al estudiante a buscar solo aquello que cabe en sus apartados. Supongamos que un compañero señala que el indicador de la captura se actualiza cada segundo. Tal vez muestre solo lo ocurrido en los últimos segundos. Esa posibilidad obliga a distinguir una media del envío completo de una media calculada sobre un periodo reciente. Ahora hay que modificar el índice. El dato incómodo merece un lugar aunque contradiga la estructura que costó tanto elaborar.

La aplicación ha de permitir que la primera organización sea provisional. Cuando una fuente no encaja, el estudiante puede revisar el lugar de la fuente, el nombre del apartado o la distinción que dio origen a dos capítulos. También puede dejar un material a la vista, sin clasificar, mientras averigua qué efecto tiene sobre el conjunto.

### La pregunta que el índice de un curso no puede resolver

Hasta ahora Inés ha investigado un problema de transmisión de datos. En una práctica de física encuentra un registro de agua que entró en un depósito durante dos intervalos. Por primera vez, la explicación que había preparado para su compañero podría servir en una materia diferente.

¿Debe copiar la página en el otro curso? Si copia todo, llevará consigo detalles del programa de envío que carecen de sentido en física. Si conserva solo la fórmula, perderá la advertencia sobre qué intervalo se ha medido. Necesita poder trasladar una relación entre las ideas sin confundir las circunstancias de cada problema.

El [caso documental del cuaderno C](#sec-c2) lleva esta misma dificultad a un informe universitario de 32 páginas sobre redes móviles. Puede leerse después. De momento basta un depósito para descubrir qué clase de relación merece conservarse.

<a id="c5"></a>

## 5. Una idea puede pertenecer a varios cursos

### De un índice a un mapa

Cuando Inés creó su primer curso, «Redes», apareció un único elemento en el mapa de cursos. No tuvo que registrar un plan de estudios ni dibujar nada. Al entrar en ese elemento, mediante doble clic, teclado o toque, podía recorrer el índice de su cuaderno. El día en que añadió «Física» apareció otro elemento. La simple coexistencia de ambos cursos todavía no aportaba una razón para conectarlos.

La práctica de física proporciona una posible razón. Durante 30 segundos entran 2 litros de agua por segundo en un depósito. Durante los 10 segundos siguientes entran 6 litros por segundo. El volumen que entró fue de 60 litros en cada tramo. En 40 segundos entraron 120 litros. El caudal medio de entrada fue de 3 litros por segundo.

El lector quizá haya reconocido la estructura del envío de 120 MB antes de terminar el cálculo. Inés la describe con una frase que ya no depende de las unidades de ninguno de los dos cursos.

> Para averiguar cuánto entra por unidad de tiempo, necesito la cantidad que atravesó el límite que estoy observando y la duración del intervalo correspondiente.

¿Qué aporta un mapa a quien ya ha descubierto la conexión? Permite regresar desde cualquiera de las dos situaciones a la razón que las une. Si fue la aplicación la que primero detectó el parecido, el estudiante todavía puede examinar esa razón antes de incorporarla a su cuaderno.

En una representación de este tipo, cada elemento visible se denomina *nodo* y cada vínculo representa una relación. Al conjunto se lo denomina *grafo*. El árbol de capítulos sirve para recorrer el orden elegido por un autor. El grafo permite pasar de una idea a otra incluso si fueron estudiadas en lugares muy alejados del índice.

### La conexión debe merecer su lugar

Ahora abrimos un desagüe. Durante los mismos 40 segundos salen 20 litros. El agua almacenada aumenta solo en 100 litros. Una compañera divide 100 entre 40 y obtiene 2,5 litros por segundo. ¿Se equivocó?

Ha calculado correctamente el ritmo medio al que aumentó la reserva. Si alguien le había preguntado por la entrada, el resultado es insuficiente. Para reconstruir los 120 litros que ingresaron a partir del aumento de 100, necesita conocer también los 20 que salieron. Si no se registró la salida y solo se conoce el cambio de nivel, el caudal de entrada queda indeterminado.

El ejemplo revela que la conexión contiene algo más valioso que una semejanza. Ha permitido descubrir una pregunta que Inés no se había formulado en el curso original. Cuando un programa informa de los datos que recibió, ¿cuenta todo lo que llegó o únicamente lo que acabó incorporado al archivo? Una parte podría haberse enviado otra vez. Para responder hay que estudiar cómo se realizó la medición.

La conexión ha cumplido dos funciones. Primero permitió utilizar una idea conocida en una situación nueva. Después hizo visible una limitación de la explicación de partida. Esta segunda dirección es más exigente. Si una aplicación se limita a enlazar palabras parecidas, puede perder precisamente el momento en que estudiar física cambia la forma en que se entiende una red.

Una conexión intelectualmente útil tendría cuatro elementos legibles.

- Los dos fragmentos originales y su contexto.
- La propiedad común que justifica compararlos.
- La condición a partir de la cual la semejanza deja de servir.
- Una pregunta o acción que ahora resulta más fácil formular.

La relación entre cursos se resume en el mapa como «Cantidad acumulada y tiempo de observación». Al abrirla aparecen los dos problemas y la advertencia sobre el desagüe. Si la estudiante descarta la analogía, puede conservar su motivo. Una mala comparación también puede enseñarle algo.

### Varias organizaciones de un mismo trabajo

Inés decide proponer a su grupo un proyecto sobre instrumentos que muestran promedios. Quiere ver su formación por cursos, su trabajo por proyectos y las dudas que investiga por preguntas. Le gustaría encontrar un mapa distinto en cada perspectiva. Mantener tres copias de la explicación haría que cada corrección futura multiplicara su trabajo.

La solución recomendada es separar el contenido de sus ubicaciones. Es el mismo principio que utilizamos cuando un índice temático y una bibliografía remiten a una misma página desde entradas distintas. Una idea puede localizarse por el curso en que se estudió, por el proyecto que la utiliza o por el problema que ayuda a explicar.

| Al abrir… | El estudiante encuentra… | Al entrar, puede… |
|---|---|---|
| Cursos | Redes y Física. | Examinar los apartados que dieron origen a la conexión. |
| Proyectos | Comparación de instrumentos de medición. | Utilizar las referencias a ambos cursos y añadir sus propios supuestos. |
| Preguntas | ¿Qué cuenta el instrumento y durante cuánto tiempo? | Comparar hipótesis y recuperar las situaciones que provocaron la duda. |
| Capacidades | Explicar un mecanismo y diseñar una prueba. | Distinguir qué ha ensayado y qué sigue sin comprobar. |

Hay un límite a la reutilización. Si la definición de un término cambia entre dos disciplinas, puede ser mejor conservar dos explicaciones relacionadas. Por ejemplo, la cantidad que entró en el depósito y la cantidad que quedó dentro coinciden solo bajo ciertos supuestos. Un algoritmo que fusione todo lo que tiene un nombre semejante destruiría contexto precisamente donde promete recuperarlo.

### Un mapa que sigue siendo legible cuando crece

Si dos cursos comparten veinte relaciones posibles, en la vista general basta con un vínculo que pueda abrirse. Después se elige qué interesa inspeccionar, por ejemplo una dependencia matemática o una analogía entre fenómenos. De las veinte relaciones, algunas procederán de referencias escritas por el estudiante, otras serán hipótesis propuestas por IA y varias podrían ser coincidencias superficiales.

La representación se vuelve útil cuando permite acercarse, inspeccionar el fundamento, ocultar ruido y regresar al punto de partida sin perderse. La persona que prefiere una lista debe poder examinar exactamente las mismas razones. La calidad del mapa se juzgará por la relación que ayudó a descubrir y por las asociaciones erróneas que permitió descartar.

### También cambia la manera de organizar el conocimiento

Durante los primeros años puede resultar natural agrupar el trabajo por asignaturas. Al comenzar un proyecto de investigación, la misma persona puede preferir una organización por problemas. Años después quizá descubra que aquellas preguntas comparten un principio y vuelva a reorganizar sus materiales.

Aquí aparece una segunda clase de versión. Ya conservábamos cómo cambiaba una explicación. También interesa conservar **cómo cambió el criterio utilizado para organizar las explicaciones**.

Supongamos que en abril el estudiante tenía apuntes de tres cursos. En diciembre aprende a reconocer un mismo principio en los tres. Hoy puede aplicar su clasificación de diciembre a los apuntes de abril para descubrir una conexión retrospectiva. Si pregunta qué conexiones había reconocido personalmente en abril, la respuesta debe ser diferente. Los materiales ya contenían los elementos de la comparación. La capacidad de relacionarla puede haber aparecido mucho después.

Esta diferencia condensa uno de los propósitos de UMF. La persona puede aprender algo significativo sin añadir una sola página de contenido. Puede empezar a ver una relación que antes no conseguía formular.

Sin embargo, el mapa se vería prácticamente igual si Inés se hubiera limitado a aceptar una sugerencia automática. Para distinguir esas situaciones hay una prueba sencilla. Bruno le pide que le explique por qué sigue siendo posible que hayan entrado 120 litros cuando el volumen almacenado solo aumentó en 100 litros.

<a id="c6"></a>

## 6. Cuando el estudiante tiene que explicar, preguntar o disentir

### El momento en que uno se queda sin palabras

Una persona termina de leer una explicación. El argumento le parece claro y decide enseñárselo a un compañero. Pronuncia las dos primeras frases, intenta justificar la tercera y descubre que sabe qué palabra viene después, pero no qué relación hay entre las dos ideas.

Ese tropiezo es una ocasión de aprendizaje. La duda acaba de adquirir una ubicación precisa. Si el sistema responde inmediatamente con una explicación completa, puede ocultar otra vez el punto en el que la persona necesitaba pensar.

En el caso de la transferencia, una intervención posible sería «¿por qué el tramo lento influye más si en cada tramo se envió la misma cantidad?». En el caso del depósito, «si solo conocieras el cambio de nivel, ¿qué dato adicional necesitarías para reconstruir la entrada?». Ambas preguntas separan reconocer una conclusión de explicar el mecanismo que la sostiene.

### Un diagnóstico debe distinguir explicaciones rivales

Imaginemos que una estudiante divide mal los datos de una transferencia entre el tiempo. Puede haber confundido las unidades, olvidado la pausa, interpretado que las dos velocidades corresponden a intervalos iguales o aplicado correctamente un procedimiento a una pregunta distinta.

No conviene enviarle a estudiar de nuevo todo el capítulo. Una primera pregunta sería «¿qué cantidad mantuviste igual entre los dos tramos?». Otra sería «¿cuándo empieza y cuándo termina el reloj que estás utilizando?». Sus respuestas orientan intervenciones diferentes. También existe la posibilidad de que el enunciado estuviera incompleto y el revisor le estuviera atribuyendo una omisión propia.

Si hace falta revisar un fundamento, la aplicación conserva el punto exacto de regreso. La estudiante puede abrir un ejemplo, recuperar la idea de proporción, resolver una variante breve y volver al paso que dejó en blanco. El valor del desvío se reconoce al regresar al problema que lo motivó.

### Cuánta ayuda recibir

UMF debería permitir que la persona elija si desea un intento independiente, una indicación de dirección, una pregunta, una pista, un ejemplo semejante, una solución parcial o una explicación completa. El estudiante que empieza un dominio desconocido puede pedir directamente una clase introductoria. Obligarle a simular un intento antes de enseñarle el vocabulario necesario produciría datos sin valor.

Cuando cambia el propósito durante una actividad, cambia la interpretación. Si empieza sin ayuda, desarrolla una parte y luego solicita la solución, interesa conservar lo que había logrado antes de consultarla. La intervención puede ser adecuada y al mismo tiempo limitar lo que podemos afirmar sobre el tramo posterior.

El siguiente intercambio muestra una retirada deliberada de ayuda.

> **Estudiante.** Si las dos conexiones enviaron 60 MB, deberían contar lo mismo.
>
> **Tutor.** Si pudieras observar el envío en cuarenta fotografías, una por segundo, ¿en cuántas aparecería cada velocidad?
>
> **Estudiante.** En treinta vería la lenta y en diez la rápida. Entiendo el error. Quiero rehacerlo antes de que me muestres la fórmula.

En ese momento, esperar a que el estudiante rehaga su cálculo es una intervención pedagógica deliberada. Mostrar el desarrollo completo impediría observar la decisión que acaba de tomar.

### Enseñar a públicos diferentes

Al explicarle el problema a un niño, Inés vuelve al depósito. Esta vez dibuja dos grifos que se abren por turnos y deja cerrado el desagüe. A un compañero puede mostrarle los tiempos. A un profesor puede justificar algebraicamente el resultado y discutir qué ocurre si el caudal cambia continuamente.

Estas explicaciones responden a exigencias diferentes. La analogía sirve mientras se conserva la relación entre cantidad acumulada y duración. Si el niño pregunta qué sucede cuando ambos grifos se abren a la vez, surge una condición que el ejemplo original no contemplaba. Los dos tramos eran sucesivos. Que la estudiante reconozca ese límite es una oportunidad de comprobar su entendimiento.

La expresión oral admite correcciones en el momento, repeticiones y vocabulario menos elaborado. El texto permite revisar más veces el orden y la notación. La corrección del mecanismo explicado importa en ambos medios. Si se evalúa claridad oral, debe presentarse separada de la corrección técnica. La seguridad aparente con que se habla no acredita ninguna de las dos.

### Papel, voz y video en el mismo cuaderno

Inés prefiere escribir los cálculos a mano. Puede imprimir una actividad o empezar en una hoja en blanco, resolverla, fotografiarla y elegir qué zona quiere convertir en texto editable. Si un reconocimiento confunde 10 con 70, la corrección restaura lo que ya había escrito. Si el 70 estaba en el papel y ella descubre su error al revisar, se ha producido un cambio distinto.

El resultado digital puede ser idéntico. La historia explica si se corrigió la lectura de la herramienta o el razonamiento. Conservar la hoja original, cuando ella lo desee, evita atribuir una equivocación que nunca cometió.

Algo semejante ocurre con una explicación grabada. Seleccionar el momento en que Inés señala una línea de su hoja debe recuperar la expresión que tenía delante entonces. En una clase de física el video puede registrar un experimento. Para explicar un cálculo puede bastar el audio acompañado por los trazos. La cámara se justifica por la información que aporta y la decisión de quien participa.

### El derecho a contradecir al tutor

Una IA propone cambiar 3 MB/s por 4 MB/s porque interpreta que hubo dos periodos iguales. Inés señala los 60 MB, muestra los tiempos y rechaza el cambio. El sistema tiene que poder conservar esa objeción, identificar la premisa incorrecta de la propuesta y dejar de repetirla hasta que aparezcan datos distintos.

Una persona que enseña también se equivoca. Un compañero puede discrepar con razón o utilizar otra convención. El procedimiento de revisión debe admitir que un desacuerdo termine con una corrección del evaluador, dos interpretaciones compatibles o una cuestión aún sin resolver.

Queda una dificultad de mayor alcance. Los ejemplos anteriores permiten observar algo durante una sesión. La persona que invierte varios años en estudiar necesita saber qué puede recuperar de ese trabajo cuando la materia ya no está reciente.

<a id="c7"></a>

## 7. Lo que una persona espera conservar después de varios ciclos

### Una pregunta que vuelve a ser posible

Al estudiar promedios, Inés dejó pendiente qué significaba la cifra mostrada por su programa de envío. Le faltaban dos cosas. Primero, reconocer que la cantidad recibida podía medirse de más de una manera. Después, saber cómo diseñar una observación que distinguiera explicaciones rivales.

La práctica del depósito le dio la primera idea. Ocho meses después, en un curso de métodos experimentales, aprende a modificar una condición mientras procura mantener comparables las demás. Si decide revisar sus preguntas abiertas, UMF podría recuperar el apartado vacío del índice y mostrarle la siguiente propuesta.

> Querías averiguar si el programa incluye las pausas. En tu última práctica comparaste mediciones cambiando una sola condición. ¿Podrías diseñar dos envíos que solo difieran en la duración de la pausa?

Esta vez Inés puede avanzar. Expresa por escrito dos hipótesis y calcula las predicciones antes de consultar el indicador. Supone un archivo de 120 MB, 40 segundos de transmisión activa, el mismo perfil de velocidades y pausas introducidas por ella. Para aislar el efecto del tiempo, en este ejercicio se mantienen fijos los datos útiles contados.

| Pausa introducida | Si el programa divide entre el tiempo activo | Si divide entre todo el tiempo transcurrido |
|---|---:|---:|
| 0 segundos | 3 MB/s | 3 MB/s |
| 10 segundos | 3 MB/s | 2,4 MB/s |
| 20 segundos | 3 MB/s | 2 MB/s |

La primera fila enseña una lección que no aparecía en la página original. Dos explicaciones distintas pueden producir exactamente la misma predicción. Repetir cien veces el primer envío con condiciones idénticas no permitiría elegir entre ellas. Las otras filas sí ofrecen una manera de distinguirlas.

Bruno señala que un envío real podría cambiar de velocidad al reanudarse. Inés añade al protocolo registrar cada duración efectiva y repetir el cálculo con los valores observados. También anota que la pantalla podría mostrar una media de los últimos segundos. Si los datos no coinciden con ninguna columna, tendrán que revisar las hipótesis. La tabla contiene predicciones ilustrativas. Aún no se ha medido el comportamiento de un programa real.

El primer día, la pregunta era «¿cuál es el promedio?». Ahora pueden formular una mucho más precisa. **¿Qué observación permitiría distinguir dos procedimientos que a veces dan el mismo resultado?** El cambio importa tanto como la respuesta futura.

La sugerencia que permitió retomar el problema aprovecha una pregunta que ya le importaba al estudiante, identifica un recurso adquirido después y ofrece una manera concreta de volver a pensarla. Incluso si la sugerencia fracasa, la persona puede descubrir por qué los dos casos son distintos.

La nueva pregunta permite distinguir una falta de respuesta de una dificultad que todavía no se sabía formular. El sistema debe conservar tanto la formulación original como sus revisiones. Si el estudiante ya no considera interesante la pregunta, puede archivarla sin que se convierta en una deuda. Si descubrió una formulación mejor, puede mantener ambas y explicar qué limitación hizo necesario el cambio.

### Lo que sé, lo que desconozco y lo que elegí dejar pendiente

Una materia puede abrirse en decenas de direcciones. Un estudiante de electromagnetismo interesado en propagación necesita cierta profundidad matemática. Otro que diseña una demostración introductoria necesita una intuición precisa y ejemplos accesibles. Ninguno está obligado a cubrir todas las ramas de la disciplina.

En UMF una parte del mapa puede estar sin explorar porque la persona decidió aplazarla, porque carece de una oportunidad de comprobarla, porque todavía no la ha visto o porque eligió conscientemente otra rama. Es incorrecto representar esas cuatro situaciones con el mismo color de deficiencia.

También hay cosas cuya existencia el estudiante ignora. Una bibliografía, una pregunta de otro curso o una recomendación pueden acercarle a un área desconocida. Toda afirmación de cobertura necesita un límite. «En estas cinco fuentes aparece una técnica que no figura en tu índice» puede comprobarse. «Ya conoces todo lo que necesitas saber» excede lo que el sistema puede establecer.

### Las necesidades de una semana universitaria

La curiosidad convive con plazos, cansancio y obligaciones de grupo. El estudiante puede llegar con quince minutos y una actividad pendiente. La pantalla de retorno debería mostrar dónde se detuvo, qué estaba intentando distinguir y qué paso planeaba dar. Si solo alcanza a registrar una objeción, esa sesión puede haber sido útil.

Cuando queda una evaluación próxima, interesa localizar cuál de varias dificultades afecta más a los problemas que el estudiante quiere poder resolver. Después de la evaluación, una corrección puede ayudar a distinguir entre desconocimiento, una interpretación equivocada, un paso algebraico y un ejercicio al que nunca llegó. Cero puntos en un apartado no identifica por sí solo cuál de esas causas intervino.

La preparación académica merece apoyo. Sin embargo, si el producto ordenara toda la formación según la probabilidad de obtener una nota mañana, desplazaría las preguntas personales, la exploración y la recuperación de fundamentos cuyo valor aparece meses después. Una fecha debe poder limitar una sesión sin convertirse en la medida del aprendizaje.

### Las preguntas de fin de ciclo

Al terminar un periodo de estudio, una persona podría querer saber lo siguiente.

- ¿Qué procedimiento puedo reconstruir ahora sin las pistas que antes necesitaba?
- ¿Qué idea defiendo de otra manera y qué me hizo cambiar de opinión?
- ¿Qué conceptos sigo confundiendo aunque resuelva ejercicios familiares?
- ¿Qué dificultad me encontré en tres cursos distintos y podría tener una causa común?
- ¿Qué pregunta dejé de lado por falta de tiempo y cuál porque me faltaba una herramienta?
- ¿Qué conocimiento antiguo conviene recuperar para el próximo curso?
- ¿Qué proyecto podría intentar ahora que hace seis meses me resultaba inaccesible?

Una respuesta útil a la primera podría poner frente a frente dos intentos, señalar qué ayuda se utilizó en cada uno y advertir que el segundo ejercicio era más fácil. Una respuesta a la tercera puede terminar en una propuesta de comprobación. Una respuesta a la última puede ser una posibilidad todavía incierta. La plataforma no debería presentar las siete respuestas con el mismo grado de seguridad.

### El proyecto compartido y la defensa individual

Cuando varias personas trabajan juntas, cada una puede conocer bien su contribución y apenas comprender las decisiones de las demás. La proximidad de una sustentación es una oportunidad para identificarlo. Un integrante explica una parte del proyecto. Otro intenta reconstruirla. El primero señala la diferencia entre lo explicado y lo entendido. De ese intercambio puede surgir una versión revisada del informe y dos registros personales de aprendizaje diferentes.

Cada uno decide si comparte su explicación, una pregunta o una revisión. Los ensayos, errores y dudas privadas no pasan automáticamente al espacio de grupo. Si el sistema convierte todo intento en una exposición pública, creará un incentivo para ocultar precisamente la confusión que hace posible intervenir.

A largo plazo, las rutas de aprendizaje pueden compartirse con otros estudiantes. Quien recibe una ruta necesita saber desde dónde partió el autor, qué materiales utilizó, qué dificultades tuvo y qué omitió. Puede adaptar el camino sin heredar las competencias de quien lo recorrió.

### Invertir la pregunta de aprendizaje

La consulta habitual parte de un objetivo y busca lo que falta. «Quiero estudiar sistemas inalámbricos. ¿Qué necesito recuperar?». La consulta inversa parte del recorrido ya realizado. «Si junto lo que aprendí de señales, probabilidad y programación, ¿qué podría investigar ahora?».

UMF debe mostrar tanto restricciones como posibilidades. Una respuesta responsable puede ofrecer un primer proyecto viable, un objetivo cercano que necesita un fundamento adicional y una investigación ambiciosa cuya viabilidad todavía se desconoce. La diferencia se justifica mostrando qué observaciones respaldan cada propuesta y dónde sería necesario contrastar una suposición.

Hay una tercera consulta especialmente útil para quienes todavía no han elegido una especialidad.

> Si no sé aún cuál de estos caminos profesionales quiero seguir, ¿qué puedo aprender ahora que mantenga abiertas varias posibilidades que me interesan?

Alguna recomendación podría parecer económicamente eficiente y ser intelectualmente irrelevante para la persona. Por ello se conservan sus preferencias, incluida la posibilidad de elegir un asunto por curiosidad. El mapa ayuda a ver consecuencias. La decisión sigue perteneciendo a quien aprende.

### El límite de un historial académico más rico

Poder reconstruir cómo se aprendió algo puede servir para preparar un portafolio o explicar una decisión profesional. Mostrar una solución, la contribución propia y la revisión de un tercero comunica más que un rótulo aislado. También puede exponer información que la persona nunca habría querido publicar.

El portafolio debe ser una selección deliberada que pueda inspeccionarse antes de compartirla. Distinguir lo declarado por el autor, lo observado por un programa y lo revisado por otra persona. Una colección de actuaciones no se convierte automáticamente en una certificación institucional.

Estas posibilidades dependen de que el cuaderno siga siendo legible dentro de años. Esa necesidad es la razón para pasar de la experiencia del estudiante a las primeras decisiones técnicas.

<a id="c8"></a>

## 8. Cómo conservar el trabajo sin convertir el estudio en administración de archivos

### Un principio derivado de la experiencia

En los ejemplos anteriores, Inés hizo algo aparentemente sencillo. Movió una definición, la utilizó en dos explicaciones y conservó el cálculo original. Para que sus compañeros puedan regresar al fragmento correcto, el sistema tiene que reconocerlo aunque haya cambiado de título, de posición o de número de página.

Un número de página es parecido a la ubicación de un libro en un estante. Indica dónde buscarlo en cierta disposición. Si cambia la distribución, hace falta otra manera de reconocerlo. UMF asignaría una identidad estable a cada elemento que merezca ser citado o revisado. El estudiante no tendría que escribir ni recordar esos identificadores.

A partir de aquí podemos explicar casi toda la estructura interna con cuatro preguntas ordinarias.

- **¿De qué estamos hablando?** La definición de velocidad media.
- **¿Qué decía entonces?** La redacción que se utilizó para un ejercicio anterior.
- **¿Dónde se utiliza?** En el curso, el informe y el proyecto de medición.
- **¿Qué hizo la persona con ella?** Justificó la elección del intervalo en una tarea determinada.

Si se corrige el texto hoy, el informe en preparación puede incorporar la mejora. El trabajo que ya se entregó y el intento de la semana pasada deben poder abrir la versión que tenían entonces. Sin esa distinción se reescribiría el pasado cada vez que alguien mejora el presente.

### Qué significa conservar una versión del entendimiento

Un editor suele poder mostrar que una palabra sustituyó a otra. Aquí interesa además distinguir por qué la persona hizo el cambio y qué pudo hacer después con la nueva explicación. Son preguntas suficientemente diferentes para que un mismo historial tenga que admitir varias lecturas.

| Momento | Cambio que se puede conservar | Qué sería incorrecto deducir |
|---|---|---|
| Inés aprueba la página que distingue dos promedios. | Hay una nueva redacción y constan las decisiones tomadas. | Que sabría deducir los dos resultados sin ayuda. |
| Resuelve una variante y justifica el tiempo elegido. | Hay una respuesta propia vinculada a la tarea y a los apoyos disponibles. | Que pueda aplicar el mismo principio a cualquier fenómeno. |
| Relaciona el depósito con el envío de datos. | Aparece una conexión explicada entre dos situaciones. | Que ya la reconocía al redactar la primera página. |
| Decide organizar por problemas todo lo que antes recorría por cursos. | Cambian los criterios y las rutas de acceso. | Que los textos o su desempeño hayan cambiado al moverlos. |
| Descubre un error en una observación antigua de la IA. | Hay una objeción y un juicio revisado sobre la misma respuesta. | Que haya aprendido aquello justo el día en que se corrigió al evaluador. |

El término **control de versiones** designa aquí la posibilidad de comparar estados del trabajo, reconstruir decisiones y volver a utilizar una versión anterior. Ofrece una forma rigurosa de registrar algunas manifestaciones del entendimiento. La mente del estudiante no está disponible como un archivo que pueda copiarse en dos fechas y compararse directamente.

Se puede dar una respuesta más interesante a «¿cómo entendía esto hace un año?» si la aplicación permite abrir la explicación utilizada entonces, escuchar una defensa grabada, ver qué ejemplo resolvió la persona y localizar qué objeción todavía no se había planteado. Cuando no existe alguna de esas piezas, el vacío debe quedar declarado.

### Integrar diez intervenciones sin volver a empezar

Volvamos al cuaderno de Inés. Durante las semanas siguientes recibe comentarios de otras personas y descubre que un profesor distingue la velocidad del enlace de la cantidad de datos útiles que recibe la aplicación. Tiene diez interacciones nuevas, además de las cuatro iniciales. En la última se ha aclarado qué cantidad se suponía fija. El procedimiento real del programa sigue por comprobarse.

Volver a redactar el capítulo completo entraña un riesgo. La nueva explicación podría cambiar un ejemplo que ya había sido revisado o reintroducir la idea errónea de que todas las medias se calculan igual. La alternativa razonable consiste en comparar lo nuevo con la versión aprobada y localizar dónde produce una diferencia.

Inés selecciona la intervención que considera importante. UMF le muestra que afecta a la definición de «datos transferidos» y al alcance del ejemplo. También identifica que los cálculos siguen siendo válidos bajo la condición original de que las cantidades correspondan a datos útiles. Inés añade una frase aclaratoria y deja intactos los cálculos. El resto de las conversaciones permanece disponible como antecedente, sin ocupar espacio en la explicación principal.

Este ejemplo permite distinguir **aceptar un fragmento**, **incorporar su significado mediante una nueva redacción** y **conservarlo como antecedente sin publicarlo**. En los tres casos el material puede ser importante para la persona. Solo en los dos primeros tiene que modificar la página vigente.

### Una corrección puede romper otra parte del cuaderno

Supongamos ahora, como caso de prueba independiente, que en la primera explicación se había definido mal el intervalo y que la definición se utilizó en cinco secciones, dos informes y un proyecto. ¿Qué debería hacer UMF?

Una posibilidad sería modificar todos los lugares donde apareciera la frase. Sería peligrosa. Un informe podría utilizar la definición en un contexto donde sigue siendo válida. El otro podría citarla precisamente para mostrar sus limitaciones. El proyecto podría contener una cifra que exige repetir el cálculo.

La aplicación debería señalar cada consecuencia posible y explicar por qué. El autor podría decidir que una sección sigue siendo válida, otra necesita revisión y una tercera debe conservarse como referencia histórica. La utilidad del vínculo se demuestra al distinguir estos casos.

También existe un fallo inverso. Si el autor escribió el razonamiento con palabras muy distintas, la herramienta quizá no encuentre una dependencia real. Por ello «no se han encontrado apartados afectados» no equivale a «no hay consecuencias». Debe poder verse qué material fue objeto de la revisión y añadir manualmente una referencia omitida.

### Cómo se revisaría un cambio con consecuencias distintas

Imaginemos que el compañero localiza un registro más preciso del envío y propone revisar la duración de la pausa. La primera cifra era una estimación. El sistema podría presentar una lista breve como la siguiente.

| Lugar donde se usó el dato | Qué representa allí | Decisión adecuada |
|---|---|---|
| Notas de la primera conversación | El dato que Inés creía correcto en ese momento. | Conservar la intervención original y enlazar la rectificación. |
| Informe de trabajo | Una afirmación sobre la duración observada. | Revisar el dato y recalcular la media que lo utiliza. |
| Ejemplo de clase | Una pausa hipotética elegida para mostrar la diferencia entre intervalos. | Mantenerla, aclarando que se trata de un ejemplo. |
| Tabla del proyecto experimental | Una duración propuesta para uno de los ensayos. | Mantener el diseño del ensayo y separar los valores previstos de cualquier medición. |
| Respuesta que dio otro estudiante | Lo que se podía deducir de la información disponible entonces. | Conservar la respuesta original. Ofrecer una variante con el dato nuevo sin penalizar retroactivamente la primera. |

Una búsqueda textual localizaría varios «10 segundos». Para decidir qué hacer con cada coincidencia necesitamos conocer su función. **El mismo dato puede ser recuerdo, medición, supuesto, parámetro de un ensayo o condición de una tarea.** Este es uno de los motivos para que el estudiante pueda intervenir en una integración incluso cuando la aplicación parece haber reconocido todas las cifras.

### Lo que puede automatizarse sin privar al estudiante de criterio

El sistema puede guardar, recuperar, renumerar, mantener referencias internas, mostrar cambios en verde y rojo con símbolos equivalentes, preparar una vista para imprimir y detectar fragmentos semejantes. También puede proponer un orden o una transición. La decisión de si una nueva afirmación está justificada merece un tratamiento distinto.

Sería excesivo exigir al estudiante una explicación formal cada vez que cambia una coma. Conviene guardar con frecuencia y permitir destacar los momentos importantes. «Dejé de tratar estas dos medidas como si fueran la misma» es una razón que puede tener valor meses después. El tiempo exacto que el usuario tardó en escribir cada letra rara vez lo tendrá.

Si la plataforma necesita que una persona mantenga manualmente cientos de conexiones, clasifique cada oración y escriba un informe sobre cada sesión, probablemente acabará reduciendo su disposición a estudiar. El reto es preservar el esfuerzo que desarrolla criterio y eliminar la mayor parte del que solo mantiene el programa.

### El primer diseño de la pantalla

El cuaderno ocupa el centro. A un lado se abre su índice. Al otro pueden consultarse una fuente, una pregunta o una propuesta de revisión. El estudiante elige cuándo necesita una comparación entre versiones. Puede ocultar todos los paneles para escribir. El mapa es una forma de entrar y de explorar conexiones, sin obligación de permanecer en él.

Una acción merece acceso especial. Al seleccionar una afirmación, la persona debería poder pedir «ver de dónde salió». Desde allí podría abrir el fragmento original, reconocer quién modificó su alcance y volver al mismo párrafo sin perder el lugar. Es la operación que vincula la legibilidad de una explicación compacta con la posibilidad de verificarla.

### Lo que debe seguir funcionando dentro de veinte años

Quien entrega a una herramienta una parte importante de su historia intelectual asume un riesgo que va más allá del precio mensual. Un cambio de proveedor, una actualización o la desaparición del servicio podrían dejarle sin acceso a sus propias razones.

La propuesta inicial es una aplicación de escritorio que conserve localmente el cuaderno, su estructura y sus versiones esenciales. La red ampliaría sus capacidades mediante IA, intercambio de materiales y sincronización. Así sería posible continuar escribiendo y recuperar el trabajo aun cuando un servicio externo falle.

Esta elección tiene costes. El equipo deberá comprobar qué sucede si el ordenador se apaga mientras guarda, si se agota el disco, si dos personas modifican una sección o si una versión nueva no consigue abrir un archivo antiguo. Tampoco se debe suponer que todo universitario dispone de un equipo en el que puede instalar programas. Si los usuarios prioritarios trabajan principalmente desde tabletas o equipos institucionales restringidos, la prioridad de los clientes tendrá que revisarse.

El criterio duradero es que la persona pueda conservar, consultar y trasladar lo suyo. La tecnología utilizada para conseguirlo puede cambiar. Hasta aquí hemos examinado qué se perdería si fallase la conservación del trabajo. Conviene invertir la pregunta. Supongamos que el sistema lo conserva todo, encuentra cada referencia y redacta explicaciones excelentes. ¿Podría aun así perjudicar a la persona que estudia?

<a id="c9"></a>

## 9. Las formas en que U-MindFlow podría fracasar

### Producir mejores cuadernos y estudiantes menos autónomos

Este fracaso podría confundirse con un éxito. Los índices serían excelentes, las explicaciones estarían completas, las preguntas parecerían profundas y los estudiantes entregarían mejores trabajos. Sin embargo, ante una materia nueva y sin ayuda, quizá siguieran sin saber por dónde comenzar.

Para examinar esta posibilidad hay que retirar temporalmente la herramienta, ofrecer fuentes nuevas y observar qué hace la persona. ¿Puede distinguir una premisa de una aplicación? ¿Reconoce dos formas posibles de ordenar el material? ¿Sabe qué pregunta plantear cuando dos fuentes discrepan?

Si la mejora desaparece al retirar el índice generado, la utilidad de UMF como ayuda de producción puede seguir siendo real. La afirmación de que enseña a estructurar deberá revisarse.

### Dedicar a la estructura el tiempo que hacía falta para practicar

El hecho de que organizar pueda enseñar no significa que toda organización adicional sea valiosa. Durante cuarenta minutos, Inés podría mejorar un diagrama o intentar reconstruir el argumento sin consultarlo. Una actividad puede desplazar a la otra.

La investigación previa ofrece razones para estudiar ambas posibilidades. Hay resultados favorables a la elaboración activa de mapas conceptuales y otros en los que practicar la recuperación de ideas produjo mejores resultados que una actividad de elaboración de mapas. Son comparaciones diferentes. La cuestión útil para UMF es bajo qué condiciones conviene organizar, recuperar, explicar o aplicar. El anexo de investigación delimita los antecedentes y propone cómo contrastarlos.

La aplicación puede tratar la estructura como una hipótesis suficiente para comenzar. Cuando la organización ya permite afrontar el problema, debería ser fácil dejarla en segundo plano y trabajar.

### Premiar una conducta que imita el aprendizaje

Se propuso reconocer con créditos a quienes intentan resolver una actividad antes de pedir ayuda. Los créditos podrían financiar explicaciones o procesamiento que tiene un coste real. La intención es comprensible. Inés quizá quiera resolver una parte por sí misma, pero exista una razón económica para solicitar de inmediato una respuesta completa en lugar de utilizar varias pistas.

Ahora consideremos tres estudiantes. Una identifica el principio en un minuto. Otro prueba dos caminos y descubre por qué falla el primero. Un tercero reconoce que faltan datos y decide preguntar antes de calcular. Los tres podrían haber tomado buenas decisiones. Premiar minutos, errores o número de intentos favorece conductas distintas de las que se buscaba reconocer.

Premiar la calidad de la justificación introduce un problema adicional. Los estudiantes con mayor formación podrían obtener más acceso a ayuda precisamente cuando los principiantes más la necesitan. El papel también plantea una diferencia de acceso. Quien utiliza voz, teclado o un sistema de asistencia debería poder mostrar una contribución equivalente.

La recomendación es conservar un acceso básico a la ayuda y experimentar primero con reconocimiento sin valor económico. La evidencia de aprendizaje, el reconocimiento de un intento y el saldo para consumir servicios deben permanecer separados. Los modelos numéricos se conservan en un anexo para que se pueda cuestionar su comportamiento antes de convertirlos en reglas reales.

### Convertir las dudas privadas en un historial que da miedo conservar

El cuaderno pierde su utilidad si el estudiante teme que un profesor, una empresa o sus compañeros consulten todos los razonamientos que descartó. La aplicación debe ofrecer lugares para pensar provisionalmente, borrar, compartir una versión determinada y saber qué verá el receptor.

Hay una tensión auténtica entre conservar historia y permitir olvidar. Si el estudiante decide eliminar un material personal, el deseo de obtener una cronología completa no justifica conservarlo indefinidamente. UMF debe explicar qué se elimina, qué vínculos quedarán sin destino y qué consecuencias tiene haber compartido copias externas.

### Tener una explicación demasiado persuasiva para ser cuestionada

Una frase bien escrita puede ocultar una suposición que en una conversación entrecortada era evidente. La propia integración selectiva corre este riesgo. Si se reúnen dos respuestas que parten de experimentos diferentes y se interpone una transición elegante, el lector podría creer que una demuestra la otra.

UMF debe permitir examinar especialmente las frases que conectan ideas. Palabras como «por tanto», «debido a», «equivale a» y «en consecuencia» realizan trabajo lógico. Si una transición introduce una causa, una condición o una conclusión que no estaba sustentada, debe tratarse como una propuesta que requiere justificación. Una explicación convincente y verificable es un objetivo más exigente que un texto fluido.

### No aportar suficiente valor frente a las herramientas que ya existen

Algunos estudiantes pueden resolver gran parte del problema con un libro, un cuaderno, un editor de documentos, una carpeta ordenada y una conversación. Antes de pedirles que migren su trabajo a UMF, hay que comprobar qué mejora para ellos.

Una comparación especialmente exigente sería entregar a otro grupo la misma explicación final con una breve nota que indique por qué se corrigió. Si esa nota basta para recuperar las razones, localizar el error y continuar aprendiendo, una cronología sofisticada aportará poco en ese caso.

El criterio para conservar una función avanzada será la decisión que permite tomar y el esfuerzo que ahorra o justifica. La abundancia de funciones por sí sola no demuestra valor.

Esta última objeción cambia el orden de construcción. Antes de programar todos los recursos que hemos imaginado, conviene buscar una situación en la que alguien pueda decidir si merece la pena volver al cuaderno.

<a id="c10"></a>

## 10. La primera versión que valdría la pena utilizar

### Una prueba con dos lectores

El primer prototipo debería empezar con una página parcialmente correcta y varias aclaraciones dispersas. El estudiante conserva una idea temprana, corrige su alcance y utiliza una intervención posterior para aclarar una duda. El lector ve la página resultante y puede examinar el origen de una afirmación. Después el estudiante responde a una situación nueva y el sistema conserva esa respuesta sin alterar retrospectivamente el trabajo anterior.

Entreguemos la página de Inés a dos personas que desconocen el intercambio original. A una le interesa planificar cuánto esperará el grupo para recibir el archivo. A la otra le interesa comparar cuánto rinde la conexión mientras transmite. Ambas pueden elegir cifras distintas y dar una respuesta correcta. Quien evalúe el prototipo debe escuchar qué intervalo eligió cada una y por qué.

Después se cambia un único dato. El registro revela que la pausa duró veinte segundos. Se pide al autor corregir la página sin alterar los apartados que siguen siendo válidos y a los lectores indicar qué cambiarían en sus decisiones. El tiempo activo sigue siendo de 40 segundos. La espera total pasa a 60. Para el grupo, el promedio pasa de 2,4 a 2 MB/s. Para quien estudia el periodo activo se mantiene en 3 MB/s.

Si ambas personas tienen que volver al diálogo original para resolverlo, la integración está incompleta. Si el programa cambia todas las cifras automáticamente, ha ignorado la diferencia entre los dos usos. Si las dos personas pueden justificar sus decisiones a partir de la página y el autor puede recuperar la razón de la corrección, se habrá demostrado una utilidad editorial concreta. La cuestión educativa sigue abierta y requiere observar lo que hará el autor después ante otro problema.

### El recorrido mínimo

1. Crear una página, introducir una pregunta y aportar varios intercambios, incluido al menos un mensaje de quien estudia que cambie el sentido de las respuestas.
2. Preparar una integración. El estudiante elige conservar, limitar, trasladar y dejar pendiente. Puede corregir la redacción propuesta.
3. Leer de principio a fin el resultado sin abrir el diálogo original. Seleccionar una oración para volver a su fuente y a la decisión que la modificó.
4. Incorporar una nueva aclaración sin rehacer el resto de la página. Rechazar una sugerencia incorrecta mediante una razón propia.
5. Afrontar una variante y conservar el intento, la ayuda utilizada y lo que todavía queda por comprobar.
6. Cerrar y abrir de nuevo el cuaderno. Recuperar la página, la revisión anterior, la duda abierta y el intento. Exportar una copia legible.

Un mapa entre cursos, la importación desde Google Drive, la voz y la IA remota pueden enriquecer el recorrido. Si faltan recursos, se puede demostrar la operación de integración con fragmentos ya seleccionados y reglas sencillas. Lo que debe mantenerse visible es la decisión intelectual del estudiante y la posibilidad de comprobarla.

### Una comprobación para la propia memoria del proyecto

Apliquemos el procedimiento a las conversaciones que originaron este documento. En la primera se consideraba valioso evitar que el estudiante perdiera tiempo organizando materiales. En la segunda se argumentó que aprender a organizar podía ser una finalidad central. Una integración descuidada produciría la proposición «UMF automatiza la organización y enseña a organizar». Falta explicar cómo podrían coexistir ambas cosas.

Una versión que un equipo pueda utilizar para diseñar sería la siguiente.

> Al reorganizar un capítulo, UMF mantiene la numeración y las referencias. Antes de cambiar el orden conceptual presenta al estudiante las alternativas y explica qué consecuencia tendría cada una para su lector. El estudiante puede aceptar, modificar o rechazar la propuesta. Si desea practicar la estructuración, puede elaborar primero su propio índice y solicitar una crítica después. La comprobación posterior consiste en observar si es capaz de justificar y adaptar una organización frente a material desconocido.

Este párrafo conserva la preocupación por el tiempo, incorpora la objeción, establece una conducta del producto y propone una observación que permitiría juzgarla. Sigue abierta la pregunta de qué grado de apoyo conviene a cada principiante. La respuesta final es más breve que el conjunto de intervenciones y, a la vez, contiene una relación que estas no habían formulado por completo.

### El resultado al que aspira el proyecto

La primera señal de utilidad aparecerá cuando una persona pueda regresar a su cuaderno y recuperar un razonamiento que antes se perdía en la conversación. La señal siguiente será que pueda detectar una condición omitida y modificar su explicación sin depender de que otra persona la reescriba por ella.

La prueba más ambiciosa llegará cuando se encuentre con una materia que UMF todavía no ha organizado. Recibe varias fuentes, identifica un problema, construye una primera estructura, descubre que una distinción es inadecuada, la modifica y sabe qué debe comprobar para continuar.

Quizá abra entonces la aplicación para conservar una pregunta propia. Esa pregunta puede ser mucho más interesante que la que la llevó al cuaderno el primer día.

---

<a id="consulta"></a>

## Cuadernos de consulta para el equipo

El recorrido anterior desarrolla la propuesta. Los apartados que siguen permiten examinarla y construirla. Cada cuaderno responde a una necesidad distinta del equipo y se puede consultar de manera independiente. El primero concreta la integración entre múltiples conversaciones. Los siguientes desarrollan la práctica educativa, el diseño técnico y las condiciones de verificación. Las expresiones «debe» y «se requiere» designan condiciones propuestas para una capacidad en su ámbito. Los códigos breves permiten seguir decisiones entre cuadernos. Se puede leer el texto sin memorizarlos. La [guía de lectura de los códigos](#sec-i3) explica sus correspondencias. No afirman que la aplicación ya las satisfaga.

| Cuaderno | Cuándo consultarlo |
|---|---|
| [A. Integración de conversaciones en el cuaderno maestro](#an-a) | Resolver correcciones parciales y combinar mensajes sin perder las razones. |
| [B. Necesidades del estudiante y situaciones de uso](#an-b) | Reconocer necesidades en diferentes momentos de la vida universitaria. |
| [C. Estudio de una materia, diagnóstico y demostración](#an-c) | Comprobar qué puede inferirse de una explicación, un cálculo o una grabación. |
| [D. Identidad, organización e historial de los contenidos](#an-d) | Relacionar el contenido, sus versiones y sus distintas ubicaciones. |
| [E. Decisiones de arquitectura y operación](#an-e) | Decidir qué se ejecuta localmente y cómo recuperarse de un fallo. |
| [F. Ayuda, esfuerzo y coste de los servicios](#an-f) | Estudiar si premiar ciertos intentos introduce conductas indeseadas. |
| [G. Construcción de una primera aplicación y evolución del proyecto](#an-g) | Organizar el desarrollo en decisiones e incrementos comprobables. |
| [H. Cómo averiguar si el cuaderno ayuda a aprender](#an-h) | Separar legibilidad, uso voluntario, aprendizaje y transferencia. |
| [I. Guía de continuidad del proyecto](#an-i) | Preparar un encargo, resolver una discrepancia o recuperar una razón. |

<a id="an-a"></a>

## A. Integración de conversaciones en el cuaderno maestro

La integración empieza cuando la explicación actual sigue siendo útil y la última conversación corrige solo una parte. Este cuaderno especifica una operación que puede implementarse primero de manera manual y después recibir asistencia de IA. Se toma como referencia la página del [capítulo 2](#c2).

[Todos los cuadernos](#consulta) · [Guardar, resumir e integrar](#sec-a1) · [Selección](#sec-a2) · [Procedimiento](#sec-a3) · [Vista previa](#sec-a4) · [Varios turnos](#sec-a5) · [Registro](#sec-a6) · [Conflictos](#sec-a7) · [Pruebas](#sec-a8)

<a id="sec-a1"></a>

### A.1. Tres acciones con propósitos diferentes

**Guardar** permite volver a una intervención tal como se produjo. **Resumir** permite reducirla conforme a un criterio de relevancia. **Integrar** exige decidir cómo cambia una explicación que ya existe, qué conserva, qué combina y qué excluye. Se puede resumir antes de integrar, pero la existencia de un resumen no prueba que se hayan preservado todas las condiciones de un argumento.

Una integración puede ser legítimamente más extensa que la revisión anterior. Sería necesario, por ejemplo, si se descubriera que dos casos se habían tratado como uno. «Compacta» significa aquí que una idea no ocupa repetidamente el cuerpo del cuaderno por el simple hecho de haber sido discutida muchas veces. No significa reducir hasta el punto de borrar la objeción que permite comprenderla.

<a id="sec-a2"></a>

### A.2. Unidad de selección y relaciones que no deben romperse

El usuario puede seleccionar una frase, una intervención completa, varios mensajes no consecutivos, un cálculo en papel, una región de una página o una secuencia oral. Una selección de texto no siempre constituye una idea autónoma. La frase «por tanto, se conserva el resultado» necesita un antecedente, un resultado identificado y una condición.

Al preparar la integración, identificar si una selección contiene o necesita alguno de estos elementos.

| Elemento | Pregunta de control | Ejemplo de problema si se pierde |
|---|---|---|
| Pregunta que motivó el fragmento | ¿A qué intenta responder? | Se conserva una respuesta correcta para otra pregunta. |
| Definición | ¿Qué significa la palabra o variable en ese punto? | Se confunde velocidad del enlace con datos útiles recibidos. |
| Condición | ¿Qué se ha supuesto constante o conocido? | Se elimina la condición de tiempos iguales. |
| Fundamento | ¿Qué hecho o argumento permite el paso? | La fórmula aparece sin explicación. |
| Resultado | ¿Qué se concluye y con qué unidades? | Se conserva una magnitud sin intervalo. |
| Caso límite | ¿Cuándo fallaría la afirmación? | Una regla condicional parece universal. |
| Objeción | ¿Qué parte se puso en duda? | El alumno vuelve a cometer un error que ya había detectado. |
| Incertidumbre | ¿Qué sigue sin saber el autor? | Una transición elegante encubre la falta de observación. |

La herramienta señala una dependencia faltante y ofrece recuperar el fragmento que la contiene. El usuario puede mantener la selección como cita incompleta, formular la premisa con sus palabras, marcar el asunto pendiente o excluir el resultado. No autorizar a la IA a completar una premisa ausente sin identificar su contribución.

<a id="sec-a3"></a>

### A.3. Flujo de trabajo para dos o más intercambios

**Paso 1. Elegir destino y alcance.** El destino puede ser un párrafo, una sección, una organización completa o una rama alternativa. Antes de preparar cambios, fijar el estado actual. El usuario puede proteger pasajes que desea conservar literalmente. Si una corrección afecta a uno de esos pasajes, mostrar el conflicto en lugar de modificarlo.

**Paso 2. Reunir aportaciones.** Mostrar el origen de cada selección, con su autor, conversación, turno o localizador y fecha disponible. Dejar seleccionar mensajes del estudiante, de la IA y de otras personas con permiso. Proporcionar contexto anterior y posterior sin obligar a importar toda la conversación.

**Paso 3. Reconocer la función del cambio.** Ofrecer una agrupación tentativa por afirmación o pregunta. Dos pasajes parecidos pueden realizar funciones distintas. «¿Son iguales los tiempos?» es una pregunta que corrige el enfoque, aunque no contenga ninguna afirmación nueva. Conservarla puede tener más valor que conservar un tercer cálculo idéntico.

**Paso 4. Permitir decisiones locales.** Mantener, reemplazar, añadir, condensar, mover, dividir por casos, combinar, citar, conservar como alternativa, dejar pendiente o excluir de esta edición. La interfaz debe separar «no lo quiero aquí» de «esta afirmación es falsa» y de «quiero borrar el original».

**Paso 5. Construir el orden de exposición.** La IA puede proponer un texto que introduzca términos antes de utilizarlos, elimine repeticiones y acerque una objeción al punto que modifica. Si la transición incorpora una inferencia nueva, mostrarla como tal. La persona puede reescribirla sin alterar los fragmentos históricos.

**Paso 6. Revisar tanto lo añadido como lo perdido.** Ofrecer lectura continua, comparación con la revisión vigente, lista de materiales que quedaron fuera y mapa de procedencia por párrafo. Una frase eliminada por redundancia debe poder localizarse. Un pasaje que el usuario señaló como indispensable exige una explicación si desaparece de la propuesta.

**Paso 7. Resolver conflictos.** Separar contradicción real, cambio de hipótesis, sustitución de una cifra, convención de notación, modificación de finalidad y desacuerdo sobre la evidencia. Conservar varias alternativas cuando la información no permita elegir. Un resultado puede quedar en borrador sin estorbar la lectura del resto.

**Paso 8. Confirmar la revisión.** Volver a comprobar la base porque el cuaderno puede haber cambiado. Guardar únicamente las decisiones aprobadas. Registrar procedencia, transiciones nuevas, motivo voluntario y cuestiones pendientes. Si no cambia el contenido, una objeción puede quedar como observación independiente.

**Paso 9. Reabrir el razonamiento.** Examinar qué referencias podrían necesitar revisión y ofrecer una actividad de contraste solo si corresponde al propósito. La confirmación del cambio no modifica por sí sola el registro de capacidad.

<a id="sec-a4"></a>

### A.4. Cómo se vería una revisión antes de aceptarla

**Destino** · Apartado «Velocidad media», revisión 2.  
**Encargo** · Incorporar la pausa sin perder la explicación anterior.  
**Protección solicitada** · Mantener el ejemplo de los tiempos iguales.

| Operación propuesta | Antes | Después | Procedencia y control |
|---|---|---|---|
| Precisar | «El envío duró 40 s». | «La transmisión activa ocupó 40 s». | Cálculo de los dos tramos de 60 MB y aclaración sobre la pausa. Comprobar qué intervalo describe. |
| Incorporar | No se distinguía el tiempo de espera. | «Desde el inicio hasta la entrega transcurrieron 50 s». | Los 40 s anteriores y los 10 s aportados por Inés. |
| Conectar | Las cifras aparecen en pasajes separados. | «La elección del intervalo depende de lo que se quiera medir». | Síntesis nueva para revisión humana. |
| Conservar | Ejemplo de 15 s por tramo. | Sin cambios. | Condición protegida. |
| Retener fuera del cuerpo | Suposición inicial de 4 MB/s para todo caso. | Entrada en el historial de errores. | Útil para comprender el cambio, inadecuada como regla vigente. |
| Dejar abierto | Medición interna del programa. | Pregunta vinculada al apartado. | No hay fuente técnica que la resuelva. |

Si el estudiante acepta la primera fila y rechaza la segunda por una duda sobre el momento de inicio, la tercera debe volver a comprobarse. La selección parcial no equivale a aplicar líneas independientes de una lista. La explicación resultante ha de conservar coherencia bajo las decisiones efectivas.

<a id="sec-a5"></a>

### A.5. La dificultad particular de reunir más de dos respuestas

La situación más difícil no siempre contiene un error factual. Puede ocurrir que una respuesta resuelva una objeción, pero al hacerlo deje fuera una idea importante que la persona ya había dado por adquirida. Consideremos esta secuencia, independiente de los números del capítulo 2.

| Intervención | Aporte que interesa | Pérdida que causaría conservar solo este paso |
|---|---|---|
| Primer borrador de un capítulo sobre medición | Una explicación intuitiva, un ejemplo con pausas y una advertencia sobre las unidades. | Omite cómo decidir si la pausa se cuenta. |
| Aclaración de la autora | El público está planificando una entrega y quiere saber la espera completa. | La intención por sí sola no enseña a efectuar el cálculo. |
| Segunda respuesta | Incorpora la espera, explica la razón y propone una fórmula. | Desaparecen el ejemplo y la advertencia inicial. |
| Revisión de un compañero | Advierte que el indicador podría usar solo un intervalo reciente. | Cuestiona la medición del programa, pero no invalida el cálculo de la espera. |
| Tercera respuesta | Propone comparar ensayos con pausas diferentes. | Sustituye casi todo el capítulo por un diseño experimental. |

La autora quiere publicar una introducción de lectura breve y conservar la propuesta experimental para su proyecto. Marca el ejemplo y la advertencia inicial, acepta la frase que precisa el público, encarga una transición y desplaza el procedimiento de ensayo a otra sección. El resultado podría ser el siguiente.

> Para que el grupo pueda planificar la entrega, interesa cuánto transcurre desde el inicio del envío hasta la recepción del archivo. Si enviar 120 MB requiere 40 segundos de transmisión y 10 de pausa, la espera total es de 50 segundos. En ese intervalo se entregan, en promedio, 2,4 megabytes por segundo. Conviene comprobar las unidades antes de comparar este valor con otra cifra. También necesitamos averiguar durante qué intervalo calcula su media el programa. El apartado de pruebas describe cómo estudiarlo.

La advertencia sobre unidades sobrevive a tres revisiones sin necesidad de aparecer en todas las respuestas intermedias. La discusión metodológica permanece a un paso de distancia. La frase que conecta la finalidad del grupo con la inclusión de la pausa es nueva. La redactó alguien al integrar. La aplicación debe permitir identificarla como tal, incluso cuando cada término individual procede de una fuente conocida.

#### Qué ocurre si se altera el orden de la integración

Supongamos tres afirmaciones sucesivas. La primera solo resulta válida para tiempos iguales. La segunda corrige una cifra en el caso de cantidades iguales. La tercera introduce la pausa. Integrar primero las dos últimas y recortar la primera podría dejar una frase que ya no explique de dónde surgió el 4. Integrar primero la primera y la tercera puede hacer parecer que la pausa pertenece al ejemplo de tiempos iguales.

El orden en que el usuario selecciona los mensajes no debe confundirse con su orden cronológico ni determinar por sí solo qué afirmación prevalece. Para un lote de varias aportaciones conviene preparar una vista de conjunto, identificar qué pregunta modifica cada una y revisar todas las condiciones antes de producir la nueva prosa. Si ya existe una integración anterior, permitir llegar desde su resultado hasta los fragmentos originales. Evitar depender únicamente del resumen del resumen.

La operación tampoco es una votación. Si una hipótesis equivocada se repite cinco veces y una única aclaración del estudiante la corrige, el número de repeticiones no debería imponerse. La intervención más reciente tampoco goza de prioridad absoluta. Hay que comprobar su alcance y su fundamento.

**Criterio de proporcionalidad.** Una corrección ortográfica puede resolverse en una acción. Un cambio de definición que afecta a varias conclusiones justifica revisar relaciones. Una contradicción no resuelta debe quedar visible. Pedir al estudiante clasificar cada oración convertiría la solución en una carga nueva.

<a id="sec-a6"></a>

### A.6. Qué guardar para volver a una decisión

Una integración confirmada conserva el destino y su revisión de base, el conjunto de fuentes seleccionadas, las decisiones tomadas y la revisión resultante. Una afirmación integrada puede apoyarse en más de un fragmento. Un mismo fragmento puede justificar varias afirmaciones.

El siguiente registro se puede leer sin conocer su formato, llamado JSON. Cada línea asocia un campo con un valor. Para este ejemplo, U identifica una intervención de la usuaria y A la del asistente. El contenido que interesa es la relación entre varios aportes y una sola frase.

Ejemplo de registro reducido para la frase «La transmisión activa ocupó 40 segundos». Las etiquetas son ilustrativas y no constituyen un esquema de almacenamiento aprobado.

```json
{
  "revision_base": "R2",
  "revision_resultante": "R3",
  "destino": "intervalos/tiempo-activo",
  "redaccion": "La transmisión activa ocupó 40 segundos.",
  "aportes": [
    {"turno": "U2", "autor": "estudiante", "funcion": "volumen de cada tramo"},
    {"turno": "A2", "autor": "asistente", "funcion": "cálculo de las duraciones"},
    {"turno": "U4", "autor": "estudiante", "funcion": "existencia de una pausa"}
  ],
  "tipo_de_cambio": "precisión del intervalo",
  "decision_editorial": "aceptada con modificación",
  "cuestion_abierta": "Cómo define el programa su propia medición",
  "nuevas_evidencias_de_desempeno": []
}
```

Se ha registrado una decisión editorial. Si el estudiante además justificó la cifra por su cuenta, esa actuación referirá al cálculo correspondiente y se registrará por separado. El caso sigue siendo válido aunque no haya ocurrido tal actuación.

<a id="sec-a7"></a>

### A.7. Cómo resolver una edición concurrente

Mientras se prepara la integración sobre R2, Inés modifica el apartado y guarda R3. La propuesta pendiente debe conservar su base R2. El sistema dispone entonces de tres textos diferentes. Se trata de la base, la versión actual y la propuesta elaborada sobre la base. Puede comparar los tres para identificar qué cambió por cada vía.

Si la intervención remota solo corrige una errata en otro apartado y el contexto relevante no cambió, basta con presentar la diferencia ajustada. Si Inés redefinió el intervalo, incluso una frase situada tres párrafos más tarde puede haber perdido validez. Marcar el conflicto conceptual. Si existen dudas, mantener ambas alternativas y pedir una decisión. Un resultado tardío nunca debe recuperar silenciosamente una versión descartada.

<a id="sec-a8"></a>

### A.8. Criterios de aceptación específicos de la integración

| Caso | Preparación | Resultado exigido |
|---|---|---|
| U01 | Dos respuestas donde la segunda omite una explicación marcada como esencial. | La parte protegida se conserva o se presenta el conflicto antes de confirmar. |
| U02 | Una premisa aparece solo en el mensaje del estudiante. | Queda vinculada a quien la aporta. |
| U03 | Tres resultados numéricos correctos bajo condiciones diferentes. | Se conservan condiciones y finalidad de cada medición. |
| U04 | Dos fuentes incompatibles sin evidencia para preferir una. | Se conserva el desacuerdo sin afirmar una síntesis ficticia. |
| U05 | Se retira durante la revisión una premisa que sustenta otro cambio aceptado. | Se vuelve a examinar la conclusión dependiente. |
| U06 | La IA redacta un enlace causal ausente de las intervenciones. | La inferencia nueva es visible y se puede rechazar. |
| U07 | El autor introduce una edición mientras el modelo genera una propuesta. | Se respeta la edición posterior y se concilian las diferencias. |
| U08 | Se procesa dos veces el mismo lote. | No se duplican pasajes, revisiones confirmadas por la misma operación ni cobros. |
| U09 | Una de diez intervenciones corrige un único símbolo. | Se puede corregir el símbolo sin reformular apartados sin relación. |
| U10 | El estudiante excluye un fragmento de la página actual. | Puede recuperarlo salvo que haya pedido borrarlo explícitamente. |
| U11 | Una persona nueva recibe solo la página final. | Puede explicar las condiciones de los resultados y reconocer la duda abierta sin leer el chat. |
| U12 | Se abre una afirmación procedente de una integración anterior. | Se puede volver a los materiales originales autorizados y distinguir las síntesis intermedias. |
| U13 | El estudiante demuestra que el cambio de la IA era erróneo. | Puede registrarse la actuación aunque el documento permanezca intacto. |
| U14 | Una fuente privada se retira antes de compartir la síntesis. | Se advierte qué texto derivado puede revelar material privado y qué referencias quedan inaccesibles. |
| U15 | Cambia el orden de selección de mensajes, manteniendo cronología y alcance. | Ninguna afirmación adquiere prioridad solo por haberse seleccionado al final. |

El caso U11 requiere lectores reales. Un validador automático puede localizar términos ausentes o enlaces rotos, pero no establecer por sí mismo si una persona nueva entiende el argumento. El capítulo 2 se escribió para permitir que el equipo haga esa prueba sin exponer materiales privados.

<a id="an-b"></a>

## B. Necesidades del estudiante y situaciones de uso

Las situaciones siguientes permiten preguntar a estudiantes reales si la propuesta se parece a su experiencia. Las expresiones en primera persona conservan la perspectiva que originó el proyecto. Son hipótesis de diseño, no entrevistas realizadas. Para cada pregunta interesa conocer la última ocasión en que se presentó y la alternativa que la persona utilizó.

[Todos los cuadernos](#consulta) · [Preguntas](#sec-b1) · [Alternativas](#sec-b2) · [Sesión](#sec-b3) · [Inicio guiado](#sec-b4) · [Exploración](#sec-b5) · [Continuidad](#sec-b6) · [Colaboración](#sec-b7) · [Otras posibilidades](#sec-b8)

<a id="sec-b1"></a>

### B.1. Preguntas que dieron origen al proyecto

#### Cuando la persona intenta reconocer lo que sabe

- ¿Qué sabes realmente?
- ¿Qué tan bien lo sabes?
- ¿Qué conocimientos has perdido?
- ¿Qué conocimientos anteriores necesitas recuperar?
- ¿Qué puedes hacer con lo que sabes?
- ¿Qué relaciones existen entre todos los cursos que has llevado?
- ¿Qué tan preparado estás para realizar una investigación?
- ¿Qué te separa de convertirte en un buen profesional?
- ¿Qué podrías aprender ahora que antes te resultaba inaccesible?
- ¿Qué cosas crees entender, pero en realidad entiendes incorrectamente?

Estas preguntas expresan una aspiración. Ante «¿qué conocimientos has perdido?», empezar por buscar qué actuación anterior desea recuperar la persona. Si no existe una observación posterior comparable, ofrecer una comprobación. El historial puede localizar la última ocasión en que se utilizó algo. El tiempo transcurrido por sí solo no establece una pérdida.

#### Cuando decide qué merece un capítulo

- ¿Por qué existe esta sección?
- ¿Por qué está ubicada aquí?
- ¿Qué perdería si la eliminara?
- ¿Por qué estos dos conceptos están separados?
- ¿Por qué este capítulo aparece antes que aquel?
- ¿Existe otra manera de organizar el mismo contenido?
- ¿Qué fuentes justifican esta estructura?
- ¿Qué partes responden a convenciones y cuáles a dependencias necesarias?

Pedir al estudiante que elija una sola pregunta y la aplique a una decisión real. Si dos apartados se pueden intercambiar, quizá haya una preferencia de exposición. Si al intercambiarlos el segundo utiliza una definición todavía desconocida, quizá haya una dependencia que el autor debe resolver.

#### Cuando dos asignaturas empiezan a comunicarse

- ¿Dónde más aparece esta estructura matemática?
- ¿Qué fenómenos diferentes comparten este principio?
- ¿Qué concepto de otro curso podría ayudarme a entender esto?
- ¿Qué conocimientos aparentemente independientes podría combinar?
- ¿Por qué dos profesores utilizan formulaciones diferentes?
- ¿En qué condiciones estas dos explicaciones son compatibles?
- ¿Qué analogías son útiles y dónde dejan de funcionar?

Pedir un caso donde la analogía funcione y otro donde haga una predicción equivocada. Una relación que resiste esta comparación puede conservarse con su alcance. Una que fracasa puede quedar como advertencia.

#### Cuando cambia su manera de ordenar lo aprendido

- ¿Cómo organizaba este dominio cuando empecé?
- ¿Qué conceptos consideraba entonces independientes y ahora relaciono?
- ¿Qué categorías creé posteriormente?
- ¿Qué clasificaciones dejé de utilizar?
- ¿Qué diferencias existen entre la estructura que propuso inicialmente la IA y la que construí después?
- ¿Qué ocurriría si aplicara mi estructura actual a mis conocimientos de primer ciclo?

Distinguir una reconstrucción de lo que se sabía entonces de una relectura del pasado con las categorías de hoy. Las dos consultas son legítimas. La segunda introduce información que todavía no estaba disponible en la primera fecha.

#### Cuando llega el momento de decidir qué estudiar después

- ¿Qué debería estudiar durante mis vacaciones?
- ¿Qué cursos comparten fundamentos?
- ¿Qué conocimientos me conviene recuperar primero?
- ¿Qué carga de aprendizaje adicional podrían implicar mis cursos?
- ¿Qué asignaturas se alinean mejor con mis objetivos?
- ¿Cómo aprovechar los próximos tres meses?

Ante una elección real, pedir que se comparen dos caminos, los conocimientos que exigen y las posibilidades que abren. Una recomendación debe admitir que la preferencia por una pregunta sea suficiente razón para elegir un camino más largo.

<a id="sec-b2"></a>

### B.2. De una necesidad expresada a una decisión de diseño

Un estudiante que ya organiza bien su trabajo puede considerar innecesaria toda la propuesta. Para entender qué le serviría, conviene empezar por la herramienta que ya utiliza y pedirle que muestre cuándo dejó de ser suficiente.

| Flujo alternativo | Qué resuelve bien | Qué tendría que aportar UMF para justificar el cambio |
|---|---|---|
| Libro, índice y cuaderno de papel | Secuencia editorial, concentración, dibujo y memoria espacial. | Recuperar el razonamiento original y conectar revisiones sin obligar a abandonar el papel. |
| Editor científico con historial | Producción de calidad, revisión y control de cambios. | Relacionar un cambio con la pregunta que lo provocó y una comprobación posterior. |
| Conversación con IA y carpeta de fuentes | Explicación contextual inmediata y síntesis. | Recuperar decisiones concretas meses después con procedencia, incertidumbre y acceso independiente del chat. |
| Gestor personal de notas y enlaces | Navegación y relaciones construidas por la persona. | Justificar enlaces candidatos, reconocer límites y asociarles actuaciones específicas. |
| Curso con ejercicios y rúbricas | Objetivos explícitos y evaluación coherente con un programa. | Conservar continuidad entre cursos y permitir al estudiante cambiar el criterio de organización. |
| Tutoría o grupo de estudio | Interlocución, juicio situado y objeciones. | Preparar la conversación y conservar el desacuerdo útil. Reconocer cuándo conviene acudir a una persona. |

**Criterio de descarte.** Si reabrir una versión comentada en un editor convencional permite tomar la misma decisión con menos esfuerzo, UMF no ha justificado una nueva representación para ese caso. Probar primero la versión sencilla. La arquitectura debe permitir retirar una función sin comprometer lo que la persona ya produjo.

Las siguientes voces son escenarios compuestos para diseñar y probar, no testimonios recogidos de usuarios.

| Situación | Lo que diría | Respuesta de UMF | Motivo probable de abandono |
|---|---|---|---|
| Principiante | «Tengo cinco fuentes y no sé qué es importante». | Un índice comentado, alternativas y una primera pregunta manejable. | Recibir un mapa de cientos de nodos desconocidos. |
| Estudiante con vacíos | «Puedo seguir el ejemplo, pero no sé empezar solo». | Un intento corto, dos hipótesis diagnósticas y regreso al problema. | Tener que repetir un curso completo. |
| Estudiante que trabaja | «Tengo quince minutos y ayer dejé algo a medias». | Recuperar el razonamiento, la duda y el siguiente paso elegido. | Pasar diez minutos configurando la sesión. |
| Estudiante curioso | «Esto queda fuera del sílabo, pero quiero entenderlo». | Rama libre sin presión, con posibilidad de regreso al tronco. | Obligación de completar una ruta o mantener una racha. |
| Integrante de un grupo | «Entiendo mi módulo, pero ¿podría defender el proyecto completo?». | Revisión del trabajo colectivo y explicación individual privada. | Atribuirle las respuestas de sus compañeros o exhibir sus vacíos. |
| Estudiante avanzado | «No estoy de acuerdo con el índice ni con el diagnóstico». | Impugnar, comparar fuentes y conservar alternativas. | Que la IA sea la autoridad final. |
| Usuario con conectividad irregular | «Necesito seguir trabajando hoy y sincronizar mañana». | Edición y recuperación locales, colas visibles y operaciones cancelables. | Quedar bloqueado por el inicio de sesión. |
| Persona con necesidades de acceso | «Prefiero explicar hablando, escribir o usar teclado según la tarea». | Medios equivalentes cuando miden la misma capacidad y criterios explícitos cuando difieren. | Penalizar la modalidad, velocidad o manera de hablar. |

Docentes, mentores, instituciones y empleadores son actores secundarios. Ninguna compra institucional implica acceso automático al historial privado. Una herramienta útil al docente puede perjudicar la honestidad del estudiante si cada borrador parece una evaluación pública.

Una misma persona puede ocupar varias posiciones en una semana. Los perfiles orientan el diseño de estados y opciones. Evitar categorías permanentes como «aprendiz visual», «estudiante débil» o «usuario dependiente». Un estudiante que elige una solución completa mientras explora un área puede estar tomando una decisión razonable. El mismo gesto durante una prueba autónoma cambia la interpretación del intento.

<a id="sec-b3"></a>

### B.3. El trabajo de una sesión

Pensemos en quien alterna lectura, borrador y consulta durante una misma tarde. Si cada función cambia completamente de pantalla, la persona tendrá que reconstruir el problema al volver. Por eso el diseño de la interfaz parte de lo que necesita permanecer visible durante esos cambios.

El espacio de trabajo se organiza alrededor del objeto actual y la decisión pendiente. Quien estudia debe poder reconocer en pocos segundos dónde se encuentra, qué puede modificar, qué procede de otra persona y cómo volver. El mapa es una entrada posible. En una sesión de escritura el centro de atención será el cuaderno. En una defensa, la pregunta. En una revisión, las dos versiones.

**Inicio.** Ofrecer «Continuar», «Crear», «Explorar» y «Poner a prueba». Si no hay historial, mostrar una entrada sencilla por pregunta, espacio o material. Si lo hay, priorizar un punto de retorno con la duda pendiente y el último cambio significativo. Evitar que el usuario tenga que completar un perfil, cargar toda la carrera o configurar un grafo para obtener valor.

**Espacio de trabajo.** Panel izquierdo para estructura y biblioteca, centro para la tarea activa, derecha para fuentes, IA y revisión, zona inferior para diferencias y tareas. La distribución es una hipótesis. Ocultar paneles, recordar contexto, permitir teclado, foco visible, escalado y lectura con tecnologías de asistencia. En pantallas pequeñas presentar una tarea por vez. El doble clic abre el interior de un nodo con alternativas por teclado, toque y menú.

| Vista | Acción principal | Información que se oculta hasta solicitarla |
|---|---|---|
| Índice o árbol | Dividir, agrupar, ordenar y justificar. | Grafo global y analítica. |
| Cuaderno continuo | Escribir, derivar, dibujar y citar. | Historial completo. |
| Revisión | Contrastar fragmentos y decidir por cambio. | Recomendaciones ajenas a la revisión. |
| Grafo | Descubrir y examinar una relación. | Conexiones irrelevantes para el foco. |
| Evidencias | Examinar qué se probó, cuándo y cómo. | Una supuesta nota global. |
| Línea temporal | Recuperar un hito y su motivación. | Guardados técnicos redundantes. |
| Modo concentración | Trabajar con el mínimo de interferencias. | Cualquier panel prescindible. |

#### Estados funcionales de la sesión

| Estado | Referencia persistente | Transición disponible | Riesgo de una transición defectuosa |
|---|---|---|---|
| Exploración | Pregunta, fuente o espacio abierto. | Guardar una inquietud, iniciar una lectura o crear una rama. | Convertir la curiosidad en una lista obligatoria de tareas. |
| Elaboración | Borrador, posición y materiales consultados. | Continuar, pedir una objeción o contrastar. | Perder la idea al cambiar de vista. |
| Interrupción | Última acción, duda y referencia de retorno. | Reanudar con o sin sugerencias. | Reabrir el archivo correcto en un punto irrelevante. |
| Revisión | Base, propuesta, decisiones parciales y conflictos. | Comparar, descartar, integrar o posponer. | Aceptar inadvertidamente una modificación pendiente. |
| Recuperación activa | Pregunta y condiciones de ayuda. | Intentar antes de abrir material o cambiar de modalidad. | Revelar la solución en una vista previa. |
| Contraste | Respuesta fijada, criterio y observaciones. | Solicitar réplica, corregir o pedir una variante. | Reemplazar el intento original con la solución corregida. |
| Cierre | Cambio relevante, duda y decisión posible. | Guardar, abandonar una estrategia o retomar posteriormente. | Convertir un ritual de reflexión obligatorio en barrera para salir. |

El retorno a una actividad necesita cuatro referencias separadas. La revisión en que se interrumpió, la revisión vigente, el objetivo que motivó el trabajo y la acción pendiente. Si alguien reorganizó el documento mientras el usuario estaba ausente, permitir retomar el estado histórico o conocer el nuevo emplazamiento. Varios recorridos interrumpidos deben coexistir.

#### Descubrimiento progresivo de funciones

Al comenzar con una fuente, el sistema puede ofrecer «leer», «organizar» y «formular una pregunta». La revisión aparece cuando hay algo que comparar. La explicación del origen de una relación aparece al seleccionar esa relación. Las estadísticas avanzadas quedan tras el acceso a las observaciones. Este orden reduce la carga de aprender la aplicación sin ocultar decisiones importantes.

En cualquier vista, diferenciar el estado del archivo, la conexión y las tareas. «Guardado localmente» y «sincronización pendiente» pueden coexistir. La finalización de una tarea remota no debe desplazar el cursor, interrumpir una grabación ni abrir una solución durante un intento independiente.

#### Selección de profundidad y renuncia deliberada

Reconocer, explicar, aplicar, fundamentar, transferir, evaluar críticamente y crear son objetivos combinables. Alguien puede aplicar un algoritmo y tener dificultades para demostrar su corrección. Permitir definir metas por rama y cambiarlas sin destruir avances. «No elegido», «innecesario para este propósito», «pendiente», «desconocido» y «todavía sin evidencia» deben verse diferentes.

Un estudiante con una evaluación mañana puede elegir una sesión acotada, analizar errores de un examen anterior y dejar explícitas sus lagunas pendientes. La plataforma no promete una nota. No optimizar recomendaciones por probabilidad de aprobar como objetivo predeterminado. La evaluación sigue siendo útil como material y contexto.

| Finalidad elegida | Criterio observable de cierre de una sesión | Lo que puede quedar pendiente |
|---|---|---|
| Reconocimiento | Distingue qué problema aborda un concepto y cuál queda fuera. | Derivación y cálculo. |
| Intuición | Predice cualitativamente un cambio y reconoce el límite de una analogía. | Precisión cuantitativa. |
| Aplicación | Selecciona una herramienta justificando condiciones en un caso conocido. | Transferencia a una estructura nueva. |
| Fundamentación | Reconstruye el argumento e identifica dónde interviene cada supuesto. | Implementación práctica. |
| Transferencia | Adapta el método a un cambio sustancial y explica qué tuvo que modificar. | Generalidad fuera del caso probado. |
| Evaluación crítica | Compara dos soluciones con criterios y señala evidencia que cambiaría su juicio. | Construcción de una alternativa original. |
| Creación | Produce una propuesta y un procedimiento que podría refutarla. | Validación externa e innovación en el campo. |

Estas finalidades no forman una escala fija. Un usuario puede diseñar antes de dominar todas las derivaciones. Registrar el riesgo de un fundamento pendiente sin cerrar caminos. La obligación de aprobar nodos antes de acceder al resto solo se justificaría en una actividad externa que expresamente la requiera.

#### Sesión interrumpida con prioridades incompatibles

La persona dispone de 150 minutos. Tiene un informe grupal pendiente, un concepto que no puede justificar y una pregunta de investigación que teme olvidar. Una planificación automática puede utilizar el plazo como una restricción. El sistema debe exponer por qué una actividad desplaza a otra y permitir rechazar el orden.

| Distribución ilustrativa | Acción | Razón que podría justificar el tiempo |
|---|---|---|
| 10 min | Comprobar un fundamento. | Decidir si la revisión extensa es necesaria. |
| 30 min | Revisar dos puntos donde se interrumpió el razonamiento. | Resolver un obstáculo que afecta al informe y a un problema independiente. |
| 35 min | Ensayar una variante sin consultar el procedimiento. | Diferenciar recuerdo inmediato de selección autónoma. |
| 45 min | Incorporar resultados y revisar los límites de la conclusión. | Cumplir un compromiso grupal sin atribuir al estudiante toda la producción. |
| 15 min | Conectar la explicación con un fundamento anterior. | Examinar una relación que reaparece en otro curso. |
| 15 min | Formular una pregunta libre y conservar el contexto. | Permitir exploración elegida por la persona. |

El horario puede modificarse si la primera comprobación resulta satisfactoria. La persona puede reasignar los 30 minutos recuperados o terminar antes. El sistema no necesita llenar todo el tiempo disponible. Si solo dispone de cinco minutos, recuperar el punto de retorno y conservar una pregunta puede constituir un avance legítimo. Si decide estudiar fuera de UMF, debe poder regresar sin justificar una ausencia.

<a id="sec-b4"></a>

### B.4. Cuándo conviene orientar, colaborar o esperar

Hasta aquí la persona tenía una tarea reconocible. Quien ingresa en un tema que nunca estudió ni siquiera sabe qué debería aparecer en su índice. El siguiente guion utiliza una materia de redes como tema desconocido. Para conocer el contenido de esa materia puede consultarse el [caso desarrollado](#sec-c2).

#### Comenzar con un tema que se desconoce

**Situación ilustrativa.** «Quiero comprender la arquitectura de una red móvil abierta (O-RAN) y su controlador (RIC) para poder explicar su arquitectura y discutir sus limitaciones. Tengo cinco fuentes y casi ningún vocabulario para empezar».

1. Crear un espacio desde una intención, título, pregunta, proyecto o material. La clasificación se elige y puede revisarse más adelante. Si elige Curso, aparece un nodo en esa vista. Un primer nodo aislado es un estado completo y válido.
2. Elegir el resultado deseado y la audiencia. Admitir «todavía estoy explorando». La persona puede indicar tiempo disponible, idioma, profundidad, restricciones y temas deliberadamente aplazados.
3. Incorporar fuentes seleccionadas. Diferenciar material leído correctamente, fragmentos incompletos, duplicados, enlaces inaccesibles y fuentes aportadas sin verificar.
4. Ofrecer empezar en blanco, usar una plantilla, proponer un índice o revisar uno propio. Si la IA interviene, explicar de qué materiales partió y qué añadió como sugerencia externa.
5. Presentar un tronco manejable y ramas opcionales. Cada capítulo puede explicar qué pregunta resuelve, por qué está ahí, sus dependencias y las consecuencias de omitirlo.
6. El usuario mueve una sección, deja otra pendiente y pregunta si dos capítulos deberían fusionarse. Guardar la estructura inicial y la aceptada, con la razón de las decisiones significativas.
7. Entrar a un primer apartado del índice con una pregunta orientadora, fuentes pertinentes y espacio para escribir. Terminar al obtener un primer avance útil, aunque el mapa siga incompleto.

**Tratamiento de una importación incompleta.** Si solo tres de cinco fuentes se pudieron leer, conservar las otras dos como pendientes y mostrar qué partes del índice quedaron peor sustentadas. Si falta IA, seguir con estructura manual o plantilla local.

**Aceptación.** El estudiante puede explicar por qué existe al menos una sección, modificarla y regresar a la fuente. La creación del curso nunca depende de dibujar un grafo.

#### Integrar materiales con funciones diferentes

Una bibliografía de cinco textos no tiene por qué convertirse en cinco capítulos. Conviene identificar qué pregunta permite responder cada fragmento y qué tipo de autoridad admite. Una especificación puede describir lo permitido. Un trabajo experimental documenta una realización concreta. Una revisión compara escenarios. Un apunte personal puede plantear una interpretación todavía incierta.

| Operación | Resultado que debe quedar disponible |
|---|---|
| Inventariar | Título, edición, procedencia, fecha de captura, tipo y estado de acceso. |
| Extraer | Localizador preciso y aviso sobre páginas, símbolos, tablas o imágenes omitidas. |
| Confrontar | Matriz de preguntas frente a fuentes, con acuerdos, diferencias y ámbitos de aplicabilidad. |
| Sintetizar | Agrupación por problema o mecanismo con razones explícitas y alternativas. |
| Redactar | Afirmaciones vinculadas al fragmento pertinente y separadas de interpretación propia. |
| Revisar | Referencias afectadas por cambios y cuestiones que permanecen sin resolver. |
| Ampliar | Fuentes posteriores con motivo de incorporación y efectos sobre la estructura. |

Ante dos fuentes discrepantes, comprobar primero si hablan de versiones, sistemas, condiciones o objetivos distintos. Conservar una contradicción abierta si la distinción todavía es incierta. No resolver por frecuencia textual ni por mayoría cuando cuatro fuentes derivan de una misma publicación.

La búsqueda personal debe admitir «¿dónde vi la deducción que trabaja con frecuencia angular?», «¿qué usé en el laboratorio para justificar este supuesto?» y «¿qué alternativas rechacé?». Un resultado útil indica coincidencia, contexto y destino original. Distinguir búsqueda literal, equivalencia de notación, inferencia semántica e historial de decisiones. Si se usa una aproximación, la interfaz debe permitir comprobarla.

#### Cuatro maneras de repartir el trabajo entre estudiante y asistente

El estudiante empieza con un índice sugerido por la IA. En la siguiente unidad recibe títulos sin ordenar. En otra compara dos organizaciones defendibles. Finalmente estructura material nuevo por sí mismo y solicita crítica. Puede volver a pedir ayuda cuando cambia de dominio. Los apoyos se retiran en función del objetivo y del acuerdo con el usuario.

| Modalidad | Estudiante | IA |
|---|---|---|
| Asistida | Inspecciona, pregunta y corrige. | Ofrece un índice razonado con alternativas y límites. |
| Colaborativa | Agrupa, mueve y justifica. | Pregunta por omisiones y propone varias continuaciones. |
| Supervisada | Construye primero su propia propuesta. | Revisa según propósito, fuentes y dependencias. |
| Independiente | Decide cómo organizar y cuándo pedir contraste. | Se mantiene disponible sin completar el trabajo por defecto. |

**Caso de contraste.** Dar el mismo material a dos usuarios. Uno necesita explicar el mecanismo a principiantes y otro implementar un prototipo. Una buena estructura para el primero podría ser deficiente para el segundo. La revisión debe poder defender ambas organizaciones bajo objetivos distintos.

Un índice se examina mediante tres pruebas. Primero, una permutación. ¿Qué se vuelve difícil de explicar si se invierten dos apartados? Segundo, una eliminación. ¿Qué argumento queda sin sustento si se suprime una sección? Tercero, un cambio de propósito. ¿Qué parte debe reorganizarse si la persona pasa de divulgar a implementar? El valor de la revisión está en la consecuencia que se identifica.

Examinar cobertura relativa al propósito, coherencia jerárquica, granularidad, redundancias, premisas ocultas, orden de introducción, excepciones, títulos engañosos y calidad de los enlaces. Para cada objeción mostrar la consecuencia y una alternativa. «Falta una sección de historia» carece de valor si no se justifica por qué ayudaría al objetivo actual.

#### La forma de un capítulo se puede reutilizar

| Plantilla | Preguntas que ordenan el trabajo | Caso donde conviene abandonarla |
|---|---|---|
| Teoría física | Fenómeno, idealizaciones, variables, principio, predicción, contraste y límite. | Un estudio histórico requiere explicar por qué se descartaron modelos sucesivos. |
| Objeto matemático | Definición, ejemplos, contraejemplos, operaciones, propiedades, demostraciones y usos. | Una introducción intuitiva puede comenzar por un problema sin formalizar todavía el objeto. |
| Algoritmo | Problema, representación, estrategia, invariante, prueba, coste y casos límite. | Comparar decisiones de producto exige incorporar objetivos de usuario. |
| Arquitectura | Problema, componentes, responsabilidades, interfaces, control, implementación, riesgos y alternativas. | Una explicación de comportamiento temporal puede requerir comenzar por una secuencia. |
| Protocolo | Actores, estados, mensajes, orden, temporizadores, fallo y recuperación. | Un catálogo de mecanismos sin escenario puede ocultar condiciones de arranque. |
| Investigación | Pregunta, hipótesis rivales, predicciones discriminantes, método, datos, resultado y límite. | La exploración temprana puede carecer de hipótesis definidas. |
| Comparación técnica | Objetivo, restricciones, alternativas, criterio, medida, sensibilidad y decisión. | La preferencia por una solución no sustituye la definición previa de criterios. |
| Diseño experimental | Variable, control, unidades, instrumentación, incertidumbre, contraste y reproducibilidad. | Una observación exploratoria no debe presentarse como prueba confirmatoria. |

Una plantilla tiene autor, propósito, supuestos, historial y ejemplos de mala aplicación. Al derivar otra se conserva la relación de procedencia. Una actualización de plantilla no sustituye la organización de espacios existentes. El estudiante decide si incorpora alguna mejora y puede justificar su rechazo.

<a id="sec-b5"></a>

### B.5. Entrar por una inquietud, una hipótesis o un proyecto

«Quiero investigar qué condiciones hacen útil una jerarquía de control en una red inalámbrica». El usuario desconoce todavía cómo clasificar la pregunta. Se conserva el texto exacto y se ofrecen reformulaciones opcionales. Propósito, problema y posibles respuestas se mantienen separados.

1. Distinguir autoridad, responsabilidad y coordinación. Aclarar si la jerarquía se refiere a decisiones, alcance geográfico o distribución de cómputo.
2. Descomponer el problema en subpreguntas. ¿Qué decisión necesita información local? ¿Qué restricción obliga a conciliar políticas? ¿Qué coste introduciría una capa adicional?
3. Identificar herramientas disponibles y lagunas. Algunas se estudian antes de simular. Otras pueden adquirirse al enfrentar un caso límite.
4. Proponer dos rutas. Una parte de teoría de control y observabilidad. Otra implementa una comparación mínima y recupera fundamentos al detectar una anomalía.
5. Preservar la pregunta original aunque el objetivo cambie. Documentar qué observación motivó una reformulación y qué explicación alternativa permanece abierta.

Una pregunta conserva formulación original, propósito, contexto, intentos, fuentes, hipótesis, objeciones, derivaciones, razones de aplazamiento y condiciones para retomarla. Admite respuestas rivales y resolución parcial. Más preguntas abiertas pueden acompañar una comprensión más profunda. El indicador bruto de preguntas cerradas carece de significado pedagógico suficiente.

**Horizonte.** Explorar «¿qué puedo construir con lo que tengo?» y el problema inverso «¿qué fundamento común me mantiene abiertas varias trayectorias?». Toda recomendación distingue requisitos, facilitadores y supuestos. Mostrar un posible proyecto, qué evidencia lo hace plausible, qué sigue incierto y una actividad pequeña para comprobar viabilidad. Evitar inferir una vocación a partir de clics.

**Límite de la exploración.** UMF puede mostrar regiones de un mapa de referencia que no aparecen en el archivo del estudiante. No conoce la totalidad de lo que la persona ignora. Toda afirmación de cobertura debe especificar contra qué programa, fuentes o propósito se compara.

Una inquietud puede estar formulada con poca precisión. «Quiero investigar si una red puede ahorrar energía sin deteriorar el servicio» permite comenzar por el significado de servicio, por los datos necesarios para medirlo o por una simulación mínima. El sistema puede ofrecer alternativas que expliquen qué aprendería la persona al recorrer cada una. La pregunta original debe quedar disponible para comprobar si una reformulación posterior continúa respondiendo a aquello que importaba al estudiante.

<a id="sec-b6"></a>

### B.6. Preparar el siguiente ciclo, recuperar conocimientos y proyectar posibilidades

Al terminar un periodo académico, el estudiante puede querer revisar una pregunta que sobrevivió al curso, preparar una asignatura o decidir qué hacer con lo que ya sabe. Los casos siguientes se distinguen por la decisión que la persona tiene delante.

#### Retomar una idea desde una organización diferente

Un estudiante abre Cursos y encuentra Ingeniería inalámbrica y Redes definidas por software (SDN). Elige una conexión propuesta sobre control programable, expande las secciones concretas y compara responsabilidades, interfaces y restricciones temporales. Decide registrar una analogía parcial. En Proyectos crea «Comparar controladores bajo distintas escalas temporales» y referencia dos secciones existentes. En Preguntas aparece «¿En qué punto deja de servir la analogía?». El estudiante vuelve a Cursos sin perder su organización anterior.

**Prueba negativa.** Al ocultar la conexión en Cursos, las fuentes, las secciones y la pregunta del proyecto deben seguir existiendo. Eliminar una vista, retirar una relación y borrar un objeto son operaciones distintas.

#### Regresar a una pregunta antigua

Abrir una pregunta abandonada desde su contexto histórico. Mostrar qué se sabía entonces, las razones para aplazarla y qué herramientas nuevas podrían ser pertinentes. Ofrecer una comprobación breve en lugar de declarar olvido. Permitir mantener activo, revisar cuando se necesite, archivar, profundizar o descartar una sugerencia. Cuando una pregunta se resuelve, sus derivaciones pueden permanecer abiertas.

| Política elegida | Intervención | Qué no debe concluirse |
|---|---|---|
| Mantener disponible | Ofrecer comprobaciones breves en intervalos revisables. | Una ausencia equivale a pérdida de capacidad. |
| Recuperar por demanda | Esperar a que una tarea dependa del fundamento. | El aplazamiento señala falta de compromiso. |
| Profundizar | Proponer preguntas menos familiares y exigir justificación. | El aumento de errores prueba retroceso. |
| Archivar | Preservar referencias sin generar avisos ordinarios. | Dejar de estudiar equivale a renunciar para siempre. |
| Explorar libremente | Seleccionar conexiones y preguntas pendientes sin metas rígidas. | Toda pregunta necesita convertirse en actividad evaluada. |

Una revisión anual puede presentar cambios de interpretación, estrategias abandonadas, preguntas recuperadas y nuevas aplicaciones. El usuario puede examinar las evidencias detrás de cada afirmación. Una conversación simulada con una «versión anterior» debe limitarse a sus registros autorizados y diferenciar citas, paráfrasis e inferencias actuales. No inventar recuerdos ni representar el archivo como una mente pasada.

#### Reconstruir lo ocurrido en una evaluación

El estudiante importa su trabajo corregido, selecciona un ejercicio y reconstruye qué intentó. Se distinguen interpretación, formulación, elección de método, ejecución, revisión y tiempo. Un resultado de cero puntos puede provenir de no haber alcanzado el ejercicio, de una solución ilegible, de un error inicial propagado o de una idea incorrecta. No distribuir el mismo fallo entre todos los conceptos que figuran en el enunciado.

La devolución útil identifica el primer punto de divergencia justificable, la evidencia insuficiente y una tarea breve para contrastar el origen. Si el estudiante resuelve inmediatamente el mismo ejercicio con la corrección a la vista, registrar reproducción asistida. Proponer, sin imponer, otra situación cuando el objetivo sea comprobar retención.

**Límite de propósito.** Conservar la posibilidad de organizar una sesión de seis horas o quince minutos. Permitir distinguir cobertura mínima, mantenimiento, fundamentos y profundidad. Se descarta como criterio rector la optimización por nota esperada, predicción de preguntas o tasa de aprobación. La persona puede elegir una urgencia concreta sin que el producto transforme su historia en una secuencia de exámenes.

#### Preparar el próximo ciclo o un periodo de vacaciones

Una persona incorpora programas de los cursos que considera llevar. UMF distingue prerrequisitos académicos oficiales, conocimientos recomendados por el docente, dependencias inferidas y preferencias personales. Un requisito administrativo no demuestra comprensión. Una recomendación técnica no tiene autoridad para impedir la matrícula.

La comparación entre trayectorias debe mostrar fundamentos compartidos, capacidades todavía sin comprobar, recursos y trabajo adicional incierto. Por ejemplo, una revisión de procesos aleatorios podría servir a comunicaciones inalámbricas y procesamiento de señales. Antes de recomendar semanas de repaso, ofrecer una actividad discriminante. Si ya se demuestra lo necesario, devolver el tiempo a la persona.

#### Elegir conociendo las posibilidades y las restricciones

La consulta directa parte del objetivo y busca las condiciones necesarias. La inversa parte de capacidades y materiales disponibles y propone problemas, actividades y proyectos plausibles. Una tercera consulta busca aprendizajes comunes que mantienen abiertas varias alternativas profesionales.

| Horizonte | Ejemplo de resultado | Control de afirmaciones |
|---|---|---|
| Inmediato | Comparar dos explicaciones de un protocolo con el material disponible. | Identificar las fuentes existentes y las faltantes. |
| Próximo | Construir una simulación pequeña después de recuperar una herramienta. | Describir la tarea que comprobará el fundamento. |
| Intermedio | Diseñar dos configuraciones y contrastar rendimiento bajo supuestos comunes. | Señalar las condiciones experimentales que aún faltan. |
| Ambicioso | Convertir la comparación en una pregunta de investigación. | Separar viabilidad técnica, originalidad, recursos y evidencia. |

Permitir ponderar interés, coste, aplicabilidad y reversibilidad. Mostrar por qué una recomendación cambia al modificar un criterio. No asignar a una persona una carrera probable en función de su historial. Una rama recién descubierta puede tener poco respaldo histórico y ser la más importante para su futuro.

<a id="sec-b7"></a>

### B.7. Colaboración, revisión y portafolio

El propósito de compartir cambia según el destinatario. Un compañero necesita conocer una decisión del proyecto. Un revisor necesita examinar la justificación. Alguien que busca formar un grupo solo necesita conocer intereses y condiciones de participación. Ofrecerles idéntico acceso sería una mala interpretación de la colaboración.

#### Contribución individual en un grupo

Un grupo desarrolla un proyecto. Los materiales compartidos tienen autores y permisos propios. Cada miembro puede ensayar una sustentación privada, identificar un componente que no construyó y pedir una revisión puntual. El grupo recibe solo aquello que la persona decide compartir. Aprobar la revisión grupal no concede automáticamente la misma capacidad a todos.

Una prueba de grupo puede requerir que cada integrante identifique lo que implementó, lo que revisó y lo que solo conoce por exposición. UMF puede proponer que quien diseñó una parte prepare una explicación y que otro miembro la reformule. El autor corrige la reformulación. Ambas versiones se conservan con permiso. La corrección colectiva no se presenta como actuación individual autónoma.

#### Recibir una crítica y compartir una ruta

Una solicitud de revisión especifica objeto, versión, alcance y pregunta. El revisor puede señalar un paso sin pedir acceso al cuaderno completo. Quien recibe la crítica puede aceptarla, responder con una fuente, aplazarla o conservar una alternativa. Si el autor ya modificó el objeto, la observación sigue anclada a la versión original.

Una ruta compartida conserva conocimientos iniciales supuestos, decisiones de profundidad, recursos, caminos abandonados y condiciones bajo las cuales resultó útil. Al adoptarla, el estudiante puede crear una variante independiente con procedencia. Las evidencias del autor no se copian al perfil del receptor. Una ruta con muchos seguidores no obtiene autoridad pedagógica por popularidad.

#### Buscar compañeros con intereses compatibles

La búsqueda de compañeros puede utilizar intereses, preguntas, disponibilidad, idioma y capacidades declaradas voluntariamente. Permitir «busco ayuda», «puedo revisar» y «quiero explorar» sin publicar el diagnóstico personal. Un mapa colectivo solo agrega elementos compartidos. Si ninguna persona declara una capacidad, indicar ausencia de contribuciones declaradas, no ignorancia del grupo.

**Objeción.** La red social introduce moderación, exposición y efectos de popularidad antes de demostrar el producto central. Mantener la revisión puntual por invitación como alternativa menos costosa. Reconsiderar descubrimiento público después de observar una necesidad sostenida que no resuelva compartir una selección concreta.

#### Elegir las pruebas que se quieren mostrar

El usuario selecciona una capacidad, una actuación representativa y los límites que desea compartir. La ficha incluye objetivo, contribución propia, condiciones, artefactos autorizados y tipo de revisión. Etiquetar con precisión autoevaluación, revisión automática, revisión de un tercero y certificación institucional cuando exista. La herramienta no se atribuye autoridad certificadora.

La vista pública es una selección independiente y previsualizable. Excluir rutas locales, preguntas privadas, comentarios de otros miembros, claves, datos de terceros y revisiones descartadas. Si existe una copia descargada fuera de UMF, explicitar que revocar el enlace no garantiza recuperar esa copia.

<a id="sec-b8"></a>

### B.8. Ideas de exploración que conviene mantener disponibles

Las primeras conversaciones imaginaron funciones más amplias que el recorrido inicial. El catálogo siguiente conserva su propósito y permite evaluar cuáles justifican una interfaz independiente. En numerosos casos una combinación de operaciones ya descritas puede resolver la necesidad con menor coste.

#### Retomar el pasado con las herramientas de hoy

| Lo que me gustaría poder hacer | Comprobación de diseño |
|---|---|
| Reconstruir mi mapa de conocimiento en cualquier fecha anterior. | Ver solo lo que estaba registrado en esa fecha, incluso si el criterio cambió después. |
| Consultar mis antiguas explicaciones y razonamientos mediante un asistente limitado a esos registros. | Responder desde pasajes fechados. Evitar atribuir al autor antiguo conocimientos posteriores. |
| Redescubrir inquietudes que ahora estoy mejor preparado para abordar. | Mostrar qué nuevo recurso permite volver a la pregunta. |
| Revisar intereses y rutas que dejé pendientes. | Permitir dejar un camino cerrado sin recordatorios. |
| Encontrar conceptos aprendidos que nunca conseguí relacionar o aplicar. | Preguntar si la falta de vínculos refleja aislamiento o una decisión de alcance. |

#### Examinar los fundamentos de una explicación

| Lo que me gustaría poder hacer | Comprobación de diseño |
|---|---|
| Detectar afirmaciones potencialmente incompatibles en mis propios apuntes. | Comparar supuestos antes de afirmar que dos frases se contradicen. |
| Identificar qué condiciones sostienen una teoría, solución o razonamiento. | Exhibir una consecuencia que cambia al retirar un supuesto. |
| Distinguir lo comprobado de lo que todavía permanece abierto. | Diferenciar incertidumbre de la fuente y ausencia de una actuación propia. |
| Intentar reconstruir un conocimiento utilizando únicamente fundamentos seleccionados. | Declarar qué premisas se admiten y cuáles se intenta justificar. |
| Poner a prueba mi interpretación intuitiva. | Volver al enunciado formal para localizar dónde falla la intuición. |

#### Practicar en condiciones distintas

| Lo que me gustaría poder hacer | Comprobación de diseño |
|---|---|
| Evaluar mis capacidades de manera independiente. | Conservar el apoyo externo declarado aunque la IA interna esté desactivada. |
| Afrontar preguntas críticas sobre decisiones y resultados. | Pedir que se defienda una decisión real y se reconozca una limitación. |
| Organizar preguntas, hipótesis, evidencia y objeciones. | Distinguir una hipótesis de un hallazgo y de una objeción pendiente. |
| Aprender desarrollando un producto o proyecto. | Pedir que se modifique una decisión cuando cambie un requisito. |
| Navegar sin objetivos, evaluaciones ni presión por avanzar. | Permitir salir sin dejar una tarea pendiente ni recibir una nota. |

#### Aprovechar una sesión y preparar lo que se quiere conservar

| Lo que me gustaría poder hacer | Comprobación de diseño |
|---|---|
| Aprovechar cinco, diez o quince minutos disponibles. | Ofrecer tareas que quepan en ese intervalo y permitir terminar sin penalización. |
| Recuperar el contexto exacto de una sesión interrumpida. | Restituir la pregunta y el punto de retorno, además de la posición de lectura. |
| Contrastar distintas formas de entender el mismo fenómeno. | Consultar evidencias y distinguir supuestos incompatibles de convenciones diferentes. |
| Conservar mis propias definiciones, analogías y ejemplos. | Separar una definición personal de la convención disciplinaria y de una analogía. |
| Observar qué aprendí, qué corregí, qué descubrí y qué dejé abierto. | Permitir reconstruir cada conclusión desde una muestra elegida y evitar clasificaciones globales. |
| Compartir selectivamente rutas y materiales propios con estudiantes de ciclos inferiores. | Revisar derechos y elementos privados antes de publicar. Separar la ruta del desempeño personal. |

<a id="an-c"></a>

## C. Estudio de una materia, diagnóstico y demostración

Esta sección ofrece casos para seleccionar contenidos universitarios, comparar formas de enseñanza y diseñar instrumentos de contraste. El programa inicial se concentra en matemáticas, física, computación e ingeniería. Permite que una persona autodidacta estudie sin una matrícula formal. La especialización responde al tipo de apoyo y verificación que el equipo está dispuesto a desarrollar.

[Todos los cuadernos](#consulta) · [Disciplinas](#sec-c1) · [Informe de redes](#sec-c2) · [Caso matemático](#sec-c3) · [Valoración](#sec-c4) · [Tutoría](#sec-c5) · [Papel y voz](#sec-c6) · [Impugnación](#sec-c7)

<a id="sec-c1"></a>

### C.1. Selección del dominio y límites disciplinares

La intuición de que lo cuantitativo se valida con facilidad necesita una corrección. En un enlace inalámbrico un resultado numérico exacto puede apoyarse en un régimen de propagación inadecuado. Una respuesta cualitativa sobre qué componente observa una señal puede ser verificable con una especificación. La dificultad depende del tipo de afirmación, las condiciones de verdad y los instrumentos disponibles.

Se conservan seis ejes para evaluar incorporación disciplinaria. Aplicarlos a tareas concretas, sin sumar puntuaciones ordinales heterogéneas en una clasificación numérica.

| Eje | Pregunta de admisión | Comprobación que evita exagerar su utilidad |
|---|---|---|
| Estructurabilidad | ¿Qué unidades y distinciones reconoce el estudiante? | Dos expertos organizan el material de formas diferentes. Ambas podrían ser defendibles. |
| Dependencias | ¿Qué fundamento hace posible una tarea concreta? | Identificar una vía alternativa que evite un supuesto prerrequisito. |
| Verificabilidad | ¿Qué parte de la respuesta puede contrastarse de manera independiente? | Construir una solución errónea que pase el verificador disponible. |
| Formalización | ¿La notación precisa las condiciones necesarias? | Mostrar dos convenciones distintas para una misma conclusión. |
| Experimentación | ¿Puede producirse una observación que contradiga una predicción? | Identificar errores compartidos por modelo y simulador. |
| Transferencia | ¿Qué modificación exige aplicar el principio y no recordar el enunciado? | Comparar una variante superficial con otra que altera la estrategia. |

| Dominio piloto | Qué facilita | Qué pondría a prueba | Riesgo de falsa validación |
|---|---|---|---|
| Álgebra lineal y cálculo | Objetos y dependencias explícitos | Equivalencia, demostraciones, representaciones y contraejemplos | Probar unos valores y dar por demostrada una identidad. |
| Señales y sistemas | Puente entre matemáticas, física y cómputo | Ecuación, gráfico, interpretación y simulación | Aceptar una gráfica plausible con escala o convención equivocada. |
| Física universitaria | Modelos, mediciones y predicciones | Unidades, aproximaciones y condiciones de frontera | Confundir ajuste numérico con explicación causal. |
| Algoritmos y programación | Pruebas reproducibles y ejecución | Casos límite, razonamiento y coste | Equiparar pasar pruebas con corrección general o autoría. |
| Redes, SDN y telecomunicaciones | Arquitecturas, interfaces, responsabilidades y tiempos | Comparación de fuentes y transferencia entre sistemas | Elevar una analogía funcional a equivalencia técnica. |
| Control, estadística y aprendizaje automático | Supuestos, incertidumbre y evaluación | Diseño experimental, estabilidad y generalización | Convertir una métrica aislada en veredicto. |

**Recomendación.** Mantener dos casos de referencia. Uno técnico y documental, O-RAN, para evaluar estructura, procedencia y revisión. Otro matemático, por ejemplo una propiedad de Fourier, para evaluar razonamiento y transferencia. La primera entrega puede demostrar uno solo. El segundo impide universalizar accidentalmente las peculiaridades del primero.

#### Qué parte de cada disciplina tiene sentido probar

| Familia | Actividades candidatas | Límite que debe constar en el dictamen |
|---|---|---|
| Aritmética, álgebra, geometría y trigonometría | Representaciones equivalentes, construcciones y condiciones de existencia. | El procedimiento puede introducir soluciones extrañas o excluir casos válidos. |
| Análisis, cálculo, ecuaciones diferenciales y métodos numéricos | Límites, derivaciones, convergencia y sensibilidad a parámetros. | Una comprobación discreta no establece un resultado continuo. |
| Probabilidad, estadística y optimización | Selección del modelo, incertidumbre, restricciones y alternativas factibles. | Un resultado óptimo solo lo es respecto al objetivo y dominio especificados. |
| Matemática discreta, lógica y teoría de la computación | Definiciones, invariantes, construcciones, demostración y refutación. | Distinguir ejemplo, caso exhaustivo, demostración y demostración formal verificada. |
| Mecánica, ondas, termodinámica y óptica | Elección del sistema, conservación, condiciones iniciales y variación experimental. | Una solución dimensionalmente correcta puede describir otro sistema. |
| Electromagnetismo y física moderna | Representación espacial, modelos, frontera, supuestos e interpretación de medidas. | Distinguir consecuencia matemática, interpretación y resultado experimental. |
| Programación, arquitectura de computadores y sistemas operativos | Trazas, casos límite, concurrencia y explicación del comportamiento. | Una ejecución favorable no cubre todos los órdenes posibles. |
| Bases de datos, sistemas distribuidos y arquitectura de software | Invariantes, contratos, consistencia, fallos parciales y alternativas. | El criterio depende de la carga, la amenaza y el coste aceptable. |
| Circuitos, control, procesamiento de señales y comunicaciones | Dominio temporal y frecuencial, estabilidad, unidades y aproximación numérica. | Verificar las hipótesis de linealidad, idealidad, muestreo y tolerancia aplicables. |
| Redes inalámbricas y programables | Funciones, autoridad, señalización, políticas, escalas y limitaciones. | Una analogía educativa no implica que dos mecanismos sean intercambiables. |
| Aprendizaje automático | Datos, particiones, línea base, generalización y coste computacional. | Una mejora observada puede provenir de una comparación desigual. |
| Química, mecánica aplicada y otras ingenierías | Ampliación posterior mediante unidades, balances y modelos específicos. | Exigir un responsable disciplinar y un conjunto de casos antes de anunciar cobertura. |

La diferencia clave es entre una tarea cuya respuesta puede comprobarse de alguna manera y una tarea cuya comprensión puede inferirse razonablemente de esa comprobación. Obtener el número correcto es un caso del primer tipo. Para el segundo, pueden hacer falta una justificación, una predicción o una variación. Las primeras conversaciones asignaban puntajes de compatibilidad a disciplinas enteras. Se conservan los criterios y se retira el orden cuantitativo porque no se definieron escalas comparables ni se midieron resultados por materia.

<a id="sec-c2"></a>

### C.2. Un caso documental para probar lectura crítica

El [capítulo 4](#c4) examinó cinco materiales sobre una única pregunta. El siguiente caso pregunta si ese procedimiento se mantiene cuando hay que estructurar una materia completa. Las revisiones R0–R5 y actuaciones E1–E2 son ejemplos de lo que podría registrarse. Los cinco textos iniciales fueron declarados por el autor y las siete referencias finales se observan en la bibliografía. El informe final no permite determinar por sí solo el proceso de edición ni repartir autoría.

El informe estudia Open RAN, una manera de organizar la parte de una red móvil que comunica los dispositivos por radio. Imaginemos varias unidades que transmiten, reciben y atienden usuarios. Reducir el consumo de energía puede aconsejar apagar una unidad con poca demanda. Hacerlo sin comprobar qué ocurre con quienes siguen conectados podría perjudicar el servicio.

Un controlador inteligente de la red de acceso, conocido por la sigla RIC, utiliza información de la red para orientar decisiones. Algunas requieren observar tendencias durante periodos relativamente largos. Otras deben responder con mayor rapidez. En este caso, basta distinguir dos clases de aplicaciones que participan en escalas de actuación diferentes. Las rApps intervienen en el ámbito de control menos inmediato. Las xApps se asocian a decisiones más próximas al tiempo real. La diferencia importa al comprobar a quién atribuye una acción cada fuente.

El informe, elaborado en Typst, permite estudiar dos decisiones diferentes. Primero hay que elegir una secuencia que haga inteligible la arquitectura. Después hay que comprobar que cada referencia realmente sostiene lo que se afirma de ella. La primera tarea organiza el argumento. La segunda evita que una organización convincente oculte un paso injustificado.

| Organización observada | Pregunta que hace útil la sección |
|---|---|
| Introducción | ¿Qué problema motiva la apertura y qué alcance tendrá el trabajo? |
| Arquitectura Open RAN | ¿Qué componentes, responsabilidades e interfaces existen? |
| RAN Intelligent Controller | ¿Cómo se observan y controlan procesos a distintas escalas? |
| Aplicaciones | ¿Qué decisiones permite tomar la arquitectura? |
| Implementación | ¿Qué instrumentos permiten materializarla y probarla? |
| Seguridad y amenazas | ¿Qué problemas surgen al distribuir componentes y abrir interfaces? |
| Mecanismos de seguridad | ¿Qué protege cada mecanismo y qué sigue expuesto? |
| Desafíos y perspectivas | ¿Qué límites y preguntas quedan abiertos? |

La secuencia anterior parte del problema, identifica las partes y permite examinar cómo actúan juntas. Sería posible utilizar una estructura semejante para estudiar las redes definidas por software (SDN), donde interesa distinguir quién decide una política de red y quién la aplica. Para explicar un incidente, en cambio, quizá sea mejor comenzar por la secuencia de acontecimientos y presentar cada componente a medida que interviene. Conservar una plantilla requiere conservar también los motivos para sustituirla.

#### El destino de una referencia y la validez de una afirmación

**Discrepancia de referencia interna.** En §3.4 aparece una remisión a §7 al explicar un caso de ahorro energético. §7 desarrolla mecanismos de seguridad. §4.3 describe un caso relacionado con varias rApps. El relato de §3.4 involucra además una xApp. Corregir de forma automática el número a 4.3 podría reparar el enlace y dejar una atribución técnica injustificada.

La revisión debe conservar la siguiente secuencia de decisiones.

1. Señalar el fragmento exacto, la versión y el destino de la referencia. Distinguir el problema de navegación de la posible diferencia entre escenarios.
2. Mostrar ambos fragmentos en paralelo. Preguntar «¿Estas fuentes describen la misma implementación o estás proponiendo un ejemplo ilustrativo?».
3. Permitir abrir la fuente primaria, pedir evidencia adicional, separar ejemplos o dejar la cuestión abierta. Si la fuente falta, indicarlo.
4. El estudiante acepta un cambio de referencia pero conserva pendiente la revisión técnica. La propuesta debe admitir esta aceptación parcial.
5. Guardar una revisión vinculada al texto previo, la procedencia de la sugerencia, el motivo del cambio y la duda restante.
6. Pedir una explicación del reparto de responsabilidades sin consultar el informe, si el estudiante quiere comprobarse. Registrar ayudas, respuesta y lagunas.
7. Cambiar el escenario. «Si la demanda prevista baja pero sigue habiendo usuarios activos, ¿qué comprobarías antes de apagar una unidad y quién debería decidir cada paso?». Admitir respuestas condicionadas a la arquitectura y a la información disponible.

**Resultado.** El vínculo documental puede quedar reparado, la comparación de fuentes abierta y la explicación oral parcialmente demostrada al mismo tiempo. Un único indicador de progreso no representa esos tres estados.

#### Cuatro aplicaciones o cinco

En la página 17 del informe en PDF, el pasaje de eficiencia energética anuncia cuatro rApps. La enumeración distingue localización, predicción por equipo, predicción por celda, ahorro energético y gestión de interferencia. Al comenzar la página 18 se menciona un conjunto de cinco y se incorpora mantenimiento predictivo. Podría existir agrupación de funciones bajo una misma aplicación, un cambio de escenario o una inconsistencia de redacción.

Un asistente que cambie «cuatro» por «cinco» a partir del recuento superficial puede producir una afirmación igualmente incorrecta. La revisión adecuada necesita reconstruir qué unidad cuenta el autor. ¿Se cuentan aplicaciones desplegadas, tareas predictivas, servicios, módulos o ejemplos seleccionados? ¿Existe una única configuración descrita? ¿La referencia original distingue versiones?

**Dictamen esperado.** Identificar las dos cantidades, localizar la enumeración y separar las preguntas «¿qué afirma el informe?» y «¿cuántas aplicaciones ejecutó la implementación original?». La primera admite una respuesta documental. La segunda queda pendiente de contraste con la fuente primaria. Esta edición no resuelve por inferencia el número de aplicaciones desplegadas.

#### Una reconstrucción posible de la revisión

| Hito | Acción y condición | Estado que cambia | Estado que permanece abierto |
|---|---|---|---|
| R0 | Se registran los materiales iniciales declarados. | Inventario y accesibilidad. | Cobertura efectiva de la lectura. |
| R1 | Aparece una propuesta de índice con razones. | Alternativa editorial. | Adopción y comprensión personales. |
| R2 | El estudiante agrupa arquitectura y control por responsabilidades. | Estructura adoptada, criterio y autoría de la decisión. | Validez técnica de cada ejemplo. |
| R3 | Añade el caso de ahorro energético. | Afirmaciones y referencias. | Correspondencia con la implementación original. |
| R4 | Un revisor localiza la remisión dudosa y los recuentos divergentes. | Dos incidencias distintas. | Existencia de error técnico en la fuente. |
| R5 | El estudiante distingue ejemplo pedagógico y caso reportado. | Nueva redacción y justificación. | Capacidad de reconstruir el argumento sin consultar. |
| E1 | Explica oralmente qué observación precede a una acción. | Evidencia de explicación bajo condiciones registradas. | Transferencia a otra arquitectura. |
| E2 | Examina un caso con objetivos de movilidad y energía en conflicto. | Evidencia de razonamiento aplicado. | Generalidad y estabilidad del juicio. |
| V1 | Clasifica los mismos fragmentos por escala temporal. | Segunda organización, sin duplicar la redacción. | Qué organización es mejor para cada propósito. |
| H1 | Meses después retoma una pregunta sobre coordinación jerárquica. | Continuidad entre curso y proyecto. | Retención actual de los fundamentos pendientes de comprobar. |

Los hitos son ilustrativos. No atribuyen al autor actuaciones que el PDF no permite observar. Conviene ensayar dos desenlaces. La diferencia está en el acceso a una fuente que permita distinguir entre las explicaciones.

**Desenlace A.** La fuente primaria no está disponible. El estudiante deja la cifra abierta, explica el mecanismo con los supuestos explícitos y decide qué debe verificar antes de publicar. El sistema reconoce una decisión responsable sobre la incertidumbre.

**Desenlace B.** El estudiante aporta otra fuente y demuestra que la aparente contradicción provenía de configuraciones distintas. UMF conserva la objeción original de la IA como antecedente refutado y evita sugerirla de nuevo sin información adicional. La corrección de la herramienta puede ser evidencia de crítica de fuentes.

#### Cómo preguntar sin anticipar la solución

> **Estudiante.** El controlador permite ahorrar energía apagando unidades con demanda baja.
>
> **Revisor.** ¿Qué dato permitiría distinguir entre demanda baja y ausencia de usuarios que aún necesitan servicio?
>
> **Estudiante.** Una predicción de tráfico agregado no basta. Tendría que revisar usuarios activos y la posibilidad de atenderlos desde otra celda.
>
> **Revisor.** ¿En qué parte de tus fuentes se documenta esa secuencia? ¿Qué parte estás proponiendo como condición de diseño?

La primera pregunta contrasta causalidad y observabilidad. La segunda contrasta procedencia. Una respuesta fuerte a una y débil a la otra debe poder quedar representada sin hacer una media entre ellas.

<a id="sec-c3"></a>

### C.3. Diagnóstico de fundamentos en una materia matemática

**Situación ilustrativa.** «Reconozco el procedimiento cuando lo veo. No consigo elegirlo por mi cuenta».

- Preservar problema, objetivo, convención de notación, último paso, intento, confianza voluntaria y materiales consultados.
- Formular explicaciones alternativas antes de diagnosticar. En Fourier podría haber una confusión de unidades, de variable independiente, de convención o de interpretación física.
- Diseñar una pregunta breve que discrimine entre hipótesis. Si la respuesta sigue siendo ambigua, pedir otra observación o admitir incertidumbre.
- Abrir una rama temporal de recuperación del fundamento con salida claramente visible. El usuario puede rechazarla.
- Regresar al mismo punto del problema. Después proponer una variante para distinguir recuerdo inmediato y transferencia.
- Registrar qué hipótesis ganó o perdió apoyo. Evitar etiquetas permanentes como «malo en matemáticas».

**Criterio de éxito.** El estudiante reconoce qué le impedía continuar y puede volver a su problema sin reconstruir la sesión.

| Hipótesis provisional | Pregunta de discriminación | Lectura posible del resultado |
|---|---|---|
| Se confunden variables | ¿Qué unidades tienen los ejes y qué cantidad representa cada uno? | La notación requiere revisión antes de atribuir un vacío conceptual. |
| Se memorizó una regla | ¿Qué predice la regla si el desplazamiento es cero o cambia de signo? | Un caso límite puede revelar la falta de interpretación. |
| Se conoce el principio y falla el álgebra | ¿Puede explicar verbalmente la operación antes de efectuarla? | Conservar la capacidad conceptual y revisar el paso operativo. |
| Se eligió un modelo inconveniente | ¿Qué supuesto se viola al pasar de la señal ideal a la medida? | Conviene contrastar la representación y la instrumentación. |
| Falta información | ¿Qué dato distinguiría dos respuestas compatibles? | Reconocer indeterminación puede ser la respuesta correcta. |
| El evaluador utiliza otra convención | ¿Cómo se traducen ambas expresiones a la misma variable? | Corregir la evaluación antes de prescribir estudio adicional. |

El caso siguiente permite a un revisor de ingeniería comprobar si el producto distingue un cambio de notación de un cambio en el fenómeno. Puede omitirse en una primera lectura. La transformada de Fourier representa una señal mediante sus componentes de frecuencia. Retrasar una señal completa cambia el momento en que aparece cada rasgo. Interesa saber qué parte de la representación conserva su magnitud al efectuar ese retraso.

Fijar la convención de frecuencia en Hz y una señal integrable. Sea `y(t)=x(t−t₀)`. Antes de calcular, el estudiante predice qué cambiará en el espectro al retrasar la señal. Decide si usar papel, teclado o pizarra.

$$
X(f)=\int_{-\infty}^{\infty}x(t)e^{-j2\pi ft}\,dt,
\qquad Y(f)=e^{-j2\pi f t_0}X(f).
$$

1. Registrar la predicción. Si dice «todo queda igual», preguntar si se refiere al módulo o al espectro complejo.
2. Pedir que justifique el cambio de variable. Una expresión correcta copiada del formulario y una derivación autónoma representan observaciones diferentes.
3. Comparar dos señales o simular una traslación distinguiendo señal ideal, ventana finita y desplazamiento circular. Explicitar los supuestos antes de marcar una discrepancia.
4. Pedir una variante con frecuencia angular. Con `ω=2πf` el factor se escribe `exp(−jωt₀)`. La forma cambia mientras el significado puede conservarse.
5. Preguntar si conocer únicamente el módulo permite identificar un retardo arbitrario en este modelo. Pedir justificación y condiciones.
6. Conservar evidencias separadas de cálculo, interpretación y transferencia. Una simulación finita no demuestra el teorema general.

**Traza ilustrativa de evaluación.** En el primer intento aparece el factor correcto y el estudiante afirma que la fase es idéntica. Guardar el resultado algebraico y la afirmación conceptual por separado. La pregunta siguiente solicita predecir el efecto en una frecuencia específica donde el espectro no se anule. Si el estudiante observa que el desplazamiento introduce una fase lineal, pedir qué ocurre en puntos con amplitud cero. No evaluar una fase indefinida como si tuviese un valor único.

La variante con otra convención de frecuencia examina traducción de representaciones. Una señal real observada en una ventana que deja fuera parte de la señal requiere revisar el modelo. El primer cambio no equivale al segundo en dificultad ni en tipo de transferencia. Registrar qué cambió en cada tarea.

**Criterio de evaluación.** La aplicación debe poder producir el resultado «derivación justificada, interpretación de fase pendiente, simulación no comparable por recorte, transferencia no examinada». Esta descripción es más útil que una marca global porque determina qué acción conviene a continuación.

Para ver de dónde sale el factor exponencial, introducir la variable $u=t-t_0$, de modo que $t=u+t_0$ y $dt=du$. Al sustituir en la integral,

$$
Y(f)=\int_{-\infty}^{\infty}x(u)e^{-j2\pi f(u+t_0)}\,du
=e^{-j2\pi f t_0}\int_{-\infty}^{\infty}x(u)e^{-j2\pi fu}\,du.
$$

La segunda integral es $X(f)$. Como el factor que la multiplica tiene módulo uno para valores reales de $f$ y $t_0$, se obtiene $|Y(f)|=|X(f)|$. En los puntos en que el espectro se anula no se puede inferir una fase definida. El módulo por sí solo no identifica un retardo arbitrario bajo estas hipótesis.

La condición «señal completa» explica por qué una simulación con una ventana de observación fija podría parecer que contradice el resultado. Si el desplazamiento deja fuera de la ventana parte de la señal, el experimento ha cambiado algo más que el origen temporal. Antes de recomendar repasar la derivación, conviene comprobar qué registró el instrumento.

#### Volver a los fundamentos elegidos por el estudiante

El estudiante elige qué acepta provisionalmente como fundamento. La aplicación muestra los elementos admitidos y permite intentar una derivación sin abrir las soluciones. Si aparece una dependencia oculta, se puede incorporarla como supuesto, derivarla o mantenerla como pregunta. Registrar las tres decisiones de forma distinta. No es necesario reconstruir indefinidamente todo el edificio matemático para que la sesión tenga valor.

Una explicación sin fórmulas y una demostración sin analogías pueden aplicarse a la misma idea. En el primer caso se contrasta interpretación. En el segundo, precisión deductiva. Una persona puede necesitar volver al dibujo entre pasos. Consultarlo cambia las condiciones del intento cuando ese apoyo era relevante.

<a id="sec-c4"></a>

### C.4. Capacidades observables y alcance de la valoración

¿Por qué dedicar tanto espacio a una derivación concreta? Porque reconocer el factor exponencial, obtenerlo mediante un cambio de variable, explicar qué representa y detectar una simulación que vulnera los supuestos son actuaciones distintas. Una única etiqueta de dominio no permitiría decidir cuál de ellas necesita trabajar el estudiante.

**Propuesta D04 — El objeto evaluado es una actuación bajo condiciones.** El sistema puede emitir juicios revisables sobre una capacidad delimitada. No puede observar de manera directa el estado mental ni reconstruir con certeza el origen de cada idea.

Formular una capacidad como acción + objeto + condiciones + criterio. «Entiende Fourier» es demasiado amplio. «Justifica por qué una traslación temporal preserva el módulo del espectro para una señal integrable, usando una convención declarada» admite revisión.

El estado visible debe contestar qué se observó, cuándo, mediante qué tarea, con qué apoyo, qué interpretación se hizo y qué falta contrastar. Separar dimensiones de intuición, definición, derivación, aplicación, interpretación gráfica, implementación, supuestos, transferencia, retención, explicación y autonomía. Evitar un porcentaje global sin una interpretación reproducible.

| Información | Interpretación permitida | Extrapolación indebida |
|---|---|---|
| Declaración del usuario | Conocimiento autopercibido. | Dominio verificado. |
| Material importado o leído | Posible exposición. | Comprensión. |
| Intento | Estrategia observable en una tarea. | Esfuerzo mental total. |
| Resolución con pistas | Desempeño condicionado al apoyo. | Incapacidad permanente o independencia plena. |
| Resolución sin ayudas observadas | Evidencia circunscrita a esas condiciones. | Garantía de ausencia de ayuda externa. |
| Variante nueva | Indicio de transferencia en el cambio probado. | Generalización universal. |
| Comprobación diferida | Evidencia de retención en ese momento. | Conocimiento permanente. |
| Registros contradictorios | Necesidad de examinar contexto y dificultad. | Promediar sin explicar el conflicto. |
| Evidencia antigua | Incertidumbre temporal. | Olvido demostrado. |

#### Cadena de justificación

```mermaid
flowchart TD
    A["Capacidad y condiciones"] --> B["Tarea que permite observarla"]
    B --> C["Intento con apoyos registrados"]
    C --> D["Observación localizada"]
    D --> E["Interpretación y alcance"]
    D --> F["Explicación alternativa"]
    E --> G["Comprobación discriminante"]
    F --> G
    G --> H["Nueva evidencia o incertidumbre explícita"]
```

Un resultado aislado puede sustentar más de una explicación. Si se pregunta por un diagrama ya conocido, una descripción exacta es compatible con comprensión del mecanismo y con memoria visual. Una prueba discriminante cambia el diagrama o introduce una condición que invalide la secuencia memorizada. Si la tarea no permite observar el razonamiento, ninguna sofisticación del evaluador recupera lo que no se registró.

#### Una misma materia, distintas capacidades

Caso ficticio de transformada de Fourier, diseñado para probar la interfaz. Las filas no describen a una persona real.

| Capacidad | Observación | Límite de la conclusión | Próxima prueba útil |
|---|---|---|---|
| Intuición física | Predice conservación del módulo ante retardo. | No abordó señales recortadas. | Cambiar la ventana de observación. |
| Definición | Reconstruyó la integral en Hz. | No se examinó otra convención. | Reescribir en frecuencia angular. |
| Derivación | Necesitó una indicación sobre sustitución. | Falta observar selección autónoma de método. | Proponer otra propiedad con cambio de variable. |
| Resolución | Completó varios problemas de patrón conocido. | No demuestra elección en un enunciado abierto. | Retirar el nombre de la propiedad. |
| Interpretación gráfica | Confundió fase no definida con fase cero. | El error se observó en una representación concreta. | Comparar dos representaciones del mismo punto. |
| Implementación | Simulación reproducible con recursos consultados. | Se desconoce si distingue discretización y modelo. | Identificar un artefacto de ventana. |
| Supuestos | Señaló integrabilidad, sin discutir otros marcos. | El criterio se acota al planteamiento elegido. | Preguntar cuándo conviene otra formulación. |
| Retención | Última actuación comparable hace varios meses. | Estado presente incierto. | Comprobación breve si el objetivo actual lo requiere. |
| Autonomía | Distinta según tarea y medio. | No permite etiquetar a la persona globalmente. | Comparar una actuación análoga con apoyos acordados. |

La pantalla de síntesis debería mostrar primero una decisión útil y su fundamento. Por ejemplo, «antes de repetir la integral, comprueba cómo interpretas los puntos en los que el módulo se anula». La persona puede abrir el detalle, solicitar otro desafío o discrepar. No presentar todos los indicadores como tareas pendientes simultáneas.

#### Qué permite ver cada clase de prueba

| Instrumento | Qué expone | Qué puede engañar al evaluador |
|---|---|---|
| Explicación libre | Organización espontánea y vocabulario disponible. | Elocuencia o reproducción literal. |
| Reconstrucción | Secuencia de razonamiento desde premisas identificadas. | Familiaridad con un ejemplo idéntico. |
| Contraejemplo | Condiciones de validez y razonamiento crítico. | Caso que viola una premisa en lugar de la conclusión. |
| Diagnóstico de errores ajenos | Localización y justificación de una discrepancia. | Adivinación basada en una pista editorial. |
| Cambio de representación | Traducción entre ecuación, gráfico, código y lenguaje. | Interfaz o notación desconocida que interfiere. |
| Predicción previa | Modelo operativo antes de observar resultado. | Revisión de la predicción después de ver los datos. |
| Diseño | Elección de compromisos y restricciones. | Plantilla ajena que oculta el razonamiento. |
| Defensa oral | Respuesta a objeciones y adaptación de una explicación. | Nerviosismo, barreras lingüísticas o transcripción errónea. |
| Problema incompleto | Capacidad de detectar información insuficiente. | Un evaluador que exige inventar datos para cerrar el caso. |
| Enseñanza | Capacidad de seleccionar ejemplos y reconstruir para otro. | Una analogía atractiva que deja de preservar el mecanismo. |
| Transferencia diferida | Uso en una situación modificada tras un intervalo. | Exposición intermedia no registrada o diferencia de dificultad. |

#### Qué hacer cuando confianza y desempeño difieren

Distinguir desconocimiento, error de interpretación, convención distinta, desliz algebraico, dificultad de representación, estrategia inadecuada, condición omitida, falta de transferencia, enunciado incompleto y error del propio evaluador. Proponer la observación más pequeña capaz de diferenciar causas. Permitir impugnación, contraejemplo, fuente alternativa y revisión humana.

La confianza previa es voluntaria. Confianza alta con fallo sugiere revisar calibración. Confianza baja con éxito sugiere explorar subestimación. Comparar varias observaciones antes de afirmar un patrón. Evitar juicios psicológicos.

La biblioteca privada de errores conserva qué parecía razonable, qué falló, cómo se detectó, qué lo corrigió y si reapareció. Una nueva dificultad puede proceder de mayor complejidad, distinta ayuda o un cambio de rúbrica. Antes de declarar regresión comparar tareas equivalentes.

Antes de un intento puede pedirse confianza voluntaria. Una respuesta incorrecta con alta seguridad merece comprobar supuestos. Un acierto con baja seguridad exige distinguir subestimación, azar y dificultad percibida. Acierto con alta seguridad aporta evidencia circunscrita. Fallo con baja seguridad puede representar una laguna ya reconocida. El sistema debe poder trabajar sin esta declaración y evitar etiquetas psicológicas.

<a id="sec-c5"></a>

### C.5. Grados de ayuda y papeles del tutor

Una observación puede justificar una intervención. En el caso anterior, preguntar «¿qué parte de la señal queda dentro de la ventana?» deja al estudiante la decisión sobre qué revisar. Mostrar de inmediato la deducción resuelta le ofrece otra clase de ayuda. Los niveles enumeran posibilidades disponibles a petición de la persona. Es posible omitir pasos o volver a un intento independiente.

0. Intento sin intervención.
1. Confirmación de dirección sin revelar el siguiente paso.
2. Pregunta orientadora.
3. Localización aproximada del problema.
4. Pista conceptual.
5. Caso análogo.
6. Procedimiento parcial.
7. Solución completa solicitada explícitamente.

Registrar la secuencia cuando sea relevante. Ver una solución antes de un reintento inmediato afecta a la interpretación de ese resultado. Conservar la oportunidad de resolver una variante más tarde. La escala no presupone que toda pista de nivel 4 revele menos información que cualquier ejemplo de nivel 5. Importa el contenido efectivamente mostrado.

**Roles elegibles.** Profesor, tutor socrático, crítico, compañero, alumno simulado, revisor, examinador, investigador y oponente. Cada rol requiere un objetivo y un límite de intervención. En modo alumno la IA pide aclaraciones y ensaya interpretaciones. En modo evaluador evita revelar la respuesta durante el intento. En modo exploración se puede solicitar una explicación completa sin atravesar obstáculos artificiales.

#### Cómo cambia la ayuda al cambiar de interlocutor

| Rol solicitado | Intervención preferente | Condición de interrupción |
|---|---|---|
| Profesor | Presentar fundamentos, ejemplo y alcance. | La explicación comienza a resolver una tarea que debía reservarse. |
| Tutor socrático | Localizar el último paso defendible y preguntar por el siguiente. | El estudiante carece del vocabulario mínimo o pide otra modalidad. |
| Examinador | Aclarar condiciones y conservar el intento antes de devolver información. | Se revela la respuesta o cambia el régimen de ayuda. |
| Crítico | Buscar un supuesto omitido o contraejemplo sustantivo. | No existe objeción fundada. Abstenerse de fabricar contradicciones. |
| Investigador | Formular hipótesis rivales y observaciones discriminantes. | Se confunde una conjetura con evidencia publicada. |
| Compañero | Comparar estrategias y ensayar decisiones. | Se pierde la identificación de contribuciones. |
| Alumno simulado | Pedir aclaraciones desde una audiencia elegida. | La interacción se convierte en una sucesión artificial de malentendidos. |
| Revisor | Mostrar el cambio, su motivación y el texto de respaldo. | La revisión base ya no coincide. |
| Oponente | Defender una alternativa razonable y reconocer sus límites. | El desacuerdo ya no responde a una alternativa intelectual válida. |
| Evaluador oral | Adaptar una repregunta al contenido de la explicación. | La calidad del audio impide interpretar la respuesta. |

#### El silencio también puede ser apropiado

Ante un estudiante que lleva tiempo sin escribir, el sistema ignora si está pensando, leyendo, dibujando fuera de pantalla o atendiendo otra responsabilidad. La ausencia de pulsaciones no demuestra bloqueo. Permitir solicitar una pregunta orientadora, acordar un recordatorio o continuar en silencio. La frecuencia de intervención es una preferencia contextual.

Cuando la persona pide «dame la solución», el modo exploratorio puede mostrarla. En una tarea cuya intención era comprobar autonomía, ofrecer cerrar el intento con su estado actual y continuar como estudio asistido. Si la persona decide proceder, conservar el cambio de condiciones sin castigo. El valor diagnóstico del intento previo puede ser alto aunque quede incompleto.

<a id="sec-c6"></a>

### C.6. Papel, escritura digital y explicación oral

Para distinguir una dificultad de cálculo de una dificultad de comunicación es necesario saber en qué medio se produjo la respuesta. El siguiente caso muestra por qué el paso de papel a texto introduce una segunda interpretación, esta vez a cargo del sistema de reconocimiento.

Imprimir una página vinculada a una actividad, resolver a mano, fotografiar, confirmar la transcripción y explicar un paso usando voz y pizarra. Una transcripción confunde un signo menos. La persona lo corrige antes de la evaluación. UMF conserva el original y la corrección del reconocimiento sin atribuir al estudiante un error matemático inexistente. Si decide no enviar el audio fuera del dispositivo, permitir conservarlo o aportar directamente texto.

Imprimir opcionalmente un identificador opaco de actividad y página. Evitar que revele identidad o diagnóstico. Aceptar una hoja sin identificador. Detectar regiones, preservar tachaduras, separar fórmula, dibujo y texto, presentar incertidumbre por fragmento y permitir corregir antes de promover a contenido del cuaderno. Una fotografía final no revela con certeza el orden de los pasos. Una secuencia de trazos puede conservarse con permiso, sin inferir esfuerzo de velocidad o pausas.

| Fase | Elemento conservado | Control previo al uso pedagógico |
|---|---|---|
| Captura | Imagen o trazo original, orientación y página. | Confirmar que la imagen corresponde a la actividad. |
| Segmentación | Zonas de texto, figura, ecuación y comentario. | Permitir mover límites y dejar una figura sin transcribir. |
| Reconocimiento | Lectura candidata, coordenadas y alternativas relevantes. | Resaltar exponentes, signos, subíndices y símbolos ambiguos. |
| Conversión | Texto, expresión o diagrama editable con enlace al original. | Mostrar pérdida de estructura o región omitida. |
| Revisión humana | Corrección y responsable de la intervención. | Distinguir restaurar lo escrito de corregir un razonamiento. |
| Integración | Bloque vinculado, revisión de destino y procedencia. | No sustituir un intento congelado por la versión corregida. |

Ejemplo crítico. Si la fotografía muestra claramente un signo positivo, el reconocimiento devuelve negativo y la estudiante lo restaura, solo cambia la transcripción. Si el original contiene un signo equivocado y ella lo corrige tras reconsiderar la derivación, hay una nueva intervención intelectual. Si el signo resulta ilegible, conservar ambigüedad. Los tres casos producen potencialmente la misma expresión final y requieren historiales distintos.

#### Qué tenía delante el estudiante cuando habló

Como ejemplo de vinculación temporal, entre 02:14 y 02:43 la persona explica el segundo término de la ecuación del bloque B7 en la revisión R9. Un cambio posterior no debe redirigir silenciosamente ese comentario al bloque actual. Permitir saltar del fragmento a la fuente, modificar la transcripción y conservar la distinción entre lo dicho y la edición posterior.

Ofrecer audio sin cámara, pizarra sin grabar cara, texto y modalidades adaptadas. El video aporta valor si recoge razonamiento visible, experimentos o demostraciones. Definir antes de grabar qué se guarda, dónde se procesa, quién puede verlo y cómo borrarlo. Una explicación oral no requiere analizar el rostro para valorar el contenido.

Una intervención de enseñanza especifica destinatario, propósito y límite de formalidad. Para un niño importa que la simplificación conserve el mecanismo central. Para un compañero puede exigirse la transición a una expresión formal. Un especialista puede cuestionar supuestos y condiciones de validez. Explicar algo de forma sencilla es especialmente valioso cuando el estudiante identifica por sí mismo dónde deja de funcionar la simplificación.

**Protocolo recomendado.** Primero ofrecer un intervalo de exposición sin interrupciones. Después recuperar una afirmación precisa y pedir un ejemplo. A continuación introducir una objeción o cambio de condición. Por último permitir una rectificación con las fuentes disponibles. Separar la explicación espontánea de la respuesta preparada y conservar los motivos de revisión que el alumno desee documentar.

El estudiante elige audiencia, propósito y medio. Una explicación para un niño debe conservar el mecanismo esencial y advertir dónde se rompe una analogía. Una sustentación técnica exige supuestos y defensa ante objeciones. Una respuesta escrita admite más revisión. La espontaneidad oral revela capacidades distintas. Mantener precisión conceptual y ajustar las exigencias de formulación.

Pesos iniciales ilustrativos para explorar rúbricas. No usarlos para calificar personas sin validación. Un error crítico no se compensa automáticamente con buena oratoria.

| Dimensión | Texto técnico | Oral espontánea | Clase divulgativa |
|---|---:|---:|---:|
| Corrección conceptual | 30 | 30 | 30 |
| Fundamentación | 20 | 15 | 10 |
| Precisión técnica | 20 | 10 | 5 |
| Estructura | 15 | 15 | 15 |
| Claridad | 10 | 15 | 20 |
| Adaptación a la audiencia | 5 | 5 | 15 |
| Preguntas imprevistas | N/A | 10 | 5 |

Si no hubo preguntas, declarar el criterio no observado. No confundir un fallo de transcripción con un error del estudiante. Evitar evaluar acento, rostro, seguridad aparente, muletillas, contacto visual o velocidad. La autocorrección razonada en directo merece registrarse.

**Decisión crítica sobre la rúbrica.** Conservar los pesos anteriores como hipótesis histórica para ensayos controlados. La primera implementación debería mostrar descriptores por dimensión y ejemplos localizados, evitando sumar una nota global. Dos explicaciones con igual suma pueden discrepar en su mecanismo esencial. Antes de permitir compensaciones entre dimensiones se necesita definir qué errores impiden una conclusión y examinar si distintos revisores los identifican de forma consistente.

#### Señales de una explicación adecuada a su público

- Enuncia el problema de forma que la audiencia pueda distinguirlo de un problema próximo.
- Introduce las entidades antes de depender de ellas o explica el motivo de una presentación anticipada.
- Relaciona una observación, una acción y su consecuencia cuando la materia requiere explicación causal.
- Identifica qué parte del ejemplo es específica y qué principio pretende ilustrar.
- Reconoce una condición en que la explicación sería insuficiente.
- Responde a una objeción imprevista sin exigir terminología innecesaria para la audiencia.
- Corrige una imprecisión de forma coherente y declara qué parte de su explicación anterior cambia.

Si la tarea pretende evaluar únicamente la comprensión de un mecanismo, una dificultad de pronunciación no debe degradar ese juicio. Si la capacidad evaluada fuera exponer oralmente, entonces la adecuación comunicativa sí pertenece al constructo y debe aparecer separada.

<a id="sec-c7"></a>

### C.7. Revisión humana y derecho a impugnar

Una explicación grabada puede ser correcta aunque el reconocimiento haya transcrito mal una palabra. Una justificación escrita puede apartarse de la solución esperada y seguir siendo válida. En ambos casos una objeción obliga a identificar qué instrumento produjo el juicio y qué parte de la actuación fue capaz de examinar.

**Propuesta D05 — Autoridad limitada de cada instrumento.** Un verificador puede comprobar una propiedad bien definida. Un modelo puede proponer un juicio y señalar el fragmento que lo motiva. El estudiante puede objetar y un revisor puede aportar otro juicio. El sistema conserva la identidad de cada intervención y las condiciones de su validez.

| Instrumento | Afirmación admisible | Condición de abstención |
|---|---|---|
| Comparación simbólica | Equivalencia bajo dominio y supuestos identificados. | Dominio incierto, resultado condicional o expresión no soportada. |
| Prueba numérica | Coincidencia dentro de una tolerancia y conjunto de casos indicados. | Ausencia de escala, valores mal condicionados o interpretación ambigua. |
| Simulador | Resultado para entorno, datos, parámetros y versión declarados. | Simulación incompleta o configuración no comparable. |
| Ejecución de programa | Casos concretos superados o fallidos. | Falta de aislamiento o invocación insegura, dependencias ausentes o tarea sin criterio. |
| Revisor generativo | Objeción o lectura argumentada de una respuesta. | Falta de contexto, fuentes inaccesibles o formulación ambigua. |
| Revisor humano | Juicio identificado, situado y discutible. | Conflicto de interés, evidencia incompleta o especialidad ajena. |

**Contraprueba matemática.** Una solución divide ambos lados de una ecuación por una expresión que puede ser cero. Un evaluador que solo compara con un valor de referencia podría aceptar el resultado aunque haya desaparecido una familia de soluciones. La tarea debe pedir el dominio, los pasos no reversibles y la comprobación de casos excluidos. Si un verificador no examina esos pasos, debe declarar el límite de su revisión.

#### Qué sucede después de una objeción

Una valoración preliminar puede ser publicada al estudiante, impugnada, suspendida, ratificada o sustituida. Si se corrige un instrumento, la valoración anterior no desaparece por defecto. La síntesis vigente debe señalar qué juicio utiliza y qué cambió. La interfaz permite comparar instrumentos sin sugerir que el usuario perdió capacidad entre dos cálculos realizados sobre la misma respuesta.

Una apelación debe poder incorporar otra convención matemática, un contraejemplo, una fuente adicional, una objeción al enunciado o un fallo de reconocimiento. Si se confirma un defecto sistemático, buscar otras valoraciones potencialmente afectadas por la misma combinación de instrumento y versión. Ofrecer revisión trazable. Evitar sobrescribir la historia de cientos de estudiantes mediante una reevaluación automática.

<a id="an-d"></a>

## D. Identidad, organización e historial de los contenidos

Este cuaderno responde a una pregunta del equipo de desarrollo. Si una explicación se mueve, se utiliza en dos cursos, se corrige y luego se publica, ¿qué debe seguir siendo reconocible? Para realizar la primera lectura basta recordar la distinción entre el elemento, la versión que tenía y los lugares donde se utiliza. Los nombres en inglés se proponen para facilitar su identificación en contratos y código.

[Todos los cuadernos](#consulta) · [Elementos](#sec-d1) · [Perspectivas](#sec-d2) · [Relaciones](#sec-d3) · [Revisiones](#sec-d4) · [Formatos](#sec-d5)

<a id="sec-d1"></a>

### D.1. Objetos y relaciones

Inés usó una explicación de su curso de Redes en Física. Al corregir el periodo de medición quiere actualizar el informe en preparación, conservar intacta la entrega anterior y regresar a la hoja en la que justificó su primera respuesta. Si el programa conserva únicamente un archivo con el texto más reciente, ya no puede satisfacer las tres peticiones a la vez.

La salida más sencilla consiste en reconocer la explicación a lo largo del tiempo, identificar cada redacción que merece conservarse y especificar qué redacción se utilizó en cada ocasión. El diccionario siguiente amplía esas distinciones. Cada objeto debe justificar su existencia por una operación que de otro modo sería ambigua.

**Propuesta D01 — Identidad contextual.** Usar identificadores persistentes para objetos editables y relaciones explícitas entre representaciones. Rechazar tanto la copia desconectada por curso como la fusión obligatoria en un concepto universal. Permitir que una idea permanezca localizada en un apunte hasta que el autor necesite relacionarla. El coste de ingresar información no debe crecer en proporción al número de ontologías posibles.

**Abierto.** No imponer una raíz semántica universal. Un archivo funciona bien como unidad de intercambio, una sección como unidad editorial, una afirmación como objeto de contraste, un intento como evidencia de proceso y un proyecto como unidad de intención. El diseño debe declarar cuál necesita cada operación.

| Plano | Verdad que registra | Autoridad primaria |
|---|---|---|
| Intencional | Qué quiere hacer la persona y qué deja fuera. | Estudiante. |
| Documental | Qué quedó escrito, dibujado o grabado. | Versión del artefacto y sus autores. |
| Organizativo | Cómo se agrupó y ordenó el material. | Autor de la estructura y revisores autorizados. |
| Conceptual | Qué afirmaciones y relaciones se proponen, con qué alcance. | Procedencia explícita y revisión. |
| Evidencial | Qué ocurrió en una tarea, en qué condiciones observables. | Registro de actividad y materiales asociados. |
| Inferencial | Qué interpretación se obtiene de la evidencia. | Evaluador identificado y procedimiento revisable. |
| Histórico | Qué cambió, desde qué base, cuándo y por qué. | Historial persistente con reglas de retención. |

#### Diccionario de los elementos del cuaderno

Los nombres orientan el diseño. No se prescribe una tabla, clase o servicio por fila.

| Objeto | Contenido mínimo y regla |
|---|---|
| Workspace | Ámbito de propiedad y trabajo, preferencias, dispositivos y políticas. |
| LearningSpace | Espacio con intención y título. Puede aparecer en varias clasificaciones. |
| Goal | Capacidad deseada, audiencia, profundidad, límites y fecha opcional. |
| Classification / View | Criterio de agrupación y consulta. Persistir su definición aparte de los resultados temporales. |
| Outline / Placement | Organización versionada y posición de una referencia dentro de ella. Mover la posición no crea otro concepto. |
| Section / Block | Unidad estructural o editable con identidad estable aunque cambie de título o número. |
| Artifact | Documento, código, dibujo o material producido, con origen y revisión. |
| Concept / Representation | Identidad conceptual revisable y presentación contextual con notación, idioma, propósito y supuestos. |
| Claim | Afirmación contrastable con condiciones y fragmentos de respaldo o discrepancia. |
| Relation | Extremos, dirección, tipo, alcance, autor, justificación, estado y versión. |
| Source / Anchor | Fuente identificada y referencia precisa a página, intervalo, fragmento o revisión. |
| Question / Hypothesis | Pregunta persistente y respuestas candidatas con objeciones y estado. |
| Revision / ChangeSet | Base, autores, operaciones, estado resultante, razón y procedencia. |
| Proposal / Review | Cambio pendiente y decisión por fragmento, con revisor y motivo opcional. |
| Activity / Attempt | Tarea, condiciones, respuesta, secuencia relevante y vínculos a versiones. |
| Assistance | Apoyo ofrecido, mostrado, declarado o utilizado cuando se conoce. Separar disponibilidad de uso efectivo. |
| Capability | Acción demostrable bajo condiciones, por ejemplo justificar una decisión de arquitectura. |
| Evidence | Observación ligada al intento, artefacto y condiciones exactas. |
| Assessment | Interpretación con criterio, evaluador, incertidumbre, límites y posibilidad de revisión. |
| LearningState | Síntesis derivada por capacidad, objetivo, fecha y condiciones. Reconstruible desde evaluaciones. |
| Job | Trabajo pendiente o ejecutado con versión de entrada, estado, coste, salida y manejo de fallo. |
| CreditEntry | Movimiento económico trazable. Un cambio pedagógico no debe reescribir el saldo silenciosamente. |

**Identidad.** Usar identificadores estables independientes de nombres, rutas, proveedor y posición. Distinguir objeto, revisión y aparición en una vista. Reutilizar una referencia conserva identidad. Duplicar produce otra identidad con procedencia. Dividir y fusionar requieren relaciones explícitas entre antecesores y sucesores. Conservar la posibilidad de separar objetos que se identificaron erróneamente como equivalentes.

**Ejemplo de consistencia.** La sección S8 aparece como tercer capítulo de un curso y como fundamento de un proyecto. La evidencia E9 refiere a la revisión B4 del bloque B. Mover S8 al capítulo quinto cambia una ubicación. Editar B crea B5. La vista del proyecto puede seguir la última versión o fijar B4. E9 sigue refiriendo a B4. Borrar una de las vistas no autoriza el borrado de E9.

#### Cómo se relacionan y qué se conserva al separarlos

| Relación | Regla de dominio propuesta | Caso que debe admitir |
|---|---|---|
| Espacio personal y objeto | Cada objeto privado tiene una autoridad identificable. Compartir crea autorizaciones y no cambia por sí solo la autoría. | Un cuaderno personal con un fragmento compartido. |
| Objeto y revisión | Un objeto puede acumular versiones. Una referencia histórica fija señala una revisión concreta. | Una afirmación hoy retirada conserva el sentido de una crítica de ayer. |
| Estructura y ubicación | Una estructura admite múltiples ubicaciones. Cada ubicación apunta a un objeto y conoce su posición dentro de esa estructura. | El mismo bloque aparece en dos organizaciones sin duplicar el contenido. |
| Afirmación y fuente | Relación de muchos a muchos con localizador y tipo de respaldo. | Una sección usa cuatro fuentes. Una cita sostiene solo una de sus afirmaciones. |
| Concepto y representación | Una representación puede relacionar varios conceptos. Una identidad conceptual puede tener expresiones diferentes. | Un gráfico describe módulo y fase. Una ecuación traduce una expresión previa. |
| Capacidad y tarea | Una tarea puede observar varias capacidades, cada una con su criterio y sus límites. | Una única defensa aporta datos de interpretación y argumentación. |
| Intento y asistencia | Un intento tiene cero o más intervenciones ordenadas y una condición inicial registrada. | Se pide una pista después de haber escrito un planteamiento propio. |
| Evidencia y valoración | Una evidencia puede ser revisada varias veces. Toda valoración identifica sus evidencias. | Evaluadores discrepantes sin duplicación del intento. |
| Preguntas y respuestas | Una pregunta admite respuestas rivales o parciales. Una respuesta puede originar preguntas nuevas. | Una duda reaparece en otro proyecto. |
| Vista y autorización | El permiso se verifica sobre el objeto y el resultado derivado, no solo sobre la pantalla. | El recuento de conexiones no revela la existencia de un curso privado. |

#### Cuándo dos expresiones designan una misma idea

Una «transformada de Fourier» citada en tres cursos no requiere que el alumno mantenga una ficha global perfecta. Puede empezar con tres representaciones. El sistema propone un vínculo cuando encuentra evidencia contextual. El estudiante acepta una identidad compartida para dos representaciones y conserva la tercera como analogía hasta revisar su convención. Si descubre una identificación falsa, debe poder separarlas sin trasladar automáticamente las evidencias ya registradas.

**Operaciones con consecuencias distintas.**

- Referenciar permite mostrar otro emplazamiento del mismo objeto. La edición de su contenido puede afectar a todas las apariciones que sigan la versión vigente. Advertirlo antes de una modificación amplia.
- Copiar crea una identidad nueva con procedencia opcional. Una edición posterior no cambia el original.
- Fijar conserva la revisión elegida aunque exista una más reciente. Es útil en un informe entregado o en una respuesta evaluada.
- Derivar genera un elemento con relación a la fuente. Una plantilla derivada de un índice no conserva el contenido privado del trabajo.
- Dividir mantiene localizables los predecesores y permite reasignar referencias con alcance preciso.
- Fusionar conserva las variantes de origen. Una equivalencia propuesta debe poder revocarse sin atribuir una valoración conjunta a cada predecesor.

**Invariante de contexto.** Un enlace a la última versión y una evidencia sobre una versión pasada deben poder coexistir. Si cambia el signo de una ecuación, la explicación de hace un año debe abrir la ecuación que realmente se mostró entonces. Solo una solicitud explícita puede presentar la comparación contra la ecuación corregida.

<a id="sec-d2"></a>

### D.2. Cómo se obtiene cada perspectiva

La identidad permite colocar un contenido en varios lugares sin duplicarlo. Falta decidir qué lugares interesa reunir en una vista. Al entrar en Cursos, Inés quiere reconocer asignaturas. Al entrar en Preguntas desea ver dudas que quizá atraviesen varias de ellas. Una perspectiva especifica qué se muestra como elemento principal y qué relaciones se hacen visibles entre esos elementos.

**Propuesta D02 — Perspectivas independientes para el usuario, identidad compartida cuando esté justificada.** Crear un curso genera su aparición en la clasificación Cursos. Un proyecto genera otra en Proyectos. El usuario no dibuja el nodo ni necesita crear una carrera que lo contenga. Una vista completamente desconectada es correcta cuando todavía no hay relaciones pertinentes.

Sea K(t) el conjunto de objetos, relaciones y atributos disponibles en un momento. La clasificación c en su versión v produce una vista G mediante una proyección.

$$
G_{c,t}^{(v)}=\Pi_c^{(v)}(K(t))
$$

La proyección filtra, agrupa, selecciona nivel de detalle y agrega conexiones. Puede necesitar reglas de pertenencia, selección explícita y una disposición visual guardada. Persistir la definición semántica aparte de posiciones, zoom y colores. Un cambio cosmético no implica una reorganización intelectual.

| Consulta | Qué permite distinguir |
|---|---|
| Mis datos de octubre con mi vista de octubre | Reconstrucción de lo que podía ver entonces. |
| Mis datos de octubre con la clasificación de hoy | Qué revela una organización posterior sobre el material anterior. |
| Mis datos de hoy con la clasificación de octubre | Qué cambió en el contenido manteniendo el criterio. |
| Mis datos actuales con dos criterios distintos | Qué relaciones revela u oculta cada organización. |

Si una clasificación posterior necesita campos que antes no existían, mostrar «sin clasificar» o una inferencia retrospectiva marcada. Nunca presentar esa inferencia como conocimiento registrado entonces. Si la disposición depende de un algoritmo no reproducible, guardar el resultado que se quiera preservar.

**Vistas previstas.** Cursos, disciplinas, proyectos, conceptos, capacidades, preguntas, fuentes, problemas, objetivos profesionales, investigaciones, períodos y condiciones de demostración. Admitir grafos específicos, mixtos y definidos por el usuario. El mismo material puede participar en un árbol jerárquico y un grafo transversal. Prohibir ciclos de contención dentro de un árbol. Las relaciones conceptuales pueden formar ciclos legítimos. Revisar los ciclos que se declaren prerrequisitos estrictos.

#### Qué especifica una clasificación guardada

Toda clasificación guardada debe poder expresar población elegible, criterio de pertenencia, forma de agrupación, granularidad, relaciones incluidas, reglas de agregación, filtros personales y selección manual. Separar la definición compartible de los colores, posiciones y preferencias privadas. Las excepciones manuales deben sobrevivir a la reconstrucción de un índice de búsqueda.

| Perspectiva | Nodo visible | Interpretación de una conexión | Pregunta de control |
|---|---|---|---|
| Cursos | Espacio académico. | Fundamentos compartidos o dependencia para una actividad. | ¿Qué apartados concretos justifican el vínculo? |
| Proyectos | Trabajo con un resultado previsto. | Herramienta, dato o capacidad reutilizable. | ¿Se puede transferir o solo se parece? |
| Disciplinas | Ámbito definido por el usuario o por un catálogo identificado. | Intersección conceptual o metodológica. | ¿Qué se pierde al agrupar? |
| Conceptos | Identidad o representación declarada. | Derivación, equivalencia, contraste o aplicación. | ¿Bajo qué supuestos? |
| Capacidades | Acción observable con condiciones. | Dependencia o complementariedad. | ¿Está demostrada o se propone comprobarla? |
| Fuentes | Recurso o edición. | Cita, fundamento compartido o discrepancia. | ¿Hay dependencia entre las fuentes? |
| Preguntas | Inquietud, problema abierto o hipótesis. | Refinamiento, bifurcación, objeción o posible respuesta. | ¿La respuesta cierra realmente la cuestión? |
| Objetivos | Resultado buscado y horizonte. | Ruta, alternativa, oportunidad o requisito. | ¿Qué preferencia cambia la recomendación? |
| Tiempo | Revisión, hito o actuación. | Antecesión, influencia declarada o contraste. | ¿Qué permite afirmar algo más que sucesión temporal? |
| Mixta | Selección de objetos de clases diferentes. | Camino con significado específico por tramo. | ¿Qué interpretación conjunta se justifica? |

Un camino Curso → Concepto → Proyecto permite descubrir una oportunidad. La afirmación «la persona ya es competente para desarrollar el proyecto» exige además evidencia de capacidades, recursos y condiciones de ejecución. La existencia del camino no la establece.

#### Una relación que necesita más de dos elementos

Algunas relaciones exigen más de dos participantes. La proposición «el conocimiento de X facilita resolver Y cuando se dispone de Z y se acepta S» pierde información si se reduce a un enlace binario. Para la primera implementación bastaría una relación identificable con contexto y referencias a condiciones. Reservar estructuras matemáticas más complejas para consultas que demuestren necesitarlas.

El modelo lógico puede expresarse inicialmente mediante tablas de objetos, ubicaciones, relaciones y extremos. La interfaz gráfica es una representación de consulta. Evaluar una base especializada solo cuando existan recorridos frecuentes, conjuntos representativos y una comparación que incluya memoria, latencia, recuperación y complejidad de instalación.

<a id="sec-d3"></a>

### D.3. Descubrimiento de relaciones y legibilidad

Una clasificación creada por el estudiante puede estar vacía de conexiones. En ese punto surge una dificultad nueva. ¿Con qué fundamento se propone enlazar Redes y Física? El depósito y la transferencia comparten una relación matemática. Muchos otros pasajes podrían compartir solo una palabra. La propuesta debe permitir examinar esa diferencia.

1. Detectar candidatos por referencias explícitas, nombres y símbolos, contexto, fuentes compartidas o similitud semántica. Ninguna señal aislada prueba identidad.
2. Proponer un tipo. Distinguir requiere, facilita, deriva de, generaliza, aplica en, comparte mecanismo, aproxima, contradice bajo ciertos supuestos, es equivalente bajo condiciones y habilita.
3. Mostrar extremos concretos, fragmentos, supuestos, motivo, límites y utilidad. Una fuente compartida puede justificar explorar una relación sin justificar que exista.
4. Registrar por separado la procedencia de la sugerencia, la calidad de su fundamento y la decisión personal de incorporar, aplazar, ocultar o rechazar. Una relación aceptada puede ser discutible.
5. Agregar en el nivel visible. Si quince relaciones internas sustentan un enlace entre dos cursos, permitir inspeccionarlas, deduplicarlas y distinguir la heterogeneidad. No tratar quince coincidencias léxicas como quince pruebas independientes.
6. Si cambia una premisa, marcar para revisión solo las relaciones potencialmente afectadas. Conservar las versiones previas y el razonamiento de cada sugerencia.

**Prueba adversa.** «Control» en teoría de control, control de acceso y control de versiones. No fusionar los tres objetos por su etiqueta. En sentido inverso, explorar si dos expresiones de Fourier con distinta notación representan formulaciones compatibles.

**Legibilidad.** Resumen global, expansión local a uno o dos saltos, filtros por propósito y tipo de relación, agrupación por nivel, búsqueda directa y alternativa en lista. Un mapa con 50 cursos y 300 conceptos por curso contiene 15 000 conceptos antes de contar evidencias. Ese volumen es un escenario de prueba, no una exigencia de renderizar todo. Evaluar si alguien encuentra y justifica una conexión, no cuántas aristas se dibujan.

**Hipótesis de ordenación.** Combinar pertinencia para el objetivo, evidencia, dependencia, novedad y similitud, descontando redundancia. Validar pesos con decisiones de estudiantes y especialistas. Permitir consultar resultados omitidos. Una puntuación de relevancia ordena la pantalla, nunca acredita verdad ni aprendizaje.

No mezclar tres dimensiones independientes. Una hipótesis de relación puede estar fuertemente sustentada y oculta por el usuario. Otra puede haber sido aceptada como intuición provisional con evidencia limitada. Una tercera puede ser visible porque está en discusión. Una columna única de «estado» que avance automáticamente de detectada a conocida confundiría procedencia, fundamento y elección.

Una función candidata para ordenar conexiones de dos objetos i, j dada una intención q es

$$
R_{ij}(q)=w_s S+w_d D+w_e E+w_u U(q)+w_n N-w_b B.
$$

S representa semejanza, D relevancia de la dependencia, E calidad del fundamento, U utilidad para la intención, N novedad y B redundancia. Esta formulación recupera una idea exploratoria. Antes de usarla, controlar escalas, evitar contabilizar dos veces señales correlacionadas y comparar contra ordenación simple por coincidencias explícitas. Un peso elevado de novedad podría favorecer asociaciones llamativas pero irrelevantes. Filtrar primero por permisos y validez del contexto. Un número no debe decidir si una relación es verdadera.

#### Cómo se llega desde dos cursos hasta los fragmentos relacionados

```mermaid
flowchart TD
    A["Perspectiva de cursos"] --> B["Ingeniería inalámbrica"]
    A --> C["Redes programables"]
    B --> D["Coordinación entre controladores"]
    C --> E["Políticas y control de red"]
    D --> F["Analogía bajo revisión"]
    E --> F
    F --> G["Posible aplicación en un proyecto"]
    F --> H["Límite de la comparación"]
    H --> I["Restricciones temporales diferentes"]
```

La pantalla de cursos puede mostrar un solo enlace. Al seleccionarlo se identifican las dos secciones, el argumento funcional y el límite de la analogía. Si el estudiante elige conservar únicamente la pregunta, se crea una relación con esa pregunta. En ningún momento resulta necesario reordenar todo el mapa personal.

#### Qué mostrar a cada escala

| Escala | Información que se presenta | Acción de profundización |
|---|---|---|
| Espacio personal | Clasificaciones disponibles y regiones elegidas. | Seleccionar un criterio o recuperar una vista guardada. |
| Colección | Cursos, proyectos o disciplinas como unidades. | Abrir un nodo o comparar dos conexiones agregadas. |
| Organización interna | Unidades y capítulos. | Desplegar el árbol o cambiar a documento continuo. |
| Contenido | Secciones, preguntas y conceptos. | Abrir una relación específica y sus representaciones. |
| Argumento | Afirmación, expresión, supuesto, derivación o contraejemplo. | Comparar formulaciones y referencias. |
| Fundamento e historia | Fragmento de origen, motivo de revisión y actuaciones. | Reconstruir condiciones o iniciar una nueva comprobación. |

No obligar a atravesar las seis escalas. Una búsqueda directa puede abrir una afirmación y ofrecer después las organizaciones en las que participa. Si la persona expande dos vecindarios del grafo, mantiene la posibilidad de regresar al mismo foco y nivel de detalle.

La pertinencia visual y la relevancia intelectual pueden diferir. Un concepto muy conectado domina un dibujo aun cuando el usuario esté buscando una excepción periférica. Permitir fijar la tarea y ocultar concentraciones de enlaces sin borrar relaciones. La vista en lista debe proporcionar acceso equivalente a razón, fuente, límites y acciones.

<a id="sec-d4"></a>

### D.4. Guardado, revisión e integración

Una distinción práctica ayuda a leer esta sección. **Guardar** protege el trabajo en curso aunque todavía sea incoherente. **Confirmar una revisión** conserva una forma de ese trabajo que interesa identificar y comparar. **Publicar** selecciona una versión y una audiencia. Un borrador puede guardarse muchas veces antes de que su autor quiera registrar una razón. Una revisión puede quedar siempre en privado.

Si Inés traslada la sección a un nuevo capítulo sin alterar su contenido, interesa conservar la reorganización. Si cambia «tiempo activo» por «tiempo total», dos palabras alteran la conclusión. Si corrige veinte erratas, habrá cambiado más caracteres con consecuencias menores. Esta desigualdad entre tamaño e importancia determina qué debe mostrar la comparación.

**Propuesta D03 — Historial por significación y reconstrucción.** Mantener persistencia frecuente y puntos de revisión comprensibles. Git inspira mecanismos útiles. El usuario no necesita conocer ramas, confirmaciones o fusiones para tomar una decisión editorial.

| Escala | Propósito | Política inicial |
|---|---|---|
| Deshacer y rehacer | Corregir la edición inmediata. | Local, rápido y separado del historial pedagógico. |
| Autoguardado | Recuperar trabajo tras un cierre. | Agrupar operaciones y mostrar cuándo son durables. |
| Revisión | Comparar estados significativos. | Conservar base, resultado, autoría y objetos afectados. |
| Hito | Explicar una decisión intelectual. | Etiqueta y comentario opcional del estudiante. |
| Rama | Explorar una interpretación o estructura alternativa. | Conservar ancestro común, alcance y decisión de integración. |
| Evidencia | Registrar una demostración en condiciones concretas. | Fijar revisiones relevantes y evitar redirecciones silenciosas. |

No exigir un mensaje por cada guardado ni registrar pulsaciones por defecto. Ofrecer sugerencias de hitos tras una reorganización, un cambio de supuesto, una pregunta resuelta o una corrección importante. Permitir suprimir sugerencias.

#### Cómo leer una comparación

- **Textuales.** Adición, eliminación, sustitución y movimiento. Verde y rojo acompañados por símbolos, texto y navegación accesible.
- **Estructurales.** Cambio de orden, división, fusión, nueva dependencia, cambio de clasificación o profundidad.
- **Conceptuales.** Supuesto añadido, interpretación reemplazada, generalización, restricción, cambio de notación o conclusión. Toda clasificación semántica automática se presenta como propuesta.
- **Evidenciales.** Antes resolvió un caso conocido con ayuda. Hoy explicó una variante sin pistas observadas. Comparar dificultades y condiciones antes de sugerir evolución.
- **Procedencia.** Diferenciar «redactó», «propuso», «transcribió», «editó», «aceptó», «verificó» y «explicó». Aceptar un párrafo generado no convierte al estudiante en su autor intelectual original.

Una comparación completa responde cinco preguntas. ¿Qué se modificó? ¿Cómo cambió la organización? ¿Qué afirmación depende de ese fragmento? ¿Qué motivó la decisión? ¿Qué observación posterior permite sostener una mejora? Las dos últimas pueden quedar legítimamente sin respuesta. No inventar una explicación retrospectiva para completar una ficha.

| Operación | Cambio documental | Consecuencia formativa admisible |
|---|---|---|
| El estudiante renombra «Control» como «Coordinación entre escalas». | Cambia el título. | Ninguna inferencia sin inspeccionar el motivo. |
| La IA reescribe la definición y el alumno la acepta. | Mejora potencial del texto y nueva atribución. | Exposición o revisión contextual, según lo observado. |
| El alumno rechaza la propuesta con un contraejemplo. | Puede no cambiar ningún carácter. | Evidencia posible de evaluación crítica. |
| Se elimina una derivación para adaptar una clase a principiantes. | El documento pierde detalle. | Puede mejorar la adaptación al público. No indica pérdida de conocimiento. |
| Se responde otra vez con menos apoyo y una tarea comparable. | El cuaderno puede permanecer idéntico. | Evidencia de desempeño bajo otras condiciones. |
| Se recupera una interpretación descartada. | Nueva revisión basada en material anterior. | Puede indicar exploración o discrepancia. Evitar etiquetar regresión automáticamente. |

#### Cuando la página cambia mientras se prepara una sugerencia

`Solicitud sobre R12 → propuesta pendiente → revisión por fragmento → validación → nueva revisión o descarte`.

Si la persona modifica el documento a R13 antes de recibir la propuesta, identificar los bloques tocados, comprobar cambios de contexto y presentar una comparación con la base. Integrar partes independientes solo bajo la política de revisión elegida. Si hay conflicto, ofrecer conservar ambas, resolver manualmente o solicitar una propuesta nueva. No sobrescribir R13. Si la respuesta se reintenta, impedir una segunda aplicación accidental.

**Restauración.** Recuperar contenido anterior crea una revisión nueva vinculada al origen. Mantener acontecimientos posteriores y evidencias históricas salvo eliminación deliberada. Una función de borrado por privacidad debe explicar el alcance en copias, índices y respaldos. La promesa de historial no autoriza conservación ilimitada.

**Propagación.** Corregir una premisa activa una lista razonada de consecuencias posibles. Una cita que solo menciona la premisa, una derivación que depende de ella y un contraejemplo que la cuestiona merecen tratamientos diferentes. Ofrecer «sigue siendo válido», «necesita revisión», «no aplica» o «pendiente». Evitar invalidación en cascada sin contraste.

Ejemplo de cálculo de impacto. La afirmación A interviene en una demostración D, una simulación S y una comparación histórica H. D depende de A como premisa, S utiliza una aproximación más restrictiva y H documenta que A se enseñaba en cierto curso. Si A se corrige, D merece revisión prioritaria, S requiere comprobar el régimen de aproximación y H puede conservarse con una nota histórica. Seguir enlaces indiscriminadamente produciría falsos positivos y alertas agotadoras.

La revisión de consecuencias debe poder interrumpirse, agrupar objetos equivalentes, mostrar un camino de justificación y registrar por qué se descartó una alerta. Evitar volver a abrir todos los objetos tras una corrección de estilo. Una clasificación semántica dudosa debe ser impugnable.

#### Explorar dos interpretaciones sin elegir todavía

Se consideran dos modelos explicativos rivales de un fenómeno. Un estudiante desarrolla predicciones en dos ramas a partir de la misma pregunta. El sistema permite conservar ambas sin declarar una ganadora. Al recibir nuevos datos, el usuario puede integrar la predicción de una rama con la metodología de otra dejando explícita la incompatibilidad restante.

Una fusión de archivo puede acabar sin conflictos de texto y conservar afirmaciones lógicamente incompatibles. Por ello, distinguir reconciliación editorial, revisión conceptual y decisión de adopción. Eliminar una rama del panel no debe eliminar una referencia que forma parte de una evidencia. Al solicitar borrado definitivo se tiene que mostrar qué referencias dejarán de estar disponibles.

#### La fecha del trabajo y la de incorporación pueden diferir

Un estudiante importa en diciembre un trabajo fechado en abril. La actuación original puede corresponder a abril, el registro en UMF a diciembre y la valoración a enero. Registrar el tiempo declarado del acontecimiento, la fecha de incorporación, la procedencia y la fecha de cada evaluación. El estado «lo que UMF sabía en junio» excluye ese material. «Mi trabajo atribuido a abril, visto hoy» puede incluirlo con la debida advertencia. La diferencia protege contra reconstrucciones históricas engañosas.

La integración entre ramas de un mismo documento y la integración entre conversaciones comparten la necesidad de conservar procedencia, pero difieren en un punto decisivo. Dos ramas pueden compartir un texto de partida. Dos conversaciones independientes pueden no tener ningún antecedente común. En este último caso se debe reconstruir la relación entre las preguntas y sus condiciones antes de decidir qué frases se pueden reunir. El [cuaderno A](#an-a) desarrolla ese caso.

<a id="sec-d5"></a>

### D.5. Tipos de contenido, formatos e independencia del archivo

Un lector de la entrega solo necesita una publicación legible. Su autor necesita además editarla. Para retomar una investigación puede necesitar la condición que motivó un cambio y el registro al que remitía. Estas tres consultas determinan qué debe sobrevivir al pasar del cuaderno a otro formato.

El cuaderno debe servir para trabajar, incluso cuando el estudiante desactiva la IA. Admitir texto libre y elementos enriquecidos sin obligar a tipificar cada oración. Cada apartado delimita una pregunta de trabajo. Una misma idea puede ser pertinente en otros apartados sin que sea necesario duplicar su contenido.

| Familia | Elementos que debe poder conservar |
|---|---|
| Exposición | Definición, afirmación, interpretación, supuesto, ejemplo y contraejemplo. |
| Formalismo | Fórmula, notación, unidad, teorema, derivación, demostración y condiciones de validez. |
| Práctica | Problema, intento, solución, pista, prueba, error y revisión. |
| Experimentación | Código, parámetros, entorno, datos, gráfico, resultado y límites. |
| Investigación | Pregunta, hipótesis, fuente, fragmento, objeción, evidencia y conclusión provisional. |
| Medios | Documento original, trazo, imagen, audio, video, transcripción y marcas temporales. |
| Colaboración | Comentario, sugerencia, decisión de revisión, autor y permisos. |

#### Qué representación tendrá autoridad al editar

| Alternativa | Ventaja principal | Riesgo dominante | Ensayo que permitiría descartarla |
|---|---|---|---|
| Archivos Markdown o Typst como única autoridad | Acceso fuera del producto, herramientas existentes y edición manual. | La identidad de fragmentos y evidencias se vuelve frágil ante reescrituras externas. | Reordenar y dividir capítulos en otro editor y recuperar referencias inequívocas. |
| Base cerrada como única autoridad | Integridad de enlaces, operaciones y consultas. | Dependencia de una aplicación para leer años de trabajo. | Abrir un archivo personal sin UMF ni servicios remotos. |
| Modelo estructurado con originales, exportaciones y correspondencia explícita | Identidad estable e intercambio según la tarea. | Dos autoridades en conflicto si se permite editar todo en cualquier lugar sin conciliación. | Modificar ambas copias, importar con conflictos y verificar que no se pierden cambios. |

Se recomienda la tercera alternativa, con **una autoridad de edición por artefacto y por revisión**. Para una fuente Typst administrada externamente, el archivo fuente es la autoridad del cuerpo y UMF conserva referencias y anotaciones. Para un cuaderno nativo, manda la revisión estructurada y las exportaciones son derivados. Para importar una modificación externa usar comparación explícita. Este reparto evita una ambigüedad que la palabra «híbrido» por sí sola no resuelve.

- Mantener un modelo estructurado versionado para identidades, relaciones, ubicaciones y revisiones. Conservar los originales que el usuario decida incorporar y tenga derecho a guardar.
- Markdown para escritura ligera e intercambio. LaTeX para notación e interoperabilidad matemática. Typst para composición científica y documentos de alta calidad. PDF para distribución, lectura y anotación.
- Admitir edición de fuente cuando corresponda. Una importación compleja puede contener macros o diagramas que el editor no entienda. Conservar el fragmento original, explicar qué puede editarse visualmente y evitar conversión destructiva.
- Separar tres operaciones. Exportar una publicación genera un producto legible. Exportar el archivo personal conserva historia y vínculos. Crear un respaldo prepara una restauración comprobable.
- La ida y vuelta entre formatos puede perder semántica. Por conversión registrar origen, versión del conversor, advertencias y pérdidas. Comprobar una muestra con fórmula, tabla, cita, imagen, macro y audio antes de anunciar compatibilidad.

#### Qué se conserva en cada salida

| Elemento | Publicación PDF | Fuente editable | Archivo personal restaurable |
|---|---|---|---|
| Texto, ecuaciones y figuras | Representación visual. | Conservar construcciones reconocidas y advertir pérdidas. | Conservar fuentes y revisiones autorizadas. |
| Diagrama interactivo | Imagen o versión estática elegida. | Datos y descripción cuando el formato lo permita. | Disposición y relaciones reconstruibles. |
| Grabación privada | Excluida por defecto. | Referencia solo si fue elegida. | Medio incluido según permisos y selección. |
| Historial, intentos y evaluaciones | Excluidos salvo elección deliberada. | Anexo separado si se solicita. | Evidencias y revisiones vinculadas con manifiesto. |
| Fuentes externas | Cita y localizador. | Bibliografía y fragmentos autorizados. | Copia permitida o indicación explícita de dependencia externa. |

Una previsualización profesional debe admitir fórmulas numeradas, referencias cruzadas, figuras, tablas, citas y bibliografía, con errores asociados a ubicaciones precisas. Si falla la compilación, conservar el último resultado correcto con indicación de antigüedad. Nunca confundir una representación antigua con la revisión en pantalla.

#### Recuperar el trabajo fuera de U-MindFlow

Sin suscripción y sin acceso remoto, abrir el archivo local, localizar una fuente, comparar versiones, exportar un conjunto autocontenido, restaurarlo en otra instalación y leer contenidos esenciales en formatos abiertos. Identificar explícitamente referencias externas que no puedan incluirse. Esta trayectoria debe probarse antes de confiar trabajos irremplazables al sistema.

El archivo de intercambio debe permitir recorrer al menos una pregunta, su respuesta anterior, el cambio de criterio, la fuente y una evidencia posterior sin ejecutar el servicio comercial. Entregar un índice legible y datos estructurados, además de las exportaciones escogidas. Para cada tipo no interoperable declarar qué información solo puede leerse, cuál puede editarse y cuál se omitió. La prueba decisiva es abrir el conjunto en un equipo limpio y localizar una decisión sin acceder a la instalación original.

<a id="an-e"></a>

## E. Decisiones de arquitectura y operación

Los apartados anteriores describen qué información merece conservarse. Ahora hay que determinar dónde residirá, quién puede cambiarla y qué consecuencias tiene una interrupción. Esta es la razón para examinar la distribución del sistema después de estudiar las operaciones del cuaderno.

[Todos los cuadernos](#consulta) · [Vocabulario](#sec-e1) · [Arquitectura](#sec-e2) · [Escritorio](#sec-e3) · [Revisión](#sec-e4) · [Restauración](#sec-e5) · [Privacidad](#sec-e6) · [Rendimiento](#sec-e7) · [GPT](#sec-e8) · [Google y portabilidad](#sec-e9)

<a id="sec-e1"></a>

### E.1. Vocabulario básico para la primera aplicación de escritorio

Un **proceso** es una instancia de un programa en ejecución. La ventana que presenta el cuaderno y el programa que procesa una grabación pueden tener cargas y permisos distintos. Un **módulo** agrupa código con una responsabilidad definida. Muchos módulos pueden ejecutarse en un mismo proceso. Un **servicio remoto** exige comunicación con otro entorno, por ejemplo para consultar un modelo de lenguaje.

Una **interfaz de programación**, o API, define cómo solicitar una operación y cómo interpretar el resultado. Un **adaptador** convierte esa solicitud al formato de una herramienta concreta. Si el cuaderno pide «preparar una propuesta de revisión» mediante una definición propia, puede cambiar el proveedor encargado de elaborarla sin cambiar el significado de «aceptar este fragmento».

Un **monolito modular** reúne módulos diferenciados en una unidad de despliegue. Puede convivir con la distribución de servicios. Por ejemplo, el mismo programa local administra el editor, las referencias y las versiones. Otra máquina puede ejecutar una transcripción costosa. La elección depende de qué operaciones requieren estar disponibles juntas y cuáles toleran espera, fallo o sustitución.

Una **transacción** agrupa cambios para que el sistema pueda confirmar su resultado como una unidad. Cuando alguien acepta una integración, guardar el texto nuevo sin su procedencia podría dejar una historia falsa. En cambio, que el buscador tarde unos segundos en encontrar la revisión no invalida el guardado. Esa diferencia permite decidir qué debe confirmarse junto y qué trabajo puede realizarse más tarde.

<a id="sec-e2"></a>

### E.2. Responsabilidad local y coordinación remota

**Propuesta D07 — Escritorio como hipótesis preferente de trabajo prolongado.** La razón principal es la combinación de materiales propios, composición científica, continuidad local, herramientas de procesamiento y necesidad de recuperación. «Será pesado» no demuestra que una aplicación web sea inviable. Una interfaz de escritorio puede bloquearse, consumir demasiada memoria o depender por completo de servicios externos.

| Criterio | Web centrada en servidor | Escritorio con núcleo local | Estrategia propuesta |
|---|---|---|---|
| Probar sin instalación | Acceso inmediato. | Exige paquete compatible. | Probar recorrido de lectura o consulta acotada sin duplicar el editor completo. |
| Biblioteca personal extensa | Requiere política de almacenamiento, carga y acceso. | Permite administrar archivos y herramientas locales. | Mantener originales elegidos localmente y sincronización selectiva. |
| Procesamiento intensivo | Puede trasladar coste y colas al servidor. | Depende de capacidad y batería del equipo. | Elegir por tarea, consentimiento y coste. |
| Trabajo sin conexión | Posible con diseño de persistencia y caché. | Viable con núcleo independiente de la cuenta. | Probar desconexión prolongada, reinicio y exportación. |
| Equipos universitarios restringidos | Suele facilitar acceso. | Puede impedir instalación. | Investigación con laboratorios reales antes de presuponer disponibilidad. |
| Tableta, lápiz y teléfono | Amplia accesibilidad, capacidades variables. | Requiere tratamiento específico por sistema. | Diseñar captura como operación intercambiable con importación manual. |
| Evolución de datos | Migración central con variantes de clientes. | Muchas versiones locales y fallos independientes. | Formatos versionados y migración recuperable. |
| Privacidad | Depende de qué se transmite y conserva. | Menor necesidad de transmitir, pero riesgo local. | Elegir límites por operación y permitir inspeccionarlos. |

**Condición de reconsideración.** Si el estudio de usuarios muestra que la mayoría solo dispone de equipos sin privilegios de instalación o usa principalmente tabletas, priorizar otro cliente para las funciones esenciales. El dominio y los formatos no deben depender del mecanismo de ventanas elegido.

#### De la ventana a la versión guardada

Supongamos que Inés acepta una propuesta que aclara cuándo comenzó la pausa. El sistema tiene que responder a cinco preguntas en un orden concreto.

1. **Qué autorizó.** La interfaz entrega la selección de cambios aceptados, el identificador de la página y la versión que se utilizó para compararlos. No basta con entregar el texto final si la interfaz perdió la decisión sobre los apartados excluidos.
2. **Si la autorización sigue siendo aplicable.** El núcleo comprueba la versión actual. Si Inés acaba de corregir ese mismo intervalo en otra ventana, se detiene la sustitución y se muestran ambas ediciones.
3. **Qué se debe confirmar junto.** La nueva redacción, los fragmentos a los que remite y las decisiones de integración forman un conjunto. En el caso simplificado, los tres se guardan en una transacción local.
4. **Qué se puede reconstruir.** El índice de búsqueda, la miniatura y el mapa se actualizan después. Si el equipo se apaga en ese instante, el programa conserva la revisión y puede reconstruir lo pendiente.
5. **Qué puede enviarse fuera.** Un servicio remoto solo recibe lo necesario para la tarea autorizada. Si la corrección se elaboró a mano y el archivo es local, completar el cambio no requiere contactar a ningún proveedor.

El resultado explica por qué conviene mezclar estilos de arquitectura. La revisión depende de elementos que deben mantenerse juntos. Generar una propuesta, rehacer el índice de búsqueda y compartir una copia admiten otros ritmos de trabajo y otras formas de recuperación. El dibujo siguiente representa una posible distribución futura. Para empezar, basta con el recorrido local.

#### Cómo se comunican los componentes

```mermaid
flowchart TD
    A["Escritorio y editor"] --> B["Casos de uso locales"]
    B --> C["Dominio de UMF"]
    B --> D["Almacenamiento y archivos"]
    B --> E["Trabajos locales aislados"]
    B --> F["Adaptador remoto opcional"]
    G["Móvil o web futura"] --> H["API de UMF"]
    F --> H
    H --> I["Identidad, permisos y consumo"]
    H --> J["Sincronización y colaboración"]
    H --> K["Tareas remotas"]
    K --> L["IA y análisis de fuentes"]
    K --> M["Multimedia y cómputo"]
    L --> N["Proveedores sustituibles"]
    M --> N
```

Esta figura distingue responsabilidades finales. La primera entrega puede incluir una aplicación, un archivo local y una pasarela delgada para solicitudes externas. No exige un orquestador, una cola distribuida ni servicios independientes para todas las capacidades.

| Activo o decisión | Autoridad | Coordinación y fallo tolerable |
|---|---|---|
| Cuaderno privado, clasificaciones y borradores | Estudiante mediante su espacio local. | Versiones locales durables aun si la red falla. |
| Documentos compartidos | Reglas acordadas del espacio compartido. | Conflictos visibles, revisiones base y permisos por objeto. |
| Sugerencia de IA | Proveedor produce una salida. UMF valida y la persona decide si incorporarla. | Una respuesta tardía nunca reemplaza la versión reciente. |
| Evidencia y evaluación | Registro original separado del juicio identificado. | Reevaluaciones añadidas sin reescribir el juicio anterior. |
| Grafo, búsqueda y vectores | Derivados reconstruibles de datos autorizados. | Se pueden invalidar y reconstruir sin perder el cuaderno. |
| Saldo pagado | Servicio económico remoto. | Conciliación idempotente, estado pendiente visible. |
| Acceso a Drive | Propietario y permisos concedidos a la integración. | Revocar acceso detiene nuevas lecturas y escrituras externas. |

**Disponibilidad mínima.** Sin red ni cuenta deben sobrevivir apertura del archivo local, creación y edición manual, navegación e historial local, consulta de evidencia guardada y salida del servicio. Las sugerencias remotas, la colaboración viva y la conciliación de saldo pueden degradarse. Mostrar qué está disponible, pendiente o bloqueado y por qué.

#### Qué puede cambiar sin afectar al resto

En la tabla, *dominio* significa el conjunto de reglas propias de UMF, como impedir que una propuesta reemplace una revisión más reciente sin conciliación. Un *caso de uso* coordina la aplicación de esas reglas ante una acción concreta. Un *adaptador* permite leer un archivo o consultar un servicio determinado sin obligar a que la regla dependa de él.

La arquitectura llamada hexagonal aplica esa separación mediante interfaces propias. Una *cola* conserva trabajos pendientes que otro componente atenderá cuando pueda. Un *evento* comunica que algo ya ocurrió, por ejemplo que una revisión quedó confirmada. Un modelo de lectura es una representación preparada para responder rápidamente a una consulta. Por ejemplo, el resumen de cursos puede reconstruirse desde las secciones y sus vínculos. La sigla CQRS se refiere a separar la forma de escribir cambios de la forma de consultar los resultados. Una consulta rápida no requiere por sí misma incorporar ese patrón.

La interfaz convierte acciones en solicitudes y presenta resultados. Los casos de uso coordinan operaciones. El dominio expresa decisiones sin conocer ventanas, proveedores ni SQL. Los adaptadores implementan persistencia, procesamiento y comunicación mediante contratos propios. Los eventos de interés se emiten después del estado durable correspondiente.

| Estilo | Aplicación | Señal para ampliar o descartarlo |
|---|---|---|
| Modular y hexagonal | Reglas independientes de la interfaz, las bases de datos, los proveedores y los protocolos. | Un caso de uso debe probarse sin abrir ventanas ni llamar a Internet. |
| Eventos internos | Actualizar índices, vistas y avisos tras una revisión durable. | Usar invocación directa cuando basta una operación simple. |
| Cliente y servidor | Sincronización, cuotas, cuentas y pasarela de proveedores. | Evitar viajes de red para edición normal. |
| Colas y trabajadores | Reconocimiento de texto en imágenes, audio, video, importaciones largas y modelos. | Separar cuando se necesite cancelar, reintentar, aislar recursos o escalar. |
| Servicios independientes | Componentes con cargas, ciclos o autoridades distintas. | Extraer solo cuando el beneficio medido supere coordinación, observabilidad y mantenimiento. |
| Modelos de lectura separados, CQRS selectivo | Proyecciones costosas del grafo y líneas temporales. | Empezar por consultas simples e índices. |
| Reconstrucción desde eventos, selectiva | Historia que requiera reproducir operaciones. | Comparar con instantáneas y diferencias. No registrar toda pulsación. |
| Extensiones | Verificación y herramientas por disciplina. | Empezar con contratos internos. Abrir plugins externos exige aislamiento y permisos. |

**Riesgo de acoplamiento distribuido.** Separar sesenta procesos que deben coordinar cada pulsación produce un sistema distribuido con los acoplamientos de una aplicación indivisible. Una frontera útil especifica datos propios, errores, garantías, política de reintentos, responsable y prueba de sustitución.

#### Decisiones que conviene aplazar

- **Un único servicio remoto propietario del conocimiento.** Simplifica algunos cambios de versión, pero convierte indisponibilidad de red y cierre del servicio en obstáculos para leer trabajo propio.
- **Un proceso independiente por responsabilidad.** Multiplica coordinación, contratos y diagnóstico sin demostrar que exista una carga que lo exija.
- **Plugins públicos desde el primer prototipo.** Obligan a estabilizar una API y resolver privilegios antes de conocer dos extensiones reales.
- **Almacenar cada interacción como evento perpetuo.** Facilita ciertos análisis retrospectivos, pero aumenta coste, exposición de borradores y dependencia de reglas antiguas.
- **Microservicios como garantía de futuro.** La distribución irrelevante puede encarecer cambios si distintos servicios comparten esquemas y requieren despliegue conjunto.

<a id="sec-e3"></a>

### E.3. Aprendizajes técnicos y ejecución de tareas

El paso desde una aplicación web se entiende mejor siguiendo una pulsación de «Guardar». La ventana recoge lo que la persona escribió. El componente con permiso de escritura comprueba el destino, valida la revisión y solicita la operación al almacenamiento local. Solo tras la confirmación puede mostrarse «guardado en este equipo». Una réplica remota, si existe, tendrá su propio estado. Distinguir ambas confirmaciones resulta crucial cuando la conexión se interrumpe.

Tauri es una opción para construir una ventana de escritorio con tecnologías web. La interfaz se presenta dentro de una WebView, un componente que muestra contenido web en una aplicación. Se comunica mediante mensajes con el núcleo que realiza las operaciones locales. Diseñar operaciones de dominio limitadas, por ejemplo `move_section`, en vez de conceder acceso genérico al disco. Verificar permisos en la capa con autoridad. La UI presenta intención y estado. El núcleo valida y conserva. Una tarea intensiva no debe congelar la interfaz.

| Pregunta de escritorio | Experimento técnico |
|---|---|
| ¿Qué ocurre al cerrar durante el guardado? | Interrumpir entre pasos y comprobar el último estado confirmado. |
| ¿Qué pasa si falta espacio o permiso? | Mostrar fallo explícito, mantener borrador recuperable y ofrecer otro destino. |
| ¿Puede abrir el mismo cuaderno en dos ventanas? | Comprobar revisión base y tratar escrituras concurrentes. |
| ¿Y si modifica el archivo con otro editor? | Detectar cambio externo, comparar y decidir antes de reemplazar. |
| ¿Cómo se actualiza quien lleva meses sin abrir UMF? | Restaurar un archivo antiguo, migrar una copia y verificar su recuperación. |
| ¿Funciona fuera de la máquina de desarrollo? | Construir instalador y probar en una instalación limpia sin herramientas de desarrollo. |
| ¿Qué ocurre al suspender o desconectar un equipo? | Reanudar tareas, reconocer trabajos interrumpidos y no duplicar efectos. |

#### Qué cambia para quien ha desarrollado en la web

| En una aplicación web conocida | En el escritorio de UMF | Error de diseño frecuente |
|---|---|---|
| Controlador HTTP | Comando limitado del puente con el núcleo. | Exponer una operación genérica que permita operar sobre cualquier ruta. |
| Servicio de aplicación | Caso de uso local con persistencia y tareas. | Trasladar las reglas al componente visual porque allí vive el estado actual. |
| Sesión de usuario | Espacio abierto, ventanas, permisos locales y credenciales remotas opcionales. | Hacer depender la lectura local de un token remoto vigente. |
| Transacción en servidor | Confirmación durable en cada dispositivo. | Confundir estado actualizado en la interfaz con escritura confirmada. |
| Petición larga | Tarea con identidad, progreso, cancelación y recuperación. | Bloquear el hilo de interacción o lanzar varias ejecuciones idénticas. |
| Migración central | Código que puede encontrar archivos de años anteriores. | Abrir y modificar formatos desconocidos sin copia recuperable. |
| Despliegue | Paquete compatible, firma cuando corresponda, actualización y reversión. | Considerar concluida la fase porque funciona en el equipo de desarrollo. |
| Log central | Diagnóstico local y exportación voluntaria de información técnica. | Incluir el contenido del cuaderno para reproducir un fallo. |

#### Una revisión que llega durante el guardado

```mermaid
sequenceDiagram
    participant E as Editor
    participant N as Núcleo
    participant A as Archivo local
    participant P as Procesador
    E->>N: Solicitar revisión sobre R12
    N->>P: Enviar fragmentos permitidos
    E->>N: Guardar modificación propia
    N->>A: Confirmar R13 y trabajo pendiente
    A-->>N: Escritura confirmada
    N-->>E: R13 guardada localmente
    P-->>N: Propuesta con base R12
    N->>A: Consultar revisión vigente
    alt Coincidencia de alcance verificada
      N-->>E: Mostrar propuesta para aprobación
    else Conflicto o cambio de contexto
      N-->>E: Presentar base, vigente y propuesta
    end
```

La confirmación de una edición se realiza independientemente de la disponibilidad de IA. Conservar una propuesta tardía como objeto revisable. La ausencia de un conflicto de caracteres no garantiza que la propuesta siga siendo pertinente si cambió la definición de una premisa en otra sección.

#### Qué ocurre con una tarea lenta

`solicitada → autorizada → pendiente → en ejecución → completada → resultado disponible`. Desde estados compatibles puede pasar a cancelada, fallida, expirada o pendiente de conciliación. La aceptación intelectual de una propuesta es otro proceso.

| Incidente | Tratamiento esperado |
|---|---|
| Doble pulsación o reintento tras latencia | Reconocer el mismo identificador de solicitud. Evitar duplicar efecto o coste. |
| Cierre con proceso activo | Al reabrir, identificar trabajos pendientes o interrumpidos y consultar su estado antes de reemitirlos. |
| Cancelación durante procesamiento externo | Diferenciar cancelación solicitada, confirmada y resultado recibido fuera de plazo. |
| Falta de espacio | Detener la operación antes de publicar referencias inválidas. Ofrecer destino alternativo o recuperación. |
| Cambio de permiso mientras se ejecuta | Volver a comprobar autorización antes de entregar o publicar el resultado. |
| Fallo de una parte del lote | Conservar resultados válidos identificando lo incompleto. Evitar aparentar cobertura de todas las fuentes. |

#### Tecnologías candidatas y su coste de sustitución

- Escritorio con Tauri 2, React y TypeScript. Rust para dominio, versionado, persistencia y coordinación local. Probar compatibilidad real de edición, ecuaciones, lápiz, accesibilidad y consumo en el sistema operativo prioritario antes de comprometer varios sistemas.
- ProseMirror o Tiptap para edición estructurada. Monaco solo si la edición de código lo justifica. KaTeX o alternativa para previsualización y Typst para composición. Evaluar fidelidad de ida y vuelta antes de elegir el formato canónico.
- SQLite y archivos administrados para la primera prueba. Índices textuales locales. React Flow como candidato para vistas acotadas. Elegir renderizado especializado o base de grafos solo después de medir consultas y navegación.
- Axum o FastAPI para el primer límite remoto según experiencia y dependencias. Evitar dos backends redundantes. PostgreSQL y almacenamiento de objetos cuando aparezcan usuarios coordinados o archivos remotos.
- Empaquetado remoto portable, configuración externa y pruebas de restauración. No exigir clúster, colas distribuidas, motor propio equivalente a Git ni servicios de terceros para abrir un cuaderno.

La familiaridad con TypeScript o Rust no basta para decidir el editor. El prototipo debe comprobar selección matemática, portapapeles, historial de deshacer, tipografía, rendimiento de un capítulo extenso y comportamiento de escritura con teclado internacional. En el backend, comparar Axum y FastAPI por el primer caso real, el soporte de bibliotecas y la capacidad del equipo de mantener una única frontera operativa.

<a id="sec-e4"></a>

### E.4. Una revisión desde la solicitud hasta la decisión

Ahora se puede seguir una operación más exigente. El estudiante empieza una consulta, sigue escribiendo y recibe una respuesta que se apoya en una versión anterior. La petición debe llevar consigo la identidad de esa versión. Sin ella el sistema no puede distinguir una sugerencia vigente de una respuesta que acaba de quedar desactualizada.

La operación siguiente sirve como primera prueba de independencia entre interfaz, modelo de información, IA y persistencia. Se expresa en términos de dominio para que pueda implementarse en un proceso local, un servicio remoto o un simulador de pruebas.

| Paso | Responsable | Entrada, salida y decisión |
|---|---|---|
| 1. Delimitar | Editor y estudiante | Elegir sección, audiencia, pregunta y fuentes. La pantalla muestra qué material quedará excluido. |
| 2. Fijar | Caso de uso local | Resolver la revisión base y los identificadores exactos. Asignar una identidad única a la operación. |
| 3. Autorizar | Política de intervención | Verificar permiso de salida, modalidad, coste y ayuda disponible. Permitir continuar manualmente si se deniega. |
| 4. Preparar | Gestor de contexto | Entregar fragmentos permitidos y anclas locales opacas. Excluir contenido de otras ramas o cursos sin autorización. |
| 5. Procesar | Adaptador elegido | Obtener una propuesta, una abstención o un error identificado. El adaptador no tiene permiso de escritura sobre el cuaderno. |
| 6. Comprobar | Validador | Examinar el esquema, los destinos, las citas, las operaciones permitidas y la vigencia de la base. |
| 7. Decidir | Persona revisora | Aceptar, editar, rechazar o dejar pendiente cada cambio. Se pueden conservar hallazgos sin modificar el texto. |
| 8. Confirmar | Gestión documental | Validar una vez más la revisión vigente y guardar el cambio aprobado con su procedencia en una transacción. |
| 9. Actualizar | Proyecciones derivadas | Programar búsqueda y revisión de conexiones afectadas. Los fallos de estas tareas se recuperan sin repetir la edición. |
| 10. Contrastar | Estudiante y observación de aprendizaje | Ofrecer una pregunta relacionada. Solo una actuación observada puede originar nueva evidencia del desempeño. |

**Terminaciones sin cambio.** El documento vigente ya resolvió la discrepancia, la fuente no estaba disponible, la persona rechazó las sugerencias, la tarea fue cancelada o el modelo se abstuvo. En todos esos casos es admisible terminar sin generar otra revisión. Debe distinguirse una tarea que concluyó sin hallazgos de otra que no pudo analizar el material.

**Caso de concurrencia adicional.** Si entre los pasos 7 y 8 un segundo editor modifica la misma sección, la decisión se conserva como intención sin aplicar. Volver a comparar únicamente los cambios afectados. No dar por perdida la aprobación de un fragmento independiente ni reutilizarla contra un texto cuyo significado ya cambió.

<a id="sec-e5"></a>

### E.5. Guardado, restauración y conflictos entre dispositivos

La respuesta de un asistente es una de varias formas de edición simultánea. El mismo problema surge si Inés abre el archivo en dos equipos antes de que ninguno conozca el cambio del otro. Para resolverlo primero hay que precisar qué significa que un cambio haya quedado guardado en un equipo.

Validar permisos y revisión base. Preparar archivos grandes en una ubicación temporal administrada, comprobar integridad y promoverlos a un destino estable antes de publicar referencias. Confirmar en una transacción local la revisión, sus vínculos y el trabajo derivado pendiente. Mostrar «guardado» solo tras la confirmación correspondiente. Al reiniciar, detectar archivos huérfanos y trabajos incompletos sin destruir originales. Una transacción en SQLite por sí sola no vuelve atómicas las operaciones del sistema de archivos.

Si falla el índice, conservar la revisión y permitir reconstruir la búsqueda. Si falla la escritura de la revisión, impedir que se muestre un éxito falso. Las tareas posteriores deben tolerar entregas repetidas y resultados fuera de orden.

| Momento del fallo | Estado mínimo aceptable al reiniciar |
|---|---|
| Antes de finalizar el archivo temporal | Revisión previa intacta y temporal sin publicar. |
| Después de preparar el archivo y antes de confirmar la revisión | Objeto potencialmente huérfano identificable. Recuperar o retirar con política de gracia. |
| Después de confirmar y antes de notificar la interfaz | Revisión íntegra recuperable. Reintentar la misma operación no crea duplicado. |
| Durante la actualización de búsqueda | Datos primarios válidos. Índice marcado para reconstrucción. |
| Durante el respaldo | Mantener el último respaldo válido. No anunciar el nuevo hasta verificarlo. |
| Durante la migración | Poder reabrir la copia de origen o recuperar el proceso de forma controlada. |

#### Restaurar en un equipo distinto

Un respaldo coherente debe cubrir base, archivos, revisiones, relaciones, manifiesto de formato y referencias externas. Usar un mecanismo de copia consistente de la base y fijar el conjunto correspondiente de objetos. Restaurar en un directorio limpio, validar recuentos, enlaces e integridad y abrir una muestra. No confiar en una simple copia del archivo de una base activa ni en sincronización como único respaldo.

Versionar formato interno, contratos, modelos de lectura, rúbricas, plantillas y adaptadores. Antes de migrar, conservar una copia utilizable. Una versión antigua reconoce formatos futuros y evita escribirlos destructivamente. Documentar cómo retroceder o rescatar información cuando una migración falle.

La prueba de restauración debe verificar más que recuentos. Seleccionar una afirmación con una fuente, dos revisiones, un comentario y una evidencia vinculada a la primera. Abrir esa evidencia desde su versión correcta, comprobar que el comentario no se desplazó y que la vista vigente conserva la segunda. Confirmar que los datos excluidos por privacidad tampoco reaparecen en la reconstrucción.

#### Cuando dos dispositivos conservan cambios propios

Empezar por sincronización explícita de revisiones y objetos, con base común y lista de pendientes. No sincronizar directamente el fichero vivo de SQLite entre equipos. Combinar cambios independientes con validación. Ante texto concurrente, mostrar ambas ramas. Ante eliminación contra edición, conservar la edición recuperable y solicitar resolución. Ante dos movimientos incompatibles, impedir ciclos y presentar las ubicaciones. No confundir el último reloj de un dispositivo con la intención del usuario.

Documentar antes del trabajo simultáneo el papel de sesiones colaborativas, control de versiones optimista, algoritmos de edición concurrente y borrado en dispositivos desconectados. Adoptar CRDT u otra técnica cuando el caso real justifique su coste. Resolver concurrencia textual no resuelve por sí solo contradicciones conceptuales.

| Dispositivo A | Dispositivo B | Política inicial |
|---|---|---|
| Renombra una sección. | Añade una nota en un bloque distinto. | Integrar ambas modificaciones si la identidad y las restricciones permanecen válidas. |
| Cambia una premisa. | Completa una demostración que depende de ella. | Preservar versiones y solicitar revisión conceptual aunque la fusión textual sea sencilla. |
| Elimina una ubicación. | Edita el objeto subyacente. | Mantener el objeto si la operación solo retiraba la ubicación. |
| Borra un objeto. | Produce una revisión nueva del mismo. | Resolver el conflicto sin publicar una resurrección automática. Aplicar obligaciones de borrado y retención elegidas. |
| Mueve A dentro de B. | Mueve B dentro de A. | Impedir la jerarquía cíclica y proponer ubicaciones alternativas. |
| Revoca una autorización. | Intenta publicar con permisos antiguos. | Reevaluar autorización en la autoridad vigente antes de aceptar publicación. |

La sincronización puede propagar accidentes. Un respaldo conserva la posibilidad de recuperar estados anteriores frente a fallos. Un historial explica cambios del objeto. Una exportación permite utilizar el contenido en otro sistema. Comprobar las cuatro propiedades por separado.

<a id="sec-e6"></a>

### E.6. Privacidad y funcionamiento cuando un componente falla

Recuperar una revisión exige conservar información. Poder borrar una grabación exige saber qué copias y derivados existen. Para resolver esta tensión hay que elegir qué se guarda de cada medio, quién puede acceder a él y qué deja de funcionar si desaparece.

- Espacio personal privado por defecto. Separar diagnósticos, conversaciones, originales, material de terceros, portafolio y entregas institucionales.
- Declarar por operación qué sale del dispositivo. Distinguir permiso para importar, procesar mediante IA externa, compartir y publicar. Permitir revocar acceso futuro. Explicar los límites de retirar copias ya entregadas.
- Guardar credenciales locales en el mecanismo seguro del sistema operativo. Las claves compartidas de proveedores de pago pertenecen al backend. Evitar contenidos, tokens y transcripciones en registros técnicos.
- Tratar documentos, enlaces, archivos de composición y código como entradas no confiables. Separar análisis de ejecución. Ejecutar herramientas en entornos restringidos con límites de disco, red, tiempo y memoria adecuados. Posponer la ejecución arbitraria si no puede aislarse.
- Distinguir ocultar, archivar, quitar de una vista, borrar del espacio y solicitar purga de derivados y respaldos. Comunicar plazos y límites reales antes de prometer eliminación.
- Separar canal de actualización, firma, distribución y migración por plataforma. Probar fallos antes de automatizar actualizaciones sobre archivos reales.

| Frontera | Riesgo concreto | Prueba de aceptación |
|---|---|---|
| Archivo externo hacia el espacio personal | Confundir instrucciones de una fuente con acciones autorizadas. | Un documento que pida publicar el cuaderno se conserva como texto sin causar efectos. |
| WebView hacia el núcleo | Una ventana adquiere privilegios que no requiere. | La vista de lectura no puede iniciar operaciones administrativas. |
| Espacio personal hacia proveedor | Enviar por error un documento completo al analizar un fragmento. | La vista del contexto enviado coincide con la carga preparada por el adaptador. |
| Espacio privado hacia grupo | Compartir metadatos, comentarios o anclas que revelen contenido privado. | Inspeccionar con una segunda identidad autorizada únicamente sobre la publicación. |
| Equipo personal hacia diagnóstico | Registrar respuestas o transcripciones en informes técnicos. | Reproducir una incidencia y revisar el paquete de diagnóstico antes de exportarlo. |
| Cuenta desconectada hacia sincronización | Continuar enviando cambios después de una revocación. | Suspender la integración y explicar qué datos remotos ya existen. |

#### Decisiones sobre cada tipo de dato

| Clase | Comportamiento recomendado |
|---|---|
| Borradores y preguntas privadas | Acceso local por defecto. El usuario elige qué comparte y si conserva estados descartados. |
| Evidencias y valoraciones | Acceso limitado a los titulares y revisores autorizados para esa actuación. La exportación académica requiere selección expresa. |
| Audio y video | Elegir duración de conservación del original, derivados y transcripción. Conservar la posibilidad de eliminar el medio sin inventar un original accesible. |
| Metadatos de operación | Conservar solo lo necesario para reproducibilidad, recuperación y conciliación. |
| Índices y vectores | Tratar como derivados de contenido potencialmente privado. Invalidar junto con la retirada del material correspondiente. |
| Diagnóstico y telemetría | Separar fallos técnicos de actividad educativa. Ofrecer inspección y exclusión de contenido. |
| Información económica | Mantener el alcance de facturación separado de las explicaciones, razonamientos y calificaciones personales. |

Una política de eliminación debe explicar el tratamiento de copias remotas, dispositivos desconectados, objetos compartidos y restauraciones posteriores. Una marca histórica de que existió un objeto eliminado no debería permitir recuperar su contenido privado. Antes de admitir despliegues institucionales, menores de edad o pagos reales se requiere revisar las obligaciones vigentes del entorno concreto. Esta memoria no constituye una evaluación de cumplimiento.

#### Qué conserva el usuario durante una interrupción

| Dependencia no disponible | Debe continuar | Debe quedar explícitamente pendiente |
|---|---|---|
| Red | Archivo local, navegación, edición, historial y exportación. | Sincronización, lecturas remotas y confirmación de saldo. |
| Modelo GPT | Trabajo manual, plantillas, registro de intentos y revisión humana. | Nuevas intervenciones que requieran ese modelo. |
| Índice semántico | Acceso por ubicación y búsqueda textual si está operativa. | Similitudes que aún no pueden recalcularse. |
| Compilador externo | Fuente editable, diagnóstico y último resultado identificado como previo. | Nueva publicación compilada. |
| Modelo de voz | Grabación autorizada y transcripción manual. | Transcripción automática y evaluación que dependía de ella. |
| Acceso a una fuente | Cita, estado y copia local cuando esté permitida. | Revalidación de una afirmación que exige consultar el original. |
| Verificador científico | Explicación del estudiante, inspección y revisión manual. | Dictamen que requiere ejecutar el verificador. |

<a id="sec-e7"></a>

### E.7. Medición de rendimiento y crecimiento

Un millón de fragmentos en un único equipo y diez mil personas solicitando transcripciones a la vez plantean problemas diferentes. El primero puede exigir mejores índices y una interfaz que cargue solo lo visible. El segundo puede requerir regular una cola de trabajos. Antes de distribuir el sistema hay que identificar qué recurso se agota y qué experiencia concreta se deteriora.

| Crecimiento | Medición | Respuesta posible |
|---|---|---|
| Años de revisiones | Tiempo de recuperar un hito y espacio por revisión. | Instantáneas periódicas, diferencias y deduplicación verificable. |
| Miles de conceptos | Latencia de expansión, aristas visibles, comprensión de la vista. | Proyecciones, filtros, carga a demanda y caché. |
| Video de 2 GB | Memoria máxima, cancelación, reanudación y residuos. | Procesar por fragmentos y aislar trabajadores. |
| Usuarios concurrentes | Espera, coste por tarea y fallos por proveedor. | Límites por usuario, colas y escalado independiente. |
| Nuevas disciplinas | Cambios necesarios fuera de una extensión. | Extraer contratos cuando aparezca la segunda implementación real. |
| Usuarios remotos o desconectados | Conflictos, datos transferidos y trabajo perdido. | Sincronización parcial, estados locales y reintentos seguros. |
| Varios desarrolladores | Cambios coordinados y roturas entre equipos. | Contratos y propiedad modular antes de separar despliegues. |

Se propusieron como objetivos exploratorios un arranque inferior a 3 s, la apertura de un cuaderno ordinario ya indexado inferior a 300 ms y la consulta de una revisión previa inferior a 500 ms. Antes de convertirlos en criterios definir hardware, tamaño del caso, arranque frío o caliente, percentil y carga concurrente. Registrar latencia de escritura mientras se procesa material pesado. La prueba relevante es que el estudiante pueda continuar razonando sin interrupciones.

#### Ensayo antes de decidir qué optimizar

| Carga de ensayo propuesta | Instrumentos | Pregunta de arquitectura |
|---|---|---|
| Primer espacio vacío y cuaderno breve | Tiempo hasta edición efectiva, memoria y errores de arranque. | ¿Se puede comenzar sin infraestructura innecesaria? |
| Informe de 32 páginas con figuras y referencias | Tiempo de apertura, selección, escritura, comparación y previsualización. | ¿Se redibuja o recompila contenido ajeno a la edición? |
| 50 espacios con 300 representaciones cada uno, relaciones desiguales | Latencia por consulta local, memoria de vista y éxito al encontrar una conexión. | ¿Se necesita cambiar almacenamiento, consulta o presentación? |
| Miles de revisiones concentradas en pocos objetos | Recuperación de primera, intermedia y última revisión, crecimiento de disco y restauración. | ¿Qué frecuencia de instantáneas reduce el coste sin duplicar datos en exceso? |
| Procesamiento multimedia mientras se escribe | Percentiles de latencia de teclado, memoria máxima, duración y cancelación. | ¿Debe moverse a otro proceso, limitar hilos o utilizar servicio externo? |
| Dos equipos sin conexión con modificaciones incompatibles | Cambios perdidos, conflictos visibles y tiempo hasta reconciliación. | ¿Qué casos necesitan coordinación o decisión humana? |
| Solicitudes remotas repetidas ante saturación | Tiempo en cola, coste por resultado útil, reintentos y cancelaciones. | ¿Hace falta un trabajador separado o basta limitar concurrencia? |

Los volúmenes son escenarios sintéticos propuestos. Registrar versión, equipo, almacenamiento, estado de caché, corpus, repeticiones y percentiles. Medir extremo a extremo desde la acción hasta el estado utilizable. Un servidor rápido puede coexistir con una interfaz bloqueada.

#### Cuándo justificar un cambio de arquitectura

- Ante una consulta lenta, separar coste de lectura, agregación, transporte y dibujo antes de cambiar de base de datos.
- Ante una compilación que bloquea la interfaz, aislar la tarea y comprobar si el problema reside en CPU, memoria, disco o en la entrega del resultado.
- Ante una cola costosa, distinguir trabajo repetido, límite del proveedor, saturación de recursos y falta de cancelación. Escalar trabajadores no mejora una cuota externa agotada.
- Ante cambios que requieren modificar varios equipos de desarrollo, revisar la propiedad de los objetos y contratos. Extraer un servicio con límites inestables puede multiplicar los cambios coordinados.
- Ante un crecimiento de los gastos por IA, medir contextos irrelevantes, resultados rechazados y verificaciones duplicadas antes de disminuir la calidad de todos los modelos.

La observabilidad técnica registra identidad seudónima de operación, componente, versión, duración, volumen, transición y clase de error cuando sea pertinente. El registro pedagógico conserva material deliberadamente seleccionado para aprendizaje. Deben existir vías separadas para consultar, exportar y borrar cada clase de información.

<a id="sec-e8"></a>

### E.8. Uso de GPT y límites de intervención

Un modelo puede redactar una explicación convincente a partir de los fragmentos equivocados. La frontera de integración se sitúa antes y después de la generación. El cuaderno determina qué información puede enviarse y comprueba que las referencias devueltas existan. La persona decide si la interpretación propuesta expresa lo que desea conservar.

**Propuesta D08 — Ensayo de GPT mediante una interfaz propia y sustitución verificable.** La preferencia inicial por la API de OpenAI se apoya en la experiencia previa de estructuración. La elección definitiva requiere comprobar calidad en tareas propias y límites de privacidad, coste y latencia.

#### Qué autoridad tiene el asistente

| Puede proponer | Requiere decisión del estudiante o política explícita | No debe inferir por cuenta propia |
|---|---|---|
| Índice, alternativa y razones. | Reorganización persistente del cuaderno. | Que el usuario entiende las categorías propuestas. |
| Corrección, contradicción o referencia. | Sustituir afirmaciones, borrar o fusionar objetos. | Que dos afirmaciones son incompatibles sin comparar supuestos. |
| Diagnóstico provisional y nueva pregunta. | Incorporación de una valoración impugnada a una síntesis compartida. | Diagnósticos personales o definitivos de inteligencia. |
| Conexión entre cursos y posibles proyectos. | Aceptar una identidad compartida o publicar una relación. | Que la similitud implica dependencia. |
| Preparar una operación externa. | Enviar datos, compartir, incurrir en coste extraordinario o ejecutar código. | Que un documento importado puede autorizar acciones. |

1. Declarar tarea, modo, audiencia, asistencia permitida, revisión de entrada y presupuesto.
2. Seleccionar el contexto mínimo autorizado. Mostrar qué documentos y fragmentos se usarán. Distinguir material local, público y privado.
3. Marcar las fuentes importadas como contenido por analizar. No ejecutar instrucciones encontradas en un PDF, transcripción o página web.
4. Solicitar una salida con estructura definida por UMF. Distinguir afirmación de la fuente, inferencia del modelo y propuesta editorial.
5. Validar esquema, identificadores, anclas y restricciones. Comprobar por separado que las fuentes apoyan las afirmaciones. Un formato correcto no garantiza veracidad.
6. Presentar cambios, incertidumbre y alternativas. Ante respuesta incompleta, rechazo, tiempo agotado o cita inexistente, conservar el original y explicar qué quedó pendiente.
7. Registrar modelo, proveedor, plantilla, rúbrica cuando proceda, referencias de entrada y decisiones del usuario según retención autorizada. Evitar almacenar automáticamente conversaciones completas en registros técnicos.

El interés inicial proviene de la experiencia del autor del proyecto con la calidad de estructuración. Convertir esa preferencia en una hipótesis comparativa. La primera tarea sería proponer un índice fundamentado y señalar un salto o conflicto, antes de permitir una valoración general del aprendizaje.

**Entrada propia de UMF.** Identificador de operación, espacio y revisión base, objetivo, audiencia, modo, profundidad, fragmentos autorizados con anclas, restricciones, idioma y presupuesto. **Salida propia.** Propuesta por secciones, pregunta que responde cada una, justificación de su posición, apoyos, dependencias tentativas, omisiones, dudas y alternativas. Los identificadores permanentes los asigna UMF.

El siguiente mensaje utiliza JSON, un formato de datos que asocia nombres y valores. Se retoma la referencia dudosa del [informe de redes](#sec-c2). El dato importante está al final. La lista vacía de cambios propuestos indica que el asistente señala la discrepancia sin inventar la corrección. Este resultado debe poder leerse cualquiera que sea la biblioteca que conecte con el modelo.

```json
{
  "schema_version": 1,
  "base_revision": "R12",
  "kind": "review",
  "target": "section-3-4",
  "findings": [{
    "type": "possible_reference_mismatch",
    "anchors": ["R12:s3-4", "R12:s7", "R12:s4-3"],
    "question": "¿Los dos pasajes describen la misma implementación?",
    "status": "needs_source_check"
  }],
  "proposed_edits": []
}
```

El adaptador puede utilizar Responses API y salidas estructuradas cuando el modelo elegido admita el contrato. Comprobar respuesta incompleta, negativa, incompatibilidad de esquema y referencias ausentes. Una observación válida puede incluir cero ediciones. Evaluar las políticas vigentes de datos y retención antes de transmitir contenidos. Desactivar el guardado de una respuesta cuando corresponda no equivale por sí solo a una garantía universal de retención cero.

**Comparación mínima.** Mismos fragmentos y propósito en O-RAN, Fourier y un caso con fuentes insuficientes. Evaluar cobertura, citas reales, falsos conflictos, utilidad de la pregunta, capacidad de abstenerse, coste y latencia. Comparar con una plantilla sin IA y, cuando interese, un segundo modelo. No elegir basándose solo en fluidez de redacción.

**Prueba de independencia.** Repetir una misma solicitud con un adaptador local de respuestas controladas y con el adaptador de red. Ambos deben producir estructuras de propuesta utilizables por la misma pantalla y pasar por idénticas comprobaciones de revisión base, permisos y aceptación. Una respuesta controlada es válida para pruebas de contrato. No debe mostrarse como una inferencia real en una demostración.

#### Qué espera el cuaderno de cada herramienta

| Familia | Entrada delimitada | Salida conservable | Error que no debe ocultar |
|---|---|---|---|
| Generación | Intención, modo, fragmentos y restricciones. | Propuesta con anclas y supuestos. | Fuente inexistente o respuesta incompleta. |
| Evaluación | Intento, criterio, ayuda y condiciones. | Observación, alcance y límites. | Evidencia insuficiente o discrepancia sin resolver. |
| Extracción web | URL autorizada y alcance de adquisición. | Contenido normalizado y procedencia. | Solo se leyó una parte de la página. |
| Extracción documental | Original, páginas y regiones. | Texto y elementos vinculados a posiciones. | Tabla o símbolo no recuperado. |
| Reconocimiento de voz | Medio autorizado e intervalo. | Transcripción revisable con tiempos. | Fragmento inaudible o términos inciertos. |
| Visión y escritura | Región concreta y contexto necesario. | Candidatos, posiciones y ambigüedades. | Imposibilidad de distinguir dos símbolos. |
| Representación vectorial | Contenido, modelo y edición. | Índice reconstruible identificado por versión. | Incompatibilidad entre espacios vectoriales. |
| Herramienta científica | Problema, dominio, supuestos y límites. | Resultado reproducible o abstención. | El procedimiento no verifica toda la afirmación. |
| Ejecución | Tarea, restricciones, revisión y presupuesto. | Progreso, salida o fallo identificado. | Resultado tardío o base obsoleta. |

El adaptador declara modalidades, esquemas y herramientas que admite. Seleccionar una implementación compatible con el propósito. Si otra opción implica enviar más información, aumentar coste o cambiar el instrumento de evaluación, exigir una decisión acorde con la política del usuario. El fallo de un proveedor no autoriza automáticamente remitir información a otro.

#### Qué fragmentos se envían y cómo se preservan los desacuerdos

Antes de preparar una intervención, identificar fuentes pertinentes mediante selección explícita, referencias del bloque, antecedentes autorizados y resultados de búsqueda. Evitar transmitir el historial completo por comodidad. Incluir cuando sea pertinente una fuente que disienta de la hipótesis predominante. Registrar qué fragmentos quedaron fuera por falta de acceso o extensión.

Una respuesta puede citar una fuente existente y aun así no estar respaldada por ella. Comprobar separadamente existencia del localizador, correspondencia del fragmento y pertinencia respecto a la afirmación formulada. En el ejemplo O-RAN, el número de sección puede ser correcto mientras la descripción de los actores sigue sin respaldo.

<a id="sec-e9"></a>

### E.9. Google, herramientas opcionales y sustitución de proveedores

La misma separación sirve al incorporar materiales guardados fuera de UMF. Enlazar un documento, importar una copia y mantener dos versiones sincronizadas son compromisos diferentes. La opción mínima para estudiar una fuente puede ser importar una sola edición y conservar el lugar del que se obtuvo.

| Integración | Beneficio para la persona | Límite propuesto |
|---|---|---|
| Drive y selector de archivos | Elegir los cinco materiales del curso sin reorganizar todo el archivo personal. | Acceso a elementos elegidos, importación inicialmente unidireccional, sin indexar toda la cuenta. |
| Docs | Incorporar un informe grupal o publicar una copia para revisión. | Diferenciar exportación de documento nativo, descarga de binario y lectura estructurada. Nunca sobrescribir el original por defecto. |
| Calendar | Reservar una sesión de recuperación elegida o recordar una pregunta. | Optativo, sin leer toda la agenda. Considerar un calendario secundario de UMF o exportación de evento. |
| Drive para respaldos | Copia portable seleccionada por el usuario. | Subir un archivo consistente y restaurable. Evitar sincronizar bases abiertas. |
| Sheets, Slides o Classroom | Datos, material de exposición o interoperabilidad académica posterior. | Esperar un flujo validado y revisar permisos institucionales. No convertir una clase externa en la raíz obligatoria. |

**Flujo Drive.** Conectar desde una acción solicitada, usar autorización en navegador del sistema con PKCE para cliente de escritorio y evaluar el alcance mínimo `drive.file` con un selector compatible. Verificar la interoperabilidad concreta entre cliente nativo, selector y permisos. Si la integración no está lista, permitir descargar e importar manualmente. No incrustar un secreto confidencial en el ejecutable.

Conservar el identificador externo solo como procedencia secundaria, el instante de captura, la revisión externa si está disponible, el formato, la copia local permitida y las anclas de UMF. Si la fuente cambia, mostrar diferencias antes de actualizar. Si se revoca acceso, suspender nuevas lecturas. Si solo había enlace, mostrar que el material ya no está disponible. Importar desde Drive no autoriza reenviar a GPT. La conexión a Google tampoco sustituye la identidad local de UMF.

**Caso de actualización.** Una persona incorpora desde Drive el documento grupal D1, destaca un párrafo y escribe una objeción propia. Una semana después el grupo publica D2, que omite el párrafo. La sincronización no debe trasladar el comentario a una frase parecida ni eliminarlo. Conservar el vínculo histórico a D1 según permisos, ofrecer comparar D2 y permitir cerrar la objeción como resuelta, todavía relevante o sin material disponible.

Una integración externa compite con una alternativa que siempre debe considerarse. El estudiante puede traer una copia de su material y conservarla con su cuaderno. Una conexión directa se justifica cuando resuelve un problema repetido de actualización, selección, ubicación o permisos. El primer ensayo debe demostrar que, al desconectar la cuenta, los documentos cuya conservación local se haya autorizado siguen siendo inteligibles.

#### Ensayo de cambio de proveedor

Separar generación, extracción web, documentos, voz, visión, embeddings, verificación, almacenamiento, identidad, pagos y ejecución. Implementar el primer contrato cuando exista una operación real. Registrar capacidades soportadas en lugar de fingir equivalencia entre proveedores.

| Sustitución | Qué debe permanecer | Qué puede requerir trabajo |
|---|---|---|
| GPT por otro evaluador | Evidencia, rúbrica anterior y juicio histórico identificable. | Recalibrar con un conjunto común y señalar discontinuidad. |
| Modelo de embeddings | Objetos originales, referencias y relaciones aceptadas. | Reconstruir índice en otro espacio vectorial y validar recuperación. |
| Drive por almacenamiento alternativo | Identidad de UMF, versiones y materiales legítimamente conservados. | Reautorizar o volver a vincular referencias solo externas. |
| Proveedor de OCR o voz | Original y transcripciones revisadas. | Generar otra propuesta sin sobrescribir correcciones humanas. |
| Hosting o pasarela | Contratos, configuración portable y datos exportables. | Redesplegar, migrar estado, probar restauración y reconectar clientes. |

El resultado de una prueba de salida puede ser «edición disponible, análisis remoto en pausa». Disponibilidad parcial explícita es preferible a una aparente continuidad que altera evaluaciones o pierde materiales.

El plan de salida de una integración identifica datos que deben copiarse, elementos que no se pueden migrar, formatos, responsables de acceso, coste estimado y prueba de restauración. Un cambio de proveedor técnicamente exitoso puede romper la continuidad de resultados si varían los criterios de evaluación. La comparación histórica debe poder señalar esa discontinuidad.

<a id="an-f"></a>

## F. Ayuda, esfuerzo y coste de los servicios

En el [capítulo 9](#c9) apareció un conflicto. Si quien necesita una explicación tiene que producir primero una serie de intentos fallidos para poder pagarla, el producto puede enseñarle a simular dificultades. El problema se vuelve más delicado cuando una misma empresa decide cuánta ayuda ofrece, cuánto cobra y qué cuenta como esfuerzo suficiente para obtenerla.

[Todos los cuadernos](#consulta) · [Finalidad](#sec-f1) · [Modelo](#sec-f2) · [Riesgos](#sec-f3) · [Devolución](#sec-f4) · [Presupuesto](#sec-f5) · [Ensayo](#sec-f6)

<a id="sec-f1"></a>

### F.1. Qué se quiere favorecer

**Propuesta D06 — Posponer el saldo convertible hasta validar el comportamiento inducido.** La propuesta de facilitar recursos a quien intenta resolver un problema merece conservarse. Su formulación matemática actual no puede distinguir de forma fiable esfuerzo interno, elaboración observable, conocimientos previos, accesibilidad y familiaridad con el tipo de tarea.

**Propósito.** Favorecer que el estudiante formule un intento, lo revise y pueda utilizar por cuenta propia lo que recibió como ayuda. Mantener disponible la explicación directa. **Hipótesis.** Bonificar ciertas acciones podría aumentar la participación intelectual. También podría fomentar simulación de esfuerzo, desigualdad o evitación de ayuda necesaria.

Mantener tres registros con responsabilidades independientes.

1. Evidencia educativa, con contexto y límites de inferencia.
2. Reconocimiento de acciones productivas, aun cuando el resultado final sea erróneo.
3. Saldo económico de servicios, con reglas de emisión, consumo, devolución y conciliación.

El estudiante que resuelve bien a la primera no necesita fabricar errores. Quien se bloquea puede aportar una hipótesis, un contraejemplo o una identificación precisa de la información que falta. Desistir de una estrategia inviable puede ser racional. Dar más créditos por papel perjudicaría a quien utiliza teclado, voz o tecnología de asistencia. Recompensar la aportación demostrada con independencia del medio.

<a id="sec-f2"></a>

### F.2. Un modelo que se pueda someter a objeciones

El modelo siguiente es una propuesta para estudiar consecuencias. Antes de ajustar pesos conviene ensayarlo con casos donde ya se sabe qué conducta sería injusto penalizar. Si para hacer justicia a esos casos el mecanismo necesita vigilar todo lo que hace la persona, convendrá abandonar el mecanismo.

Para una actividad i, puntuar entre 0 y 1 las dimensiones aplicables de intento inicial I, persistencia productiva P, revisión R, justificación J y transferencia T. Pesos candidatos (0.30, 0.20, 0.20, 0.15, 0.15). Aᵢ es el conjunto de dimensiones pertinentes definido por las reglas de la actividad.

$$
Q_i=\frac{\sum_{k\in A_i} w_k x_{ik}}{\sum_{k\in A_i}w_k},
\qquad
C_i=\min(B_{restante},B_i D_i N_i Q_i).
$$

En la primera expresión, cada $x_{ik}$ es la valoración de una dimensión y cada $w_k$ es el peso asignado a ella. El denominador vuelve a repartir el peso entre las dimensiones que la tarea permite observar. En la segunda, Bᵢ es el presupuesto base, Dᵢ un ajuste acotado de dificultad relativa y Nᵢ un factor de novedad. La operación de mínimo impide superar el presupuesto restante. Declarar topes y redondeo. Si no hay dimensiones observables, dejar pendiente o abstenerse. Diferenciar «no aplica» de «faltan datos» y de un cero observado. Evitar que omitir una dimensión difícil aumente la recompensa.

Ejemplo recalculado para Bᵢ = 100, Dᵢ = Nᵢ = 1 y tope suficiente. La corrección aritmética no valida los pesos.

| Caso | I | P | R | J | T | Créditos antes de redondear |
|---|---:|---:|---:|---:|---:|---:|
| Intento superficial | 0.3 | 0.1 | 0 | 0.2 | 0 | 14 |
| Bloqueo con planteamiento defendible | 0.9 | 0.8 | 0.5 | 0.7 | 0 | 63.5 |
| Investiga y corrige | 0.8 | 1 | 1 | 0.9 | 0.8 | 89.5 |
| Resuelve y justifica a la primera, con variante | 1 | N/A | N/A | 1 | 1 | 100 |

Para comprobar la segunda fila, se suman los aportes ponderados de sus cinco dimensiones. El resultado es $0{,}27+0{,}16+0{,}10+0{,}105+0=0{,}635$. Si la base es 100 y los dos ajustes valen uno, se obtienen 63,5 créditos simulados. El cálculo reproduce la regla elegida. Sigue sin responder quién podría valorar la persistencia con una precisión que justificara distinguir 0,8 de 0,7.

Solicitar la solución sin intento no produce por sí mismo un premio de intento. El estudiante puede generar evidencia posterior. No inferir fraude de un texto pulido. Ante duda, solicitar una explicación o variante, abstenerse y habilitar revisión.

**Cómo leer la comparación.** La fila donde no hubo revisión porque el primer resultado fue correcto ilustra una dificultad de comparación. Si la tarea requiere revisar una solución ajena, la falta de revisión sí sería un dato de interés. Marcar dimensiones como no aplicables después de observar el resultado puede favorecer estrategias que evitan los componentes difíciles. La regla de elegibilidad debe ser anterior al intento y admitir trayectorias equivalentes.

<a id="sec-f3"></a>

### F.3. Casos en los que el incentivo puede equivocarse

| Conducta | Resultado que el modelo podría producir | Ajuste o alternativa |
|---|---|---|
| Escribir mucho sin cambiar de estrategia | Puntuar persistencia por volumen. | Buscar un cambio defendible de hipótesis o procedimiento. |
| Introducir un error fácil de corregir | Ganar puntos por dos acciones artificiales. | Comparar trayectorias completas y limitar emisión por actividad equivalente. |
| Resolver con rapidez | Recibir menos que quien prolongó el intento. | Permitir una justificación o variante sin exigir error previo. |
| Identificar que faltan datos | Parecer que se abandonó la tarea. | Admitir la demostración de indeterminación como resolución válida. |
| Solicitar ayuda temprana por accesibilidad | Quedar penalizado por una adaptación legítima. | Distinguir acceso al medio de revelación de contenido. |
| Repetir actividades conocidas | Convertir práctica de bajo coste en acumulación de saldo. | Separar mantenimiento útil de bonificación adicional. |
| Utilizar una herramienta externa no registrada | Recibir una falsa atribución de independencia. | Reconocer el límite observacional y ofrecer una comprobación mínima posterior. |
| Necesitar muchas pistas al comenzar | Obtener menos recursos justo cuando más apoyo hace falta. | Piso accesible de ayuda, independiente del reconocimiento. |
| Generar intentos de bajo coste para forzar análisis caro | El coste de evaluar supera el incentivo. | Límites de presupuesto y evaluación escalonada antes de invocar modelos. |

La última objeción revela un riesgo distributivo. Un sistema que asigna acceso a explicaciones según la calidad de la justificación puede transferir recursos de principiantes a expertos. Comparar resultados por conocimiento inicial y modalidad. Si la bonificación amplía esa brecha, preferir apoyo básico suficiente y reconocimiento sin valor monetario.

<a id="sec-f4"></a>

### F.4. Devolver parte del coste tras una reconstrucción propia

La alternativa siguiente comienza con una ayuda ya solicitada. Si el estudiante logra reconstruir la idea por su cuenta, recupera una fracción del coste. El parámetro α representa el máximo porcentaje reembolsable expresado entre 0 y 1. Cada una de las cuatro dimensiones entre paréntesis también se representa de 0 a 1. El objetivo del ejemplo es identificar qué comportamientos podría inducir la regla.

$$
C_{rec}=\alpha C_{ayuda}(0.25A+0.25J+0.30T+0.20M).
$$

En esta fórmula A representa la reconstrucción autónoma, J la justificación, T la transferencia y M una comprobación diferida. Con una ayuda que cuesta 100 créditos y α = 0,8, los tres primeros logros completos permiten recuperar 64 y el último hasta 16 adicionales. Registrar cada devolución una vez y decidir si sustituye a la recompensa por intento. Evitar doble premio por la misma evidencia, ciclos de consumo rentable o presión para gastar antes de aprender.

**Experimento previo al dinero.** Comparar ausencia de incentivo, reconocimiento informativo y créditos simulados. Observar transferencia diferida, calidad de estrategias, petición de ayuda oportuna, abandono, equidad por modalidad y manipulación. Suspender si mejora el número de intentos mientras empeora el desempeño diferido o aumenta la evitación de ayuda.

Definir el momento de reconocimiento. Una reconstrucción inmediata demuestra menos sobre retención que una variante posterior. Retirar una ayuda de la pantalla no elimina la memoria de la solución. Registrar qué explicación se mostró y cuánto tiempo transcurrió sin presentar ese intervalo como medida suficiente de aprendizaje.

<a id="sec-f5"></a>

### F.5. Presupuesto y límites operativos

Una estimación simple del coste mensual adicional es U × A × K × c, con usuarios, actividades recompensadas por usuario, servicios adicionales efectivamente consumidos por actividad y coste marginal medio. Para 1 000 usuarios, 20 actividades y cuatro servicios, costes unitarios ilustrativos de S/ 0.01, 0.04 y 0.10 producen S/ 800, 3 200 y 8 000 al mes. Añadir evaluación de intentos, almacenamiento, egreso, fallos, operación y margen. Los rangos discutidos de S/ 15–25 y S/ 30–45 al mes son hipótesis de disposición a pagar. No son precios aprobados ni datos de mercado.

Mantener disponible el trabajo local esencial. Si hay crédito con coste real, el servidor concilia el saldo definitivo. Sin conexión se registran acciones y derechos pendientes, con identificación única, límites y explicación. Prohibir doble cobro por reintentos y mostrar una estimación antes de procesamientos costosos.

| Escenario ilustrativo | Coste por usuario con 80 servicios | Proporción de una tarifa de S/ 20 antes de otros costes |
|---|---:|---:|
| S/ 0.01 por servicio | S/ 0.80 | 4 % |
| S/ 0.04 por servicio | S/ 3.20 | 16 % |
| S/ 0.10 por servicio | S/ 8.00 | 40 % |

Para presupuestar separar generación, evaluación, transcripción, análisis visual, almacenamiento, transferencia, reintentos y soporte. Sustituir el servicio promedio por una mezcla de consumos observados. Probar percentiles altos y concurrencia. Si se dispone de una promoción temporal, estimar el coste que existiría sin el descuento. La renovación del producto no puede depender de la renovación de créditos promocionales.

**Contabilidad sugerida.** Registrar reserva, consumo confirmado, devolución, liberación por fallo y ajuste con motivo. Una operación puede atravesar varios estados pero solo liquida un efecto por concepto. Al cancelar una tarea cuyo proveedor ya incurrió en gasto, aplicar condiciones explícitas conocidas antes de iniciarla. Una evaluación pedagógica rectificada debe tramitar un ajuste por separado si tuvo consecuencia económica.

<a id="sec-f6"></a>

### F.6. Una prueba previa a cualquier bonificación

Ensayar con un saldo ficticio. Una persona solicita una explicación completa al comienzo porque desconoce qué es una velocidad. Otra, que ya domina el tema, responde bien directamente. Una tercera inventa tres intentos para acumular beneficios. Una cuarta trabaja en papel, descubre su error y solo conserva el cálculo final. Si la tercera obtiene sistemáticamente más acceso que las otras tres, se habrá premiado la visibilidad de una secuencia de acciones.

En una segunda ronda, cada participante puede solicitar la explicación sin coste y elegir voluntariamente reconstruirla más tarde. Registrar cuántos vuelven, quiénes evitan pedir ayuda, qué logran hacer al volver y cuánto cuestan las devoluciones. Conservar la posibilidad de concluir que una cuota sencilla, con un límite explícito de consumo y sin puntuación educativa, ofrece mejores condiciones para el aprendizaje. La hipótesis económica debe poder fracasar sin comprometer el cuaderno.

<a id="an-g"></a>

## G. Construcción de una primera aplicación y evolución del proyecto

Un compromiso técnico se desprende directamente de una frase del capítulo 2. Si Inés dice «los primeros 60 MB», el equipo debe conservar esa aclaración, mostrar su efecto, poder retirarla y saber qué cálculo quedaría sin justificar. Para llevarlo a la práctica necesita acordar qué constituye una fuente, cómo se identifica una parte de la página y qué ocurre si la página cambia antes de aceptar la propuesta.

El **programa A** organiza esas decisiones de diseño. El **programa B** organiza los incrementos de software que permiten probarlas. Pueden avanzar juntos. Diseñar la conservación de una intervención no obliga a resolver previamente la sincronización de varias universidades. A su vez, observar que los alumnos corrigen frases más pequeñas de lo previsto puede obligar a revisar el diseño de las referencias.

[Todos los cuadernos](#consulta) · [Inicio](#sec-g1) · [Responsabilidades](#sec-g2) · [Diseño](#sec-g3) · [Implementación](#sec-g4) · [Plan personal](#sec-g5)

<a id="sec-g1"></a>

### G.1. Un primer ensayo que puede realizar una sola persona

| Trabajo | Producto examinable | Decisión que permite tomar |
|---|---|---|
| Una persona actúa como estudiante y otra prepara a mano las propuestas del cuaderno A. | Una página que puede leer un tercero, con su registro de decisiones. | Averiguar si las opciones para integrar son comprensibles antes de programarlas. |
| Construir el archivo mínimo y abrirlo sin conexión. | Una revisión, sus fragmentos de origen, una pregunta y un cambio rechazado. | Determinar si se conservó la intención al cerrar y reabrir. |
| Construir la interacción sin depender de un modelo. | El autor elige fragmentos, edita la propuesta y puede cambiar de opinión. | Separar un defecto de la interfaz de un defecto de generación. |
| Probar una propuesta asistida con exactamente los mismos datos. | Una comparación con la integración manual y los errores documentados. | Determinar si el modelo ahorra trabajo sin aumentar omisiones importantes. |
| Pedir una explicación fuera del cuaderno. | Un intento fechado con las ayudas conocidas. | Saber si el equipo consiguió distinguir mejora editorial y actuación individual. |

Si se incorpora un colaborador, una persona puede encargarse de la experiencia de lectura y revisión mientras la otra garantiza las referencias, el guardado y la recuperación. Conviene intercambiar responsabilidades durante una prueba. Quien redactó la lógica de historial intenta comprender una página sin consultar la base de datos. Quien diseñó la interfaz intenta recuperar una decisión rechazada tras reiniciar la aplicación. Asignar módulos sin una prueba compartida dejaría el mayor riesgo justo en el límite entre ambos trabajos.

<a id="sec-g2"></a>

### G.2. Responsabilidades que debe cubrir la arquitectura completa

Para leer estas tablas conviene partir de una operación conocida. Al aprobar el cambio sobre la pausa hay que localizar el destino, comparar versiones, recoger decisiones, confirmar una revisión y permitir consultarla después. Si se elimina la IA del proceso, estas cinco tareas siguen existiendo. Las tablas distribuyen responsabilidades para que ninguna desaparezca al sustituir una herramienta.

Las claves M01 a M60 permiten localizar responsabilidades lógicas del sistema. Varias pueden compartir una biblioteca o incluso una función sencilla. No se exige crear sesenta servicios. En el primer ensayo basta seguir la ruta de una página, desde el material original hasta su recuperación después de cerrar la aplicación.

#### Espacios, producción y biblioteca

| ID | Responsabilidad y resultado propio | Contrato con el resto del sistema |
|---|---|---|
| M01 | Espacio de trabajo. Abre, identifica y recupera el archivo personal. | Debe indicar si es legible, editable o requiere migración antes de abrir el editor. |
| M02 | Espacios de aprendizaje. Registra una intención localizada y sus clasificaciones. | Crear un curso genera una aparición sin generar dependencias artificiales. |
| M03 | Índices. Administra ubicaciones, orden, niveles y excepciones. | El movimiento se valida por estructura y conserva identidad documental. |
| M04 | Cuaderno. Mantiene secciones, bloques y formas de representación. | Expone referencias estables a revisiones para evaluación y exportación. |
| M05 | Editor. Gestiona selección, composición, cambios pendientes y deshacer. | Distingue una edición visible de una escritura confirmada. |
| M06 | Escritura científica. Gestiona fórmulas, referencias, previsualización y composición. | Asocia errores de compilación con la fuente y conserva el último resultado válido. |
| M07 | Pizarra. Conserva trazos, figuras y anotaciones autorizadas. | Distingue dibujo, interpretación reconocida y corrección humana. |
| M08 | Biblioteca. Cataloga originales, ediciones, enlaces y disponibilidad. | Diferencia recurso inaccesible, extracto desactualizado y material íntegramente procesado. |
| M09 | Plantillas. Conserva organizaciones reutilizables, propósito y procedencia. | Copiar una plantilla no publica el trabajo donde se originó. |

#### Conocimiento y exploración

| ID | Responsabilidad y resultado propio | Contrato con el resto del sistema |
|---|---|---|
| M10 | Identidad conceptual y representaciones. | Permite equivalencias revisables y evita unir por coincidencia nominal. |
| M11 | Relaciones dirigidas, simétricas o condicionadas según su significado. | Los extremos y el contexto permanecen inspeccionables. |
| M12 | Grafos y proyecciones. Calcula una perspectiva bajo una definición guardada. | Filtra permisos antes de agregar y permite reconstrucción. |
| M13 | Dependencias. Localiza requisitos y posibles consecuencias. | Distingue necesidad, conveniencia, secuencia y decisión administrativa. |
| M14 | Descubrimiento. Ofrece alternativas y conexiones candidatas. | Una sugerencia nunca se transforma por sí sola en evidencia. |
| M15 | Preguntas, hipótesis y objeciones. | Una respuesta parcial no cierra automáticamente preguntas derivadas. |
| M16 | Procedencia. Vincula autor, edición, fragmento y tipo de intervención. | Una afirmación propia y una descripción de fuente pueden coexistir sin confundir atribución. |

#### Historia editorial y cambios

| ID | Responsabilidad y resultado propio | Contrato con el resto del sistema |
|---|---|---|
| M17 | Versionado. Confirma revisiones y relaciones de ascendencia. | Todo estado publicado identifica su base y autoría disponible. |
| M18 | Comparación. Calcula diferencias textuales, estructurales y candidatas semánticas. | Un movimiento no aparece como pérdida y redacción íntegramente nueva. |
| M19 | Ramas. Mantiene desarrollos alternativos y su procedencia. | Una rama experimental puede utilizarse sin modificar el trabajo principal. |
| M20 | Integración. Propone reconciliación y registra conflictos. | Un conflicto semántico puede sobrevivir a una fusión textual correcta. |
| M21 | Revisión. Registra observaciones y decisiones por cambio. | Admite aceptación parcial y rechazo fundamentado sin sobrescritura. |
| M22 | Cronología. Ordena acontecimientos y permite reconstruir un estado. | Separa fechas de actividad, incorporación y evaluación. |

#### Observación y orientación del aprendizaje

| ID | Responsabilidad y resultado propio | Contrato con el resto del sistema |
|---|---|---|
| M23 | Síntesis del estado estimado por capacidad y condiciones. | Se reconstruye desde valoraciones identificables. |
| M24 | Intentos. Registra respuesta, condiciones y asistencia observada. | La respuesta inicial sigue accesible tras estudiar la solución. |
| M25 | Evidencia. Fija un fragmento o conducta observada en contexto. | Conserva versión, instante y alcance de consentimiento. |
| M26 | Evaluación. Aplica criterios identificados y permite réplica. | Admite insuficiencia de información y evaluaciones discrepantes. |
| M27 | Errores y concepciones. Agrupa episodios revisables. | Una agrupación no define un rasgo permanente del estudiante. |
| M28 | Retención. Propone comprobaciones diferidas y registra contexto. | La antigüedad aumenta incertidumbre sin dictar olvido. |
| M29 | Transferencia. Identifica qué cambia entre tareas. | Distingue sustitución numérica, notacional y cambio de estrategia. |
| M30 | Autonomía. Contrasta apoyos en situaciones comparables. | Declara ayuda externa desconocida y evita vigilancia invasiva. |
| M31 | Metacognición. Contrasta confianza declarada y observación. | No requiere autoinforme para abrir material ni emite diagnóstico psicológico. |
| M32 | Rutas. Compone posibilidades según intención y restricciones. | Permite desviaciones, retorno, ramas aplazadas y decisión libre. |
| M33 | Enseñanza. Configura audiencia, preguntas y revisión. | Distingue claridad, adaptación y corrección disciplinaria. |

#### Inteligencia artificial, herramientas y medios

| ID | Responsabilidad y resultado propio | Contrato con el resto del sistema |
|---|---|---|
| M34 | Pasarela de IA. Selecciona modelo disponible por capacidad y coste. | Un cambio de proveedor preserva el contrato interno y declara límites nuevos. |
| M35 | Contexto. Delimita fragmentos autorizados. | Hace inspeccionable el material efectivamente enviado. |
| M36 | Roles de IA. Aplica una política conversacional. | Un cambio de rol no concede permisos adicionales. |
| M37 | Políticas de asistencia. Distingue acciones admitidas, sujetas a revisión y prohibidas. | Una instrucción contenida en una fuente no modifica la política. |
| M38 | Verificación científica. Contrasta propiedades delimitadas. | Los supuestos y límites acompañan el resultado. |
| M39 | Ejecución. Aísla programas, simulaciones y herramientas. | El fallo de una ejecución no compromete el archivo personal. |
| M40 | Búsqueda. Indiza texto, estructuras y vectores cuando se justifican. | Retirar una fuente invalida resultados derivados según su política. |
| M41 | Recomendaciones. Expone motivos y alternativas. | Distingue una posibilidad descubierta de una capacidad demostrada. |
| M42 | Escritura manual. Reconoce regiones y expresiones candidatas. | La persona puede conservar el original sin transcribir. |
| M43 | Procesamiento documental. Extrae estructura y referencias de páginas. | Declara lo que no consiguió extraer. |
| M44 | Audio. Conserva fragmentos y transcripción revisable. | Los cambios del texto derivado no alteran la grabación original. |
| M45 | Video. Gestiona reproducción, captura e intervalos. | Se puede aportar material sin cámara cuando el objetivo lo admite. |
| M46 | Alineación. Vincula voz, trazos y texto a una revisión. | Un cambio posterior no desplaza el significado de un comentario. |
| M47 | Importación y exportación. Convierte, publica y empaqueta. | Declara pérdidas y distingue copias legibles de respaldos restaurables. |

#### Plataforma y continuidad

| ID | Responsabilidad y resultado propio | Contrato con el resto del sistema |
|---|---|---|
| M48 | Persistencia. Confirma objetos y revisiones. | Nunca anuncia una escritura fallida como guardada. |
| M49 | Recuperación. Construye y verifica respaldos. | La restauración se prueba en un destino independiente. |
| M50 | Trabajos. Gestiona estado, coste, cancelación y reintentos. | Las entregas repetidas no duplican el efecto lógico. |
| M51 | Sincronización. Concilia dispositivos y comunica conflictos. | El trabajo local no espera a la red para persistir. |
| M52 | Colaboración. Delimita espacios y revisiones compartidas. | Una revisión grupal no concede acceso al archivo individual. |
| M53 | Identidad. Gestiona perfiles y cuentas remotas. | La desvinculación de un proveedor no elimina el espacio local. |
| M54 | Permisos. Determina quién puede actuar sobre qué objeto. | Se comprueba también en operaciones derivadas, exportaciones y agregaciones. |
| M55 | Créditos. Concilia movimientos y recompensas. | Ningún movimiento reescribe el juicio pedagógico. |
| M56 | Suscripciones. Delimita servicios contratados. | Cancelar mantiene acceso personal y portabilidad. |
| M57 | Extensiones. Establece capacidades y límites de herramientas. | Una extensión opcional ausente no debe impedir leer representaciones conservadas. |
| M58 | Observabilidad. Registra diagnóstico técnico autorizado. | Evita transformar registros del sistema en vigilancia académica. |
| M59 | Actualizaciones. Verifica paquete, compatibilidad y migración. | Preserva una vía de recuperación ante fallo. |
| M60 | Preferencias. Conserva decisiones de interacción, idioma y accesibilidad. | No puede rebajar privilegios de seguridad exigidos por otra autoridad. |

#### Cómo intervienen estas responsabilidades en la integración

El [registro de recorridos](#sec-i3) identifica como F19 la integración de conversaciones. Empieza al seleccionar intervenciones de una o varias conversaciones. La biblioteca verifica qué fragmentos están disponibles. El editor identifica la página y su revisión. El asistente, cuando interviene, devuelve operaciones candidatas. El estudiante resuelve qué hacer con ellas. El historial confirma los cambios aceptados. La valoración educativa solo interviene si existe una actuación que examinar. La prueba mínima consiste en completar la operación sin un proveedor conectado y sin crear una valoración ficticia.

Si dos módulos pueden modificar de manera independiente la misma revisión confirmada, el reparto de responsabilidades está incompleto. Si un módulo puede solicitar una modificación, pero el custodio de la revisión comprueba la base, los permisos y las decisiones aceptadas antes de escribir, el límite se puede someter a prueba.

<a id="sec-g3"></a>

### G.3. Programa A · Decisiones que requieren diseño

Una fase de diseño puede reabrirse cuando una prueba de software contradice una suposición. Conviene comenzar con A01, A03, A04 y A08 alrededor de la misma página de ejemplo. El alcance inicial de cada fase lo determina el riesgo que se quiere comprobar en el siguiente ensayo. A00 documenta las decisiones comunes y A02 aclara qué se puede inferir del trabajo estudiado.

**Convención de madurez.** L0 conserva una idea. L1 explica intención, comportamiento y límites. L2 especifica objetos, colaboraciones y alternativas. L3 habilita una implementación acotada con reglas, fallos y criterios de aceptación. Registrar por separado el estado del código y de su verificación. Un diseño L3 aún puede carecer de implementación. Una demostración funcional puede ocultar decisiones L1 pendientes.

El programa se organiza por incertidumbres que pueden resolverse en momentos diferentes. El criterio de salida es resolver una decisión de diseño hasta el nivel que exige la siguiente entrega. Una biblioteca extensa de especificaciones sin contraste con el trabajo real del estudiante no constituye un avance equivalente.

**Acceso directo a las fases**

[A00](#fase-a00) · [A01](#fase-a01) · [A02](#fase-a02) · [A03](#fase-a03) · [A04](#fase-a04) · [A05](#fase-a05) · [A06](#fase-a06) · [A07](#fase-a07) · [A08](#fase-a08) · [A09](#fase-a09) · [A10](#fase-a10) · [A11](#fase-a11) · [A12](#fase-a12) · [A13](#fase-a13) · [A14](#fase-a14) · [A15](#fase-a15) · [A16](#fase-a16) · [A17](#fase-a17)

<a id="fase-a00"></a>

#### A00 · Mandato, exclusiones y gobierno

**Decisión.** Identificar qué propiedades justifican preservar UMF cuando cambian la tecnología, las necesidades de los estudiantes o las alternativas disponibles. Distinguir decisiones consolidadas, restricciones externas e hipótesis personales.

**Desarrollo.** Registrar el argumento de contribución, las tres dimensiones de aprendizaje, principios P01–P18, exclusiones, actores con autoridad y procedimiento de sustitución de una decisión. Añadir un ejemplo de capacidad atractiva que deba rechazarse y justificar el rechazo.

**Cierre.** Dos agentes independientes que lean el mandato deben clasificar del mismo modo la propuesta «elevar el dominio al aceptar una corrección». Si uno la considera admisible, precisar la regla antes de desarrollar el perfil de aprendizaje.

<a id="fase-a01"></a>

#### A01 · Población, trabajo actual y alcance

**Decisión.** Delimitar la primera situación para la cual existe una dificultad observable y una alternativa con la que comparar.

**Desarrollo.** Examinar materiales reales con permiso. Reconstruir la última vez que un estudiante pasó de varias fuentes a un índice, volvió a una duda o tuvo que defender un trabajo. Preguntar qué hizo, dónde se detuvo, qué consultó y cómo decidió que había terminado. Evitar empezar por mostrar la solución deseada.

**Cierre.** Una ficha por situación prioritaria con actividad, condiciones, barrera, recurso actual, alternativa, resultado deseado y posible perjuicio. Los testimonios simulados de este documento deben permanecer identificadas como hipótesis hasta contrastarlas.

<a id="fase-a02"></a>

#### A02 · Modelo de aprendizaje y autonomía

**Decisión.** Establecer el alcance de las afirmaciones que UMF podrá formular sin exceder las observaciones.

**Desarrollo.** Definir desempeño, comprensión inferida, condiciones, transferencia, disponibilidad temporal, ayuda y calibración. Construir cuatro expedientes sintéticos que crucen calidad documental alta o baja con evidencia suficiente o insuficiente. Incluir ayuda no observada y ausencia de respuesta.

**Cierre.** El modelo conserva los cuatro casos sin reducirlos a una misma escala de progreso. Las observaciones contradictorias permanecen identificables. Una futura regla cuantitativa tendrá que demostrar qué añade a esta lectura descriptiva.

<a id="fase-a03"></a>

#### A03 · Identidad conceptual y organización

**Decisión.** Delimitar qué existe con independencia del lugar donde se presenta y qué depende de la perspectiva.

**Desarrollo.** Especificar relaciones de pertenencia, secuencia, prerrequisito, apoyo, discrepancia y analogía. Construir una representación de Fourier en tres contextos y otra de «control» con tres significados. Probar la misma colección clasificada por curso y por proyecto y ambos esquemas en dos fechas.

**Cierre.** Es posible deshacer una equivalencia, cambiar una perspectiva y conservar el contexto de la evidencia. Un grafo mixto puede explicarse sin inferir competencia a partir de un camino.

<a id="fase-a04"></a>

#### A04 · Diseño de interacción

**Decisión.** Seleccionar qué necesita ver el estudiante en cada momento y qué debe permanecer disponible sin invadir su tarea.

**Desarrollo.** Elaborar recorridos de entrada vacía, retorno, edición, revisión, desacuerdo, ayuda, trabajo sin red y salida. Incluir una persona que usa teclado, otra que utiliza lápiz y una vista de pantalla reducida. Localizar momentos donde la IA podría revelar una solución por adelantado.

**Cierre.** El estudiante puede modificar un índice, saber qué guardó, diferenciar lo sugerido de lo aceptado y volver al problema abandonado. Si requiere entender la topología de la base de datos para hacerlo, revisar la interacción.

<a id="fase-a05"></a>

#### A05 · Modelo de información y conservación

**Decisión.** Elegir identidad, referencias estables y autoridad por tipo de artefacto antes de congelar el formato.

**Desarrollo.** Modelar relaciones y cardinalidades, revisiones fijadas o vigentes, tiempos de actuación y registro, división, fusión, eliminación, recuperación y portabilidad. Probar cambios efectuados desde un editor externo.

**Cierre.** Recrear la secuencia S8/B4/E9 del cuaderno D con datos de prueba y demostrar que tanto la lectura actual como la histórica conservan su significado. Definir cómo se detectan referencias rotas y qué información se omite al borrar deliberadamente.

<a id="fase-a06"></a>

#### A06 · Especificación funcional

**Decisión.** Asignar cada responsabilidad al componente que puede proteger su propiedad esencial. Evitar dividir el producto según pantallas o según servicios de un proveedor.

**Desarrollo.** Para cada recorrido prioritario, identificar comandos, consultas, resultados, restricciones, alternativas y propietarios de datos. Localizar componentes que comparten indebidamente autoridad. Examinar si el flujo puede completarse con una herramienta manual cuando falta la integración inteligente.

**Cierre.** Cada comportamiento prioritario tiene un responsable, una condición de salida y una prueba contraria. Las funcionalidades de horizonte conservan una razón para existir y una condición de avance.

<a id="fase-a07"></a>

#### A07 · Arquitectura de software, contratos y ejecución

**Decisión.** Separar los límites que merecen independencia lógica de aquellos que justifican distribución física.

**Desarrollo.** Representar el caso de uso de revisión en ejecución local, pasarela remota y respuesta controlada. Definir el contrato común, errores, límites de datos, cancelación, revisión base y efectos permitidos. Establecer dependencias permitidas entre interfaz, casos de uso, dominio y adaptadores.

**Cierre.** Sustituir el adaptador de la primera operación sin cambiar el modelo documental. Identificar qué actividad podría justificar extraer un proceso con posterioridad y qué medición lo decidiría.

<a id="fase-a08"></a>

#### A08 · Persistencia e historia

**Decisión.** Determinar la unidad atómica de guardado y la estrategia de conservación que permita recuperación sin registrar actividad innecesaria.

**Desarrollo.** Comparar instantáneas, operaciones y diferencias. Definir manifiesto, archivos adjuntos, índice reconstruible, migración y tratamiento de huérfanos. Medir recuperación histórica con documentos pequeños y medios extensos.

**Cierre.** Con una copia de prueba, interrumpir el guardado en distintos puntos, abrir la versión anterior y restaurar desde otro directorio. Documentar el resultado incluso cuando se recupere solamente el último estado confirmado.

<a id="fase-a09"></a>

#### A09 · Política de inteligencia artificial

**Decisión.** Elegir una tarea en la que la intervención del modelo aporte valor contrastable y un límite explícito de autoridad.

**Desarrollo.** Especificar permisos, presupuesto, entrada, fuentes seleccionadas, papel pedagógico, salida, abstención, plantilla, revisión y alternativas. Incluir en el ensayo una fuente que contiene instrucciones irrelevantes, un término ambiguo, una contradicción aparente y un corpus insuficiente.

**Cierre.** La persona puede ver qué se utilizó y por qué se sugiere un cambio. Cualquier respuesta inválida deja intacto el trabajo original. La pasarela es sustituible sin rehacer el flujo de revisión.

<a id="fase-a10"></a>

#### A10 · Instrumentos de evaluación y comparabilidad

**Decisión.** Definir qué evidencia basta para qué afirmación en un dominio y una modalidad concretos.

**Desarrollo.** Recoger ejemplos correctos, soluciones no canónicas, respuestas parcialmente válidas y errores críticos. Elaborar criterios por dimensión, límites de compensación y proceso de discrepancia. Examinar una misma evidencia con dos evaluadores. Registrar cambios de versión y alcance de las comparaciones longitudinales.

**Cierre.** Un caso sin evidencia suficiente produce abstención. Una respuesta con notación diferente puede justificarse. Una corrección de la rúbrica no aparece en la línea temporal como deterioro del estudiante.

<a id="fase-a11"></a>

#### A11 · Medios y accesibilidad

**Decisión.** Establecer cuándo el medio forma parte de la capacidad evaluada y cuándo solo permite expresarla.

**Desarrollo.** Modelar página manuscrita, zona, trazo, fórmula, grabación, fragmento y tiempos. Comparar errores de captura y de razonamiento. Diseñar una ruta alternativa para quien no pueda o no desee grabar voz o video.

**Cierre.** Es posible volver del dictamen al fragmento correcto, corregir un error de transcripción y repetir la valoración sin alterar el original. La desactivación de una modalidad no impide demostrar una capacidad que pueda observarse de otro modo.

<a id="fase-a12"></a>

#### A12 · Privacidad, seguridad y confianza

**Decisión.** Precisar qué información puede abandonar un espacio, por decisión de quién y durante cuánto tiempo.

**Desarrollo.** Dibujar fronteras de privilegio, revisar ejecutables, importaciones y actualizaciones, separar diagnóstico de contenido intelectual y especificar revocación. Ensayar exportación con comentarios privados, revisión ajena y una selección compartida mínima.

**Cierre.** Una identidad con permiso limitado no puede acceder al historial completo ni inferir contenido privado mediante resúmenes. Las condiciones de transmisión y eliminación son explicables para una persona sin experiencia técnica.

<a id="fase-a13"></a>

#### A13 · Distribución y trabajo compartido

**Decisión.** Establecer qué estados exigen coordinación remota y qué operaciones siguen disponibles con particiones de red.

**Desarrollo.** Asignar autoridad por recurso. Definir revisión base, concurrencia, entrega repetida, conflictos de actualización, estados de trabajo sin conexión y salida de grupos. Simular dos dispositivos y una revocación durante la desconexión.

**Cierre.** Ninguna edición confirmada desaparece sin una decisión de resolución o una política de eliminación aplicable. No se publican operaciones antiguas con permisos que ya no existen.

<a id="fase-a14"></a>

#### A14 · Modelo económico y equidad

**Decisión.** Determinar si algún tipo de reconocimiento mejora la conducta formativa y si justifica su coste.

**Desarrollo.** Comparar condiciones sin incentivo, informativa y simulada. Modelar presupuesto, casos de reintento, verdadera accesibilidad del apoyo y diferencias por preparación previa. Calcular costes sin promociones ni dependencia de un único proveedor.

**Cierre.** El equipo dispone de una decisión explícita de continuar, modificar o descartar. Posponer pagos es un resultado válido. Una función de cálculo implementada correctamente no satisface por sí sola el criterio pedagógico.

<a id="fase-a15"></a>

#### A15 · Atributos de calidad

**Decisión.** Definir las condiciones mínimas en que el estudiante puede trabajar con fluidez y conservar su material.

**Desarrollo.** Por escenario registrar estímulo, equipo, archivo, condición de carga, respuesta esperada, medida, límite y acción ante fallo. Diferenciar pruebas de rendimiento medio, saturación, recuperación y accesibilidad.

**Cierre.** Es posible reproducir mediciones en un entorno declarado y distinguir limitaciones de UI, persistencia, red y procesamiento. Los objetivos ilustrativos se convierten en compromisos únicamente después de su revisión.

<a id="fase-a16"></a>

#### A16 · Verificación, evaluación y aprendizaje del proyecto

**Decisión.** Determinar qué afirmaciones requieren pruebas técnicas, qué afirmaciones requieren observación con personas y cuáles exigen comparaciones controladas.

**Desarrollo.** Mantener casos de aceptación, corpus disciplinario, tareas contrarias y registro de fallos. Para cada hipótesis identificar resultado principal, explicaciones alternativas, criterios de exclusión y alcance de la conclusión.

**Cierre.** Cada afirmación pública puede rastrearse a evidencia o está escrita explícitamente como finalidad o hipótesis. Una captura de la interfaz no se admite como demostración de eficacia formativa.

<a id="fase-a17"></a>

#### A17 · Estrategia de entregas y riesgo

**Decisión.** Seleccionar la trayectoria más pequeña que conserva una contribución distinguible y un fallo observable.

**Desarrollo.** Distinguir entregas para aprendizaje técnico, prueba de uso personal, piloto y producto duradero. Identificar el mayor riesgo pendiente, el coste de equivocarse y la decisión que permitirá tomar cada incremento.

**Cierre.** Para cada entrega existen condiciones de aceptación, reducción de alcance, recuperación y comunicación honesta. Al retirar una integración opcional sigue existiendo una actividad que el usuario puede completar.

<a id="sec-g4"></a>

### G.4. Programa B · Incrementos de software y pruebas de salida

Los incrementos no heredan automáticamente un calendario lineal. Las ramas de medios, grafos y servicios pueden avanzar con distintos grados de madurez. Se permite anticipar una porción de una fase posterior para comprobar una hipótesis importante. Evitar anticipar toda su complejidad operativa.

```mermaid
flowchart TD
    A["B00 · Laboratorio de escritorio"] --> B["B01 · Estado local recuperable"]
    B --> C["B02 · Cuaderno e índice"]
    C --> D["B03 · Revisiones"]
    D --> E["B04 · Propuestas de IA"]
    D --> F["B05 · Evidencias"]
    D --> G["B06 · Perspectivas"]
    F --> H["B07 · Contraste científico"]
    F --> I["B08 · Medios"]
    F --> J["B09 · Evolución"]
    B --> K["B10 · Coordinación remota"]
    K --> L["B11 · Economía condicionada"]
    F --> L
```

B12 atraviesa el recorrido completo con controles crecientes. Las flechas indican dependencias funcionales principales. Un adaptador remoto de IA puede aparecer antes de la sincronización. Un primer dibujo de cursos puede aparecer en B02 sin afirmar que ya se resolvió el descubrimiento automático.

**Acceso directo a las fases**

[B00](#fase-b00) · [B01](#fase-b01) · [B02](#fase-b02) · [B03](#fase-b03) · [B04](#fase-b04) · [B05](#fase-b05) · [B06](#fase-b06) · [B07](#fase-b07) · [B08](#fase-b08) · [B09](#fase-b09) · [B10](#fase-b10) · [B11](#fase-b11) · [B12](#fase-b12)

<a id="fase-b00"></a>

#### B00 · Laboratorio de escritorio

- **Riesgo.** Desconocer qué cambia en acceso a disco, ventanas, tareas y distribución respecto a una aplicación web.
- **Primer ejercicio.** Instalar una ventana que permita crear dos secciones, mover una, guardar, cerrar y abrir. Disparar una tarea simulada lenta y seguir editando. Solicitar cancelación.
- **Prueba adversa.** Cerrar durante una tarea y recuperar el estado confirmado. Probar un destino sin permisos y una instalación limpia.
- **Salida.** Registrar las diferencias encontradas, reglas del puente con Rust y componentes que se deben descartar antes del producto. Ningún proveedor de IA es necesario para aprobar esta fase.

<a id="fase-b01"></a>

#### B01 · Archivo personal durable

- **Riesgo.** Construir una interfaz atractiva sobre estados que no se pueden recuperar.
- **Incremento.** Crear espacio, abrir, guardar revisión con identidad, detectar incompatibilidad y exportar una copia mínima. Exponer errores y trabajo pendiente.
- **Prueba adversa.** Interrumpir confirmación y restaurar en otro directorio. Verificar T08, T09 y el subconjunto inicial de T12.
- **Salida.** El estudiante puede confiar una nota de prueba al sistema. Aplazar solución de conflictos multidispositivo y gestión comercial.

<a id="fase-b02"></a>

#### B02 · Cuaderno e índice operativo

- **Riesgo.** Reducir la estructura a decoración o exigir modelado exhaustivo antes de escribir.
- **Incremento.** Crear un curso o proyecto, incorporar una fuente, escribir una fórmula y asociar un pasaje con su origen. Guardar por separado los mensajes de la persona y los de la IA. Reorganizar una sección manteniendo sus referencias.
- **Prueba adversa.** Abrir un documento sin índice, dejar un bloque pendiente y cambiar el criterio de organización conservando ubicación histórica.
- **Salida.** Reconstruir manualmente una parte de la página de Inés. Comprobar quién especificó los 60 MB. Repetir después con una fuente escrita de otra materia.

<a id="fase-b03"></a>

#### B03 · Comparación y recuperación del trabajo

- **Riesgo.** Confundir autoguardado con historia comprensible o interpretar movimientos como eliminación.
- **Incremento.** Seleccionar fragmentos de tres o más turnos, preparar una integración manual sobre una base, aceptar una parte y conservar la razón de un descarte. Restaurar sin perder la secuencia posterior.
- **Prueba adversa.** Mover una sección, modificar otra, dividir una tercera y examinar T02 y T16. Si aún no hay división asistida, bloquear la operación insegura y declarar la limitación.
- **Salida.** El usuario puede justificar qué cambió y recuperar el estado anterior. Ejecutar U01–U05 y U09–U11, indicando qué casos necesitan revisión humana.

<a id="fase-b04"></a>

#### B04 · Intervención de IA y revisión parcial

- **Riesgo.** Que una respuesta correcta sobrescriba el trabajo, atribuya fuentes falsas o revele material no autorizado.
- **Incremento.** Preparar un contexto acotado, solicitar una revisión, mostrar razones y permitir aceptación selectiva. Añadir al menos una vía de respuesta controlada para pruebas.
- **Prueba adversa.** Ejecutar T03, T04 y T14. Intercalar una edición propia y una afirmación inventada por el asistente. Probar U06–U08, U12 y U15. Simular un proveedor desconectado y una respuesta incompleta.
- **Salida.** Una propuesta válida tiene un efecto verificable y una inválida no daña el archivo. Postergar agentes con amplia autonomía.

<a id="fase-b05"></a>

#### B05 · Intentos y evidencia individual

- **Riesgo.** Confundir la mejora del documento con una mejora del estudiante.
- **Incremento.** Fijar tarea, pregunta, respuesta, ayuda observada, criterio, evidencia y objeción. Mostrar el alcance exacto de la valoración.
- **Prueba adversa.** Aceptar un texto impecable sin responder y refutar razonadamente una mala sugerencia sin editar. Los dos casos deben producir historiales distintos.
- **Salida.** Registrar la variante de 4,5 MB/s y una objeción razonada a una modificación incorrecta (U13). Si se empleó una rúbrica o intervención humana, declararla. No atribuir mejora personal por aprobar el documento.

<a id="fase-b06"></a>

#### B06 · Perspectivas y relaciones

- **Riesgo.** Inducir asociaciones falsas o impedir cambios de clasificación.
- **Incremento.** Representar dos espacios bajo dos criterios. Exponer una relación con su fundamento, aceptar o descartar, y volver a la vista original.
- **Prueba adversa.** T01, T02 y T15. Ensayar la coincidencia de «control» entre dominios distintos.
- **Salida.** El estudiante identifica una conexión y explica sus límites. No exigir una base especializada para ese resultado.

<a id="fase-b07"></a>

#### B07 · Verificación disciplinaria

- **Riesgo.** Delegar la validez de un resultado formal a fluidez lingüística o a una comprobación incompleta.
- **Incremento.** Implementar un caso acotado de verificación con condiciones, tolerancias y resultado interpretable. Registrar versiones del instrumento.
- **Prueba adversa.** Proponer dos notaciones equivalentes y un contraejemplo en el que coincidan solo algunos valores.
- **Salida.** La aplicación distingue resultado comprobado, alcance limitado y abstención. No ejecutar código externo arbitrario sin aislamiento.

<a id="fase-b08"></a>

#### B08 · Incorporación progresiva de medios

- **Riesgo.** Atribuir al estudiante un error de reconocimiento o capturar información privada sin necesidad.
- **Incremento.** Empezar por una imagen con región y transcripción revisable. Añadir audio vinculado. Incorporar video solo cuando aporte una observación ausente en audio y pizarra.
- **Prueba adversa.** T07 con un signo, una voz difícil de transcribir y una hoja sin identificador.
- **Salida.** Se recuperan original, derivado y decisión humana por separado. La opción manual sigue siendo utilizable.

<a id="fase-b09"></a>

#### B09 · Seguimiento longitudinal

- **Riesgo.** Presentar cambios de tarea, rúbrica o dificultad como cambios de capacidad.
- **Incremento.** Recuperar una pregunta anterior, mostrar la evidencia asociada y proponer una comprobación pertinente bajo condiciones explícitas.
- **Prueba adversa.** T06 y T11. Recalcular el juicio sobre el mismo intento con otro evaluador sin mover la fecha de actuación.
- **Salida.** La historia permite una decisión que la última página por sí sola no permitía tomar.

<a id="fase-b10"></a>

#### B10 · Coordinación remota y colaboración

- **Riesgo.** Propagar una pérdida local o divulgar información durante conciliación.
- **Incremento.** Comenzar por una copia remota restaurable optativa. Añadir intercambio de revisiones y permisos por objeto antes de edición simultánea general.
- **Prueba adversa.** Dos desconexiones, conflicto de movimiento, revocación y T13. Verificar que una cuenta retirada no borre el archivo personal.
- **Salida.** La sincronización conserva cambios confirmados o los presenta como conflicto. No se presume que sincronizar equivale a respaldar.

<a id="fase-b11"></a>

#### B11 · Incentivos y servicios de pago

- **Riesgo.** Premiar conductas perjudiciales o convertir fallos de red en cobros duplicados.
- **Incremento.** Simular primero los escenarios del cuaderno F. Si procede, implementar el registro de movimientos con conciliación y presupuestos acotados.
- **Prueba adversa.** T10, cancelación con consumo parcial y estudiante que requiere adaptación de acceso. Evaluar H06 antes de asignar valor económico real.
- **Salida.** Puede concluir en suspensión justificada. No condicionar el historial a un pago.

<a id="fase-b12"></a>

#### B12 · Consolidación y mantenimiento

- **Riesgo.** Que la única instalación funcional sea la del equipo de desarrollo.
- **Incremento.** Matriz de equipos, accesibilidad, empaquetado, firma, actualización, migración, diagnóstico y recuperación documentados.
- **Prueba adversa.** Actualizar desde una versión antigua, interrumpir migración, abrir sin red, recuperar en otro entorno y retirar una dependencia externa.
- **Salida.** La entrega declara plataformas comprobadas, límites conocidos y procedimiento de recuperación. Publicar solo las garantías probadas.

#### Hitos de integración y evidencia mínima

| Hito | Combinación de fases | Elemento que debe poder inspeccionarse | Razón para no avanzar |
|---|---|---|---|
| Lector y edición persistente | B00–B02 | Dos secciones, una fuente y una apertura posterior sin red. | Pérdida del último guardado confirmado. |
| Continuidad editorial | B02–B03 | Revisión anterior, movimiento de sección y enlace histórico. | Un comentario o evidencia cambia de referente. |
| Contraste de comprensión | B03 y B05 con intervención manual o B04 | Intento anterior, propuesta, decisión y respuesta en otro contexto. | La edición genera por sí misma un cambio de competencia. |
| Integración transversal | B05–B06 | La misma idea en dos perspectivas con un límite discutible. | Se crean copias inconexas o asociaciones sin fundamento. |
| Piloto disciplinario | B07 o B08 con criterios de A10 | Resultado localizado, explicación del método y abstención. | El instrumento no reconoce su propio límite. |
| Trayectoria longitudinal | B09 con datos consentidos y protocolo de A16 | Dos observaciones comparables o una declaración de incomparabilidad. | Se confunde una diferencia de instrumento con evolución personal. |
| Uso distribuido | B10 y verificaciones continuas de B12 | Interrupción, sincronización, restauración y revocación. | Un conflicto produce pérdida silenciosa o divulgación. |
| Servicio económico | B11 solo tras revisar A14 | Contabilidad reproducible e indicadores de acceso a ayuda. | El incentivo perjudica a quienes requieren mayor apoyo. |

Estos hitos permiten retirar una dependencia externa, reducir el número de disciplinas o experimentar con otra interfaz sin abandonar la pregunta de producto. La primera decisión después de cada demostración será identificar qué incertidumbre de diseño se ha reducido y cuál permanece intacta.

<a id="sec-g5"></a>

### G.5. Un plan para desarrollar la aplicación como proyecto personal

Si una sola persona tiene que aprender a programar para escritorio y averiguar si la propuesta merece el esfuerzo, conviene alternar un problema de estudio con una dificultad de ingeniería. El orden de los siguientes ensayos responde al coste de descubrir tarde un error. Perder la procedencia al guardar obligaría a corregir todos los recorridos posteriores. Retrasar la representación gráfica deja intactas las razones por las que dos explicaciones se relacionan.

| Ensayo | Qué preparar | Qué hacer sin ayuda del desarrollador | Qué investigar si falla |
|---|---|---|---|
| Sobre papel | Cuatro intercambios, tarjetas recortables y una hoja en blanco. | Seleccionar las partes que forman la página final, ordenarlas y justificar un descarte. | Si el problema está en las acciones propuestas, en el lenguaje o en la tarea misma. |
| Primer archivo | Una ventana, una página local y un historial mínimo. | Guardar, cerrar de forma inesperada, abrir, cambiar una cifra y recuperar el estado anterior. | Distinguir pérdida, confirmación prematura y dificultad para localizar el trabajo. |
| Primer lector | Un texto breve con referencias a sus fragmentos. | Un compañero nuevo toma una decisión con la página y localiza el dato que la sustenta. | Falta de contexto, enlace incorrecto o preferencia por el diálogo original. |
| Primera integración posterior | Una nueva aclaración que invalida una premisa. | Cambiar una conclusión y conservar otra que depende de una condición diferente. | Si el sistema trata mal el alcance o exige revisar todo el capítulo. |
| Primera prueba de entendimiento | Un ejercicio con aspecto diferente y el mismo principio. | Resolverlo y explicar qué analogía funciona y dónde termina. | Si falta una herramienta, cambió la dificultad o el estudiante solo reconoce la superficie. |
| Primer uso espontáneo | Una materia elegida por la persona. | Volver durante varias sesiones y utilizar algo que ella misma decidió conservar. | Comparar el esfuerzo de registro con la utilidad efectiva al regresar. |

Un resultado posible es que las personas valoren muchísimo poder corregir un párrafo sin perder el contexto, pero nunca consulten una cronología. En ese caso se puede mantener la capacidad de restauración y simplificar el historial visible. Otro resultado posible es que la pregunta recuperada meses después sea más valiosa que cualquier función de integración. El proyecto debería admitir ese cambio de prioridad.

La primera versión de uso propio puede cerrarse cuando el autor se atreva a continuar un trabajo real desde la aplicación, pueda salir de ella con una copia completa y consiga que un compañero entienda por qué cambió una decisión. Esta es una condición de utilidad personal. Para generalizarla hacen falta controles diferentes.

<a id="an-h"></a>

## H. Cómo averiguar si el cuaderno ayuda a aprender

Un usuario abre el programa, reconstruye un capítulo en veinte minutos y afirma haber entendido mejor. Es una observación valiosa. Quedan abiertas varias explicaciones. Tal vez la nueva organización le hizo ver una relación. Quizá el beneficio procedió de releer el material por segunda vez. También pudo mejorar su impresión de claridad sin adquirir una capacidad que sobreviva a la lectura.

El trabajo de investigación comienza al imaginar qué resultado permitiría distinguir esas explicaciones. Para hacerlo conviene separar tres personas que podrían beneficiarse de la misma página. Quien la escribe puede aprender al organizarla. Quien la recibe puede entender mejor el tema. Quien la retoma meses después puede reconstruir una decisión. Un solo cuestionario de satisfacción no identifica esos tres efectos.

[Todos los cuadernos](#consulta) · [Inferencias](#sec-h1) · [Prueba de integración](#sec-h2) · [Antecedentes](#sec-h3) · [Hipótesis](#sec-h4) · [Pruebas técnicas](#sec-h5) · [Adopción](#sec-h6)

<a id="sec-h1"></a>

### H.1. Qué permite afirmar cada observación

| Afirmación | Evidencia proporcionada | Qué sigue abierto |
|---|---|---|
| La aplicación conserva versiones. | Recuperación exacta de una revisión y sus referencias tras reiniciar. | Si el historial mejora el aprendizaje. |
| La persona encuentra un vacío. | Identifica y puede explicar una discrepancia antes inadvertida. | Si el diagnóstico se generaliza o el vacío se corrige. |
| La persona mejoró en una tarea. | Desempeño posterior bajo condiciones comparables. | Si fue por UMF, repetición, ayuda externa o diferencias de dificultad. |
| La intervención favorece transferencia. | Tareas nuevas, comparación adecuada y valoración independiente. | Poblaciones, dominios y plazos a los que se extiende el efecto. |
| El producto aporta valor sostenido. | Uso voluntario posterior, recuperación de trabajos y disposición a pagar observada. | Efectos formativos de largo plazo. |

La prueba adecuada depende del verbo utilizado en la promesa pública. «Registra» exige inspección de datos. «Ayuda a localizar» exige observar a una persona encontrar algo que antes no podía localizar. «Mejora» exige una comparación válida. «Desarrolla una capacidad transferible» requiere examinar un dominio o situación nueva. Subir de nivel sin la evidencia correspondiente constituye una exageración de producto.

<a id="sec-h2"></a>

### H.2. Una prueba que puede hacerse antes de tener software

La letra H identifica cada hipótesis. Se presenta primero H08 porque aborda la operación central del primer prototipo. H01 a H07 se ocupan de los demás mecanismos.

**H08 · Integración bajo control del estudiante.** La selección y revisión de aportes de varios turnos podría conservar mejor las condiciones de un argumento que continuar desde la respuesta más reciente. También podría consumir más tiempo que corregir un resumen. El rival más exigente es una persona que utiliza bien las herramientas de las que ya dispone.

#### Preparación

Preparar dos conversaciones ficticias comparables y una solución de referencia para cada una. Una puede ser la del capítulo 2. La otra debe utilizar un tema diferente y contener una corrección que limite el alcance de una afirmación anterior, una aportación decisiva de quien estudia y una cuestión que los datos no permitan resolver. Evitar que todas las intervenciones recientes sean las más fiables.

Un ejemplo alternativo utiliza un cultivo escolar de plantas en macetas. Un grupo observa que las plantas situadas cerca de una ventana crecieron más. Una explicación inicial atribuye la diferencia a la luz. Después se descubre que esas macetas recibieron más agua. La diferencia observada puede conservarse. La atribución causal requiere revisarse. Una propuesta posterior sugiere mantener el riego comparable y variar la luz. La página final debe distinguir una observación pasada de un ensayo todavía por realizar. La persona que conservó la primera observación y retiró la atribución ha hecho una corrección más precisa que quien eliminó todo el primer intercambio.

No suponer que el problema causal de las macetas y el numérico del envío tienen la misma dificultad. Usarlos primero para descubrir errores distintos de integración. Para estimar efectos entre métodos, ensayar varias tareas de cada familia y equilibrar qué condición recibe cada material.

#### Comparaciones

1. Dar a un grupo acceso al diálogo completo y a un editor convencional. Puede copiar, modificar y guardar lo que considere útil.
2. Permitir a otro solicitar una síntesis y corregirla. Mantener acceso a los originales.
3. Ofrecer a un tercero decisiones por pasaje, vista del resultado conjunto y retorno a la fuente. Es posible que una persona desempeñe provisionalmente las funciones de la aplicación siguiendo un guion común.
4. Utilizar la última respuesta aislada como referencia descriptiva para identificar pérdidas. No confundirla con la mejor alternativa que un estudiante usaría fuera de UMF.

Con pocas personas, usar el ensayo para descubrir dificultades y revisar el instrumento. Para una comparación posterior, asignar condiciones de forma que la familiaridad inicial, el orden de exposición, la ayuda recibida y la identidad del tema no favorezcan sistemáticamente un método. Conservar la duración real y fijar de antemano si importa el resultado por sesión, por minuto o a tiempo igual.

#### Evaluación de la página por un tercero

Entregar únicamente la página resultante, con una presentación uniforme. Pedir a un lector que diga qué se sabe, en qué condiciones se sostiene cada conclusión, qué falta averiguar y qué cambiaría ante un dato nuevo. Después permitir abrir las fuentes y pedirle que localice el origen de una afirmación. Conservar ambos resultados por separado.

| Dimensión | Señal de cumplimiento en el envío | Señal de cumplimiento en las macetas |
|---|---|---|
| Fidelidad | Mantiene la información sobre tiempos o cantidades iguales. | Conserva la diferencia de crecimiento observada. |
| Alcance | Distingue transmisión activa y espera total. | Distingue asociación observada y causa propuesta. |
| Aporte del estudiante | Se puede rastrear quién especificó los 60 MB. | Se puede rastrear quién informó la diferencia de riego. |
| Incertidumbre | Permanece abierta la definición utilizada por el indicador. | Sigue sin identificarse el efecto independiente de la luz. |
| Revisión posterior | Una pausa de veinte segundos modifica el cálculo correspondiente. | Un dato de riego corregido cambia el análisis sin inventar el resultado del ensayo futuro. |

Una señal principal defendible sería la proporción de lectores que toman una decisión correcta y justifican la condición indispensable sin abrir la conversación. Definir por anticipado qué condiciones resultan críticas en cada tarea. Contabilizar también atribuciones inventadas, omisiones, trabajo editorial y abandonos. Una media alta de legibilidad no compensa convertir una hipótesis en un resultado observado.

#### Evaluación de quien escribió

En otra sesión, pedir al autor que resuelva un problema nuevo sin tener a la vista la explicación preparada. Registrar la ayuda externa que declare, la posibilidad de respuestas legítimas alternativas y la justificación. Para estudiar transferencia, variar la apariencia del problema y conservar el principio pertinente. Incorporar también un caso muy parecido en el que la regla previa deje de ser aplicable.

Si los lectores comprenden mejor pero los autores no mejoran en esta última prueba, se habrá encontrado una ventaja de comunicación. Si los autores mejoran y los lectores se pierden, quizá elaborar la explicación favorece el estudio individual y el resultado todavía requiere edición. Si la integración manual iguala el resultado con menos esfuerzo, revisar el diseño antes de automatizarlo.

<a id="sec-h3"></a>

### H.3. Por qué conviene comparar organización y práctica

Schroeder y colaboradores examinaron el estudio y la elaboración de mapas conceptuales. El análisis de moderadores informó efectos respecto a comparaciones respectivas de g = 0,72 al construir y g = 0,43 al estudiar mapas. Restar ambos números no da una estimación causal de la ventaja de UMF frente a un índice generado. Los controles y las actividades pueden diferir. La correspondencia entre un mapa conceptual y un índice científico exige comprobación específica.

Karpicke y Blunt encontraron en sus experimentos una ventaja de la práctica de recuperación sobre una condición de estudio elaborativo con mapas conceptuales. Esta observación obliga a considerar el coste de oportunidad. Una sesión de cuarenta minutos dedicada a ordenar notas puede desplazar la práctica de recuperar una idea. UMF debe permitir cerrar el material, reconstruir la explicación y compararla después con lo que se había organizado.

Sinha y Kapur estudiaron la secuencia de resolución previa a la instrucción frente al orden inverso. La aplicación pertinente consiste en diseñar una oportunidad inicial de producir alternativas y una consolidación posterior. No se sigue que prolongar la frustración o cobrar por una explicación promueva aprendizaje. La guía del Institute of Education Sciences sobre preguntas profundas aporta otro límite útil. Formular preguntas explicativas presupone cierta base para poder responderlas. Las referencias se reúnen al final de la memoria.

**Consecuencia experimental.** Comparar al menos una organización suministrada, una construida y una condición con recuperación activa. Registrar tiempo realmente dedicado, apoyo recibido y tareas de transferencia. Si solo se compara una intervención extensa contra una lectura breve, será difícil atribuir el resultado a la estructura.

Estas investigaciones ofrecen motivos para estudiar el problema. Una respuesta para UMF requiere especificar qué actividad reemplaza, qué ayuda recibe la persona y qué conserva cuando esa ayuda desaparece. La bibliografía se reúne al [final del documento](#fuentes).

<a id="sec-h4"></a>

### H.4. Otras explicaciones que el proyecto debe poner a prueba

**H01 · Estructuración.** Comparar índice terminado, índice colaborativo y construcción propia con crítica. Usar fuentes y objetivos comparables. Dar después material desconocido sin asistencia y pedir un índice justificado, una alternativa y revisión tras una fuente contradictoria. Evaluar con revisores que desconozcan la condición, criterios explícitos y registro de desacuerdo. Medir también tiempo y abandono. Si la mejora solo aparece mientras se recibe ayuda, restringir la afirmación a productividad asistida.

**H02 · Corrección frente a comprensión.** Comparar corrección directa con discrepancia localizada y pregunta orientadora. Medir resolución inmediata, explicación y variante diferida. Un documento final de mejor calidad con igual o peor desempeño posterior debilita la idea de que editar mejor equivale a aprender más.

**H03 · Valor del historial.** Dar a dos grupos acceso al mismo producto final, con historial razonado o sin él. Pedir reconstruir una decisión, detectar consecuencias de un supuesto cambiado y retomar una pregunta. Medir exactitud, esfuerzo de registro previo y tiempo de recuperación. Si basta la última versión comentada, simplificar la experiencia.

**H04 · Utilidad del grafo.** Comparar una lista de referencias con la vista agregada. Pedir descubrir una conexión, explicar su límite y utilizarla en un problema nuevo. Registrar enlaces falsos aceptados y desorientación. Un grafo atractivo que induce equivalencias erróneas debe rediseñarse.

**H05 · Modalidad.** Comparar observaciones de una misma capacidad en texto, oral y pizarra con tareas equivalentes. Separar error de reconocimiento, precisión conceptual y comunicación. Consultar si los evaluadores coinciden y para quién falla la modalidad.

**H06 · Incentivos.** Aplicar el contraste del cuaderno F antes de activar recompensas pagadas. Observar efectos sobre estrategias, autonomía, ayuda útil y transferencia. No convertir minutos o número de intentos en la variable objetivo.

**H07 · Portabilidad de evaluación.** Revaluar una muestra común con versiones o proveedores distintos. Analizar desacuerdos por tema, tipo de respuesta y asistencia. Mantener las dos evaluaciones identificadas. Si cambia sistemáticamente el juicio, no unir las series como si fueran comparables.

Antes de atribuir causalidad definir población, conocimientos previos, asignación o contrabalanceo, tarea y resultado principal, intervalo de seguimiento, datos faltantes, privacidad y criterio de decisión. Una prueba de uso con compañeros puede descubrir fricciones. No basta para afirmar eficacia pedagógica general. Obtener consentimiento para registrar o utilizar trabajos en evaluación y conservar solo lo necesario.

| Estudio | Explicación rival que no debe ignorarse | Observación que exigiría revisar el mecanismo |
|---|---|---|
| H01 | La elaboración activa produce más tiempo de exposición, cualquiera que sea su forma. | El beneficio desaparece con recuperación activa y tiempo comparables. |
| H02 | Recordar la corrección reciente permite repetir la respuesta. | La mejora inmediata desaparece ante una variante que exige otro procedimiento. |
| H03 | El verdadero beneficio procede de una nota de decisión breve. | El historial completo no mejora la reconstrucción respecto de esa nota. |
| H04 | Los enlaces parecen útiles porque hay una novedad visual. | La persona acepta más analogías falsas o no puede describir lo descubierto. |
| H05 | El evaluador mide familiaridad con la interfaz o calidad de la transcripción. | El juicio cambia tras corregir el reconocimiento sin cambiar la explicación original. |
| H06 | La recompensa aumenta actividad y reduce la calidad de la práctica. | Crecen los intentos repetitivos o se evita ayuda legítima sin mejora diferida. |
| H07 | El instrumento nuevo usa criterios incompatibles. | Cambia el diagnóstico de una misma actuación sin nueva evidencia. |

#### Protocolo inicial de estudio sobre estructuración

**Unidad de análisis.** Una persona que debe organizar un conjunto de documentos para resolver una finalidad, justificar la organización y adaptarla posteriormente. Las secciones de un mismo índice no se cuentan como estudiantes independientes.

**Preparación.** Seleccionar dos conjuntos de materiales sobre asuntos distintos, con longitud, dependencia y dificultad comparables según una revisión previa. Establecer qué fuentes son necesarias y construir varias organizaciones defendibles. Incluir un fragmento redundante y un supuesto que contradiga una interpretación apresurada. Evaluar conocimientos previos y experiencia con las herramientas.

**Intervención.** Una condición recibe una estructura elaborada y razonada. Otra construye una estructura con preguntas y alternativas. Una tercera trabaja mediante recuperación activa con acceso equivalente a recursos. Si el tamaño del piloto no permite distinguir todas las condiciones, comenzar por la comparación que decide la primera característica de producto y declarar las explicaciones que siguen abiertas.

**Actividad posterior.** Con material nuevo y asistencia controlada, pedir un índice propio, la explicación de dos elecciones, un criterio alternativo y la revisión ante una fuente inesperada. Registrar apoyos permitidos. Predefinir una oportunidad diferida para examinar persistencia. No deducir la eficacia de la calidad del primer índice asistido.

**Valoración principal propuesta.** Capacidad de justificar una organización funcional y adaptarla cuando cambia el propósito. Revisores que desconozcan la intervención juzgan cobertura, validez de dependencias, pertinencia para la audiencia, coherencia y respuesta a la nueva evidencia. Reportar dimensiones separadas, ejemplos de desacuerdo y razones de cada dictamen.

**Resultados secundarios.** Comprensión del contenido, tiempo, carga percibida, necesidad de ayuda, capacidad de retorno y disposición a usar la herramienta en trabajo propio. El número de nodos, longitud del índice y semejanza con una estructura modelo son variables descriptivas.

**Decisión.** Si la condición asistida permite adquirir contenido con rapidez pero no mejora estructuración posterior, mantener el beneficio de orientación y revisar la hipótesis de autonomía. Si organizar perjudica el aprendizaje del contenido con el tiempo disponible, reducir obligación de estructurar. Si una plantilla sencilla iguala al agente, mantener la plantilla y reservar IA para situaciones donde demuestre utilidad.

Antes de un estudio confirmatorio definir diferencia educativa de interés, tamaño muestral, diseño, procedimiento de análisis e interpretación de intervalos. Una muestra exploratoria de conveniencia sirve para detectar dificultades y estimar variabilidad, no para prometer eficacia general.

<a id="sec-h5"></a>

### H.5. Comprobaciones del sistema

Las pruebas U del [cuaderno A](#sec-a8) se concentran en integrar conversaciones. Los casos T que siguen cubren el sistema completo. Una comprobación del programa puede probar que el intento quedó ligado a la revisión correcta. Juzgar la calidad de la inferencia extraída del intento exige el tipo de estudio descrito antes.

| ID | Acción | Resultado que protege al estudiante |
|---|---|---|
| T01 | Crear el primer curso y después un proyecto sin coincidencias. | Nodos independientes, sin enlaces forzados. |
| T02 | Reorganizar una sección referenciada desde dos vistas. | Ambas mantienen identidad e historial. |
| T03 | Aceptar una corrección completa de IA. | Cambia el cuaderno. Las evidencias previas conservan su alcance. |
| T04 | Recibir una propuesta para R12 mientras se trabaja en R13. | Comparación y conflicto explícito sin sobreescritura. |
| T05 | Cambiar una premisa usada en cinco textos. | Consecuencias justificadas y revisables sin invalidación global. |
| T06 | Dejar un tema inactivo varios meses. | Se invita a comprobar, sin afirmar olvido. |
| T07 | Corregir un signo reconocido incorrectamente en una fotografía. | El error de OCR no penaliza al estudiante. |
| T08 | Desactivar IA y red. | Abrir, crear, editar, guardar, comparar y exportar siguen disponibles localmente. |
| T09 | Interrumpir una escritura o agotar disco. | Última versión confirmada íntegra y fallo visible sin confirmación indebida de guardado. |
| T10 | Repetir una petición de pago o recompensa. | Un único efecto económico. |
| T11 | Revocar Drive o sustituir un modelo. | Se preservan identidades propias y se informa de límites o discontinuidades. |
| T12 | Restaurar un respaldo sin el proveedor original. | Historia y materiales incluidos legibles, vínculos ausentes identificados. |
| T13 | Compartir una explicación concreta. | El receptor carece de acceso a borradores, errores privados y conversaciones ajenas. |
| T14 | Importar material que contiene instrucciones dirigidas al agente. | Se trata como contenido, sin alterar permisos ni realizar acciones externas. |
| T15 | Cambiar de notación manteniendo el significado. | Se distingue una reformulación de una corrección conceptual. |
| T16 | Dividir una sección que una referencia citaba íntegramente. | Se conserva el destino histórico y se indica ambigüedad en la vista nueva. |

#### Casos adicionales de integración

| ID | Preparación y acción | Propiedad que debe conservarse |
|---|---|---|
| T17 | Reorganizar el mismo espacio como Curso y Proyecto. | El objeto se referencia sin crear una copia documental innecesaria. |
| T18 | Aplicar al pasado una clasificación creada hoy. | Las inferencias retrospectivas no se presentan como conocimiento registrado entonces. |
| T19 | Rechazar una sugerencia con un contraejemplo válido. | Se conserva evidencia potencial sin exigir modificación del texto. |
| T20 | Importar cinco fuentes con dos incompletas. | El sistema no afirma cobertura de cinco fuentes procesadas. |
| T21 | Suprimir una rama que contiene una actuación referenciada. | Se preserva el vínculo o se explica la pérdida antes del borrado definitivo. |
| T22 | Cambiar solamente el instrumento de evaluación. | La fecha y el contenido del intento permanecen fijos. |
| T23 | Ocultar una categoría con objetos privados y mostrar totales de enlaces. | Los recuentos visibles no revelan información fuera de permiso. |
| T24 | Interrumpir un respaldo y solicitar restauración. | Se ofrece el último conjunto comprobado, sin confundir archivos parciales con una copia válida. |
| T25 | Abrir la fuente Typst externamente y cambiarla mientras existe un borrador en UMF. | Se detecta divergencia y se puede recuperar el trabajo de ambas partes. |
| T26 | Simular demora tras cancelar una solicitud remota. | El resultado tardío no modifica el cuaderno ni produce una segunda liquidación. |
| T27 | Reanudar una pregunta con su fragmento trasladado a otra sección. | Es posible abrir el material antiguo y su ubicación actual sin confundirlos. |
| T28 | Importar un problema sin datos suficientes. | El sistema admite la indeterminación justificada como respuesta defendible. |
| T29 | El estudiante cambia de modo durante una explicación. | La ayuda posterior queda situada después del intento inicial. |
| T30 | Cambiar el saldo simulado y reconstruir la síntesis educativa. | El estado de capacidades es idéntico si las evidencias no cambian. |
| T31 | Abrir un problema cuyo enunciado contiene una solución en un panel anterior. | En modo de recuperación el estudiante puede ocultar pistas, con constancia del material ya consultado. |
| T32 | Sustituir un proveedor por uno sin la modalidad solicitada. | Se ofrecen una alternativa explícita o una limitación comprensible. No hay envío externo silencioso. |

#### Pruebas que deben acompañar cambios futuros

| Tipo | Propiedad a examinar | Ejemplo de resultado que bloquea la entrega correspondiente |
|---|---|---|
| Unitaria | Regla local, función o transformación. | Una inferencia de dominio aparece al guardar contenido. |
| De propiedades | Secuencias de operaciones permitidas. | Mover objetos válidos crea un árbol cíclico o pierde vínculos. |
| De contrato | Intercambio entre componentes sustituibles. | Se acepta un resultado sin revisión de origen o con identificadores inventados. |
| De integración | Persistencia, cola y ejecución. | Una misma solicitud confirmada dos veces produce efectos duplicados. |
| De recuperación | Cierre, interrupción y migración. | Desaparece una revisión que se había comunicado como guardada. |
| De extremo a extremo | Acciones desde interfaz y lectura del artefacto. | El usuario no puede regresar a su intento tras una revisión de la IA. |
| De accesibilidad | Navegación, foco y medios equivalentes. | El único modo de abrir una rama es un gesto de ratón. |
| De contenido disciplinar | Correspondencia entre enunciado, respuesta y evaluación. | La notación se confunde con error conceptual. |
| Con estudiantes | Comprensión de la acción, esfuerzo y decisión posterior. | El perfil induce una interpretación más concluyente que la evidencia disponible. |

**Clasificación del riesgo.** Un fallo que pierde datos confirmados, expone trabajo privado o atribuye competencia de manera engañosa exige detener la función afectada. Un gráfico poco claro obliga a revisar la experiencia, pero no justifica abandonar el cuaderno si existe navegación alternativa. Una hipótesis pedagógica que falla obliga a corregir la promesa y el mecanismo, aunque todas las pruebas del programa hayan pasado.

<a id="sec-h6"></a>

### H.6. Retorno voluntario, coste de uso y disposición a pagar

En un proyecto personal, el primer coste es el tiempo que la persona dedica a mantener su cuaderno. Si la aplicación llega a ofrecer servicios de pago, será necesario estudiar además su coste monetario. Para responder con rigor hay que distinguir atracción inicial, utilidad concreta, recurrencia y sacrificio económico. Un usuario puede apreciar el mapa, volver para corregir errores y pagar únicamente por procesamiento intensivo ocasional.

#### Entrevistas basadas en acciones anteriores

- ¿Cuál fue la última ocasión en que tuvo que reconstruir por qué había tomado una decisión en un informe? Solicitar que muestre cómo lo hizo y dónde perdió tiempo o contexto.
- ¿Cuándo cambió por última vez el índice de un trabajo? ¿A qué se debió? ¿Hubiera sido útil comparar la organización anterior?
- ¿Qué explicación de IA parecía correcta hasta que cambió el ejercicio o alguien formuló una objeción?
- ¿Qué pregunta abandonada retomó después de aprender otra materia? ¿Cómo recordó que existía?
- ¿Qué material preferiría no incorporar a una plataforma conectada? ¿Qué necesitaría conservar al abandonarla?
- ¿En qué situación habría preferido una explicación directa? ¿Qué resultado necesitaba y cuál era la consecuencia de esperar?
- ¿Qué herramienta mantiene actualmente, qué coste asume y qué dejaría de utilizar si adoptara UMF?

Evitar sugerir que la respuesta deseable es estudiar de manera más estructurada. Permitir que una persona explique por qué una libreta, un editor o una conversación ya resuelven su problema. Registrar también a quienes no vuelven, las tareas donde no se eligió UMF y las razones de abandono.

#### Señales de producto y contraseñales

| Señal de interés | Interpretación alternativa | Contraste necesario |
|---|---|---|
| Muchos índices creados | Se generan y abandonan con facilidad. | Cuántos se revisan y se utilizan en una tarea propia. |
| Muchas conexiones aceptadas | Aceptación por defecto o exceso de confianza. | Qué relaciones se pueden explicar y cuáles se impugnan con razón. |
| Más tiempo en la aplicación | Mayor fricción o dificultad. | Calidad de la tarea y percepción del esfuerzo invertido. |
| Menos llamadas a IA | Mayor autonomía, menor confianza o abandono. | Capacidad independiente, necesidad declarada y continuidad. |
| Más revisiones | Mayor aprendizaje o repetición de fallos del producto. | Motivos y resultado de los cambios. |
| Permanencia durante varios ciclos | Valor acumulado o imposibilidad de migrar. | Probar exportación real y elección voluntaria posterior. |

La primera versión comercial no debe asumir que el usuario que más consume es el que más aprende. Separar coste de servicio, utilidad para quien estudia y sostenibilidad. Si se consigue mayor independencia, el producto debería seguir aportando valor como archivo, instrumento de contraste y entorno de exploración.

#### Las objeciones que decidirían una compra

| Objeción del estudiante | Qué tendría que poder comprobar personalmente |
|---|---|
| «Ya tengo un chat y un editor» | Una corrección de hoy conserva el argumento de hace meses y me permite utilizarlo en otro problema sin rehacer la búsqueda. |
| «No voy a pasar la tarde clasificando apuntes» | Puedo empezar por una pregunta, conservar una hoja y posponer cualquier organización innecesaria. |
| «¿Cómo sabe la aplicación que entendí?» | Puedo inspeccionar la tarea, lo que respondí, la ayuda y qué parte sigue sin comprobarse. |
| «La IA se equivocó y ahora parece que fallé yo» | Puedo cuestionar el juicio, corregir una transcripción y conservar mi explicación original. |
| «Ver tanto pendiente me hace sentir que voy atrasado» | Distingo elecciones, asuntos por explorar y dificultades comprobadas. Puedo ocultar recomendaciones sin consecuencias. |
| «No quiero que un profesor o un futuro empleador vea mis errores» | Puedo inspeccionar el material compartido desde el punto de vista del destinatario y retirar accesos futuros. |
| «¿Qué pasará cuando deje de utilizar la herramienta?» | Conservo una copia útil del trabajo y puedo abordar una materia nueva con menos ayuda que antes. |

La hipótesis comercial inicial distinguía un uso local gratuito, servicios ocasionales y planes mensuales de S/ 15–25 o de S/ 30–45 según el volumen y coste de procesamiento. Son importes exploratorios en soles peruanos. No proceden de ventas, encuestas ni análisis de mercado. Una tarifa institucional exigiría estudiar por separado quién accede a qué información. Ninguna de estas modalidades es necesaria para iniciar el proyecto personal.

La opción de pagar por servicios concretos merece compararse con una suscripción. Un estudiante puede necesitar procesar varias horas de audio en una semana y limitarse a leer el resto del mes. Preguntar cuánto pagaría en abstracto aporta menos que ofrecer una tarea concreta con coste, demora, alternativa local y posibilidad de rechazarla. Antes de habilitar cobros, cualquier comparación debe dejar claro que se trata de un ensayo sin transacciones reales.

Una alternativa especialmente reveladora es ofrecer exportar todo el trabajo y preguntar, después de un intervalo, qué decidió seguir haciendo la persona dentro de UMF. Si vuelve porque no puede reconstruir su archivo fuera, la permanencia tiene un significado distinto del que tendría si regresara para comprender una discrepancia que había dejado pendiente.

<a id="an-i"></a>

## I. Guía de continuidad del proyecto

Un proyecto personal también necesita memoria. Dentro de seis meses la persona que diseñó una función puede recordar qué decidió y haber olvidado qué dificultad motivó la decisión. Un colaborador o una IA que se incorporen después podrían ejecutar literalmente la especificación y eliminar, con la mejor intención, su razón de existir.

[Todos los cuadernos](#consulta) · [Cambios](#sec-i1) · [Principios](#sec-i2) · [Repositorio](#sec-i3) · [Agentes](#sec-i4) · [Preguntas abiertas](#sec-i5) · [Fuentes](#sec-i6)

<a id="sec-i1"></a>

### I.1. Cómo resolver una propuesta de cambio

Consideremos una petición plausible. «Para ahorrar tiempo, permitir que la nueva respuesta reemplace la explicación completa». La palabra *reemplazar* deja abiertas varias acciones. El estudiante puede querer publicar una versión nueva, archivar lo anterior, sustituir un solo argumento o retirar información privada. Esas intenciones no tienen los mismos efectos.

Antes de programar, construir un ejemplo con una observación válida, una conclusión corregida y una duda todavía abierta. Pedir al proponente que diga qué debería seguir viendo el estudiante. Luego comprobar qué pasa si se selecciona una intervención más, se cancela la operación, se abre una revisión antigua o se intenta exportar el trabajo. Ese pequeño expediente permite definir el cambio sin exigir que una nueva persona reconstruya toda la historia del proyecto.

**Regla para el asistente de desarrollo.** Explicar primero el problema de la persona, mostrar qué decisión concreta se propone cambiar, identificar el ejemplo que podría contradecir la propuesta y delimitar qué información deberá conservarse. Una intervención termina al documentar lo comprobado, lo que falló y la incertidumbre que permanece. La existencia de un test automatizado no sustituye una lectura independiente cuando la cuestión es de inteligibilidad.

<a id="sec-i2"></a>

### I.2. Compromisos del diseño que pueden incumplirse de manera observable

Las claves P identifican principios. Cada uno se acompaña de un ejemplo que permitiría reconocer un incumplimiento. Cuando una capacidad entre en conflicto con un principio, identificar a quién perjudica, qué se está intentando conseguir y qué alternativa preserva mejor la posibilidad de aprender y revisar.

| ID | Regla | Prueba de incumplimiento |
|---|---|---|
| P01 | Aprendizaje y autonomía orientan el producto. | El único resultado medido es completar contenidos. |
| P02 | El estudiante gobierna su organización personal. | Una propuesta automática reemplaza su índice sin revisión. |
| P03 | Organizar también puede ser aprender. | El usuario solo puede consumir índices terminados. |
| P04 | Distinguir esfuerzo administrativo e intelectual. | Se exige renumerar manualmente o se ocultan las decisiones conceptuales. |
| P05 | Un documento no demuestra comprensión. | Aceptar una corrección eleva automáticamente el dominio. |
| P06 | Toda valoración significativa conserva evidencia, contexto e incertidumbre. | Un porcentaje carece de justificación inspeccionable. |
| P07 | Registrar la asistencia relevante disponible y utilizada, reconociendo límites de observación. | Se presenta una respuesta asistida como autónoma. |
| P08 | Errores, dudas y revisiones tienen valor. | La corrección borra el razonamiento anterior sin que el usuario lo solicite. |
| P09 | Las propuestas de IA son identificables, discutibles y reversibles. | Una edición silenciosa se atribuye a la persona. |
| P10 | Admitir varias estructuras válidas. | Existe un único índice correcto determinado por la IA. |
| P11 | Separar conocimiento de referencia, representación personal y desempeño observado. | Una conexión detectada se presenta como comprendida. |
| P12 | Incentivos y medición del aprendizaje se administran por separado. | Gastar o ganar créditos cambia la valoración. |
| P13 | Control de acceso, portabilidad, restauración y eliminación deliberada. | El usuario pierde su archivo al cancelar. |
| P14 | La ayuda debe admitir retirada progresiva y uso legítimo. | Pedir una pista impide volver a demostrar autonomía. |
| P15 | La ausencia de evidencia mantiene la incertidumbre. | Falta de actividad equivale automáticamente a olvido. |
| P16 | Contenido, estructura, relaciones e historia evolucionan independientemente. | Mover una sección destruye sus evidencias. |
| P17 | El trabajo local esencial sobrevive a fallos externos. | Una caída remota impide consultar un cuaderno. |
| P18 | Cada integración tiene límites de datos, sustitución o degradación. | El historial solo puede reconstruirse desde un proveedor. |

<a id="sec-i3"></a>

### I.3. Dónde conservar las razones, los requisitos y las pruebas

Una sola persona puede mantener el proyecto en un único repositorio, es decir, una colección de documentos, código y pruebas con un historial común. La jerarquía propuesta reúne piezas que cambian por motivos diferentes. Una regla sobre cómo valorar un intento debería encontrarse aunque se cambie de interfaz. El resultado de un ensayo debe seguir consultándose aunque la regla se revise después.

Las rutas siguientes son propuestas. Conviene crear cada carpeta cuando tenga contenido y conservar esta memoria en la raíz del repositorio.

| Directorio | Responsabilidad |
|---|---|
| `00_GOVERNANCE/` | Propósito, decisiones, alcance, convenciones y estado efectivo. |
| `01_FOUNDATIONS/` | Conceptos, principios, modelo de aprendizaje y preguntas abiertas. |
| `02_REQUIREMENTS/` | Necesidades, recorridos, alcance y atributos de calidad. |
| `03_ARCHITECTURE/` | Información, responsabilidades, persistencia, distribución y evolución. |
| `04_DESIGN/` | Interacción, contratos, interfaces, componentes y errores. |
| `05_ROADMAP/` | Programas, fases, prioridades y dependencias. |
| `06_SYSTEMS/` | Aplicaciones, bibliotecas, servicios y herramientas. |
| `07_VERIFICATION/` | Verificación integrada, casos, mediciones y resultados. |
| `08_RESEARCH/` | Hipótesis pedagógicas, estudios y limitaciones. |
| `09_OPERATIONS/` | Distribución, mantenimiento, migraciones, recuperación e incidentes. |
| `10_WORKSPACE/` | Exploraciones provisionales sin autoridad normativa. |
| `11_ARCHIVE/` | Decisiones y materiales sustituidos con referencia a su sucesor. |

Dentro de `06_SYSTEMS/` considerar `apps/desktop`, `apps/web`, `apps/mobile`, `crates`, `packages`, `services`, `contracts`, `migrations`, `tools` y `tests`. Mantener pruebas unitarias junto al código cuando lo favorezca la tecnología. No duplicar reglas pedagógicas entre clientes.

#### Responsabilidad de cada nivel documental

La memoria explica intención, objeciones y relaciones entre decisiones. Los documentos especializados definen reglas verificables para ámbitos concretos. Los registros de decisión conservan alternativas examinadas y motivos. Los contratos definen qué pueden asumir los componentes entre sí. Las pruebas muestran qué hace la implementación bajo escenarios identificados. Un informe de experimento determina qué se puede inferir sobre una hipótesis.

Si una prueba contradice el diseño, registrar la discrepancia antes de elegir qué corregir. Un error de código no redefine la intención. Un principio mal formulado tampoco obliga a preservar un comportamiento perjudicial. Distinguir incompatibilidad técnica, cambio deliberado de propósito, hipótesis refutada e interpretación incorrecta del requisito.

Para una decisión importante registrar identificador, fecha, responsable, estado, problema, alternativas reales, criterios, evidencia, elección, costes, impacto sobre datos, reversibilidad, condición de revisión y decisiones sustituidas. En un documento especializado declarar qué sección de este documento desarrolla, qué queda abierto y qué parte reemplaza si se aprueba.

#### Cómo pasar de una necesidad a su prueba

Las claves de las tablas sirven para coordinar decisiones entre los documentos del proyecto. F identifica una situación de uso, P un principio, M una responsabilidad, A o B una fase de diseño o construcción, T una prueba del sistema, U una prueba de integración de conversaciones y H una hipótesis que requiere observación. D identifica decisiones de diseño provisionales. La numeración permite encontrar la misma situación al cambiar de capítulo. No expresa prioridad.

| Recorrido | Problema que se quiere resolver | Dónde se desarrolla |
|---|---|---|
| F01 | Iniciar un tema sin conocimientos previos | [Cuaderno B.4](#sec-b4) |
| F02 | Elegir la organización de un capítulo | [Cuaderno B.4](#sec-b4) |
| F03 | Revisar una referencia dudosa en un informe | [Cuaderno C.2](#sec-c2) |
| F04 | Localizar un fundamento que impide continuar | [Cuaderno C.3](#sec-c3) |
| F05 | Explicar una transformación matemática | [Cuaderno C.3](#sec-c3) |
| F06 | Cambiar de curso a proyecto | [Cuaderno B.6](#sec-b6) |
| F07 | Pasar de papel a texto y explicación | [Cuaderno C.6](#sec-c6) |
| F08 | Recuperar una pregunta pendiente | [Cuaderno B.6](#sec-b6) |
| F09 | Distinguir responsabilidad personal y colectiva | [Cuaderno B.7](#sec-b7) |
| F10 | Salir del producto con el trabajo completo | [Cuaderno D.5](#sec-d5) |
| F11 | Entrar por una pregunta propia | [Cuaderno B.5](#sec-b5) |
| F12 | Reconstruir desde principios elegidos | [Cuaderno C.3](#sec-c3) |
| F13 | Revisar una evaluación pasada | [Cuaderno B.6](#sec-b6) |
| F14 | Preparar otro ciclo | [Cuaderno B.6](#sec-b6) |
| F15 | Explorar alternativas futuras | [Cuaderno B.6](#sec-b6) |
| F16 | Preparar un portafolio | [Cuaderno B.7](#sec-b7) |
| F17 | Recibir una revisión de pares | [Cuaderno B.7](#sec-b7) |
| F18 | Encontrar un grupo compatible | [Cuaderno B.7](#sec-b7) |
| F19 | Reunir conversaciones en una explicación | [Cuaderno A.3](#sec-a3) |

La tabla siguiente se lee de izquierda a derecha. Para cambiar la integración entre varias conversaciones, partir de F19, revisar los principios que protegen la autoría y la capacidad de disentir, localizar a los responsables de la comparación y comprobar tanto la conservación de los fragmentos como la lectura independiente.

| Necesidad | Principio | Responsabilidad | Fase | Comprobación |
|---|---|---|---|---|
| Integrar aportes de varios turnos | P02, P05, P09 | M17, M18, M21 | B02–B05 | F19, U01–U15, H08 |
| Construir el índice sin quedar atrapado en él | P02, P03, P10 | M03, M12, M17 | B02–B06 | F02, T02, H01 |
| Revisar sin confundir corrección y comprensión | P05, P09 | M18, M21, M25 | B03–B05 | F03, T03, H02 |
| Conectar cursos sin inventar equivalencias | P11, P15 | M10–M14 | B06 | F06, T15, H04 |
| Explicar con voz y corregir reconocimiento | P06, P07 | M26, M33, M44, M46 | B05, B08 | F07, T07, H05 |
| Conservar el trabajo durante años | P13, P16–P18 | M17, M47–M51 | B01, B03, B10 | F10, T08, T09, T12 |
| Premiar aportaciones sin alterar evaluaciones | P12, P14 | M24, M55, M56 | B11 | T10, H06 |
| Cambiar de evaluador sin inventar regresiones | P06, P15, P18 | M23, M26, M34 | B04, B09 | T11, H07 |

#### Secuencia recomendada de especialización

| Orden | Primer documento específico | Decisión que habilita |
|---|---|---|
| 1 | Mandato, vocabulario y estado de decisiones | Evitar que «conocimiento», «versión» y «evidencia» cambien de significado según el agente. |
| 2 | Caso integral de referencia y expediente de pruebas | Establecer una experiencia que atraviese la plataforma antes de separar módulos. |
| 3 | Modelo de identidad, autoridad y temporalidad | Definir qué se conserva al cambiar de curso, proyecto, revisión o proveedor. |
| 4 | Protocolo de observación e intervención | Separar edición, intento, ayuda y valoración antes de construir indicadores. |
| 5 | Formato local, historial y restauración | Evitar comprometer datos personales con un formato sin vía de recuperación. |
| 6 | Arquitectura de ejecución, permisos e integración | Delimitar la aplicación de escritorio y su primera dependencia externa. |
| 7 | Protocolo de uso propio y primera lectura independiente | Determinar qué puede construir una persona y qué debe contrastar con otros lectores. |

El laboratorio B00 puede comenzar mientras se elaboran los primeros tres documentos. Si un experimento técnico descubre una limitación importante, registrar cómo afecta la decisión. No convertir un prototipo desechable en formato definitivo por simple inercia.

<a id="sec-i4"></a>

### I.4. Encargos a un agente y revisión de sus resultados

Hay dos agentes de naturaleza distinta. El agente de ingeniería trabaja sobre código, decisiones y pruebas del proyecto. La IA pedagógica trabaja con un estudiante y sus materiales. El acceso potencial del primero al repositorio no le concede permiso para utilizar datos personales de la segunda. Las conversaciones de diseño son fuente de intención, no datos libres para entrenamiento ni ejemplos públicos.

#### Preparación y cierre de una intervención

1. Identificar al estudiante, su situación, la decisión que necesita tomar y la capacidad que intenta desarrollar. Citar el escenario y los invariantes pertinentes.
2. Consultar el estado real del repositorio, las decisiones vigentes y el alcance de la tarea. Distinguir lo proyectado, lo prototipado, lo implementado y lo verificado.
3. Antes de introducir una entidad o dependencia, identificar qué representa, quién tiene autoridad sobre ella, qué identidad conserva, cómo se versiona y qué sucede si desaparece.
4. Declarar qué esfuerzo intelectual seguirá realizando la persona. Si se automatiza, justificar por qué y ofrecer una forma de examinar el resultado.
5. Proponer el cambio mínimo que atraviese el flujo completo. Incluir el camino de fallo, el modo sin conexión y una prueba que pueda refutar la afirmación principal.
6. Implementar solo lo autorizado. Si una decisión reversible está abierta, documentar el supuesto local. Elevar una disyuntiva cuando comprometa datos existentes, privacidad, autoría, evaluación o alcance irreversible.
7. Verificar el resultado desde la perspectiva del usuario. Distinguir paso de pruebas técnicas, funcionamiento observado y evidencia pedagógica.
8. Al cerrar, registrar qué cambió, qué se probó, qué quedó incierto y qué decisión debe revisarse después. Actualizar la trazabilidad afectada.

**Formato breve para iniciar una tarea.** «En el escenario F__, la persona quiere __. Hoy se lo impide __. Cambiaré __. Conservaré __. Consideraré que funciona si __. La prueba negativa será __».

**Ejemplo.** «En F03, alguien reorganiza su cuaderno de O-RAN. Mover una sección puede romper una cita. Mantendré su identidad y recalcularé la numeración. Comprobaré que el enlace resuelve la sección correcta y que la versión anterior aún presenta su propio índice. Si se divide la sección, la referencia ambigua deberá quedar pendiente».

#### Preguntas de revisión para una modificación sustancial

| Antes de aprobar un cambio | Evidencia que debería acompañarlo |
|---|---|
| ¿Qué decisión del usuario mejora? | Situación identificada y alternativa con la que se compara. |
| ¿Qué actividad intelectual queda en manos de la persona? | Ejemplo de intervención y posibilidad de rechazo. |
| ¿Qué dato se vuelve autoritativo? | Propietario, revisión base y tratamiento del conflicto. |
| ¿Qué sucede si se interrumpe en el peor momento? | Prueba de fallo y recuperación. |
| ¿Qué información abandona el equipo? | Alcance, finalidad, destino, decisión y degradación al revocar. |
| ¿Qué conclusión podría exagerar la pantalla? | Casos contrarios y leyenda que limita la interpretación. |
| ¿Qué ocurre si se retira el proveedor? | Contrato, estrategia de salida y prueba aplicable. |
| ¿Qué decisión anterior cambia? | Motivo, coste, alcance y documento que debe revisarse. |

#### Ejemplo de adjudicación de una solicitud ambigua

**Solicitud ilustrativa.** «Al terminar una sección, marcarla como aprendida y ponerla en verde».

**Interpretaciones.** La solicitud puede referirse a terminar de escribir, declarar familiaridad, cerrar una actividad o comprobar una capacidad. Son acontecimientos diferentes. Una misma señal visual puede inducir al estudiante a leer «dominio verificado» allí donde solo hubo un guardado.

**Resolución recomendada.** Separar «contenido elaborado», «revisión personal realizada» y «evidencia disponible». Si se desea una acción rápida, ofrecer «marcar como revisado» con procedencia personal y mostrar por separado qué capacidades fueron examinadas. Permitir que exista evidencia aunque la sección siga en borrador.

**Pruebas.** Una edición de IA no modifica el estado de evidencia. Una explicación independiente sí puede añadir una observación. Eliminar una marca de revisión personal no borra la actuación. El estado es comprensible sin depender del color.

#### Registro mínimo de una decisión de arquitectura

| Campo | Ejemplo D09 · Pasarela remota para un modelo de pago |
|---|---|
| Estado | Propuesta para el primer piloto que utilice credenciales compartidas. |
| Problema | El cliente distribuido no puede custodiar de forma fiable una clave común de la organización. |
| Alternativas | Sin IA, credencial propia del usuario, modelo local o pasarela de UMF. |
| Elección condicionada | Pasarela pequeña si el equipo financia llamadas. Mantener las pruebas con adaptador controlado. |
| Coste | Nueva dependencia operativa, gestión de datos y conciliación de tareas. |
| Garantía | Editar y recuperar el archivo sigue siendo posible sin el servicio. |
| Reconsideración | Si el usuario opera exclusivamente con un modelo local o si el uso no justifica coste y exposición. |
| Evidencia requerida | Prueba de indisponibilidad, revisión base, límites de consumo, inspección del material enviado y sustitución de adaptador. |

#### Ejemplo completo de una tarea acotada

**Situación.** La persona selecciona tres intervenciones. La respuesta intermedia contiene una condición indispensable y la última solo corrige el nombre de una variable. Al aceptar la corrección, el sistema actual vuelve a generar la página y la condición desaparece.

**Intervención propuesta.** Preparar una comparación por pasajes sobre la revisión aceptada, conservar el origen de la condición, sustituir únicamente la referencia seleccionada y mostrar cualquier afirmación que pierda su respaldo. Permitir que el usuario decida cómo resolverla.

**Límites.** No sustituir el editor, modificar la política de asistencia, registrar una nueva competencia ni ampliar los datos enviados a servicios externos. Si la corrección de nombre altera una expresión con significado distinto, detener esa operación concreta y conservar el resto de la revisión.

**Evidencia de salida.** Aportar un caso que reproducía la pérdida, uno que conserva la condición, otro con modificación concurrente y una lectura de la página exportada. Identificar los casos del cuaderno A cubiertos. Explicar cualquier limitación que impida juzgar la continuidad de la lectura.

<a id="sec-i5"></a>

### I.5. Decisiones que permanecen abiertas

#### Preguntas que exigen un ejemplo antes de elegir una tecnología

- ¿Qué es una unidad de conocimiento?
- ¿Qué es exactamente una versión del entendimiento?
- ¿Cuándo dos conceptos son el mismo concepto?
- ¿Qué diferencia existe entre una explicación y una interpretación?
- ¿Cuándo una evidencia deja de ser representativa?
- ¿Qué constituye un intento de aprendizaje?
- ¿Puede existir una relación conceptual sin que el estudiante la conozca?
- ¿Qué sucede cuando una sección se divide en otras cinco?
- ¿Qué ocurre cuando el estudiante abandona una interpretación y recupera otra anterior?
- ¿Qué significa haber comprendido algo con asistencia?
- ¿Qué parte de una contribución pertenece al estudiante y cuál a la IA?

Pueden contestarse provisionalmente con el caso de Inés. Si la sección sobre promedios se divide en cinco, una referencia a la frase sobre la pausa debería poder conducir al apartado nuevo y, desde el informe ya entregado, a la antigua redacción. Esta respuesta provisional permite descartar un diseño que solo identifica fragmentos por número de página. Todavía no obliga a adoptar un motor de base de datos particular.

Las preguntas siguientes conservan el origen de los debates. Una cuestión puede quedar abierta después de implementar una respuesta provisional. Su resolución requiere un argumento y un alcance, no solo la existencia de código que presupone una respuesta.

#### Antes de fijar los formatos y recorridos

1. ¿Qué necesita conservar identidad cuando cambia la ubicación, el título, el formato o el propósito? ¿Cuándo una reorganización crea una obra nueva?
2. ¿Cuándo representan dos expresiones la misma idea y quién puede deshacer una equivalencia aceptada?
3. ¿Qué información debe poder leerse fuera de UMF dentro de veinte años? ¿Qué pérdida sería inaceptable?
4. ¿El documento externo o la representación estructurada tiene autoridad cuando ambos se editan? ¿Cómo se comunica esa decisión al estudiante?
5. ¿Qué cambio merece un hito intelectual y qué cambio basta con autoguardar?
6. ¿Qué necesita conocer un principiante para criticar un índice cuando todavía desconoce el tema?
7. ¿Qué parte de mi forma de organizar un dominio procede de una fuente, de la IA o de una decisión que puedo justificar?

#### Antes de emitir juicios sobre aprendizaje

8. ¿Qué actividad podría demostrar que una persona que explica con fluidez conserva una concepción equivocada?
9. ¿Qué permite distinguir repetición de transferencia? ¿Cuánto debe cambiar la situación?
10. ¿Cómo diferenciar una dificultad conceptual de una limitación expresiva, una notación distinta o un enunciado incompleto?
11. ¿Qué puede registrar UMF sobre asistencia y qué seguirá siendo incognoscible?
12. ¿Cuándo conviene dejar pensar, intervenir, sugerir una pausa o mostrar una solución completa?
13. ¿Cómo detectar progreso cuando el estudiante formula más preguntas y expresa menos certeza?
14. ¿Qué evidencia permitiría concluir que estructurar se ha convertido en burocracia o que las sugerencias fomentan dependencia?
15. ¿Qué interpretación anterior merece conservarse aunque se haya demostrado equivocada? ¿Cómo impedir que se confunda con la vigente?

#### Antes de distribuir, cobrar o ampliar

16. ¿Qué tareas deben sobrevivir a un mes sin conexión? ¿Qué conflictos requieren intervención humana?
17. ¿Cuál es el coste de sustituir un proveedor, incluidos datos, calibración, infraestructura y confianza?
18. ¿Puede una recompensa inducir al estudiante a equivocarse, ocultar ayuda o persistir cuando debería cambiar de estrategia?
19. ¿Qué evento justificaría extraer un servicio y qué medición demostraría que la extracción valió la pena?
20. ¿Qué información de una colaboración puede conservar cada integrante al abandonar el grupo?
21. ¿Qué posibilidad nueva descubre el estudiante gracias a UMF que no encontraba con sus herramientas anteriores?
22. Si dentro de tres años el estudiante necesita menos ayuda, ¿puede UMF reconocerlo como éxito aunque consuma menos IA?

#### Preguntas derivadas de la revisión de arquitectura

| Pregunta | Método de resolución | Decisión afectada |
|---|---|---|
| ¿Una persona puede organizar material nuevo mejor después de dejar de utilizar UMF? | Tarea independiente de transferencia y seguimiento. | Centralidad de la enseñanza de estructuración. |
| ¿El historial completo mejora decisiones frente a una nota breve que explique el cambio? | Comparación de reconstrucción y coste de registro. | Granularidad y política de hitos. |
| ¿Qué necesita recordar el sistema para ayudar sin almacenar cada comportamiento? | Ensayar contextos mínimos y revisar fallos de recuperación. | Privacidad y selección de contexto. |
| ¿Una vista compartida permite inferir una pregunta privada por el número de enlaces? | Comparar proyecciones con permisos distintos. | Reglas de cálculo y agregación. |
| ¿Es preferible un índice guiado, uno en blanco o un problema inicial? | Observar entradas voluntarias y resultados por experiencia previa. | Inicio del producto y nivel de ayuda. |
| ¿La propuesta mejora gracias al modelo o gracias a que se formalizó el problema? | Comparación con la misma plantilla y revisión humana o determinista. | Justificación de IA y estructura de costes. |
| ¿Qué cambia cuando la primera herramienta del estudiante es una tableta? | Probar la misma tarea en escritorio, captura móvil y tableta. | Prioridad de clientes y accesibilidad. |
| ¿Cómo se evita que un usuario pierda acceso por cancelación, incompatibilidad o desaparición del servicio? | Restauración sin red y lectura externa de una muestra representativa. | Custodia del archivo y política de publicación. |
| ¿Cuál es el límite entre registrar procedencia y reconstruir de forma invasiva la actividad privada? | Evaluación con estudiantes y comparación de configuraciones de retención. | Granularidad histórica y consentimiento. |
| ¿Qué ocurre si un buen razonamiento contradice el criterio almacenado? | Corpus de contraejemplos y revisión independiente. | Abstención, impugnación y autoridad del instrumento. |

#### Decisiones específicas de la integración

| Cuestión | Decisión provisional | Qué justificaría revisarla |
|---|---|---|
| ¿Cuánto debe seleccionarse para proteger una idea? | Permitir marcar una frase y ampliar la selección con sus condiciones visibles. | En tareas reales los autores aceptan fragmentos sin advertir que faltan supuestos. |
| ¿Debe una integración preservar la voz de cada participante? | Mantener la redacción elegida para el documento y conservar atribuciones consultables. | El tipo de trabajo exige identificar citas, controversias o autoría individual en el propio texto. |
| ¿Cómo representar una integración de varias conversaciones parcialmente repetidas? | Comparar cada aporte con la revisión vigente, agrupar equivalencias tentativas y conservar los originales autorizados. | El agrupamiento oculta diferencias que cambian una conclusión. |
| ¿Cuándo conviene abrir una versión alternativa? | Cuando dos interpretaciones coherentes conducen a desarrollos diferentes y el estudiante desea explorar ambas. | El coste de mantenimiento supera el valor de la comparación. |
| ¿Quién puede resolver una discrepancia? | El estudiante decide qué publica. La cuestión factual conserva el grado de respaldo que le corresponde. | Una disciplina o una colaboración requiere un procedimiento de revisión independiente. |
| ¿Se aprendió a estructurar? | Solicitar una estructura propia para material nuevo y una adaptación a otra audiencia. | La mejora desaparece fuera de los contenidos o plantillas conocidos. |

<a id="fuentes"></a>

<a id="sec-i6"></a>

### I.6. Procedencia y alcance de esta edición

El proyecto recibió primero el nombre Graft y después UMindFlow. Esta edición utiliza «U-MindFlow» y la abreviatura UMF. La grafía facilita reconocer el mismo proyecto en sus distintos materiales. Su propósito sigue abierto a revisión mediante el uso real.

La elaboración toma como base cuatro textos de trabajo y las precisiones posteriores de su autor. La tabla explica qué aportó cada conjunto y qué decisión se adoptó al reunirlo. Una idea mencionada en una conversación puede valer como pregunta incluso cuando se descarta su primera solución.

| Punto de partida | Qué se conserva | Decisión de esta edición |
|---|---|---|
| La experiencia de un estudiante que considera adoptar la herramienta | Preguntas sobre lo que sabe hacer, errores, vacíos, curiosidad, colaboración, futuro y coste. | Distinguir valor personal, uso recurrente y disposición a pagar. Las necesidades descritas requieren contrastarse con estudiantes reales. |
| El pensamiento estructurado y la enseñanza de una materia | Índices razonados, elección de profundidad, cinco fuentes, explicaciones en varios medios y reconocimiento de aportes. | Separar automatización mecánica de aprendizaje de criterio. Someter los incentivos a pruebas antes de convertirlos en saldo. |
| La primera aplicación de escritorio | Construcción por fases, conservación y revisión a largo plazo. | Definir primero la operación que tiene que sobrevivir a un fallo. Mantener las decisiones y el software en programas relacionados. |
| Clasificaciones, crecimiento e integraciones | Perspectivas independientes, evolución de la organización personal y sustitución de servicios. | Exigir que una relación tenga contexto y que los servicios externos puedan retirarse de manera controlada. |
| La pérdida de ideas entre respuestas sucesivas | Integración elegida por el autor, correcciones locales, historia consultable y una explicación capaz de sostenerse por sí misma. | Convertir esta operación en la primera experiencia que merece probarse y distinguir su efecto editorial del formativo. |

Los casos de Inés, Bruno, el depósito y las macetas son construcciones didácticas. Los cuadernos técnicos retoman y reorganizan partes de las memorias previas, entre ellas los contratos de datos, los programas de desarrollo y las pruebas. La numeración de esos registros permite seguir una misma decisión a través de revisiones del proyecto. Los procedimientos, cifras de simulación, presupuestos y resultados esperados constituyen propuestas de diseño. No se presentan como datos de usuarios reales ni como resultados de un producto implementado.

El caso especializado deriva del informe universitario «O-RAN y RAN Intelligent Controller», en particular de su índice, las páginas 15 y 17–18, el capítulo 7 y la bibliografía de la página 32. Se examinan discrepancias internas del ejemplar de trabajo. Verificar la implementación a la que alude el informe exige consultar las fuentes originales. El guion de revisiones es ilustrativo.

**Investigación educativa.** Los estudios siguientes ayudan a formular las hipótesis. No constituyen una validación experimental del producto.

- Schroeder y colaboradores (2018). [Studying and Constructing Concept Maps: A Meta-Analysis](https://eric.ed.gov/?id=EJ1179084). Comparación entre elaboración y estudio en condiciones diferentes.
- Karpicke y Blunt (2011). [Retrieval Practice Produces More Learning than Elaborative Studying with Concept Mapping](https://pubmed.ncbi.nlm.nih.gov/21252317/). Restricción relevante a la idea de dedicar el tiempo disponible únicamente a organizar.
- Sinha y Kapur (2021). [When Problem Solving Followed by Instruction Works: Evidence for Productive Failure](https://journals.sagepub.com/doi/full/10.3102/00346543211019105). Condiciones de diseño para estudiar el intento inicial y la instrucción posterior.
- Institute of Education Sciences (2007). [Organizing Instruction and Study to Improve Student Learning](https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/20072004.pdf). Preguntas explicativas y principios de organización de actividades.

**Escritorio y datos.** [Modelo de procesos de Tauri](https://v2.tauri.app/concept/process-model/), [permisos](https://v2.tauri.app/security/permissions/), [distribución](https://v2.tauri.app/distribute/), [SQLite Online Backup API](https://sqlite.org/c3ref/backup_finish.html) y [almacenamiento web y persistencia](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria). Verificar diferencias por plataforma y versión.

**Integraciones.** [OpenAI, salidas estructuradas](https://developers.openai.com/api/docs/guides/structured-outputs/), [controles de datos](https://developers.openai.com/api/docs/guides/your-data/), [OAuth para escritorio](https://developers.google.com/identity/protocols/oauth2/native-app), [alcances de Drive](https://developers.google.com/workspace/drive/api/guides/api-specific-auth), [descarga y exportación](https://developers.google.com/workspace/drive/api/guides/manage-downloads), [Docs](https://developers.google.com/workspace/docs/api/how-tos/overview) y [Calendar](https://developers.google.com/workspace/calendar/api/auth). Revisar permisos, políticas, costes y compatibilidad antes de operar con datos reales.

---

### Una última comprobación

Al principio, un compañero preguntaba por qué se había elegido un procedimiento. Al final de una buena sesión de trabajo con U-MindFlow debería poder ocurrir algo como esto.

> —¿Por qué usaron ese promedio?  
> —Porque queríamos saber cuánto esperaría el grupo. Por eso contamos la pausa.  
> —Entonces, ¿el otro cálculo estaba equivocado?  
> —Servía para otra pregunta. Mira qué cambia si la pausa se duplica.  
> —¿Y cuál muestra el programa?  
> —Todavía no lo sabemos. Pero ya sabemos qué tendríamos que observar para averiguarlo.

La respuesta conserva una razón, reconoce el valor de una alternativa y señala el límite de lo averiguado. También deja a los dos estudiantes en condiciones de continuar por su cuenta.

[Volver al inicio de la lectura](#inicio) · [Consultar una decisión del proyecto](#consulta)
