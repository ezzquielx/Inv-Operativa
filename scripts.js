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
      intro: "Concepto y supuestos de programación lineal, formulación de problemas, método gráfico y casos especiales, método simplex, análisis de sensibilidad y dualidad, aplicaciones en sistemas informáticos, cuadro resumen, preguntas de repaso, presentación del caso Wyndor Glass (PDF) y ejercicios resueltos con gráficos en Python (ejercicios.py).",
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
        },
        {
          titulo: "10. Presentación paso a paso: Caso Wyndor Glass Co. (PDF)",
          html: `<p>Material de diapositivas con el desarrollo gráfico completo del <strong>Caso Wyndor Glass Co.</strong> (16 páginas): planteo de la empresa con 3 plantas y 2 nuevos productos (puertas y ventanas), formulación matemática y resolución en 6 pasos.</p>
<div class="tabla">
  <table>
    <thead>
      <tr><th>Planta</th><th>Tiempo Puertas (h/u)</th><th>Tiempo Ventanas (h/u)</th><th>Tiempo disponible/semana</th></tr>
    </thead>
    <tbody>
      <tr><td>Planta 1 (marcos de aluminio)</td><td class="num">1</td><td class="num">0</td><td class="num">4 h</td></tr>
      <tr><td>Planta 2 (marcos de madera)</td><td class="num">0</td><td class="num">2</td><td class="num">12 h</td></tr>
      <tr><td>Planta 3 (vidrio y ensamble)</td><td class="num">3</td><td class="num">2</td><td class="num">18 h</td></tr>
      <tr><td><strong>Ganancia unitaria</strong></td><td class="num"><strong>$300</strong></td><td class="num"><strong>$500</strong></td><td></td></tr>
    </tbody>
  </table>
</div>
<code class="formula">Max Z = 300P + 500V &nbsp; sujeto a &nbsp; P ≤ 4 &nbsp;;&nbsp; 2V ≤ 12 &nbsp;;&nbsp; 3P + 2V ≤ 18 &nbsp;;&nbsp; P, V ≥ 0</code>
<ol>
  <li><strong>Paso 1 (Intersecciones con ejes):</strong> 3P + 2V = 18 corta en (0, 9) y (6, 0); P = 4 es vertical; 2V = 12 da V = 6 horizontal.</li>
  <li><strong>Paso 2 (Graficar restricciones):</strong> trazar las tres rectas en el primer cuadrante (P, V ≥ 0).</li>
  <li><strong>Paso 3 (Región factible):</strong> polígono debajo de todas las restricciones.</li>
  <li><strong>Paso 4 (Vértices factibles):</strong> (0, 0), (0, 6), (2, 6), (4, 3) y (4, 0).</li>
  <li><strong>Paso 5 (Evaluar Z = 300P + 500V):</strong> (0, 0) → $0; (0, 6) → $3.000; (2, 6) → $3.600; (4, 3) → $2.700; (4, 0) → $1.200.</li>
  <li><strong>Paso 6 (Elegir óptimo):</strong> trazar la recta de ganancia máxima 300P + 500V = 3.600. <strong>Respuesta:</strong> producir <strong>2 puertas y 6 ventanas</strong> para una ganancia máxima de <strong>$3.600</strong>.</li>
</ol>
<div class="archivo-acciones">
  <a class="btn-enlace" href="assets/programacion-lineal-wyndor-glass.pdf" target="_blank" rel="noopener">Abrir PDF en nueva pestaña</a>
  <a class="btn-enlace" href="assets/programacion-lineal-wyndor-glass.pdf" download>Descargar PDF</a>
</div>
<details class="visor-pdf">
  <summary>Ver presentación (16 diapositivas) en la página</summary>
  <iframe src="assets/programacion-lineal-wyndor-glass.pdf" title="Presentación - Caso Wyndor Glass Co." loading="lazy"></iframe>
</details>`
        },
        {
          titulo: "11. Resolución gráfica en Python (ejercicios.py)",
          html: `<p>Visualización de todos los modelos de <a href="assets/ejercicios.py" target="_blank" rel="noopener">assets/ejercicios.py</a>: el análisis completo del caso <strong>Wyndor Glass Co.</strong> (curvas de nivel 2D, superficie 3D y Tasa Marginal de Sustitución con <code>pulp</code>) y los <strong>10 ejercicios</strong> resueltos gráficamente (región factible, restricciones, vértices, solución óptima y código Python).</p>
<div class="archivo-acciones">
  <a class="btn-enlace" href="assets/ejercicios.py" target="_blank" rel="noopener">Abrir ejercicios.py</a>
  <a class="btn-enlace" href="assets/ejercicios.py" download>Descargar ejercicios.py</a>
</div>
<div id="u2-ejercicios-py"></div>`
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

  // 2. Cargar Índice y Actividades (plegables)
  const indice = $("indice");
  const main = $("actividades");
  const unidadesCtrl = {};

  if (main) {
    const barra = document.createElement("div");
    barra.className = "actividades-barra";

    const btnExpandir = document.createElement("button");
    btnExpandir.type = "button";
    btnExpandir.className = "actividad-accion";
    btnExpandir.textContent = "+ Expandir todas";
    btnExpandir.onclick = () => {
      Object.values(unidadesCtrl).forEach((u) => u.setOpen(true));
    };

    const btnContraer = document.createElement("button");
    btnContraer.type = "button";
    btnContraer.className = "actividad-accion";
    btnContraer.textContent = "− Contraer todas";
    btnContraer.onclick = () => {
      Object.values(unidadesCtrl).forEach((u) => u.setOpen(false));
    };

    barra.appendChild(btnExpandir);
    barra.appendChild(btnContraer);
    main.appendChild(barra);
  }

  CONTENIDO.actividades.forEach((act) => {
    // Enlace en el nav (al hacer clic despliega la unidad)
    if (indice) {
      const a = document.createElement("a");
      a.href = `#${act.id}`;
      a.textContent = `${act.numero} · ${act.titulo}`;
      a.onclick = () => {
        if (unidadesCtrl[act.id]) unidadesCtrl[act.id].setOpen(true);
      };
      indice.appendChild(a);
    }

    // Sección de la actividad
    if (main) {
      const sec = document.createElement("section");
      sec.className = "actividad";
      sec.id = act.id;

      const cuerpoId = `${act.id}-cuerpo`;

      // Cabecera desplegable de la actividad
      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "actividad-toggle";
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-controls", cuerpoId);
      toggle.innerHTML = `
        <div class="actividad-head">
          <div>
            <p class="eyebrow">Actividad ${act.numero}</p>
            <h2>${act.titulo}</h2>
          </div>
          <span class="unidad-tag">${act.unidad} · <span class="actividad-estado">+</span></span>
        </div>
      `;
      sec.appendChild(toggle);

      const cuerpo = document.createElement("div");
      cuerpo.className = "actividad-cuerpo";
      cuerpo.id = cuerpoId;
      cuerpo.hidden = true;

      // Intro
      if (act.intro) {
        const introP = document.createElement("p");
        introP.className = "intro";
        introP.textContent = act.intro;
        cuerpo.appendChild(introP);
      }

      // Bloques de contenido
      if (act.bloques && act.bloques.length) {
        act.bloques.forEach((b) => {
          const divB = document.createElement("div");
          divB.className = "bloque";
          divB.innerHTML = `<h3>${b.titulo}</h3>${b.html}`;
          cuerpo.appendChild(divB);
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
        cuerpo.appendChild(divGal);
      }

      sec.appendChild(cuerpo);
      main.appendChild(sec);

      const estadoEl = toggle.querySelector(".actividad-estado");
      const setOpen = (open) => {
        toggle.setAttribute("aria-expanded", String(open));
        cuerpo.hidden = !open;
        sec.classList.toggle("abierta", open);
        if (estadoEl) estadoEl.textContent = open ? "−" : "+";
      };

      toggle.onclick = () => setOpen(cuerpo.hidden);
      unidadesCtrl[act.id] = { setOpen };
    }
  });

  function abrirDesdeHash() {
    const id = window.location.hash.replace(/^#/, "");
    if (id && unidadesCtrl[id]) unidadesCtrl[id].setOpen(true);
  }
  abrirDesdeHash();
  window.addEventListener("hashchange", abrirDesdeHash);

  // 2b. Renderizar gráficos y ejercicios de ejercicios.py en Unidad 2
  renderEjerciciosPy("u2-ejercicios-py");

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

  /* ===================================================================
     GRÁFICOS SVG DE PROGRAMACIÓN LINEAL (ejercicios.py)
     =================================================================== */
  function escHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function estrellaPoints(cx, cy, rOut, rIn) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 === 0 ? rOut : rIn;
      pts.push(`${(cx + r * Math.cos(ang)).toFixed(1)},${(cy + r * Math.sin(ang)).toFixed(1)}`);
    }
    return pts.join(" ");
  }

  function renderGraficoPL2D(id, g) {
    const W = 640;
    const H = 410;
    const padL = 64;
    const padR = 24;
    const padT = 36;
    const padB = 52;
    const pW = W - padL - padR;
    const pH = H - padT - padB;

    const sx = (x) => padL + ((x - g.xMin) / (g.xMax - g.xMin)) * pW;
    const sy = (y) => padT + (1 - (y - g.yMin) / (g.yMax - g.yMin)) * pH;
    const clipId = `clip-${id}`;

    let svg = `<svg class="ej-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escHtml(g.titulo)}">`;
    svg += `<defs><clipPath id="${clipId}"><rect x="${padL}" y="${padT}" width="${pW}" height="${pH}"/></clipPath></defs>`;

    // Título del gráfico
    svg += `<text x="${padL + pW / 2}" y="22" text-anchor="middle" fill="var(--fg)" font-size="13" font-weight="600">${escHtml(g.titulo)}</text>`;

    // Grilla y ticks X
    g.xTicks.forEach((tx) => {
      const px = sx(tx);
      svg += `<line x1="${px.toFixed(1)}" y1="${padT}" x2="${px.toFixed(1)}" y2="${padT + pH}" stroke="var(--line)" stroke-opacity="0.45" stroke-width="1"/>`;
      svg += `<text x="${px.toFixed(1)}" y="${padT + pH + 17}" text-anchor="middle" fill="var(--muted)" font-size="11">${tx}</text>`;
    });

    // Grilla y ticks Y
    g.yTicks.forEach((ty) => {
      const py = sy(ty);
      svg += `<line x1="${padL}" y1="${py.toFixed(1)}" x2="${padL + pW}" y2="${py.toFixed(1)}" stroke="var(--line)" stroke-opacity="0.45" stroke-width="1"/>`;
      svg += `<text x="${padL - 8}" y="${(py + 4).toFixed(1)}" text-anchor="end" fill="var(--muted)" font-size="11">${ty}</text>`;
    });

    // Elementos recortados al área de trazado
    svg += `<g clip-path="url(#${clipId})">`;

    // Región factible
    if (g.region && g.region.length >= 3) {
      const pts = g.region.map(([x, y]) => `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join(" ");
      svg += `<polygon points="${pts}" fill="${g.regionColor || "rgba(139,163,126,0.28)"}" stroke="none"/>`;
      if (g.regionLabelPos) {
        const [rx, ry] = g.regionLabelPos;
        svg += `<text x="${sx(rx).toFixed(1)}" y="${sy(ry).toFixed(1)}" text-anchor="middle" fill="var(--fg)" fill-opacity="0.82" font-size="11.5" font-weight="600">Región factible</text>`;
      }
    }

    // Curvas de nivel (opcional)
    if (g.curvasNivel) {
      g.curvasNivel.forEach((c) => {
        const [x1, y1] = c.p1;
        const [x2, y2] = c.p2;
        const dash = c.dash ? ` stroke-dasharray="${c.dash}"` : "";
        svg += `<line x1="${sx(x1).toFixed(1)}" y1="${sy(y1).toFixed(1)}" x2="${sx(x2).toFixed(1)}" y2="${sy(y2).toFixed(1)}" stroke="${c.color}" stroke-width="${c.width || 1.5}" stroke-opacity="${c.opacity || 0.85}"${dash}/>`;
      });
    }

    // Restricciones
    g.rectas.forEach((r) => {
      const [x1, y1] = r.p1;
      const [x2, y2] = r.p2;
      const dash = r.dash ? ` stroke-dasharray="${r.dash}"` : "";
      svg += `<line x1="${sx(x1).toFixed(1)}" y1="${sy(y1).toFixed(1)}" x2="${sx(x2).toFixed(1)}" y2="${sy(y2).toFixed(1)}" stroke="${r.color}" stroke-width="${r.width || 2.2}"${dash}/>`;
    });

    // Vértices
    if (g.vertices) {
      g.vertices.forEach((v) => {
        const vx = sx(v.x);
        const vy = sy(v.y);
        if (v.infeasible) {
          svg += `<circle cx="${vx.toFixed(1)}" cy="${vy.toFixed(1)}" r="4.5" fill="none" stroke="#e06c75" stroke-width="1.8"/>`;
        } else {
          svg += `<circle cx="${vx.toFixed(1)}" cy="${vy.toFixed(1)}" r="4.5" fill="#e06c75" stroke="var(--inset)" stroke-width="1.2"/>`;
        }
      });
    }

    // Punto adicional destacado (p.ej. óptimo factible cuando el script evalúa otro vértice)
    if (g.extraPunto) {
      const ex = sx(g.extraPunto.x);
      const ey = sy(g.extraPunto.y);
      svg += `<circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="6" fill="none" stroke="#98c379" stroke-width="2.2"/>`;
      const anchor = ex > padL + pW * 0.58 ? "end" : "start";
      const dx = anchor === "end" ? -10 : 10;
      const dy = ey < padT + 34 ? 16 : -10;
      svg += `<text x="${(ex + dx).toFixed(1)}" y="${(ey + dy).toFixed(1)}" text-anchor="${anchor}" fill="#98c379" font-size="11" font-weight="600">${escHtml(g.extraPunto.label)}</text>`;
    }

    // Punto óptimo (estrella)
    if (g.optimo) {
      const ox = sx(g.optimo.x);
      const oy = sy(g.optimo.y);
      svg += `<polygon points="${estrellaPoints(ox, oy, 9.5, 4.3)}" fill="#e5c07b" stroke="#242120" stroke-width="1.3"/>`;
      const anchor = ox > padL + pW * 0.55 ? "end" : "start";
      const dx = anchor === "end" ? -12 : 12;
      const dy = oy < padT + 36 ? 18 : -11;
      const lx = Math.max(padL + 4, Math.min(padL + pW - 4, ox + dx));
      const ly = Math.max(padT + 14, Math.min(padT + pH - 6, oy + dy));
      svg += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anchor}" fill="#e5c07b" font-size="11.5" font-weight="600">${escHtml(g.optimo.label)}</text>`;
    }

    svg += `</g>`;

    // Marco de ejes
    svg += `<rect x="${padL}" y="${padT}" width="${pW}" height="${pH}" fill="none" stroke="var(--muted)" stroke-width="1.2"/>`;

    // Etiquetas de ejes
    svg += `<text x="${padL + pW / 2}" y="${H - 12}" text-anchor="middle" fill="var(--fg)" font-size="12" font-weight="600">${escHtml(g.xLabel)}</text>`;
    svg += `<text x="16" y="${padT + pH / 2}" text-anchor="middle" fill="var(--fg)" font-size="12" font-weight="600" transform="rotate(-90 16 ${padT + pH / 2})">${escHtml(g.yLabel)}</text>`;

    svg += `</svg>`;

    // Leyenda HTML debajo del gráfico
    let leg = `<div class="ej-leyenda">`;
    if (g.region) {
      leg += `<span class="ej-leyenda__item"><span class="ej-swatch ej-swatch--area" style="background:${g.regionColor || "rgba(139,163,126,0.28)"}"></span>Región factible</span>`;
    }
    g.rectas.forEach((r) => {
      const borde = r.dash ? `border-top:2px dashed ${r.color};background:transparent;height:0;` : `background:${r.color};`;
      leg += `<span class="ej-leyenda__item"><span class="ej-swatch" style="${borde}"></span>${escHtml(r.label)}</span>`;
    });
    if (g.curvasNivel) {
      g.curvasNivel.filter((c) => c.showInLegend).forEach((c) => {
        const borde = c.dash ? `border-top:2px dashed ${c.color};background:transparent;height:0;` : `background:${c.color};`;
        leg += `<span class="ej-leyenda__item"><span class="ej-swatch" style="${borde}"></span>${escHtml(c.label)}</span>`;
      });
    }
    if (g.optimo) {
      leg += `<span class="ej-leyenda__item"><span class="ej-swatch ej-swatch--star" style="color:#e5c07b">★</span>${escHtml(g.optimo.label)}</span>`;
    }
    leg += `</div>`;

    return `<div class="ej-svg-wrap">${svg}${leg}</div>`;
  }

  function renderGraficoWyndor3D() {
    const W = 640;
    const H = 410;
    // Proyección isométrica de (P in [0,6], V in [0,8], Z in [0,3800])
    const proj = (P, V, Z) => {
      const pn = P / 6;
      const vn = V / 8;
      const zn = Z / 3800;
      const x = 315 + pn * 195 - vn * 165;
      const y = 340 - pn * 72 - vn * 82 - zn * 175;
      return [x, y];
    };
    const ptStr = (arr) => arr.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

    let svg = `<svg class="ej-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Superficie 3D de Z = 300P + 500V">`;
    svg += `<defs>
      <linearGradient id="grad-wyndor-3d" x1="15%" y1="90%" x2="70%" y2="10%">
        <stop offset="0%" stop-color="#440154" stop-opacity="0.82"/>
        <stop offset="38%" stop-color="#31688e" stop-opacity="0.82"/>
        <stop offset="72%" stop-color="#35b779" stop-opacity="0.85"/>
        <stop offset="100%" stop-color="#fde725" stop-opacity="0.9"/>
      </linearGradient>
    </defs>`;

    svg += `<text x="${W / 2}" y="22" text-anchor="middle" fill="var(--fg)" font-size="13" font-weight="600">Superficie 3D: Z = 300P + 500V sobre región factible</text>`;

    // Base Z=0: grilla [0,6] x [0,8]
    const baseCorners = [proj(0, 0, 0), proj(6, 0, 0), proj(6, 8, 0), proj(0, 8, 0)];
    svg += `<polygon points="${ptStr(baseCorners)}" fill="var(--surface)" fill-opacity="0.55" stroke="var(--line)" stroke-width="1"/>`;
    for (let p = 1; p <= 5; p++) {
      const [x1, y1] = proj(p, 0, 0);
      const [x2, y2] = proj(p, 8, 0);
      svg += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--line)" stroke-opacity="0.4" stroke-width="1"/>`;
    }
    for (let v = 2; v <= 6; v += 2) {
      const [x1, y1] = proj(0, v, 0);
      const [x2, y2] = proj(6, v, 0);
      svg += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--line)" stroke-opacity="0.4" stroke-width="1"/>`;
    }

    // Eje vertical Z desde el origen trasero (6,8,0) y frontal (0,0,0)
    const [o0x, o0y] = proj(0, 0, 0);
    const [p6x, p6y] = proj(6, 0, 0);
    const [v8x, v8y] = proj(0, 8, 0);
    const [zTopX, zTopY] = proj(0, 0, 3800);
    svg += `<line x1="${o0x.toFixed(1)}" y1="${o0y.toFixed(1)}" x2="${zTopX.toFixed(1)}" y2="${zTopY.toFixed(1)}" stroke="var(--muted)" stroke-opacity="0.55" stroke-width="1" stroke-dasharray="3,3"/>`;

    // Eje Z a la izquierda (en P=0, V=8) para leer escala claramente
    const [zlx, zly] = proj(0, 8, 0);
    const [zltx, zlty] = proj(0, 8, 3800);
    svg += `<line x1="${zlx.toFixed(1)}" y1="${zly.toFixed(1)}" x2="${zltx.toFixed(1)}" y2="${zlty.toFixed(1)}" stroke="var(--muted)" stroke-width="1.2"/>`;
    [0, 1200, 2400, 3600].forEach((zVal) => {
      const [tx, ty] = proj(0, 8, zVal);
      svg += `<line x1="${(tx - 4).toFixed(1)}" y1="${ty.toFixed(1)}" x2="${tx.toFixed(1)}" y2="${ty.toFixed(1)}" stroke="var(--muted)" stroke-width="1"/>`;
      svg += `<text x="${(tx - 8).toFixed(1)}" y="${(ty + 4).toFixed(1)}" text-anchor="end" fill="var(--muted)" font-size="10.5">$${zVal}</text>`;
    });
    svg += `<text x="${(zltx - 10).toFixed(1)}" y="${(zlty - 10).toFixed(1)}" text-anchor="end" fill="var(--fg)" font-size="11" font-weight="600">Z ($)</text>`;

    // Polígono base factible en Z=0
    const feasBase = [
      proj(0, 0, 0),
      proj(4, 0, 0),
      proj(4, 3, 0),
      proj(2, 6, 0),
      proj(0, 6, 0)
    ];
    svg += `<polygon points="${ptStr(feasBase)}" fill="rgba(139,163,126,0.25)" stroke="var(--accent)" stroke-width="1.2"/>`;

    // Caras verticales traseras y delanteras del prisma factible
    const caras = [
      [proj(0, 6, 0), proj(2, 6, 0), proj(2, 6, 3600), proj(0, 6, 3000)],
      [proj(2, 6, 0), proj(4, 3, 0), proj(4, 3, 2700), proj(2, 6, 3600)],
      [proj(4, 3, 0), proj(4, 0, 0), proj(4, 0, 1200), proj(4, 3, 2700)],
      [proj(0, 0, 0), proj(4, 0, 0), proj(4, 0, 1200), proj(0, 0, 0)],
      [proj(0, 0, 0), proj(0, 6, 0), proj(0, 6, 3000), proj(0, 0, 0)]
    ];
    caras.forEach((c) => {
      svg += `<polygon points="${ptStr(c)}" fill="#31688e" fill-opacity="0.22" stroke="var(--line)" stroke-width="0.9"/>`;
    });

    // Plano inclinado superior Z = 300P + 500V
    const topPoly = [
      proj(0, 0, 0),
      proj(4, 0, 1200),
      proj(4, 3, 2700),
      proj(2, 6, 3600),
      proj(0, 6, 3000)
    ];
    svg += `<polygon points="${ptStr(topPoly)}" fill="url(#grad-wyndor-3d)" stroke="#fde725" stroke-width="1.4"/>`;

    // Curvas de nivel sobre la superficie 3D
    const iso3d = [
      { z: 1200, a: [4, 0], b: [0, 2.4] },
      { z: 2400, a: [4, 2.4], b: [0, 4.8] },
      { z: 3000, a: [3, 4.2], b: [0, 6] }
    ];
    iso3d.forEach((iso) => {
      const [ax, ay] = proj(iso.a[0], iso.a[1], iso.z);
      const [bx, by] = proj(iso.b[0], iso.b[1], iso.z);
      svg += `<line x1="${ax.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#ffffff" stroke-opacity="0.65" stroke-width="1.2" stroke-dasharray="4,3"/>`;
    });

    // Proyecciones del punto óptimo (2, 6, 3600)
    const [optX, optY] = proj(2, 6, 3600);
    const [optBaseX, optBaseY] = proj(2, 6, 0);
    const [optPX, optPY] = proj(2, 0, 3600);
    const [optVX, optVY] = proj(0, 6, 3600);
    svg += `<line x1="${optX.toFixed(1)}" y1="${optY.toFixed(1)}" x2="${optBaseX.toFixed(1)}" y2="${optBaseY.toFixed(1)}" stroke="#e06c75" stroke-width="1.5" stroke-dasharray="4,3"/>`;
    svg += `<line x1="${optX.toFixed(1)}" y1="${optY.toFixed(1)}" x2="${optPX.toFixed(1)}" y2="${optPY.toFixed(1)}" stroke="#e06c75" stroke-width="1.2" stroke-dasharray="3,3" stroke-opacity="0.75"/>`;
    svg += `<line x1="${optX.toFixed(1)}" y1="${optY.toFixed(1)}" x2="${optVX.toFixed(1)}" y2="${optVY.toFixed(1)}" stroke="#e06c75" stroke-width="1.2" stroke-dasharray="3,3" stroke-opacity="0.75"/>`;

    // Punto óptimo
    svg += `<circle cx="${optX.toFixed(1)}" cy="${optY.toFixed(1)}" r="6.5" fill="#e06c75" stroke="#242120" stroke-width="1.5"/>`;
    svg += `<text x="${(optX + 12).toFixed(1)}" y="${(optY - 6).toFixed(1)}" fill="#fde725" font-size="11.5" font-weight="600">Óptimo: (2, 6) · Z = $3.600</text>`;

    // Etiquetas de ejes P y V en la base
    [0, 2, 4, 6].forEach((p) => {
      const [px, py] = proj(p, 0, 0);
      svg += `<text x="${(px + 6).toFixed(1)}" y="${(py + 14).toFixed(1)}" fill="var(--muted)" font-size="10.5">${p}</text>`;
    });
    [2, 4, 6, 8].forEach((v) => {
      const [vx, vy] = proj(0, v, 0);
      svg += `<text x="${(vx - 10).toFixed(1)}" y="${(vy + 12).toFixed(1)}" text-anchor="end" fill="var(--muted)" font-size="10.5">${v}</text>`;
    });
    svg += `<text x="${(p6x + 12).toFixed(1)}" y="${(p6y + 22).toFixed(1)}" fill="var(--fg)" font-size="11.5" font-weight="600">P (Puertas)</text>`;
    svg += `<text x="${(v8x - 16).toFixed(1)}" y="${(v8y + 22).toFixed(1)}" text-anchor="end" fill="var(--fg)" font-size="11.5" font-weight="600">V (Ventanas)</text>`;

    svg += `</svg>`;
    const leg = `<div class="ej-leyenda">
      <span class="ej-leyenda__item"><span class="ej-swatch ej-swatch--area" style="background:linear-gradient(90deg,#440154,#35b779,#fde725)"></span>Plano Z = 300P + 500V</span>
      <span class="ej-leyenda__item"><span class="ej-swatch" style="border-top:2px dashed #e06c75;background:transparent;height:0;"></span>Proyección del óptimo</span>
      <span class="ej-leyenda__item"><span class="ej-swatch ej-swatch--star" style="color:#e06c75">●</span>Máximo: P = 2, V = 6, Z = $3.600</span>
    </div>`;
    return `<div class="ej-svg-wrap">${svg}${leg}</div>`;
  }

  function renderEjerciciosPy(containerId) {
    const root = document.getElementById(containerId);
    if (!root) return;

    const ejercicios = [
      {
        id: "wyndor",
        chip: "Wyndor Glass",
        titulo: "Ejemplo Completo: Ventanas y Puertas (PuLP + 2D + 3D)",
        tipo: "Maximización · PuLP",
        modelo: "Max Z = 300P + 500V  |  P ≤ 4 ; 2V ≤ 12 ; 3P + 2V ≤ 18 ; P, V ≥ 0",
        grafico: {
          titulo: "Función Objetivo: Z = 300P + 500V (Curvas de nivel)",
          xLabel: "P (Puertas)",
          yLabel: "V (Ventanas)",
          xMin: 0, xMax: 6, yMin: 0, yMax: 8,
          xTicks: [0, 1, 2, 3, 4, 5, 6],
          yTicks: [0, 2, 4, 6, 8],
          region: [[0, 0], [4, 0], [4, 3], [2, 6], [0, 6]],
          regionLabelPos: [1.8, 2.2],
          regionColor: "rgba(139, 163, 126, 0.28)",
          rectas: [
            { label: "P ≤ 4", p1: [4, 0], p2: [4, 8], color: "#e06c75", dash: "6,4" },
            { label: "2V ≤ 12", p1: [0, 6], p2: [6, 6], color: "#61afef", dash: "6,4" },
            { label: "3P + 2V ≤ 18", p1: [0, 9], p2: [6, 0], color: "#d19a66", dash: "6,4" }
          ],
          curvasNivel: [
            { label: "Z = $1200 / $2400 / $3000", p1: [0, 2.4], p2: [4, 0], color: "#abb2bf", dash: "3,3", width: 1.2, showInLegend: true },
            { label: "Z = $2400", p1: [0, 4.8], p2: [6, 1.2], color: "#abb2bf", dash: "3,3", width: 1.2 },
            { label: "Z = $3000", p1: [0, 6], p2: [6, 2.4], color: "#abb2bf", dash: "3,3", width: 1.2 },
            { label: "Z = $3600 (Óptima)", p1: [0, 7.2], p2: [6, 3.6], color: "#98c379", width: 3.2, showInLegend: true },
            { label: "Z = $4200 (Imposible)", p1: [0.667, 8], p2: [6, 4.8], color: "#e06c75", dash: "2,4", width: 1.4, showInLegend: true }
          ],
          vertices: [{ x: 0, y: 0 }, { x: 4, y: 0 }, { x: 4, y: 3 }, { x: 0, y: 6 }, { x: 2, y: 6 }],
          optimo: { x: 2, y: 6, label: "Óptimo (2, 6) · $3.600" }
        },
        extra3D: true,
        resultado: `<strong>Solución óptima (PuLP):</strong> P = 2, V = 6, Z = $3.600. <strong>Pendiente:</strong> −300/500 = −0,6. <strong>Tasa Marginal de Sustitución (TMS):</strong> TMS(P por V) = 1,667; TMS(V por P) = 0,600 (V es 1,67 veces más valioso que P).`,
        codigo: `import pulp, numpy as np, matplotlib.pyplot as plt
prob = pulp.LpProblem("Maximizar_Ganancia", pulp.LpMaximize)
P = pulp.LpVariable("P", lowBound=0, cat="Continuous")
V = pulp.LpVariable("V", lowBound=0, cat="Continuous")
prob += 300*P + 500*V
prob += P <= 4
prob += 2*V <= 12
prob += 3*P + 2*V <= 18
prob.solve()
# P_optimo = 2.0, V_optimo = 6.0, Z_optimo = 3600.0`
      },
      {
        id: "c1",
        chip: "1. Muebles",
        titulo: "Código 1: Fábrica de Muebles",
        tipo: "Maximización",
        modelo: "Max Z = 400M + 200S  |  2M + S ≤ 80 (Corte) ; 4M + 3S ≤ 180 (Ensamble) ; 3M + S ≤ 120 (Acabado)",
        grafico: {
          titulo: "Fábrica de Muebles - Maximización de Ganancia",
          xLabel: "Mesas (M)",
          yLabel: "Sillas (S)",
          xMin: 0, xMax: 60, yMin: 0, yMax: 80,
          xTicks: [0, 10, 20, 30, 40, 50, 60],
          yTicks: [0, 20, 40, 60, 80],
          region: [[0, 0], [40, 0], [30, 20], [0, 60]],
          regionLabelPos: [16, 22],
          regionColor: "rgba(97, 175, 239, 0.24)",
          rectas: [
            { label: "2M + S ≤ 80 (Corte)", p1: [0, 80], p2: [40, 0], color: "#e06c75" },
            { label: "4M + 3S ≤ 180 (Ensamble)", p1: [0, 60], p2: [45, 0], color: "#98c379" },
            { label: "3M + S ≤ 120 (Acabado)", p1: [13.33, 80], p2: [40, 0], color: "#61afef" }
          ],
          vertices: [{ x: 0, y: 0 }, { x: 40, y: 0 }, { x: 0, y: 60 }, { x: 30, y: 20 }, { x: 36, y: 12, infeasible: true }],
          extraPunto: { x: 30, y: 20, label: "Factible (30, 20) · $16.000" },
          optimo: { x: 36, y: 12, label: "Script (36, 12) · $16.800" }
        },
        resultado: `<strong>Salida del script:</strong> (36, 12) → $16.800. <em>Nota:</em> el punto (36, 12) excede la restricción de corte (2·36 + 12 = 84 &gt; 80); el óptimo dentro de la región factible (confirmado en Solver) es <strong>(30, 20) → $16.000</strong>.`,
        codigo: `M = np.linspace(0, 60, 400)
S1 = 80 - 2*M            # 2M + S <= 80
S2 = (180 - 4*M) / 3     # 4M + 3S <= 180
S3 = 120 - 3*M           # 3M + S <= 120
region = np.minimum.reduce([S1, S2, S3])
vertices = [(0, 0), (40, 0), (0, 60), (30, 20), (36, 12)]
# Ganancia = 400*M + 200*S`
      },
      {
        id: "c2",
        chip: "2. Granja",
        titulo: "Código 2: Granja Agrícola",
        tipo: "Maximización",
        modelo: "Max Z = 300M + 500T  |  M + T ≤ 100 ha (Tierra) ; 2M + 4T ≤ 240 h (Trabajo)",
        grafico: {
          titulo: "Granja Agrícola - Maximización de Ganancia",
          xLabel: "Maíz (M hectáreas)",
          yLabel: "Trigo (T hectáreas)",
          xMin: 0, xMax: 120, yMin: 0, yMax: 100,
          xTicks: [0, 20, 40, 60, 80, 100, 120],
          yTicks: [0, 20, 40, 60, 80, 100],
          region: [[0, 0], [100, 0], [80, 20], [0, 60]],
          regionLabelPos: [38, 22],
          regionColor: "rgba(152, 195, 121, 0.26)",
          rectas: [
            { label: "M + T ≤ 100 (Tierra)", p1: [0, 100], p2: [100, 0], color: "#e06c75" },
            { label: "2M + 4T ≤ 240 (Trabajo)", p1: [0, 60], p2: [120, 0], color: "#98c379" }
          ],
          vertices: [{ x: 0, y: 0 }, { x: 100, y: 0 }, { x: 0, y: 60 }, { x: 80, y: 20 }],
          optimo: { x: 80, y: 20, label: "Óptimo (80, 20) · $34.000" }
        },
        resultado: `<strong>Solución óptima:</strong> 80 ha de maíz y 20 ha de trigo, ganancia máxima <strong>$34.000</strong>. Vértices evaluados: (0,0) → $0; (100,0) → $30.000; (0,60) → $30.000; (80,20) → $34.000.`,
        codigo: `M = np.linspace(0, 120, 400)
T1 = 100 - M             # M + T <= 100
T2 = (240 - 2*M) / 4     # 2M + 4T <= 240
region = np.minimum(T1, T2)
vertices = [(0, 0), (100, 0), (0, 60), (80, 20)]
# Óptimo: M = 80, T = 20, Z = $34000`
      },
      {
        id: "c3",
        chip: "3. Ropa",
        titulo: "Código 3: Fábrica de Ropa",
        tipo: "Maximización",
        modelo: "Max Z = 25C + 40P  |  2C + 3P ≤ 120 (Tela) ; C + 2P ≤ 80 (Tiempo) ; 5C ≤ 200 (Botones)",
        grafico: {
          titulo: "Fábrica de Ropa - Maximización de Ganancia",
          xLabel: "Camisas (C)",
          yLabel: "Pantalones (P)",
          xMin: 0, xMax: 80, yMin: 0, yMax: 60,
          xTicks: [0, 20, 40, 60, 80],
          yTicks: [0, 10, 20, 30, 40, 50, 60],
          region: [[0, 0], [40, 0], [40, 13.33], [0, 40]],
          regionLabelPos: [18, 14],
          regionColor: "rgba(198, 120, 221, 0.22)",
          rectas: [
            { label: "2C + 3P ≤ 120 (Tela)", p1: [0, 40], p2: [60, 0], color: "#e06c75" },
            { label: "C + 2P ≤ 80 (Tiempo)", p1: [0, 40], p2: [80, 0], color: "#98c379" },
            { label: "5C ≤ 200 (Botones)", p1: [40, 0], p2: [40, 60], color: "#61afef" }
          ],
          vertices: [{ x: 0, y: 0 }, { x: 40, y: 0 }, { x: 0, y: 40 }, { x: 40, y: 13.33 }, { x: 40, y: 20, infeasible: true }],
          extraPunto: { x: 0, y: 40, label: "Factible (0, 40) · $1.600" },
          optimo: { x: 40, y: 20, label: "Script (40, 20) · $1.800" }
        },
        resultado: `<strong>Salida del script:</strong> (40, 20) → $1.800. <em>Nota:</em> (40, 20) excede tela (2·40 + 3·20 = 140 &gt; 120); el vértice óptimo factible (confirmado en Solver) es <strong>(0, 40) → $1.600</strong>.`,
        codigo: `C = np.linspace(0, 80, 400)
P1 = (120 - 2*C) / 3     # 2C + 3P <= 120
P2 = (80 - C) / 2        # C + 2P <= 80
C_max = 40               # 5C <= 200
region = np.minimum(P1, P2)
vertices = [(0, 0), (40, 0), (0, 40), (40, 13.33), (40, 20)]`
      },
      {
        id: "c4",
        chip: "4. Transporte (PL)",
        titulo: "Código 4: Compañía de Transporte",
        tipo: "Maximización",
        modelo: "Max Z = 300A + 500B  |  A + 2B ≤ 20 (Conductores) ; A + B ≤ 30 (Combustible)",
        grafico: {
          titulo: "Compañía de Transporte - Maximización de Ganancia",
          xLabel: "Viajes tipo A",
          yLabel: "Viajes tipo B",
          xMin: 0, xMax: 40, yMin: 0, yMax: 20,
          xTicks: [0, 10, 20, 30, 40],
          yTicks: [0, 5, 10, 15, 20],
          region: [[0, 0], [20, 0], [0, 10]],
          regionLabelPos: [7.5, 3.3],
          regionColor: "rgba(229, 192, 123, 0.25)",
          rectas: [
            { label: "A + 2B ≤ 20 (Conductores)", p1: [0, 10], p2: [20, 0], color: "#e06c75" },
            { label: "A + B ≤ 30 (Combustible)", p1: [10, 20], p2: [30, 0], color: "#98c379" }
          ],
          vertices: [{ x: 0, y: 0 }, { x: 20, y: 0 }, { x: 0, y: 10 }, { x: 30, y: 0, infeasible: true }],
          optimo: { x: 20, y: 0, label: "Óptimo (20, 0) · $6.000" }
        },
        resultado: `<strong>Solución óptima:</strong> 20 viajes tipo A y 0 viajes tipo B, ganancia máxima <strong>$6.000</strong>. El punto (30, 0) queda fuera porque solo hay 20 conductores.`,
        codigo: `A = np.linspace(0, 40, 400)
B1 = (20 - A) / 2        # A + 2B <= 20
B2 = 30 - A              # A + B <= 30
vertices_factibles = [v for v in [(0,0), (20,0), (0,10), (30,0)]
                      if v[0] + 2*v[1] <= 20 and v[0] + v[1] <= 30]
# Óptimo: (20, 0), Z = $6000`
      },
      {
        id: "c5",
        chip: "5. Juguetes",
        titulo: "Código 5: Fábrica de Juguetes",
        tipo: "Maximización",
        modelo: "Max Z = 15C + 10M  |  0,2C + 0,15M ≤ 12 kg (Plástico) ; (1/3)C + 0,5M ≤ 40 h (Tiempo) ; C + M ≤ 300",
        grafico: {
          titulo: "Fábrica de Juguetes - Maximización de Ganancia",
          xLabel: "Carros (C)",
          yLabel: "Muñecas (M)",
          xMin: 0, xMax: 150, yMin: 0, yMax: 250,
          xTicks: [0, 30, 60, 90, 120, 150],
          yTicks: [0, 50, 100, 150, 200, 250],
          region: [[0, 0], [60, 0], [0, 80]],
          regionLabelPos: [20, 24],
          regionColor: "rgba(209, 154, 102, 0.28)",
          rectas: [
            { label: "0,2C + 0,15M ≤ 12 (Plástico)", p1: [0, 80], p2: [60, 0], color: "#e06c75" },
            { label: "(1/3)C + 0,5M ≤ 40 (Tiempo)", p1: [0, 80], p2: [120, 0], color: "#98c379" },
            { label: "C + M ≤ 300 (Empaque)", p1: [50, 250], p2: [150, 150], color: "#61afef" }
          ],
          vertices: [{ x: 0, y: 0 }, { x: 60, y: 0 }, { x: 0, y: 80 }],
          optimo: { x: 60, y: 0, label: "Óptimo (60, 0) · $900" }
        },
        resultado: `<strong>Solución óptima:</strong> 60 carros y 0 muñecas, ganancia máxima <strong>$900</strong> (coincide con Solver). La restricción de plástico (12 kg) limita la región antes de alcanzar las cotas de tiempo y empaque.`,
        codigo: `M1 = (12 - 0.2*C) / 0.15       # Plástico
M2 = (40 - (1/3)*C) / 0.5      # Tiempo
M3 = 300 - C                   # Empaque
# Vértices factibles: [(0, 0), (60, 0), (0, 80)]
# Óptimo: (60, 0), Z = $900`
      },
      {
        id: "c6",
        chip: "6. Mascotas",
        titulo: "Código 6: Alimentos para Mascotas",
        tipo: "Minimización",
        modelo: "Min Z = 5P + 3M  |  0,6P + 0,3M ≥ 0,55 (Proteína) ; 0,2P + 0,1M ≥ 0,35 (Grasa) ; P + M = 1 kg",
        grafico: {
          titulo: "Alimentos para Mascotas - Minimización de Costo",
          xLabel: "Harina de Pescado (P kg)",
          yLabel: "Harina de Maíz (M kg)",
          xMin: 0, xMax: 1, yMin: 0, yMax: 1,
          xTicks: [0, 0.2, 0.4, 0.6, 0.8, 1.0],
          yTicks: [0, 0.2, 0.4, 0.6, 0.8, 1.0],
          region: null,
          rectas: [
            { label: "P + M = 1 (Total)", p1: [0, 1], p2: [1, 0], color: "var(--fg)", width: 2 },
            { label: "0,6P + 0,3M ≥ 0,55 (Proteína)", p1: [0.417, 1], p2: [0.917, 0], color: "#e06c75", dash: "6,4" },
            { label: "Tramo proteína sobre P+M=1", p1: [0.833, 0.167], p2: [1, 0], color: "#61afef", width: 3.5 }
          ],
          vertices: [{ x: 0.833, y: 0.167 }],
          optimo: { x: 0.833, y: 0.167, label: "Óptimo (0,83; 0,17) · $4,67/kg" }
        },
        resultado: `<strong>Solución calculada en el script:</strong> 0,833 kg de harina de pescado y 0,167 kg de harina de maíz, costo <strong>$4,67/kg</strong>. <em>Observación del script:</em> la restricción de grasa (≥ 0,35) resulta no satisfecha (0,183 &lt; 0,35).`,
        codigo: `P = np.linspace(0, 1, 400)
M_total = 1 - P
M_proteina = (0.55 - 0.6*P) / 0.3
M_grasa = (0.35 - 0.2*P) / 0.1
P_optimo, M_optimo = 0.833, 0.167
# Costo = 5*0.833 + 3*0.167 = $4.67`
      },
      {
        id: "c7",
        chip: "7. Pinturas",
        titulo: "Código 7: Fábrica de Pinturas",
        tipo: "Minimización",
        modelo: "Min Z = 8B + 12P  |  B ≥ 40 L (Base mínima) ; P ≥ 64 L (Pigmento mínimo)",
        grafico: {
          titulo: "Fábrica de Pinturas - Minimización de Costo",
          xLabel: "Base Blanca (B litros)",
          yLabel: "Pigmento (P litros)",
          xMin: 30, xMax: 70, yMin: 50, yMax: 80,
          xTicks: [30, 40, 50, 60, 70],
          yTicks: [50, 60, 70, 80],
          region: [[40, 64], [70, 64], [70, 80], [40, 80]],
          regionLabelPos: [55, 72],
          regionColor: "rgba(152, 195, 121, 0.26)",
          rectas: [
            { label: "B ≥ 40 (Base mínima)", p1: [40, 50], p2: [40, 80], color: "#e06c75" },
            { label: "P ≥ 64 (Pigmento mínimo)", p1: [30, 64], p2: [70, 64], color: "#98c379" }
          ],
          vertices: [{ x: 40, y: 64 }],
          optimo: { x: 40, y: 64, label: "Óptimo (40, 64) · $1.088" }
        },
        resultado: `<strong>Solución óptima:</strong> 40 L de base blanca y 64 L de pigmento, costo mínimo <strong>$1.088</strong> (vértice inferior izquierdo de la región factible).`,
        codigo: `B_min = max(40, 16)  # 40 L
P_min = max(60, 64)  # 64 L
costo_minimo = 8*B_min + 12*P_min  # $1088`
      },
      {
        id: "c8",
        chip: "8. Dieta",
        titulo: "Código 8: Dieta de Mínimo Costo",
        tipo: "Minimización",
        modelo: "Min Z = 15X + 12Y  |  2X + 3Y ≥ 60 (Vit. A) ; X + 2Y ≥ 40 (Vit. B) ; 3X + Y ≥ 50 (Vit. C)",
        grafico: {
          titulo: "Dieta Mínima Costo - Programación Lineal (Minimización)",
          xLabel: "Alimento X (kg)",
          yLabel: "Alimento Y (kg)",
          xMin: 0, xMax: 50, yMin: 0, yMax: 60,
          xTicks: [0, 10, 20, 30, 40, 50],
          yTicks: [0, 10, 20, 30, 40, 50, 60],
          region: [[0, 50], [12, 14], [40, 0], [50, 0], [50, 60], [0, 60]],
          regionLabelPos: [30, 38],
          regionColor: "rgba(224, 108, 117, 0.24)",
          rectas: [
            { label: "2X + 3Y ≥ 60 (Vitamina A)", p1: [0, 20], p2: [30, 0], color: "#e06c75" },
            { label: "X + 2Y ≥ 40 (Vitamina B)", p1: [0, 20], p2: [40, 0], color: "#98c379" },
            { label: "3X + Y ≥ 50 (Vitamina C)", p1: [0, 50], p2: [16.67, 0], color: "#61afef" }
          ],
          vertices: [{ x: 0, y: 50 }, { x: 12, y: 14 }, { x: 40, y: 0 }, { x: 0, y: 20, infeasible: true }],
          optimo: { x: 12, y: 14, label: "Óptimo (12, 14) · $348" }
        },
        resultado: `<strong>Solución óptima:</strong> 12 kg de alimento X y 14 kg de alimento Y, costo mínimo <strong>$348</strong>. Los otros vértices factibles (0, 50) y (40, 0) cuestan $600; (0, 20) no alcanza vitamina C.`,
        codigo: `Y1 = (60 - 2*X) / 3    # Vitamina A
Y2 = (40 - X) / 2      # Vitamina B
Y3 = 50 - 3*X          # Vitamina C
Y_min = np.maximum.reduce([Y1, Y2, Y3])
# Vértice óptimo factible: (12, 14), Costo = $348`
      },
      {
        id: "c9",
        chip: "9. Transporte (Red)",
        titulo: "Código 9: Problema de Transporte (Esquina Noroeste)",
        tipo: "Minimización",
        modelo: "Min Z = 4AX + 6AY + 8AZ + 6BX + 5BY + 4BZ  |  AX+AY ≤ 100 ; AY ≤ 90 ; AX ≤ 80 ; AX+AY ≥ 20",
        grafico: {
          titulo: "Problema de Transporte - Análisis Gráfico (AX y AY)",
          xLabel: "AX (Fábrica A → Tienda X)",
          yLabel: "AY (Fábrica A → Tienda Y)",
          xMin: 0, xMax: 100, yMin: 0, yMax: 100,
          xTicks: [0, 20, 40, 60, 80, 100],
          yTicks: [0, 20, 40, 60, 80, 100],
          region: [[0, 20], [0, 90], [10, 90], [80, 20], [80, 0], [20, 0]],
          regionLabelPos: [36, 40],
          regionColor: "rgba(152, 195, 121, 0.25)",
          rectas: [
            { label: "AX + AY ≤ 100 (Oferta A)", p1: [0, 100], p2: [100, 0], color: "#e06c75" },
            { label: "AY ≤ 90 (Demanda Y)", p1: [0, 90], p2: [100, 90], color: "#98c379" },
            { label: "AX ≤ 80 (Demanda X)", p1: [80, 0], p2: [80, 100], color: "#61afef" },
            { label: "AX + AY ≥ 20 (BZ ≥ 0)", p1: [0, 20], p2: [20, 0], color: "#c678dd" }
          ],
          vertices: [{ x: 0, y: 20 }, { x: 0, y: 90 }, { x: 80, y: 20 }],
          optimo: { x: 80, y: 20, label: "Óptimo (80, 20) · $1.110" }
        },
        resultado: `<strong>Solución óptima:</strong> AX = 80, AY = 20, AZ = 0, BX = 0, BY = 70, BZ = 80. Costo total mínimo: <strong>$1.110</strong>. Otros vértices: (0, 20) → $1.390; (0, 90) → $1.250.`,
        codigo: `AY_1 = 100 - AX              # Oferta A
AY_2 = np.full_like(AX, 90)  # Demanda Y
AX_max = 80                  # Demanda X
AY_4 = 20 - AX               # BZ >= 0
# Esquina Noroeste: AX=80, AY=20, AZ=0, BX=0, BY=70, BZ=80 → $1110`
      },
      {
        id: "c10",
        chip: "10. Combustible",
        titulo: "Código 10: Mezcla de Combustible Premium",
        tipo: "Minimización",
        modelo: "Min Z = 8A + 6B + 4C  |  3A + B ≥ 20.000 (Octanaje) ; 2A + B ≥ 14.285,71 (Azufre) ; A + B ≤ 10.000 ; A ≤ 5.000 ; B ≤ 8.000",
        grafico: {
          titulo: "Mezcla de Combustible - Minimización de Costo",
          xLabel: "Componente A (litros)",
          yLabel: "Componente B (litros)",
          xMin: 0, xMax: 6000, yMin: 0, yMax: 10000,
          xTicks: [0, 1500, 3000, 4500, 6000],
          yTicks: [0, 2500, 5000, 7500, 10000],
          region: null,
          rectas: [
            { label: "3A + B ≥ 20.000 (Octanaje)", p1: [3333.33, 10000], p2: [6000, 2000], color: "#e06c75" },
            { label: "2A + B ≥ 14.285,71 (Azufre)", p1: [2142.86, 10000], p2: [6000, 2285.71], color: "#98c379" },
            { label: "A + B ≤ 10.000 (Total)", p1: [0, 10000], p2: [6000, 4000], color: "#61afef" },
            { label: "B ≤ 8.000", p1: [0, 8000], p2: [6000, 8000], color: "#d19a66" },
            { label: "A ≤ 5.000", p1: [5000, 0], p2: [5000, 10000], color: "#c678dd" }
          ],
          vertices: [{ x: 5000, y: 5000 }],
          optimo: { x: 5000, y: 5000, label: "Óptimo único (5000, 5000) · $70.000" }
        },
        resultado: `<strong>Solución óptima única:</strong> A = 5.000 L, B = 5.000 L, C = 0 L. Costo total: <strong>$70.000</strong> ($7,00/L). Octanaje promedio = 95,0 ≥ 95; azufre promedio = 0,450% ≤ 0,5%.`,
        codigo: `B_octanaje = 20000 - 3*A     # 3A + B >= 20000
B_azufre = 14285.71 - 2*A    # 2A + B >= 14285.71
B_total = 10000 - A          # A + B <= 10000
# Punto único factible: A = 5000, B = 5000, C = 0 → $70000`
      }
    ];

    // Filtros superiores
    const filtrosDiv = document.createElement("div");
    filtrosDiv.className = "ej-filtros";
    filtrosDiv.setAttribute("role", "tablist");
    filtrosDiv.setAttribute("aria-label", "Filtrar ejercicios de Python");

    const listaDiv = document.createElement("div");
    listaDiv.className = "ej-lista";

    const cards = [];
    const btns = [];

    function aplicarFiltro(targetId) {
      btns.forEach((b) => b.classList.toggle("activo", b.dataset.target === targetId));
      cards.forEach((c) => {
        c.hidden = targetId !== "todos" && c.dataset.id !== targetId;
      });
    }

    const btnTodos = document.createElement("button");
    btnTodos.type = "button";
    btnTodos.className = "ej-filtro activo";
    btnTodos.dataset.target = "todos";
    btnTodos.textContent = "Todos (11)";
    btnTodos.onclick = () => aplicarFiltro("todos");
    filtrosDiv.appendChild(btnTodos);
    btns.push(btnTodos);

    ejercicios.forEach((ej) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ej-filtro";
      btn.dataset.target = ej.id;
      btn.textContent = ej.chip;
      btn.onclick = () => aplicarFiltro(ej.id);
      filtrosDiv.appendChild(btn);
      btns.push(btn);

      const card = document.createElement("article");
      card.className = "ej-card";
      card.dataset.id = ej.id;

      const graficosHtml = ej.extra3D
        ? `<div class="ej-graficos ej-graficos--doble">${renderGraficoPL2D(ej.id, ej.grafico)}${renderGraficoWyndor3D()}</div>`
        : `<div class="ej-graficos">${renderGraficoPL2D(ej.id, ej.grafico)}</div>`;

      card.innerHTML = `
        <div class="ej-card__head">
          <h4>${escHtml(ej.titulo)}</h4>
          <span class="ej-badge">${escHtml(ej.tipo)}</span>
        </div>
        <code class="formula">${escHtml(ej.modelo)}</code>
        ${graficosHtml}
        <div class="ej-resultado">${ej.resultado}</div>
        <details class="ej-codigo">
          <summary>Ver extracto de código Python (ejercicios.py)</summary>
          <pre><code>${escHtml(ej.codigo)}</code></pre>
        </details>
      `;

      listaDiv.appendChild(card);
      cards.push(card);
    });

    root.appendChild(filtrosDiv);
    root.appendChild(listaDiv);
  }
})();