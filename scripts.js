/* =====================================================================
   CONTENIDO DE LA PÁGINA
   Investigación Operativa - Portafolio de Actividades y Resúmenes
   ===================================================================== */
const CONTENIDO = {
  materia: {
    etiqueta: "Investigación Operativa",
    titulo: "Actividades",
    descripcion: "Resúmenes teóricos y resolución de modelos de optimización: Unidad 1 (Introducción y Modelización), Unidad 2 (Programación Lineal), Unidad 3 (Problema del Transporte y Modelos de Stock) y Unidad 4 (Teoría de Colas).",
    datos: [
      { clave: "Profesor", valor: "Juarez, Luis" },
      { clave: "Ciclo", valor: "2026" },
      { clave: "Integrantes", valor: "Zarate Alfredo, Frias Santiago, Gomez Ariel, Sangenis Jose Luis" }
    ]
  },

  actividades: [
    /* ============ UNIDAD 1 ============ */
    {
      id: "u1",
      numero: "01",
      titulo: "U1 – Introducción a la Investigación Operativa y Modelización",
      unidad: "Unidad 1",
      intro: "Resumen conceptual de la Investigación Operativa: definición, origen histórico, evolución en el tiempo, metodología sistemática en 7 pasos, clasificación de modelos determinísticos y estocásticos, toma de decisiones y ejemplos resueltos de aplicación.",
      bloques: [
        {
          titulo: "¿Qué es la IO?",
          html: "<p>Es la ciencia de tomar mejores decisiones usando métodos matemáticos y análisis de datos. Transforma problemas complejos de la vida real en modelos matemáticos para encontrar la solución óptima.</p>"
        },
        {
          titulo: "Origen histórico",
          html: `<p>Nació en la Segunda Guerra Mundial (1939-1945), en Inglaterra. Equipos de matemáticos, físicos e ingenieros aplicaron métodos científicos a problemas militares con recursos limitados:</p>
<ul>
  <li>Ubicación de radares para detectar aviones enemigos.</li>
  <li>Organización de convoyes de barcos frente a submarinos.</li>
  <li>Dónde y cuándo bombardear para el máximo impacto.</li>
  <li>Logística de tropas y suministros.</li>
</ul>
<p>El resultado fueron mejoras de entre 20% y 30% en eficiencia.</p>`
        },
        {
          titulo: "Evolución",
          html: `<ul>
  <li><strong>1950-1960:</strong> las empresas adoptan la IO en producción, inventarios y transporte.</li>
  <li><strong>1970-1980:</strong> aparece el software especializado y se resuelven modelos de gran escala.</li>
  <li><strong>1990 hasta hoy:</strong> integración con tecnologías de la información, optimización en tiempo real, Big Data e IA.</li>
</ul>`
        },
        {
          titulo: "Metodología en 7 pasos",
          html: `<ol>
  <li><strong>Definición del problema:</strong> objetivo, decisiones y restricciones.</li>
  <li><strong>Formulación del modelo:</strong> variables de decisión, función objetivo y restricciones.</li>
  <li><strong>Obtención de datos:</strong> costos, tiempos, capacidades y demandas.</li>
  <li><strong>Resolución del modelo:</strong> programación lineal, entera, no lineal, teoría de colas o simulación.</li>
  <li><strong>Validación:</strong> datos históricos, pruebas de sensibilidad y opinión de expertos.</li>
  <li><strong>Implementación:</strong> algoritmo, sistema, programa de planificación o dashboard.</li>
  <li><strong>Seguimiento y mantenimiento:</strong> controlar que el modelo siga siendo válido.</li>
</ol>`
        },
        {
          titulo: "Tipos de modelos",
          html: `<div class="tabla">
  <table>
    <thead>
      <tr><th></th><th>Estático (un solo período)</th><th>Dinámico (varios períodos)</th></tr>
    </thead>
    <tbody>
      <tr><td>Determinístico (datos ciertos)</td><td>Asignación de tareas a servidores</td><td>Planificación de backups</td></tr>
      <tr><td>Estocástico (con incertidumbre)</td><td>Diseño de un balanceador de carga</td><td>Gestión adaptativa de caché</td></tr>
    </tbody>
  </table>
</div>
<p class="nota">Los modelos determinísticos usan datos conocidos con certeza (misma entrada, misma salida). Los estocásticos incluyen variables aleatorias con distribuciones de probabilidad.</p>`
        },
        {
          titulo: "Toma de decisiones basada en modelos",
          html: "<p>Reemplaza la intuición y las corazonadas por datos y análisis. Es objetiva, reproducible, considera múltiples escenarios y cuantifica riesgos y beneficios. Incluye análisis de sensibilidad, por ejemplo, qué pasa si la demanda aumenta 20%.</p>"
        },
        {
          titulo: "Ejemplos resueltos",
          html: `<ul>
  <li><strong>Camino más corto:</strong> Casa → A → Universidad y Casa → B → Universidad tardan 13 min, contra 15 min por la ruta directa.</li>
  <li><strong>Inventario (EOQ):</strong> con D = 200 unidades/mes, K = $50 y h = $2, la cantidad óptima es Q* = √(2·200·50 / 2) = 100 unidades, es decir, pedir cada 2 semanas con un costo total de $200/mes.</li>
  <li><strong>Asignación de programadores:</strong> la mejor asignación es P1 → A, P2 → B y P3 → C, con un total de 16 días. La asignación "intuitiva" falla porque dos programadores prefieren el mismo proyecto.</li>
</ul>`
        }
      ],
      imagenes: []
    },

    /* ============ UNIDAD 2 ============ */
    {
      id: "u2",
      numero: "02",
      titulo: "U2 – Programación Lineal",
      unidad: "Unidad 2",
      intro: "Concepto y supuestos de programación lineal, formulación de problemas, método gráfico y casos especiales, método simplex, análisis de sensibilidad y dualidad, aplicaciones en sistemas informáticos, cuadro resumen, preguntas de repaso y ejercicios resueltos.",
      bloques: [
        {
          titulo: "1. Qué es la programación lineal",
          html: `<p>La <strong>programación lineal (PL)</strong> es una técnica para tomar la mejor decisión posible cuando tenemos <strong>recursos limitados</strong>. "Mejor" significa maximizar algo (ganancia, prioridad, rendimiento) o minimizar algo (costo, tiempo, latencia).</p>
<p>Se llama <strong>lineal</strong> porque todo lo que aparece en el modelo (lo que queremos optimizar y los límites) son expresiones de primer grado: sumas de variables multiplicadas por números. No hay x², ni productos entre variables, ni raíces.</p>
<h4>Supuestos de la PL</h4>
<ul>
  <li><strong>Proporcionalidad:</strong> si fabricar 1 silla lleva 2 horas, fabricar 10 lleva 20 horas.</li>
  <li><strong>Aditividad:</strong> el total es la suma de las partes (la ganancia total es la suma de la ganancia de cada producto).</li>
  <li><strong>Divisibilidad:</strong> las variables pueden tomar valores decimales (3,5 sillas). Si no se permiten decimales, ya no es PL común sino <strong>programación entera</strong>.</li>
  <li><strong>Certeza:</strong> los datos (ganancias, horas, capacidades) se conocen y son fijos.</li>
  <li><strong>No negatividad:</strong> no se puede producir una cantidad negativa.</li>
</ul>`
        },
        {
          titulo: "2. Formulación de problemas",
          html: `<p><strong>Formular</strong> es traducir un problema escrito en palabras a un modelo matemático. Es el paso más importante: si el modelo está mal, todo lo que viene después también.</p>
<h4>Los 4 elementos de un modelo</h4>
<ol>
  <li><strong>Variables de decisión:</strong> lo que podemos decidir (cuántas sillas, cuántas mesas).</li>
  <li><strong>Función objetivo:</strong> lo que queremos maximizar o minimizar, escrito con las variables.</li>
  <li><strong>Restricciones:</strong> los límites del problema (horas, materiales, capacidad), escritos como desigualdades (≤, ≥) o igualdades (=).</li>
  <li><strong>No negatividad:</strong> todas las variables deben ser ≥ 0.</li>
</ol>
<h4>Pasos para formular</h4>
<ol>
  <li>Leer el problema y preguntarse: <strong>¿qué tengo que decidir?</strong> Eso define las variables.</li>
  <li>Preguntarse: <strong>¿qué quiero lograr?</strong> Eso define la función objetivo y si es max o min.</li>
  <li>Preguntarse: <strong>¿qué me limita?</strong> Cada límite es una restricción.</li>
  <li>Agregar que las variables no pueden ser negativas.</li>
  <li>Revisar las <strong>unidades</strong>: todo lo que se suma tiene que estar en la misma unidad (horas con horas, kg con kg).</li>
</ol>
<h4>Ejemplo resuelto 1: fábrica de muebles</h4>
<p>Una fábrica produce sillas y mesas. Cada silla requiere 2 horas de trabajo y da $50 de ganancia. Cada mesa requiere 4 horas y da $80. Hay 40 horas disponibles por semana.</p>
<ul>
  <li><strong>Variables:</strong> x = cantidad de sillas, y = cantidad de mesas.</li>
  <li><strong>Función objetivo:</strong> Maximizar Z = 50x + 80y (ganancia total).</li>
  <li><strong>Restricción:</strong> 2x + 4y ≤ 40 (horas de trabajo).</li>
  <li><strong>No negatividad:</strong> x ≥ 0, y ≥ 0.</li>
</ul>
<code class="formula">Max Z = 50x + 80y &nbsp; sujeto a &nbsp; 2x + 4y ≤ 40 &nbsp;;&nbsp; x, y ≥ 0</code>
<h4>Errores comunes al formular</h4>
<ul>
  <li>Poner ≥ cuando es ≤ ("hasta 40 horas" es ≤, "al menos 10 unidades" es ≥).</li>
  <li>Mezclar unidades (horas con minutos, GB con TB).</li>
  <li>Olvidar la no negatividad.</li>
  <li>Definir mal las variables (por ejemplo, no aclarar si x son unidades o miles de unidades).</li>
</ul>`
        },
        {
          titulo: "3. Método gráfico",
          html: `<p>Sirve para problemas con <strong>2 variables</strong>, porque se puede dibujar en un plano (x en un eje, y en el otro).</p>
<h4>Conceptos clave</h4>
<ul>
  <li><strong>Región factible:</strong> la zona del gráfico donde se cumplen <strong>todas</strong> las restricciones a la vez. Cualquier punto de esa zona es una solución posible.</li>
  <li><strong>Vértices (puntos extremos):</strong> las esquinas de la región factible.</li>
  <li><strong>Teorema fundamental de la PL:</strong> si el problema tiene solución óptima, <strong>al menos una está en un vértice</strong>. Por eso alcanza con evaluar la función objetivo en los vértices.</li>
  <li><strong>Recta de isoutilidad (o de nivel):</strong> la recta Z = k para un valor k. Todos los puntos de esa recta dan la misma ganancia. Si se la desliza en la dirección en que Z crece, el último punto de la región factible que toca es el óptimo.</li>
</ul>
<h4>Pasos</h4>
<ol>
  <li>Dibujar cada restricción como una recta (convertir ≤ en = y buscar dos puntos, por ejemplo los cortes con los ejes).</li>
  <li>Elegir el lado correcto: probar el punto (0, 0). Si cumple la desigualdad, el lado válido es el que lo contiene; si no, es el otro.</li>
  <li>Marcar la <strong>región factible</strong> (la intersección de todos los lados válidos, más x ≥ 0 e y ≥ 0).</li>
  <li>Hallar los <strong>vértices</strong> (intersecciones de rectas; se resuelve el sistema de las dos ecuaciones).</li>
  <li>Calcular Z en cada vértice.</li>
  <li>El mejor valor (el mayor si es max, el menor si es min) es el <strong>óptimo</strong>.</li>
</ol>
<h4>Ejemplo resuelto 1 (continuación): muebles</h4>
<p>La recta 2x + 4y = 40 corta los ejes en (20, 0) y (0, 10). La región factible es el triángulo con vértices (0, 0), (20, 0) y (0, 10).</p>
<div class="tabla">
  <table>
    <thead>
      <tr><th>Vértice</th><th>Z = 50x + 80y</th></tr>
    </thead>
    <tbody>
      <tr><td class="num">(0, 0)</td><td class="num">$0</td></tr>
      <tr><td class="num">(20, 0)</td><td class="num">$1.000</td></tr>
      <tr><td class="num">(0, 10)</td><td class="num">$800</td></tr>
    </tbody>
  </table>
</div>
<p><strong>Óptimo: 20 sillas y 0 mesas, ganancia $1.000.</strong></p>
<p class="nota">Por qué tiene sentido: cada hora de trabajo en sillas rinde $25 ($50 en 2 horas) y en mesas rinde $20 ($80 en 4 horas). Conviene usar todas las horas en sillas.</p>
<h4>Ejemplo resuelto 2: con varias restricciones (puertas y ventanas)</h4>
<p>Una empresa fabrica puertas (x) y ventanas (y) en 3 talleres. El taller 1 tiene 4 horas semanales y cada puerta usa 1 hora. El taller 2 tiene 12 horas y cada ventana usa 2 horas. El taller 3 tiene 18 horas, y cada puerta usa 3 horas y cada ventana 2 horas. La ganancia es $3 por puerta y $5 por ventana.</p>
<code class="formula">Max Z = 3x + 5y &nbsp; sujeto a &nbsp; x ≤ 4 &nbsp;;&nbsp; 2y ≤ 12 &nbsp;;&nbsp; 3x + 2y ≤ 18 &nbsp;;&nbsp; x, y ≥ 0</code>
<p>Vértices de la región factible:</p>
<div class="tabla">
  <table>
    <thead>
      <tr><th>Vértice</th><th>Cómo se obtiene</th><th>Z = 3x + 5y</th></tr>
    </thead>
    <tbody>
      <tr><td class="num">(0, 0)</td><td>origen</td><td class="num">0</td></tr>
      <tr><td class="num">(4, 0)</td><td>x = 4 con y = 0</td><td class="num">12</td></tr>
      <tr><td class="num">(4, 3)</td><td>x = 4 con 3x + 2y = 18</td><td class="num">27</td></tr>
      <tr><td class="num">(2, 6)</td><td>2y = 12 con 3x + 2y = 18</td><td class="num">36</td></tr>
      <tr><td class="num">(0, 6)</td><td>2y = 12 con x = 0</td><td class="num">30</td></tr>
    </tbody>
  </table>
</div>
<p><strong>Óptimo: x = 2, y = 6, Z = 36.</strong></p>
<h4>Casos especiales</h4>
<ul>
  <li><strong>Óptimos alternativos (infinitas soluciones):</strong> pasa cuando la recta de la función objetivo es paralela a una restricción. Ejemplo: Max Z = 2x + 4y sujeto a x + 2y ≤ 10. Los vértices (10, 0) y (0, 5) dan Z = 20, y todos los puntos del segmento entre ambos también.</li>
  <li><strong>Solución no acotada:</strong> la región factible es abierta y Z puede crecer sin límite. Ejemplo: Max Z = x + y con x − y ≤ 1. Casi siempre indica que falta una restricción en el modelo.</li>
  <li><strong>Problema infactible:</strong> las restricciones se contradicen y no hay región factible. Ejemplo: x + y ≤ 2 junto con x + y ≥ 5.</li>
  <li><strong>Degeneración:</strong> más de dos rectas se cruzan en el mismo vértice. En el simplex puede hacer que una variable básica valga 0.</li>
</ul>`
        },
        {
          titulo: "4. Método simplex",
          html: `<p>El gráfico solo sirve para 2 variables. El <strong>simplex</strong> es el algoritmo que funciona con <strong>cualquier cantidad de variables y restricciones</strong>. La idea es la misma que en el gráfico (el óptimo está en un vértice), pero hecha con álgebra: se <strong>parte de un vértice</strong> y se <strong>salta a otro vértice vecino que mejore Z</strong>, hasta que ya no se pueda mejorar.</p>
<h4>Vocabulario</h4>
<ul>
  <li><strong>Variable de holgura (s):</strong> lo que sobra de un recurso. Convierte una restricción ≤ en una igualdad. Ejemplo: 2x + 4y ≤ 40 pasa a 2x + 4y + s = 40.</li>
  <li><strong>Forma estándar:</strong> todas las restricciones como igualdades y todas las variables ≥ 0.</li>
  <li><strong>Solución básica factible:</strong> un vértice, expresado algebraicamente.</li>
  <li><strong>Variables básicas:</strong> las que pueden ser distintas de 0 en el vértice actual. <strong>No básicas:</strong> valen 0.</li>
  <li><strong>Tabla simplex:</strong> la tabla donde se hacen las iteraciones.</li>
</ul>
<h4>Pasos (problema de maximizar con restricciones ≤)</h4>
<ol>
  <li><strong>Forma estándar:</strong> agregar una variable de holgura por restricción y escribir la función objetivo como Z − 3x − 5y = 0.</li>
  <li><strong>Tabla inicial:</strong> las holguras son las variables básicas (valen lo que dice el lado derecho) y x, y valen 0. Eso corresponde al vértice (0, 0).</li>
  <li><strong>Variable que entra:</strong> la columna con el número <strong>más negativo</strong> en la fila de Z (es la variable que más mejora Z por unidad).</li>
  <li><strong>Variable que sale:</strong> <strong>prueba del cociente mínimo</strong>. Se divide el lado derecho por el número positivo de la columna que entra, fila por fila, y sale la fila con el cociente más chico. Esto asegura que no nos pasamos de ningún recurso.</li>
  <li><strong>Pivoteo:</strong> se divide la fila pivote por el elemento pivote y se hacen ceros en el resto de la columna (operaciones entre filas, como en Gauss-Jordan).</li>
  <li><strong>Repetir</strong> desde el paso 3 hasta que la fila de Z <strong>no tenga números negativos</strong>. Ahí se llegó al óptimo.</li>
</ol>
<h4>Ejemplo resuelto 2 (continuación): puertas y ventanas resuelto con simplex</h4>
<p>Forma estándar del problema:</p>
<code class="formula">Z − 3x − 5y = 0 &nbsp;|&nbsp; x + s₁ = 4 &nbsp;|&nbsp; 2y + s₂ = 12 &nbsp;|&nbsp; 3x + 2y + s₃ = 18</code>
<p><strong>Tabla 0 (vértice (0, 0), Z = 0)</strong></p>
<div class="tabla">
  <table>
    <thead>
      <tr><th>Base</th><th>x</th><th>y</th><th>s₁</th><th>s₂</th><th>s₃</th><th>Lado derecho</th></tr>
    </thead>
    <tbody>
      <tr><td>Z</td><td class="num">−3</td><td class="num">−5</td><td class="num">0</td><td class="num">0</td><td class="num">0</td><td class="num">0</td></tr>
      <tr><td>s₁</td><td class="num">1</td><td class="num">0</td><td class="num">1</td><td class="num">0</td><td class="num">0</td><td class="num">4</td></tr>
      <tr><td>s₂</td><td class="num">0</td><td class="num">2</td><td class="num">0</td><td class="num">1</td><td class="num">0</td><td class="num">12</td></tr>
      <tr><td>s₃</td><td class="num">3</td><td class="num">2</td><td class="num">0</td><td class="num">0</td><td class="num">1</td><td class="num">18</td></tr>
    </tbody>
  </table>
</div>
<ul>
  <li>Entra <strong>y</strong> (el −5 es el más negativo).</li>
  <li>Cocientes: fila s₁ no cuenta (su valor en y es 0), fila s₂: 12/2 = 6, fila s₃: 18/2 = 9. Sale <strong>s₂</strong> (cociente 6).</li>
</ul>
<p><strong>Tabla 1 (vértice (0, 6), Z = 30)</strong></p>
<div class="tabla">
  <table>
    <thead>
      <tr><th>Base</th><th>x</th><th>y</th><th>s₁</th><th>s₂</th><th>s₃</th><th>Lado derecho</th></tr>
    </thead>
    <tbody>
      <tr><td>Z</td><td class="num">−3</td><td class="num">0</td><td class="num">0</td><td class="num">5/2</td><td class="num">0</td><td class="num">30</td></tr>
      <tr><td>s₁</td><td class="num">1</td><td class="num">0</td><td class="num">1</td><td class="num">0</td><td class="num">0</td><td class="num">4</td></tr>
      <tr><td>y</td><td class="num">0</td><td class="num">1</td><td class="num">0</td><td class="num">1/2</td><td class="num">0</td><td class="num">6</td></tr>
      <tr><td>s₃</td><td class="num">3</td><td class="num">0</td><td class="num">0</td><td class="num">−1</td><td class="num">1</td><td class="num">6</td></tr>
    </tbody>
  </table>
</div>
<ul>
  <li>Entra <strong>x</strong> (el único negativo en Z es −3).</li>
  <li>Cocientes: fila s₁: 4/1 = 4, fila y no cuenta (0), fila s₃: 6/3 = 2. Sale <strong>s₃</strong>.</li>
</ul>
<p><strong>Tabla 2 (vértice (2, 6), Z = 36)</strong></p>
<div class="tabla">
  <table>
    <thead>
      <tr><th>Base</th><th>x</th><th>y</th><th>s₁</th><th>s₂</th><th>s₃</th><th>Lado derecho</th></tr>
    </thead>
    <tbody>
      <tr><td>Z</td><td class="num">0</td><td class="num">0</td><td class="num">0</td><td class="num">3/2</td><td class="num">1</td><td class="num">36</td></tr>
      <tr><td>s₁</td><td class="num">0</td><td class="num">0</td><td class="num">1</td><td class="num">1/3</td><td class="num">−1/3</td><td class="num">2</td></tr>
      <tr><td>y</td><td class="num">0</td><td class="num">1</td><td class="num">0</td><td class="num">1/2</td><td class="num">0</td><td class="num">6</td></tr>
      <tr><td>x</td><td class="num">1</td><td class="num">0</td><td class="num">0</td><td class="num">−1/3</td><td class="num">1/3</td><td class="num">2</td></tr>
    </tbody>
  </table>
</div>
<p>Ya no hay negativos en la fila de Z: <strong>óptimo alcanzado</strong>.</p>
<p><strong>Cómo leer la tabla final:</strong></p>
<ul>
  <li>x = 2, y = 6 (las variables básicas toman el valor del lado derecho; las no básicas valen 0).</li>
  <li>Z = 36, igual que en el método gráfico. El simplex recorrió los vértices (0, 0) → (0, 6) → (2, 6).</li>
  <li>s₁ = 2: sobran 2 horas en el taller 1. Los talleres 2 y 3 están usados al máximo.</li>
  <li>Los números de la fila Z bajo las holguras (0, 3/2 y 1) son los <strong>precios sombra</strong> de cada recurso (se explican en la sección 5).</li>
</ul>
<h4>Si las restricciones son ≥ o =</h4>
<p>En esos casos no alcanza con las holguras para arrancar. Se agregan <strong>variables artificiales</strong> y se usa el <strong>método de la M grande</strong> o el de las <strong>dos fases</strong>, que sirven para encontrar un primer vértice factible desde donde arrancar el simplex.</p>
<h4>Minimizar</h4>
<p>Un problema de minimizar Z equivale a maximizar −Z. O bien se aplica el mismo algoritmo con el criterio invertido.</p>`
        },
        {
          titulo: "5. Análisis de sensibilidad y dualidad",
          html: `<h4>5.1 Análisis de sensibilidad (o posóptimo)</h4>
<p>Una vez resuelto el problema, pregunta: <strong>¿cuánto puedo cambiar los datos sin que la solución deje de ser buena?</strong> Los datos reales casi nunca son exactos (los precios cambian, aparecen más recursos), así que esto es muy práctico.</p>
<ul>
  <li><strong>Cambios en los coeficientes de la función objetivo</strong> (precios, costos): existe un <strong>rango de optimalidad</strong>. Mientras el precio se mantenga dentro del rango, la solución (qué producir y cuánto) <strong>no cambia</strong>, aunque la ganancia total sí. Fuera del rango, cambia el vértice óptimo.</li>
  <li><strong>Cambios en los lados derechos</strong> (recursos disponibles): existe un <strong>rango de factibilidad</strong>. Dentro del rango, cada unidad extra de recurso aumenta Z en el <strong>precio sombra</strong>.</li>
  <li><strong>Precio sombra</strong> (o valor dual): cuánto aumenta Z por cada unidad extra de un recurso. Si el recurso <strong>sobra</strong> (no está agotado), su precio sombra es 0, porque tener más no sirve.</li>
  <li><strong>Costo reducido:</strong> cuánto tendría que mejorar el precio de un producto que hoy <strong>no</strong> se produce para que convenga empezar a producirlo.</li>
  <li>También se puede estudiar qué pasa al <strong>agregar un producto nuevo</strong> o <strong>una restricción nueva</strong>.</li>
</ul>
<h4>5.2 Dualidad</h4>
<p>Todo problema de PL (el <strong>primal</strong>) tiene asociado otro problema, el <strong>dual</strong>. Se pueden ver como dos formas de mirar la misma situación:</p>
<ul>
  <li><strong>Primal:</strong> "¿cuánto produzco para ganar lo máximo con mis recursos?"</li>
  <li><strong>Dual:</strong> "¿cuánto vale cada recurso para mí?" (si alguien me quisiera comprar los recursos, ¿cuál es el precio mínimo al que le conviene vender?)</li>
</ul>
<p><strong>Cómo se arma el dual</strong> (para un primal de maximizar con restricciones ≤):</p>
<div class="tabla">
  <table>
    <thead>
      <tr><th>Primal (Max)</th><th>Dual (Min)</th></tr>
    </thead>
    <tbody>
      <tr><td>Función objetivo: coeficientes cⱼ</td><td>Lados derechos de las restricciones del dual</td></tr>
      <tr><td>Lados derechos bᵢ</td><td>Coeficientes de la función objetivo del dual</td></tr>
      <tr><td>Restricción i (≤)</td><td>Variable dual yᵢ ≥ 0</td></tr>
      <tr><td>Variable xⱼ ≥ 0</td><td>Restricción j del dual (≥)</td></tr>
    </tbody>
  </table>
</div>
<p><strong>Teoremas importantes:</strong></p>
<ul>
  <li><strong>Dualidad débil:</strong> cualquier solución factible del primal (Max) da un valor menor o igual que cualquier solución factible del dual (Min).</li>
  <li><strong>Dualidad fuerte:</strong> si ambos tienen solución, los <strong>valores óptimos son iguales</strong> (Z primal = W dual). Esto sirve para <strong>verificar</strong> que una solución es óptima.</li>
  <li><strong>Holgura complementaria:</strong> si un recurso sobra, su precio sombra es 0; si un producto se produce, su restricción dual se cumple con igualdad.</li>
  <li>Los <strong>precios sombra</strong> son los valores óptimos de las variables del dual.</li>
</ul>
<h4>Ejemplo resuelto 1 (continuación): el dual de los muebles</h4>
<p><strong>Primal:</strong> Max Z = 50x + 80y sujeto a 2x + 4y ≤ 40.</p>
<p><strong>Dual:</strong> Min W = 40w sujeto a 2w ≥ 50 y 4w ≥ 80, con w ≥ 0.</p>
<ul>
  <li>De 2w ≥ 50 sale w ≥ 25, y de 4w ≥ 80 sale w ≥ 20. Para cumplir ambas, w ≥ 25. El mínimo es <strong>w = 25</strong>.</li>
  <li>W = 40 × 25 = <strong>1.000</strong>, igual que Z del primal (dualidad fuerte).</li>
  <li><strong>Interpretación:</strong> cada hora de trabajo vale <strong>$25</strong>. Si consigo 1 hora más, produzco media silla más (0,5 × $50 = $25).</li>
</ul>
<h4>Ejemplo resuelto 2 (continuación): sensibilidad y dual de puertas y ventanas</h4>
<p>De la fila de Z de la tabla final del simplex (columnas s₁, s₂, s₃) salen los precios sombra:</p>
<div class="tabla">
  <table>
    <thead>
      <tr><th>Recurso</th><th>Precio sombra</th><th>Interpretación</th></tr>
    </thead>
    <tbody>
      <tr><td>Taller 1</td><td class="num">0</td><td>Sobran 2 horas, tener más no mejora nada</td></tr>
      <tr><td>Taller 2</td><td class="num">3/2 = 1,5</td><td>Cada hora extra suma $1,5 a Z</td></tr>
      <tr><td>Taller 3</td><td class="num">1</td><td>Cada hora extra suma $1 a Z</td></tr>
    </tbody>
  </table>
</div>
<p>Verificación con el dual: W = 4·0 + 12·1,5 + 18·1 = 18 + 18 = <strong>36</strong>, igual que el óptimo del primal.</p>
<h4>Ejemplo del material: panadería (con 3 productos)</h4>
<p>Una panadería hace pan (x₁), tortas (x₂) y galletas (x₃).</p>
<code class="formula">Max Z = 3x₁ + 5x₂ + 4x₃ &nbsp;|&nbsp; 2x₁ + 3x₂ + x₃ ≤ 100 (harina) &nbsp;|&nbsp; x₁ + 2x₂ + 2x₃ ≤ 80 (azúcar) &nbsp;|&nbsp; x₁, x₂, x₃ ≥ 0</code>
<p><strong>Solución óptima: x₁ = 40, x₂ = 0, x₃ = 20, Z = 200.</strong></p>
<ul>
  <li>Harina usada: 2·40 + 0 + 20 = 100 (se agota). Azúcar usada: 40 + 0 + 40 = 80 (se agota).</li>
  <li>Ganancia: 3·40 + 0 + 4·20 = 120 + 80 = 200.</li>
</ul>
<p><strong>Verificación con el dual:</strong></p>
<ul>
  <li>Dual: Min W = 100y₁ + 80y₂ sujeto a 2y₁ + y₂ ≥ 3, 3y₁ + 2y₂ ≥ 5 y y₁ + 2y₂ ≥ 4.</li>
  <li>Con y₁ = 2/3 y y₂ = 5/3 se cumplen las tres restricciones, y W = 100·(2/3) + 80·(5/3) = 200/3 + 400/3 = <strong>200</strong>. Como coincide con Z, la solución es óptima.</li>
</ul>
<p><strong>Sensibilidad:</strong></p>
<ul>
  <li><strong>Harina:</strong> precio sombra 2/3 ≈ $0,67 por kg extra. Vale mientras la harina esté entre 40 y 160 kg.</li>
  <li><strong>Azúcar:</strong> precio sombra 5/3 ≈ $1,67 por kg extra. Vale mientras el azúcar esté entre 50 y 200 kg.</li>
  <li><strong>Tortas:</strong> hoy no se producen. En la restricción dual de x₂ se obtiene 3·(2/3) + 2·(5/3) = 16/3 ≈ $5,33. Si el precio de las tortas sube de $5 a <strong>más de $5,33</strong>, conviene empezar a producirlas. Con $6, la solución cambia.</li>
</ul>
<p class="nota"><strong>Nota:</strong> en el apunte de la cátedra la solución de la panadería figura como x₂ = 20, x₃ = 20 con ganancia $180. Esa solución cumple las restricciones, pero se puede mejorar hasta $200 (como se vio arriba).</p>`
        },
        {
          titulo: "6. Aplicaciones en sistemas informáticos",
          html: `<p>La PL aparece cada vez que hay <strong>recursos limitados que repartir</strong> entre varias tareas. En informática se usa para tres cosas principales:</p>
<ul>
  <li><strong>Asignación de recursos:</strong> repartir CPU, memoria o ancho de banda entre procesos.</li>
  <li><strong>Planificación de tareas:</strong> decidir en qué servidor corre cada trabajo para minimizar tiempo o costo.</li>
  <li><strong>Optimización de rendimiento:</strong> balancear carga entre servidores, reducir latencia, optimizar el costo de servir contenido.</li>
</ul>
<h4>Caso 1: asignación de memoria RAM</h4>
<p>Un servidor tiene 16 GB de RAM. Procesos: A (4 GB, prioridad 10), B (6 GB, prioridad 15) y C (8 GB, prioridad 12). Se quiere maximizar la prioridad total.</p>
<p><strong>Modelo:</strong> variables binarias A, B, C (valen 1 si el proceso se ejecuta, 0 si no).</p>
<code class="formula">Max Z = 10A + 15B + 12C &nbsp; sujeto a &nbsp; 4A + 6B + 8C ≤ 16</code>
<div class="tabla">
  <table>
    <thead>
      <tr><th>Procesos que se ejecutan</th><th>Memoria usada</th><th>Prioridad total</th></tr>
    </thead>
    <tbody>
      <tr><td>A + B</td><td class="num">10 GB</td><td class="num">25</td></tr>
      <tr><td>A + C</td><td class="num">12 GB</td><td class="num">22</td></tr>
      <tr><td><strong>B + C</strong></td><td class="num"><strong>14 GB</strong></td><td class="num"><strong>27</strong></td></tr>
      <tr><td>A + B + C</td><td class="num">18 GB</td><td>No cabe (supera 16 GB)</td></tr>
    </tbody>
  </table>
</div>
<p><strong>Óptimo: ejecutar B y C, prioridad 27.</strong></p>
<p class="nota">Importante: como cada proceso se ejecuta entero o no se ejecuta, esto es <strong>programación entera (tipo "mochila")</strong> y no PL común. Si se permitiera ejecutar procesos a medias, la solución sería distinta (A, B y 3/4 de C, con prioridad 34), pero no tiene sentido físico.</p>
<h4>Caso 2: planificación de tareas en 2 servidores</h4>
<p>Tiempos (en horas): Trabajo 1 tarda 2 en el servidor 1 y 3 en el servidor 2. Trabajo 2 tarda 4 y 2. Trabajo 3 tarda 1 y 5.</p>
<p><strong>Modelo (problema de asignación):</strong> xᵢⱼ = 1 si el trabajo i va al servidor j, y 0 si no.</p>
<code class="formula">Min Z = 2x₁₁ + 3x₁₂ + 4x₂₁ + 2x₂₂ + 1x₃₁ + 5x₃₂ &nbsp;|&nbsp; x₁₁ + x₁₂ = 1, &nbsp;x₂₁ + x₂₂ = 1, &nbsp;x₃₁ + x₃₂ = 1</code>
<p><strong>Solución:</strong> Trabajo 1 → servidor 1 (2 h), Trabajo 2 → servidor 2 (2 h), Trabajo 3 → servidor 1 (1 h). <strong>Tiempo total de trabajo = 5 horas.</strong></p>
<p>Si en cambio se quiere minimizar el <strong>tiempo hasta que termina todo</strong> (los dos servidores trabajan en paralelo), el servidor 1 trabaja 2 + 1 = 3 horas y el servidor 2 trabaja 2 horas, así que todo termina en <strong>3 horas</strong>. Ese objetivo (minimizar el máximo) se modela con una variable T y restricciones "carga del servidor ≤ T".</p>
<h4>Caso 3: CDN (red de distribución de contenidos)</h4>
<p>Un CDN tiene 3 centros de datos: A (100 TB, $0,05/GB), B (200 TB, $0,03/GB) y C (150 TB, $0,04/GB). Hay que servir 300 TB al menor costo.</p>
<p><strong>Modelo:</strong> x_A, x_B, x_C = TB servidos desde cada centro. Como 1 TB = 1.000 GB, el costo por TB es $50 (A), $30 (B) y $40 (C).</p>
<code class="formula">Min Z = 50x_A + 30x_B + 40x_C &nbsp;|&nbsp; x_A + x_B + x_C = 300 (demanda) &nbsp;|&nbsp; x_A ≤ 100, &nbsp;x_B ≤ 200, &nbsp;x_C ≤ 150 &nbsp;|&nbsp; x_A, x_B, x_C ≥ 0</code>
<p><strong>Solución:</strong> se llena primero el más barato (B, hasta 200 TB) y después el siguiente (C, los 100 TB restantes). A no se usa.</p>
<ul>
  <li>x_B = 200 TB, x_C = 100 TB, x_A = 0.</li>
  <li>Costo = 200.000 GB × $0,03 + 100.000 GB × $0,04 = $6.000 + $4.000 = <strong>$10.000</strong>.</li>
</ul>`
        },
        {
          titulo: "7. Cuadro resumen",
          html: `<div class="tabla">
  <table>
    <thead>
      <tr><th>Tema</th><th>Idea en una frase</th><th>Cuándo se usa</th></tr>
    </thead>
    <tbody>
      <tr><td>Formulación</td><td>Pasar el problema a variables, función objetivo y restricciones</td><td>Siempre, es el primer paso</td></tr>
      <tr><td>Método gráfico</td><td>Dibujar la región factible y evaluar Z en los vértices</td><td>2 variables</td></tr>
      <tr><td>Simplex</td><td>Saltar de vértice en vértice mejorando Z con tablas</td><td>Muchas variables</td></tr>
      <tr><td>Sensibilidad</td><td>Ver cuánto se puede cambiar un dato sin que cambie la solución</td><td>Después de resolver</td></tr>
      <tr><td>Dualidad</td><td>Cada problema tiene un gemelo que da el valor de los recursos</td><td>Verificar óptimos e interpretar</td></tr>
    </tbody>
  </table>
</div>`
        },
        {
          titulo: "8. Preguntas de repaso",
          html: `<ul>
  <li><strong>¿Qué es una función objetivo?</strong> La expresión que queremos maximizar o minimizar (ganancia, costo, tiempo), escrita con las variables de decisión.</li>
  <li><strong>¿Qué es la región factible?</strong> El conjunto de puntos que cumplen todas las restricciones a la vez.</li>
  <li><strong>¿Por qué alcanza con mirar los vértices?</strong> Porque, si hay óptimo, al menos uno está en un vértice (teorema fundamental de la PL).</li>
  <li><strong>¿Qué casos especiales hay?</strong> Óptimos alternativos, solución no acotada, problema infactible y degeneración.</li>
  <li><strong>¿Qué es una variable de holgura?</strong> La cantidad que sobra de un recurso. Convierte una desigualdad ≤ en igualdad.</li>
  <li><strong>¿Cómo se elige la variable que entra y la que sale en el simplex?</strong> Entra la de coeficiente más negativo en la fila de Z (en maximización). Sale la de menor cociente (lado derecho dividido por el número positivo de la columna que entra).</li>
  <li><strong>¿Cuándo termina el simplex?</strong> Cuando la fila de Z no tiene números negativos.</li>
  <li><strong>¿Qué es el precio sombra?</strong> Cuánto mejora Z por cada unidad extra de un recurso. Vale 0 si el recurso sobra.</li>
  <li><strong>¿Qué dice la dualidad fuerte?</strong> Que los óptimos del primal y del dual son iguales. Sirve para verificar una solución.</li>
  <li><strong>¿Para qué sirve la PL en informática?</strong> Para repartir recursos limitados (CPU, memoria, ancho de banda), planificar trabajos en servidores y optimizar costos y rendimiento.</li>
</ul>`
        },
        {
          titulo: "9. Ejemplos resueltos en clase",
          html: `<div class="tabla">
  <table>
    <thead>
      <tr><th>Problema</th><th>Solución óptima</th></tr>
    </thead>
    <tbody>
      <tr><td>Fábrica de muebles</td><td class="num">36 mesas y 12 sillas, $16.800</td></tr>
      <tr><td>Granja agrícola</td><td class="num">80 ha de maíz y 20 ha de trigo, $34.000</td></tr>
      <tr><td>Fábrica de ropa</td><td class="num">40 camisas y 20 pantalones, $1.800</td></tr>
      <tr><td>Compañía de transporte</td><td class="num">20 viajes tipo A y 0 tipo B, $6.000</td></tr>
      <tr><td>Fábrica de juguetes</td><td class="num">120 carros y 180 muñecas, $3.600</td></tr>
      <tr><td>Alimento para mascotas</td><td class="num">0,83 kg de harina de pescado y 0,17 kg de maíz, $4,66 por kg</td></tr>
      <tr><td>Fábrica de pinturas</td><td class="num">40 L de base blanca y 64 L de pigmento, $1.088</td></tr>
      <tr><td>Dieta de mínimo costo</td><td class="num">12 kg de alimento X y 14 kg de alimento Y, $348</td></tr>
      <tr><td>Combustible Premium</td><td class="num">5.000 L de componente A y 5.000 L de B, $70.000</td></tr>
    </tbody>
  </table>
</div>
<p class="nota">En el problema de transporte con camiones, la solución A = 30 necesitaría 30 conductores y solo hay 20, por eso el óptimo factible es A = 20. En la dieta, la combinación (0, 20) no alcanza la vitamina C, por eso el óptimo es (12, 14).</p>`
        }
      ],
      imagenes: [
        { src: "imagenes/a/1.png", descripcion: "Ejemplo · Programación Lineal (Z = 3600)" },
        { src: "imagenes/a/2.png", descripcion: "Punto 1 · Maximización de Ganancia (Z = 16000)" },
        { src: "imagenes/a/3.png", descripcion: "Punto 2 · Maximización de Ganancia (Z = 34000)" },
        { src: "imagenes/a/4.png", descripcion: "Punto 3 · Maximización de Ganancia (Z = 1600)" },
        { src: "imagenes/a/5.png", descripcion: "Punto 4 · Maximización de Ganancia (Z = 6000)" },
        { src: "imagenes/a/6.png", descripcion: "Punto 5 · Maximización de Ganancia (Z = 900)" }
      ]
    },

    /* ============ UNIDAD 3 ============ */
    {
      id: "u3",
      numero: "03",
      titulo: "U3 – Problema del Transporte y Modelos de Stock",
      unidad: "Unidad 3",
      intro: "Formulación y resolución del problema del transporte, y modelos de inventario deterministas y estocásticos con sus aplicaciones en gestión de recursos de TI.",
      bloques: [
        {
          titulo: "Problema del transporte",
          html: `<p>Busca minimizar el costo de enviar mercadería desde orígenes (oferta) hacia destinos (demanda). Para obtener una solución inicial se usan los métodos de esquina noroeste, costo mínimo y Vogel. La esquina noroeste da una solución factible, no necesariamente óptima, y debe mejorarse (por ejemplo con MODI).</p>
<p>También se estudian los problemas de asignación (método húngaro) y el transporte con restricciones.</p>`
        },
        {
          titulo: "Modelos de inventario: conceptos básicos",
          html: `<p>Un modelo de inventario decide <strong>cuánto pedir</strong> (tamaño del lote) y <strong>cuándo pedir</strong> (punto de reorden).</p>
<ul>
  <li><strong>Demanda (D):</strong> cuánto se vende o usa.</li>
  <li><strong>Lead time (L):</strong> tiempo que tarda el proveedor en entregar.</li>
  <li><strong>Costo de pedido (S):</strong> costo fijo por cada pedido.</li>
  <li><strong>Costo de almacenamiento (H):</strong> costo de mantener una unidad en stock.</li>
  <li><strong>Costo del producto (C):</strong> precio de compra por unidad.</li>
  <li><strong>Costo de faltante (B):</strong> costo de no tener stock cuando hay demanda.</li>
</ul>`
        },
        {
          titulo: "Modelo EOQ (lote económico)",
          html: `<code class="formula">Q* = √(2DS / H) &nbsp;&nbsp; N = D / Q* &nbsp;&nbsp; ROP = d × L &nbsp;&nbsp; TC = (D/Q)·S + (Q/2)·H + D·C</code>
<p>Ejemplo: D = 1.200 unidades/año, S = $50, H = $2 por unidad/año, L = 7 días y 300 días de trabajo. Resultado: pedir Q* ≈ 245 unidades, unos 4,9 pedidos al año, y hacer el pedido cuando el inventario llegue a 28 unidades.</p>`
        },
        {
          titulo: "Variantes del EOQ",
          html: `<ul>
  <li><strong>Con faltantes permitidos:</strong> Q* = √(2DS/H · (H+B)/B), con faltante máximo S* = Q* · H/(H+B).</li>
  <li><strong>Con descuentos por cantidad:</strong> se compara el costo total en cada tramo de precio.</li>
</ul>`
        },
        {
          titulo: "Modelos estocásticos",
          html: `<p>Se usan cuando la demanda es incierta. Se trabaja con demanda probabilística, nivel de servicio y stock de seguridad.</p>
<code class="formula">ROP = dL + zσ√L</code>`
        },
        {
          titulo: "Aplicaciones en TI",
          html: "<p>Gestión de caché en bases de datos y de recursos en la nube (RAM, CPU, almacenamiento), aplicando los principios del EOQ por analogía.</p>"
        }
      ],
      imagenes: [
        { src: "imagenes/b/1.png", descripcion: "Ejemplo · Problema del Transporte (Costo: $2040)" },
        { src: "imagenes/b/2.png", descripcion: "Punto 1 · Matriz 4x3 (Costo: $1740)" },
        { src: "imagenes/b/3.png", descripcion: "Punto 2 · Matriz 2x4 (Costo: $1780)" },
        { src: "imagenes/b/4.png", descripcion: "Punto 3 · Matriz 3x4 (Costo: $1070)" },
        { src: "imagenes/b/5.png", descripcion: "Punto 4 · Matriz 2x3 (Costo: $3090)" },
        { src: "imagenes/b/6.png", descripcion: "Punto 5 · Matriz 3x4 (Costo: $5300)" },
        { src: "imagenes/b/7.png", descripcion: "Punto 6 · Matriz 2x3 (Costo: $4140)" },
        { src: "imagenes/b/8.png", descripcion: "Punto 7 · Matriz 3x4 (Costo: $5140)" },
        { src: "imagenes/b/9.png", descripcion: "Punto 8 · Matriz 2x3 (Costo: $2420)" }
      ]
    },

    /* ============ UNIDAD 4 ============ */
    {
      id: "u4",
      numero: "04",
      titulo: "U4 – Teoría de Colas y Aplicaciones en Sistemas Informáticos",
      unidad: "Unidad 4",
      intro: "Estructura de un sistema de colas, notación de Kendall, modelos markovianos y medidas de desempeño, con ejemplos aplicados a sistemas informáticos.",
      bloques: [
        {
          titulo: "Definición",
          html: "<p>Es el estudio matemático de las líneas de espera. Busca el equilibrio entre filas demasiado largas, que frustran al cliente, y capacidad ociosa, que genera costos.</p>"
        },
        {
          titulo: "Estructura de un sistema de colas",
          html: `<ol>
  <li><strong>Fuente de entrada:</strong> población de clientes potenciales, finita o infinita.</li>
  <li><strong>Proceso de llegada:</strong> cómo llegan los clientes en el tiempo, generalmente Poisson.</li>
  <li><strong>Cola:</strong> capacidad y disciplina de atención, normalmente FIFO.</li>
  <li><strong>Mecanismo de servicio:</strong> servidores con tiempos de servicio generalmente exponenciales.</li>
</ol>`
        },
        {
          titulo: "Notación de Kendall",
          html: `<code class="formula">A / B / c / K / N / D</code>
<ul>
  <li><strong>A:</strong> distribución de llegadas (M = markoviana, D = determinista, G = general).</li>
  <li><strong>B:</strong> distribución del servicio.</li>
  <li><strong>c:</strong> número de servidores.</li>
  <li><strong>K:</strong> capacidad del sistema (por defecto, infinita).</li>
  <li><strong>N:</strong> tamaño de la población (por defecto, infinita).</li>
  <li><strong>D:</strong> disciplina de la cola (por defecto, FIFO).</li>
</ul>
<p>Ejemplo: M/M/2/10/∞/FIFO describe un soporte técnico con 2 ingenieros y capacidad máxima de 10 tickets simultáneos; si llega un ticket más, se rechaza.</p>`
        },
        {
          titulo: "Modelo M/M/1",
          html: `<code class="formula">ρ = λ/µ &nbsp;&nbsp; W = 1/(µ − λ) &nbsp;&nbsp; Lq = λ² / [µ(µ − λ)]</code>
<div class="tabla">
  <table>
    <thead>
      <tr><th>Caso</th><th>λ</th><th>µ</th><th>ρ</th><th>W</th></tr>
    </thead>
    <tbody>
      <tr><td>Servidor web</td><td class="num">5 req/s</td><td class="num">8 req/s</td><td class="num">62,5%</td><td class="num">0,33 s</td></tr>
      <tr><td>Cajero automático</td><td class="num">20/h</td><td class="num">30/h</td><td class="num">66,7%</td><td class="num">6 min</td></tr>
      <tr><td>Línea de ayuda</td><td class="num">4/h</td><td class="num">6/h</td><td class="num">66,7%</td><td class="num">30 min</td></tr>
      <tr><td>Impresora en red</td><td class="num">2/min</td><td class="num">3/min</td><td class="num">66,7%</td><td class="num">1 min</td></tr>
    </tbody>
  </table>
</div>`
        },
        {
          titulo: "Modelo M/M/c (varios servidores)",
          html: `<p>Ejemplo: soporte técnico con 4 operadores, λ = 12 llamadas/h y µ = 4 llamadas/h por operador.</p>
<ul>
  <li>Utilización ρ = λ/(c·µ) = 75%.</li>
  <li>Probabilidad de sistema vacío P₀ ≈ 3,77%.</li>
  <li>Longitud de cola Lq ≈ 1,53 llamadas, con un tiempo en cola Wq ≈ 7,65 min.</li>
  <li>Tiempo en el sistema W ≈ 22,65 min y clientes en el sistema L ≈ 4,53 llamadas.</li>
</ul>
<p>El programa incluye también M/M/s y M/M/1/K, este último con capacidad limitada, donde se pierden los clientes que llegan con el sistema lleno.</p>`
        },
        {
          titulo: "Medidas de desempeño",
          html: "<p>Tiempo en el sistema (W), tiempo en cola (Wq), longitud de cola (Lq), clientes en el sistema (L) y utilización (ρ).</p>"
        },
        {
          titulo: "Aplicaciones en sistemas informáticos",
          html: `<ul>
  <li>Planificación de procesos (CPU scheduling).</li>
  <li>Redes de comunicaciones y tráfico de datos.</li>
  <li>Diseño de centros de datos y sistemas distribuidos.</li>
  <li>Simulación de colas en entornos informáticos.</li>
</ul>`
        }
      ],
      imagenes: []
    }
  ],

  pie: "Investigación Operativa · Ciclo 2026 · Juarez, Luis"
};

