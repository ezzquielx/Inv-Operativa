# **Programación Lineal: hoja de estudio y exposición**

Investigación Operativa · Unidad 2 · Material para el final

*Cómo usar esta hoja: cada tema va de lo simple a lo detallado. Primero la idea en palabras simples, después el procedimiento y por último un ejemplo resuelto. Al final hay un cuadro resumen y preguntas típicas de final. Hay un espacio para pegar los ejemplos resueltos en clase.*

## **Expositor 1**

## **1\. Qué es la programación lineal**

La **programación lineal (PL)** es una técnica para tomar la mejor decisión posible cuando tenemos **recursos limitados**. "Mejor" significa maximizar algo (ganancia, prioridad, rendimiento) o minimizar algo (costo, tiempo, latencia).

Se llama **lineal** porque todo lo que aparece en el modelo (lo que queremos optimizar y los límites) son expresiones de primer grado: sumas de variables multiplicadas por números. No hay x², ni productos entre variables, ni raíces.

**Supuestos de la PL** (conviene saberlos, suelen preguntarlos):

* **Proporcionalidad**: si fabricar 1 silla lleva 2 horas, fabricar 10 lleva 20 horas.  
* **Aditividad**: el total es la suma de las partes (la ganancia total es la suma de la ganancia de cada producto).  
* **Divisibilidad**: las variables pueden tomar valores decimales (3,5 sillas). Si no se permiten decimales, ya no es PL común sino **programación entera**.  
* **Certeza**: los datos (ganancias, horas, capacidades) se conocen y son fijos.  
* **No negatividad**: no se puede producir una cantidad negativa.

## **2\. Formulación de problemas**

**Formular** es traducir un problema escrito en palabras a un modelo matemático. Es el paso más importante: si el modelo está mal, todo lo que viene después también.

### **Los 4 elementos de un modelo**

1. **Variables de decisión**: lo que podemos decidir (cuántas sillas, cuántas mesas).  
2. **Función objetivo**: lo que queremos maximizar o minimizar, escrito con las variables.  
3. **Restricciones**: los límites del problema (horas, materiales, capacidad), escritos como desigualdades (≤, ≥) o igualdades (=).  
4. **No negatividad**: todas las variables deben ser ≥ 0\.

### **Pasos para formular**

1. Leer el problema y preguntarse: **¿qué tengo que decidir?** Eso define las variables.  
2. Preguntarse: **¿qué quiero lograr?** Eso define la función objetivo y si es max o min.  
3. Preguntarse: **¿qué me limita?** Cada límite es una restricción.  
4. Agregar que las variables no pueden ser negativas.  
5. Revisar las **unidades**: todo lo que se suma tiene que estar en la misma unidad (horas con horas, kg con kg).

### **Ejemplo resuelto 1: fábrica de muebles**

Una fábrica produce sillas y mesas. Cada silla requiere 2 horas de trabajo y da \$50 de ganancia. Cada mesa requiere 4 horas y da \$80. Hay 40 horas disponibles por semana.

* **Variables**: x \= cantidad de sillas, y \= cantidad de mesas.  
* **Función objetivo**: Maximizar Z \= 50x \+ 80y (ganancia total).  
* **Restricción**: 2x \+ 4y ≤ 40 (horas de trabajo).  
* **No negatividad**: x ≥ 0, y ≥ 0\.

### **Errores comunes al formular**

* Poner ≥ cuando es ≤ ("hasta 40 horas" es ≤, "al menos 10 unidades" es ≥).  
* Mezclar unidades (horas con minutos, GB con TB).  
* Olvidar la no negatividad.  
* Definir mal las variables (por ejemplo, no aclarar si x son unidades o miles de unidades).

## **3\. Método gráfico**

Sirve para problemas con **2 variables**, porque se puede dibujar en un plano (x en un eje, y en el otro).

### **Conceptos clave**

* **Región factible**: la zona del gráfico donde se cumplen **todas** las restricciones a la vez. Cualquier punto de esa zona es una solución posible.  
* **Vértices (puntos extremos)**: las esquinas de la región factible.  
* **Teorema fundamental de la PL**: si el problema tiene solución óptima, **al menos una está en un vértice**. Por eso alcanza con evaluar la función objetivo en los vértices.  
* **Recta de isoutilidad (o de nivel)**: la recta Z \= k para un valor k. Todos los puntos de esa recta dan la misma ganancia. Si se la desliza en la dirección en que Z crece, el último punto de la región factible que toca es el óptimo.

