
class Nodo {
  constructor(valor) {
    this.valor = valor;
    this.izq = null;
    this.der = null;
  }
}

let raiz = null;

function insertar() {
  const val = document.getElementById("valor").value;
  if (val === "") return;

  raiz = insertarNodo(raiz, parseInt(val));
  document.getElementById("valor").value = "";
  render();
}

function insertarNodo(nodo, valor) {
  if (nodo === null) return new Nodo(valor);

  if (valor < nodo.valor)
    nodo.izq = insertarNodo(nodo.izq, valor);
  else if (valor > nodo.valor)
    nodo.der = insertarNodo(nodo.der, valor);

  return nodo;
}

function limpiar() {
  raiz = null;
  render();
}

// ====== DIBUJAR EL ÁRBOL POR NIVELES ======
function render() {
  const divArbol = document.getElementById("arbol");
  const divProp = document.getElementById("propiedades");

  divArbol.innerHTML = "";
  divProp.innerHTML = "";

  if (!raiz) {
    divArbol.innerHTML = "<h3>Arbol vacio</h3>";
    return;
  }

  mostrarNiveles();

  mostrarPropiedades();
}

function mostrarNiveles() {
  const contenedor = document.getElementById("arbol");
  contenedor.innerHTML = "";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", "100%");
  svg.setAttribute("height", "400");
  svg.style.overflow = "visible";
  svg.setAttribute("viewBox", "0 0 900 400");


  contenedor.appendChild(svg);

  let posiciones = [];
  calcularPosiciones(raiz, 0, 400, 50, posiciones);

  // Dibujar líneas
  posiciones.forEach(n => {
    if (n.padreX !== null) {
      const linea = document.createElementNS("http://www.w3.org/2000/svg", "line");
      linea.setAttribute("x1", n.padreX);
      linea.setAttribute("y1", n.padreY);
      linea.setAttribute("x2", n.x);
      linea.setAttribute("y2", n.y);
      linea.setAttribute("stroke", "#1565c0");
      linea.setAttribute("stroke-width", "2");
      svg.appendChild(linea);
    }
  });

  // Dibujar nodos
  posiciones.forEach(n => {
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", n.x);
    circle.setAttribute("cy", n.y);
    circle.setAttribute("r", "20");
    circle.setAttribute("fill", "#fff");
    circle.setAttribute("stroke", "#1565c0");
    circle.setAttribute("stroke-width", "3");

    svg.appendChild(circle);

    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("x", n.x);
    text.setAttribute("y", n.y + 5);
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("font-size", "16");
    text.setAttribute("fill", "#0d47a1");
    text.textContent = n.valor;

    svg.appendChild(text);
  });
}

function calcularPosiciones(nodo, x, width, y, arr, padreX = null, padreY = null) {
  if (!nodo) return;

  const posX = x + width / 2;
  const posY = y;

  arr.push({
    valor: nodo.valor,
    x: posX,
    y: posY,
    padreX,
    padreY
  });

  calcularPosiciones(nodo.izq, x, width / 2, y + 80, arr, posX, posY);
  calcularPosiciones(nodo.der, x + width / 2, width / 2, y + 80, arr, posX, posY);
}


  const contenedor = document.getElementById("arbol");
  contenedor.innerHTML = "";

  niveles.forEach(nivel => {
    const fila = document.createElement("div");
    fila.className = "nivel";

    nivel.forEach(nodo => {
      const div = document.createElement("div");
      div.className = "nodo";
      div.textContent = nodo.valor;
      fila.appendChild(div);
    });

    contenedor.appendChild(fila);
  });


// ===== PROPIEDADES =====
function altura(nodo) {
  if (!nodo) return -1;
  return 1 + Math.max(altura(nodo.izq), altura(nodo.der));
}

function hojas(nodo, arr = []) {
  if (!nodo) return arr;

  if (!nodo.izq && !nodo.der) arr.push(nodo.valor);

  hojas(nodo.izq, arr);
  hojas(nodo.der, arr);

  return arr;
}

function grado(nodo) {
  if (!nodo) return 0;
  let g = 0;
  if (nodo.izq) g++;
  if (nodo.der) g++;
  return g;
}

function gradoMaximo(nodo) {
  if (!nodo) return 0;

  let max = grado(nodo);

  const izq = gradoMaximo(nodo.izq);
  const der = gradoMaximo(nodo.der);

  return Math.max(max, izq, der);
}


function nivelMaximo() {
  return altura(raiz); // ya devuelve la altura (nivel max)
}


// RECORRIDOS
function inorden(nodo, arr = []) {
  if (!nodo) return arr;
  inorden(nodo.izq, arr);
  arr.push(nodo.valor);
  inorden(nodo.der, arr);
  return arr;
}

function preorden(nodo, arr = []) {
  if (!nodo) return arr;
  arr.push(nodo.valor);
  preorden(nodo.izq, arr);
  preorden(nodo.der, arr);
  return arr;
}

function postorden(nodo, arr = []) {
  if (!nodo) return arr;
  postorden(nodo.izq, arr);
  postorden(nodo.der, arr);
  arr.push(nodo.valor);
  return arr;
}

function mostrarPropiedades() {
  const div = document.getElementById("propiedades");
  div.innerHTML = `
    <p><strong>Raiz:</strong> ${raiz.valor}</p>
    
    <p><strong>Altura:</strong> ${nivelMaximo() + 1}</p>

    <p><strong>Hojas:</strong> ${hojas(raiz).join(", ")}</p>

    <p><strong>Nivel:</strong> ${nivelMaximo()}</p>

    <p><strong>Grado:</strong> ${gradoMaximo(raiz)}</p>

    <p><strong>Recorrido Inorden (debe ser ordenado):</strong><br>${inorden(raiz).join(", ")}</p>

    <p><strong>Recorrido Preorden:</strong><br>${preorden(raiz).join(", ")}</p>

    <p><strong>Recorrido Postorden:</strong><br>${postorden(raiz).join(", ")}</p>
  `;
}

