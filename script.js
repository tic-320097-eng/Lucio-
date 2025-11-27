class Nodo {
  constructor(valor) {
    this.valor = valor;
    this.izq = null;
    this.der = null;
  }
}

let raiz = null;
const divArbol = document.getElementById("arbol");
const divProp = document.getElementById("propiedades");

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

function render() {
  divArbol.innerHTML = "";
  divProp.innerHTML = "";

  if (!raiz) {
    divArbol.innerHTML = "<h3>Árbol vacío</h3>";
    return;
  }

  mostrarArbol(raiz, divArbol);

  mostrarPropiedades();
}

function mostrarArbol(nodo, contenedor) {
  if (!nodo) return;

  let div = document.createElement("div");
  div.className = "nodo";
  div.textContent = nodo.valor;
  contenedor.appendChild(div);

  if (nodo.izq) mostrarArbol(nodo.izq, contenedor);
  if (nodo.der) mostrarArbol(nodo.der, contenedor);
}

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

function obtenerGrados(nodo, arr = []) {
  if (!nodo) return arr;

  arr.push(`Nodo ${nodo.valor}: grado ${grado(nodo)}`);

  obtenerGrados(nodo.izq, arr);
  obtenerGrados(nodo.der, arr);

  return arr;
}

function niveles(nodo, nivel = 0, arr = []) {
  if (!nodo) return arr;
  arr.push(`Nodo ${nodo.valor}: nivel ${nivel}`);

  niveles(nodo.izq, nivel + 1, arr);
  niveles(nodo.der, nivel + 1, arr);

  return arr;
}

function mostrarPropiedades() {
  divProp.innerHTML = `
    <p><strong>Raíz:</strong> ${raiz.valor}</p>
    <p><strong>Altura:</strong> ${altura(raiz)}</p>
    <p><strong>Hojas:</strong> ${hojas(raiz).join(", ")}</p>
    <p><strong>Niveles:</strong><br>${niveles(raiz).join("<br>")}</p>
    <p><strong>Grados:</strong><br>${obtenerGrados(raiz).join("<br>")}</p>
  `;
}