### **Pasos**

1. Dibujar cada restricción como una recta (convertir ≤ en \= y buscar dos puntos, por ejemplo los cortes con los ejes).  
2. Elegir el lado correcto: probar el punto (0, 0). Si cumple la desigualdad, el lado válido es el que lo contiene; si no, es el otro.  
3. Marcar la **región factible** (la intersección de todos los lados válidos, más x ≥ 0 e y ≥ 0).  
4. Hallar los **vértices** (intersecciones de rectas; se resuelve el sistema de las dos ecuaciones).  
5. Calcular Z en cada vértice.  
6. El mejor valor (el mayor si es max, el menor si es min) es el **óptimo**.

### **Ejemplo resuelto 1 (continuación): muebles**

La recta 2x \+ 4y \= 40 corta los ejes en (20, 0\) y (0, 10). La región factible es el triángulo con vértices (0, 0), (20, 0\) y (0, 10).

| Vértice | Z \= 50x \+ 80y |
| :---- | :---- |
| (0, 0\) | \$0 |
| (20, 0\) | \$1.000 |
| (0, 10\) | \$800 |

**Óptimo: 20 sillas y 0 mesas, ganancia \$1.000.**

Por qué tiene sentido: cada hora de trabajo en sillas rinde \$25 (\$50 en 2 horas) y en mesas rinde \$20 (\$80 en 4 horas). Conviene usar todas las horas en sillas.

## **Expositor 2**

### **Ejemplo resuelto 2: con varias restricciones**

Una empresa fabrica puertas (x) y ventanas (y) en 3 talleres. El taller 1 tiene 4 horas semanales y cada puerta usa 1 hora. El taller 2 tiene 12 horas y cada ventana usa 2 horas. El taller 3 tiene 18 horas, y cada puerta usa 3 horas y cada ventana 2 horas. La ganancia es \$3 por puerta y \$5 por ventana.

**Modelo:**

* Maximizar Z \= 3x \+ 5y  
* x ≤ 4  
* 2y ≤ 12  
* 3x \+ 2y ≤ 18  
* x ≥ 0, y ≥ 0

**Vértices de la región factible:**

| Vértice | Cómo se obtiene | Z \= 3x \+ 5y |
| :---- | :---- | :---- |
| (0, 0\) | origen | 0 |
| (4, 0\) | x \= 4 con y \= 0 | 12 |
| (4, 3\) | x \= 4 con 3x \+ 2y \= 18 | 27 |
| (2, 6\) | 2y \= 12 con 3x \+ 2y \= 18 | 36 |
| (0, 6\) | 2y \= 12 con x \= 0 | 30 |

**Óptimo: x \= 2, y \= 6, Z \= 36\.**

### **Casos especiales**

* **Óptimos alternativos (infinitas soluciones)**: pasa cuando la recta de la función objetivo es paralela a una restricción. Ejemplo: Max Z \= 2x \+ 4y sujeto a x \+ 2y ≤ 10\. Los vértices (10, 0\) y (0, 5\) dan Z \= 20, y todos los puntos del segmento entre ambos también.  
* **Solución no acotada**: la región factible es abierta y Z puede crecer sin límite. Ejemplo: Max Z \= x \+ y con x − y ≤ 1\. Casi siempre indica que falta una restricción en el modelo.  
* **Problema infactible**: las restricciones se contradicen y no hay región factible. Ejemplo: x \+ y ≤ 2 junto con x \+ y ≥ 5\.  
* **Degeneración**: más de dos rectas se cruzan en el mismo vértice. En el simplex puede hacer que una variable básica valga 0\.

## **4\. Método simplex**

El gráfico solo sirve para 2 variables. El **simplex** es el algoritmo que funciona con **cualquier cantidad de variables y restricciones**. La idea es la misma que en el gráfico (el óptimo está en un vértice), pero hecha con álgebra: se **parte de un vértice** y se **salta a otro vértice vecino que mejore Z**, hasta que ya no se pueda mejorar.

### **Vocabulario**

* **Variable de holgura (s)**: lo que sobra de un recurso. Convierte una restricción ≤ en una igualdad. Ejemplo: 2x \+ 4y ≤ 40 pasa a 2x \+ 4y \+ s \= 40\.  
* **Forma estándar**: todas las restricciones como igualdades y todas las variables ≥ 0\.  
* **Solución básica factible**: un vértice, expresado algebraicamente.  
* **Variables básicas**: las que pueden ser distintas de 0 en el vértice actual. **No básicas**: valen 0\.  
* **Tabla simplex**: la tabla donde se hacen las iteraciones.

