const pila = [];
const max = 5;
const contenedor = document.getElementById('pila');
const mensaje = document.getElementById('mensaje');

function render() {
  contenedor.innerHTML = '';
  pila.forEach((valor, i) => {
    const div = document.createElement('div');
    div.className = 'element' + (i === pila.length - 1 ? ' top' : '');
    div.textContent = valor;
    contenedor.appendChild(div);
  });
}

function push() {
  mensaje.textContent = '';
  const valor = document.getElementById('valor').value.trim();
  if (!valor) return mensaje.textContent = 'Ingresa un numero.';
  if (pila.length >= max) return mensaje.textContent = 'Error de desbordamiento.';
  pila.push(valor);
  document.getElementById('valor').value = '';
  render();
}

function pop() {
  mensaje.textContent = '';
  if (pila.length === 0) return mensaje.textContent = 'Error de subdesbordamiento.';
  pila.pop();
  render();
}

function verTope() {
  mensaje.textContent = '';
  mensaje.textContent = 'El tope es: ' + pila[pila.length - 1];
}

render();