/* =====================================================================
   RENDERIZADOR DINÁMICO
   Genera el HTML en el orden y jerarquía del diseño
   ===================================================================== */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);

  // 1. Cargar Cabecera
  const m = CONTENIDO.materia;
  if ($("materia-etiqueta")) $("materia-etiqueta").textContent = m.etiqueta;
  if ($("materia-titulo")) $("materia-titulo").textContent = m.titulo;
  if ($("materia-descripcion")) $("materia-descripcion").textContent = m.descripcion;
  document.title = `${m.etiqueta} - ${m.titulo}`;

  const metaContenedor = $("materia-datos");
  if (metaContenedor && m.datos) {
    m.datos.forEach((d) => {
      const p = document.createElement("p");
      p.className = "chip";
      p.innerHTML = `<b>${d.clave}:</b> ${d.valor}`;
      metaContenedor.appendChild(p);
    });
  }

  // 2. Cargar Índice y Actividades
  const indice = $("indice");
  const main = $("actividades");

  CONTENIDO.actividades.forEach((act) => {
    // Enlace en el nav
    if (indice) {
      const a = document.createElement("a");
      a.href = `#${act.id}`;
      a.textContent = `${act.numero} · ${act.titulo}`;
      indice.appendChild(a);
    }

    // Sección de la actividad
    if (main) {
      const sec = document.createElement("section");
      sec.className = "actividad";
      sec.id = act.id;

      // Cabecera de la actividad
      const head = document.createElement("div");
      head.className = "actividad-head";
      head.innerHTML = `
        <div>
          <p class="eyebrow">Actividad ${act.numero}</p>
          <h2>${act.titulo}</h2>
        </div>
        <span class="unidad-tag">${act.unidad}</span>
      `;
      sec.appendChild(head);

      // Intro
      if (act.intro) {
        const introP = document.createElement("p");
        introP.className = "intro";
        introP.textContent = act.intro;
        sec.appendChild(introP);
      }

      // Bloques de contenido
      if (act.bloques && act.bloques.length) {
        act.bloques.forEach((b) => {
          const divB = document.createElement("div");
          divB.className = "bloque";
          divB.innerHTML = `<h3>${b.titulo}</h3>${b.html}`;
          sec.appendChild(divB);
        });
      }

      // Galería de imágenes (si posee)
      if (act.imagenes && act.imagenes.length) {
        const divGal = document.createElement("div");
        divGal.className = "bloque";
        divGal.innerHTML = "<h3>Resolución práctica en Excel (Solver)</h3><p>Capturas de los ejercicios resueltos en planilla:</p>";

        const gal = document.createElement("div");
        gal.className = "galeria";

        act.imagenes.forEach((img) => {
          const fig = document.createElement("figure");
          fig.className = "figura";

          const marco = document.createElement("div");
          marco.className = "figura__marco";

          const tag = document.createElement("img");
          tag.src = img.src;
          tag.alt = img.descripcion || "";
          tag.loading = "lazy";

          marco.appendChild(tag);
          marco.onclick = () => abrirVisor(img.src, img.descripcion);

          const cap = document.createElement("figcaption");
          cap.textContent = img.descripcion || "";

          fig.appendChild(marco);
          fig.appendChild(cap);
          gal.appendChild(fig);
        });

        divGal.appendChild(gal);
        sec.appendChild(divGal);
      }

      main.appendChild(sec);
    }
  });

  // 3. Pie de página
  if ($("pie")) $("pie").textContent = CONTENIDO.pie;

  // 4. Visor Modal de Imágenes
  const visor = $("visor");
  const visorImg = $("visor-img");
  const visorPie = $("visor-pie");
  const visorCerrar = $("visor-cerrar");

  function abrirVisor(src, desc) {
    if (!visor || !visorImg || !visorPie) return;
    visorImg.src = src;
    visorImg.alt = desc || "";
    visorPie.textContent = desc || "";
    visor.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function cerrarVisor() {
    if (!visor) return;
    visor.hidden = true;
    if (visorImg) visorImg.src = "";
    document.body.style.overflow = "";
  }

  if (visorCerrar) visorCerrar.onclick = cerrarVisor;
  if (visor) {
    visor.onclick = (e) => {
      if (e.target === visor) cerrarVisor();
    };
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && visor && !visor.hidden) cerrarVisor();
  });
})();