### **Pasos (problema de maximizar con restricciones ≤)**

1. **Forma estándar**: agregar una variable de holgura por restricción y escribir la función objetivo como Z − 3x − 5y \= 0\.  
2. **Tabla inicial**: las holguras son las variables básicas (valen lo que dice el lado derecho) y x, y valen 0\. Eso corresponde al vértice (0, 0).  
3. **Variable que entra**: la columna con el número **más negativo** en la fila de Z (es la variable que más mejora Z por unidad).  
4. **Variable que sale**: **prueba del cociente mínimo**. Se divide el lado derecho por el número positivo de la columna que entra, fila por fila, y sale la fila con el cociente más chico. Esto asegura que no nos pasamos de ningún recurso.  
5. **Pivoteo**: se divide la fila pivote por el elemento pivote y se hacen ceros en el resto de la columna (operaciones entre filas, como en Gauss-Jordan).  
6. **Repetir** desde el paso 3 hasta que la fila de Z **no tenga números negativos**. Ahí se llegó al óptimo.

### **Ejemplo resuelto 2 (continuación): resuelto con simplex**

Forma estándar del problema de puertas y ventanas:

* Z − 3x − 5y \= 0  
* x \+ s₁ \= 4  
* 2y \+ s₂ \= 12  
* 3x \+ 2y \+ s₃ \= 18

**Tabla 0 (vértice (0, 0), Z \= 0\)**

| Base | x | y | s₁ | s₂ | s₃ | Lado derecho |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| Z | −3 | −5 | 0 | 0 | 0 | 0 |
| s₁ | 1 | 0 | 1 | 0 | 0 | 4 |
| s₂ | 0 | 2 | 0 | 1 | 0 | 12 |
| s₃ | 3 | 2 | 0 | 0 | 1 | 18 |

* Entra **y** (el −5 es el más negativo).  
* Cocientes: fila s₁ no cuenta (su valor en y es 0), fila s₂: 12/2 \= 6, fila s₃: 18/2 \= 9\. Sale **s₂** (cociente 6).

**Tabla 1 (vértice (0, 6), Z \= 30\)**

| Base | x | y | s₁ | s₂ | s₃ | Lado derecho |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| Z | −3 | 0 | 0 | 5/2 | 0 | 30 |
| s₁ | 1 | 0 | 1 | 0 | 0 | 4 |
| y | 0 | 1 | 0 | 1/2 | 0 | 6 |
| s₃ | 3 | 0 | 0 | −1 | 1 | 6 |

* Entra **x** (el único negativo en Z es −3).  
* Cocientes: fila s₁: 4/1 \= 4, fila y no cuenta (0), fila s₃: 6/3 \= 2\. Sale **s₃**.

## **Expositor 3**

**Tabla 2 (vértice (2, 6), Z \= 36\)**

| Base | X | y | s₁ | s₂ | s₃ | Lado derecho |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| Z | 0 | 0 | 0 | 3/2 | 1 | 36 |
| s₁ | 0 | 0 | 1 | 1/3 | −1/3 | 2 |
| y | 0 | 1 | 0 | 1/2 | 0 | 6 |
| x | 1 | 0 | 0 | −1/3 | 1/3 | 2 |

Ya no hay negativos en la fila de Z: **óptimo alcanzado**.

**Cómo leer la tabla final:**

* x \= 2, y \= 6 (las variables básicas toman el valor del lado derecho; las no básicas valen 0).  
* Z \= 36, igual que en el método gráfico. El simplex recorrió los vértices (0, 0\) → (0, 6\) → (2, 6).  
* s₁ \= 2: sobran 2 horas en el taller 1\. Los talleres 2 y 3 están usados al máximo.  
* Los números de la fila Z bajo las holguras (0, 3/2 y 1\) son los **precios sombra** de cada recurso (se explican en la sección 5).

### **Si las restricciones son ≥ o \=**

En esos casos no alcanza con las holguras para arrancar. Se agregan **variables artificiales** y se usa el **método de la M grande** o el de las **dos fases**. Para el final alcanza con saber para qué sirven: encontrar un primer vértice factible desde donde arrancar el simplex.

### **Minimizar**

