let display = document.getElementById('res');

function adicionar(valor) {
  display.value += valor;
}

function limpar() {
  display.value = '';
}

function calcular() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = 'Erro';
  }
}