// Conversor.js
const readline = require('readline');

// ---------------- FUNCIONES ----------------

/**
 * Retorna la prioridad de un operador.
 * Mayor número indica mayor prioridad.
 * @param {string} op El operador (+, -, *, /, ^).
 * @returns {number} La prioridad del operador.
 */
function prioridad(op) {
  switch (op) {
    case '+':
    case '-': return 1;
    case '*':
    case '/': return 2;
    case '^': return 3;
    default: return 0;
  }
}

/**
 * Convierte una expresión infija a postfija (Notación Polaca Inversa).
 * Utiliza el algoritmo Shunting-yard.
 * @param {string} exp La expresión infija.
 * @returns {string} La expresión postfija.
 */
function infijaAPostfija(exp) {
  let resultado = "";
  const pila = [];

  for (let i = 0; i < exp.length; i++) {
    const c = exp[i];

    // 1. Si es operando (letra o número), se añade al resultado
    if (/[A-Za-z0-9]/.test(c)) {
      resultado += c;
    } 
    // 2. Si es paréntesis de apertura, se añade a la pila
    else if (c === '(') {
      pila.push(c);
    } 
    // 3. Si es paréntesis de cierre
    else if (c === ')') {
      // Saca operadores y los añade al resultado hasta encontrar '('
      while (pila.length && pila[pila.length - 1] !== '(') {
        resultado += pila.pop();
      }
      pila.pop(); // Quita el '(' de la pila
    } 
    // 4. Si es un operador
    else { 
      // Saca operadores de la pila y los añade al resultado mientras:
      // - La pila no esté vacía
      // - El elemento en la cima sea un operador con mayor o igual prioridad
      while (
        pila.length &&
        prioridad(c) <= prioridad(pila[pila.length - 1])
      ) {
        resultado += pila.pop();
      }
      pila.push(c); // Añade el operador actual a la pila
    }
  }

  // 5. Saca los operadores restantes de la pila y los añade al resultado
  while (pila.length) {
    resultado += pila.pop();
  }

  return resultado;
}

/**
 * Convierte una expresión infija a prefija (Notación Polaca).
 * Utiliza la inversión de la expresión y la conversión a postfija.
 * @param {string} exp La expresión infija.
 * @returns {string} La expresión prefija.
 */
function infijaAPrefija(exp) {
  // 1. Invertir la expresión e intercambiar paréntesis
  let invertida = "";
  for (let i = exp.length - 1; i >= 0; i--) {
    let c = exp[i];
    if (c === '(') c = ')';
    else if (c === ')') c = '(';
    invertida += c;
  }

  // 2. Aplicar la lógica de infija a postfija a la expresión invertida
  const postfijaDeInvertida = infijaAPostfija(invertida);

  // 3. Invertir el resultado para obtener la expresión prefija
  return postfijaDeInvertida.split("").reverse().join("");
}

// ---------------- PROGRAMA PRINCIPAL ----------------

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("\n==============================================");
console.log("=== 🚀 Conversor de Notación de Expresiones 🚀 ===");
console.log("==============================================");
console.log("✅ Convierte una expresión infija a postfija y prefija.");
console.log("💡 Sugerencia: Usa solo letras/números (operandos) y +, -, *, /, ^, ( ) (operadores).\n");


rl.question("👉 Escribe la expresión infija a convertir (Ej: A+(B*C)): ", (exp) => {
  // Elimina espacios en blanco para asegurar una conversión limpia
  const expresionLimpia = exp.replace(/\s/g, ''); 

  try {
    const postfija = infijaAPostfija(expresionLimpia);
    const prefija = infijaAPrefija(expresionLimpia);

    console.log("\n------------------ RESULTADOS ------------------");
    console.log("  🔸 Expresión Infija (Original):  \x1b[33m%s\x1b[0m", expresionLimpia); // Color amarillo
    console.log("  🔸 Expresión Postfija (RPN):    \x1b[32m%s\x1b[0m", postfija);        // Color verde
    console.log("  🔸 Expresión Prefija (Polaca):  \x1b[36m%s\x1b[0m", prefija);         // Color cian
    console.log("------------------------------------------------\n");

  } catch (error) {
    console.error("\n❌ ¡Ocurrió un error durante la conversión! Asegúrate de que la expresión esté bien formada.");
    console.error("Detalles del error: ", error.message);
  } finally {
    rl.close();
  }
});