Un problema de minimizar Z equivale a maximizar −Z. O bien se aplica el mismo algoritmo con el criterio invertido.

## **5\. Análisis de sensibilidad y dualidad**

### **5.1 Análisis de sensibilidad (o posóptimo)**

Una vez resuelto el problema, pregunta: **¿cuánto puedo cambiar los datos sin que la solución deje de ser buena?** Los datos reales casi nunca son exactos (los precios cambian, aparecen más recursos), así que esto es muy práctico.

* **Cambios en los coeficientes de la función objetivo** (precios, costos): existe un **rango de optimalidad**. Mientras el precio se mantenga dentro del rango, la solución (qué producir y cuánto) **no cambia**, aunque la ganancia total sí. Fuera del rango, cambia el vértice óptimo.  
* **Cambios en los lados derechos** (recursos disponibles): existe un **rango de factibilidad**. Dentro del rango, cada unidad extra de recurso aumenta Z en el **precio sombra**.  
* **Precio sombra** (o valor dual): cuánto aumenta Z por cada unidad extra de un recurso. Si el recurso **sobra** (no está agotado), su precio sombra es 0, porque tener más no sirve.  
* **Costo reducido**: cuánto tendría que mejorar el precio de un producto que hoy **no** se produce para que convenga empezar a producirlo.  
* También se puede estudiar qué pasa al **agregar un producto nuevo** o **una restricción nueva**.

### **5.2 Dualidad**

Todo problema de PL (el **primal**) tiene asociado otro problema, el **dual**. Se pueden ver como dos formas de mirar la misma situación:

* **Primal**: "¿cuánto produzco para ganar lo máximo con mis recursos?"  
* **Dual**: "¿cuánto vale cada recurso para mí?" (si alguien me quisiera comprar los recursos, ¿cuál es el precio mínimo al que le conviene a ella vender?)

**Cómo se arma el dual** (para un primal de maximizar con restricciones ≤):

| Primal (Max) | Dual (Min) |
| :---- | :---- |
| Función objetivo: coeficientes cⱼ | Lados derechos de las restricciones del dual |
| Lados derechos bᵢ | Coeficientes de la función objetivo del dual |
| Restricción i (≤) | Variable dual yᵢ ≥ 0 |
| Variable xⱼ ≥ 0 | Restricción j del dual (≥) |

**Teoremas importantes:**

* **Dualidad débil**: cualquier solución factible del primal (Max) da un valor menor o igual que cualquier solución factible del dual (Min).  
* **Dualidad fuerte**: si ambos tienen solución, los **valores óptimos son iguales** (Z primal \= W dual). Esto sirve para **verificar** que una solución es óptima.  
* **Holgura complementaria**: si un recurso sobra, su precio sombra es 0; si un producto se produce, su restricción dual se cumple con igualdad.  
* Los **precios sombra** son los valores óptimos de las variables del dual.

### **Ejemplo resuelto 1 (continuación): el dual de los muebles**

Primal: Max Z \= 50x \+ 80y sujeto a 2x \+ 4y ≤ 40\.

Dual: Min W \= 40w sujeto a 2w ≥ 50 y 4w ≥ 80, con w ≥ 0\.

* De 2w ≥ 50 sale w ≥ 25, y de 4w ≥ 80 sale w ≥ 20\. Para cumplir ambas, w ≥ 25\. El mínimo es **w \= 25**.  
* W \= 40 × 25 \= **1.000**, igual que Z del primal (dualidad fuerte).  
* Interpretación: cada hora de trabajo vale **\$25**. Si consigo 1 hora más, produzco media silla más (0,5 × \$50 \= \$25).

### **Ejemplo resuelto 2 (continuación): sensibilidad y dual de puertas y ventanas**

De la fila de Z de la tabla final del simplex (columnas s₁, s₂, s₃) salen los precios sombra:

| Recurso | Precio sombra | Interpretación |
| :---- | :---- | :---- |
| Taller 1 | 0 | Sobran 2 horas, tener más no mejora nada |
| Taller 2 | 3/2 \= 1,5 | Cada hora extra suma \$1,5 a Z |
| Taller 3 | 1 | Cada hora extra suma \$1 a Z |

Verificación con el dual: W \= 4·0 \+ 12·1,5 \+ 18·1 \= 18 \+ 18 \= **36**, igual que el óptimo del primal.

## **Expositor 4**

### **Ejemplo del material: panadería (con 3 productos)**

