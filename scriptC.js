const cola = [];
const max = 5; // tamaño máximo
const contenedor = document.getElementById('cola');
const mensaje = document.getElementById('mensaje');

function render() {
  contenedor.innerHTML = '';
  cola.forEach((valor, i) => {
    const div = document.createElement('div');
    div.className = 'element' + (i === 0 ? ' front' : '');
    div.textContent = valor;
    contenedor.appendChild(div);
  });
}

function enqueue() {
  mensaje.textContent = '';
  const valor = document.getElementById('valor').value.trim();
  if (!valor) return mensaje.textContent = 'Ingresa un valor.';
  if (cola.length >= max) return mensaje.textContent = 'Error: Desbordamiento.';
  cola.push(valor);
  document.getElementById('valor').value = '';
  render();
}

function dequeue() {
  mensaje.textContent = '';
  if (cola.length === 0) return mensaje.textContent = 'Error: Subdesbordamiento.';
  cola.shift(); // elimina el primero en entrar
  render();
}

function verFrente() {
  mensaje.textContent = '';
  if (cola.length === 0) return mensaje.textContent = 'La cola está vacía.';
  mensaje.textContent = 'Frente: ' + cola[0];
}

function verFinal() {
  mensaje.textContent = '';
  if (cola.length === 0) return mensaje.textContent = 'La cola está vacía.';
  mensaje.textContent = 'Final: ' + cola[cola.length - 1];
}

render();