Una panadería hace pan (x₁), tortas (x₂) y galletas (x₃).

* Maximizar Z \= 3x₁ \+ 5x₂ \+ 4x₃  
* 2x₁ \+ 3x₂ \+ x₃ ≤ 100 (harina)  
* x₁ \+ 2x₂ \+ 2x₃ ≤ 80 (azúcar)  
* x₁, x₂, x₃ ≥ 0

**Solución óptima: x₁ \= 40, x₂ \= 0, x₃ \= 20, Z \= 200\.**

* Harina usada: 2·40 \+ 0 \+ 20 \= 100 (se agota). Azúcar usada: 40 \+ 0 \+ 40 \= 80 (se agota).  
* Ganancia: 3·40 \+ 0 \+ 4·20 \= 120 \+ 80 \= 200\.

**Verificación con el dual:**

* Dual: Min W \= 100y₁ \+ 80y₂ sujeto a 2y₁ \+ y₂ ≥ 3, 3y₁ \+ 2y₂ ≥ 5 y y₁ \+ 2y₂ ≥ 4\.  
* Con y₁ \= 2/3 y y₂ \= 5/3 se cumplen las tres restricciones, y W \= 100·(2/3) \+ 80·(5/3) \= 200/3 \+ 400/3 \= **200**. Como coincide con Z, la solución es óptima.

**Sensibilidad:**

* **Harina**: precio sombra 2/3 ≈ \$0,67 por kg extra. Vale mientras la harina esté entre 40 y 160 kg.  
* **Azúcar**: precio sombra 5/3 ≈ \$1,67 por kg extra. Vale mientras el azúcar esté entre 50 y 200 kg.  
* **Tortas**: hoy no se producen. En la restricción dual de x₂ se obtiene 3·(2/3) \+ 2·(5/3) \= 16/3 ≈ \$5,33. Si el precio de las tortas sube de \$5 a **más de \$5,33**, conviene empezar a producirlas. Con \$6, la solución cambia.

  ***Nota:** en el apunte de la cátedra la solución de la panadería figura como x₂ \= 20, x₃ \= 20 con ganancia \$180. Esa solución cumple las restricciones, pero se puede mejorar hasta \$200 (como se vio arriba). Conviene confirmarlo con el profesor o con Excel Solver antes del final.*

## **6\. Aplicaciones en sistemas informáticos**

La PL aparece cada vez que hay **recursos limitados que repartir** entre varias tareas. En informática se usa para tres cosas principales:

* **Asignación de recursos**: repartir CPU, memoria o ancho de banda entre procesos.  
* **Planificación de tareas**: decidir en qué servidor corre cada trabajo para minimizar tiempo o costo.  
* **Optimización de rendimiento**: balancear carga entre servidores, reducir latencia, optimizar el costo de servir contenido.

### **Caso 1: asignación de memoria RAM**

Un servidor tiene 16 GB de RAM. Procesos: A (4 GB, prioridad 10), B (6 GB, prioridad 15\) y C (8 GB, prioridad 12). Se quiere maximizar la prioridad total.

**Modelo:** variables binarias A, B, C (valen 1 si el proceso se ejecuta, 0 si no).

* Maximizar Z \= 10A \+ 15B \+ 12C  
* 4A \+ 6B \+ 8C ≤ 16

**Se evalúan las combinaciones posibles:**

| Procesos que se ejecutan | Memoria usada | Prioridad total |
| :---- | :---- | :---- |
| A \+ B | 10 GB | 25 |
| A \+ C | 12 GB | 22 |
| **B \+ C** | **14 GB** | **27** |
| A \+ B \+ C | 18 GB | No cabe (supera 16 GB) |

**Óptimo: ejecutar B y C, prioridad 27\.**

Importante: como cada proceso se ejecuta entero o no se ejecuta, esto es **programación entera (tipo "mochila")** y no PL común. Si se permitiera ejecutar procesos a medias, la solución sería distinta (A, B y 3/4 de C, con prioridad 34), pero no tiene sentido físico.

### **Caso 2: planificación de tareas en 2 servidores**

Tiempos (en horas): Trabajo 1 tarda 2 en el servidor 1 y 3 en el servidor 2\. Trabajo 2 tarda 4 y 2\. Trabajo 3 tarda 1 y 5\.

**Modelo (problema de asignación):** xᵢⱼ \= 1 si el trabajo i va al servidor j, y 0 si no.

* Minimizar la suma de tiempos: 2x₁₁ \+ 3x₁₂ \+ 4x₂₁ \+ 2x₂₂ \+ 1x₃₁ \+ 5x₃₂  
* Cada trabajo va a exactamente un servidor: x₁₁ \+ x₁₂ \= 1, x₂₁ \+ x₂₂ \= 1, x₃₁ \+ x₃₂ \= 1

**Solución:** Trabajo 1 → servidor 1 (2 h), Trabajo 2 → servidor 2 (2 h), Trabajo 3 → servidor 1 (1 h). **Tiempo total de trabajo \= 5 horas.**

Si en cambio se quiere minimizar el **tiempo hasta que termina todo** (los dos servidores trabajan en paralelo), el servidor 1 trabaja 2 \+ 1 \= 3 horas y el servidor 2 trabaja 2 horas, así que todo termina en **3 horas**. Ese objetivo (minimizar el máximo) se modela con una variable T y restricciones "carga del servidor ≤ T".

### **Caso 3: CDN (red de distribución de contenidos)**

Un CDN tiene 3 centros de datos: A (100 TB, \$0,05/GB), B (200 TB, \$0,03/GB) y C (150 TB, \$0,04/GB). Hay que servir 300 TB al menor costo.

**Modelo:** x\_A, x\_B, x\_C \= TB servidos desde cada centro. Como 1 TB \= 1.000 GB, el costo por TB es \$50 (A), \$30 (B) y \$40 (C).

* Minimizar Z \= 50x\_A \+ 30x\_B \+ 40x\_C  
* x\_A \+ x\_B \+ x\_C \= 300 (demanda)  
* x\_A ≤ 100, x\_B ≤ 200, x\_C ≤ 150 (capacidades)  
* x\_A, x\_B, x\_C ≥ 0

**Solución:** se llena primero el más barato (B, hasta 200 TB) y después el siguiente (C, los 100 TB restantes). A no se usa.

* x\_B \= 200 TB, x\_C \= 100 TB, x\_A \= 0\.  
* Costo \= 200.000 GB × \$0,03 \+ 100.000 GB × \$0,04 \= \$6.000 \+ \$4.000 \= **\$10.000**.

## **7\. Cuadro resumen**

| Tema | Idea en una frase | Cuándo se usa |
| :---- | :---- | :---- |
| Formulación | Pasar el problema a variables, función objetivo y restricciones | Siempre, es el primer paso |
| Método gráfico | Dibujar la región factible y evaluar Z en los vértices | 2 variables |
| Simplex | Saltar de vértice en vértice mejorando Z con tablas | Muchas variables |
| Sensibilidad | Ver cuánto se puede cambiar un dato sin que cambie la solución | Después de resolver |
| Dualidad | Cada problema tiene un gemelo que da el valor de los recursos | Verificar óptimos e interpretar |

## **8\. Preguntas típicas de final**

**¿Qué es una función objetivo?** La expresión que queremos maximizar o minimizar (ganancia, costo, tiempo), escrita con las variables de decisión.

**¿Qué es la región factible?** El conjunto de puntos que cumplen todas las restricciones a la vez.

**¿Por qué alcanza con mirar los vértices?** Porque, si hay óptimo, al menos uno está en un vértice (teorema fundamental de la PL).

**¿Qué casos especiales hay?** Óptimos alternativos, solución no acotada, problema infactible y degeneración.

**¿Qué es una variable de holgura?** La cantidad que sobra de un recurso. Convierte una desigualdad ≤ en igualdad.

**¿Cómo se elige la variable que entra y la que sale en el simplex?** Entra la de coeficiente más negativo en la fila de Z (en maximización). Sale la de menor cociente (lado derecho dividido por el número positivo de la columna que entra).

**¿Cuándo termina el simplex?** Cuando la fila de Z no tiene números negativos.

**¿Qué es el precio sombra?** Cuánto mejora Z por cada unidad extra de un recurso. Vale 0 si el recurso sobra.

**¿Qué dice la dualidad fuerte?** Que los óptimos del primal y del dual son iguales. Sirve para verificar una solución.

**¿Para qué sirve la PL en informática?** Para repartir recursos limitados (CPU, memoria, ancho de banda), planificar trabajos en servidores y optimizar costos y rendimiento.

## **9\. Ejemplos resueltos en clase (para completar)**

*(Espacio para pegar los ejercicios que resolvieron en clase: planteo, resolución y conclusión de cada uno.)*