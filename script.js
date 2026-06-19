function atualizarRelogio() {
  var display = document.querySelector(".display"); // seleciona o elemento HTML com a classe "display" e o armazena na variável "display", para que possamos atualizar o conteúdo desse elemento com a hora atual

  var agora = new Date();
  // a variável "agora" é criada para armazenar a data e hora atual usando o construtor Date() do JavaScript. Isso nos permite obter as informações de hora, minuto e segundo para exibir no relógio.

  var hora =
    formatarNumero(agora.getHours()) +
    ":" +
    formatarNumero(agora.getMinutes()) +
    ":" +
    formatarNumero(agora.getSeconds());

  // a variável "hora" é criada para armazenar a hora atual formatada como uma string no formato "HH:MM:SS". A função formatarNumero é chamada para garantir que os números sejam exibidos com dois dígitos, mesmo quando forem menores que 10.

  display.textContent = hora; //está alterando o nome da variável para o valor da hora, ou seja, a variável "display" está recebendo o valor da variável "hora"
}
//a função atualizarRelogio é responsável por obter a hora atual, formatá-la e exibi-la no elemento HTML com a classe "display". Ela utiliza a função formatarNumero para garantir que os números sejam exibidos com dois dígitos, mesmo quando forem menores que 10.
function formatarNumero(numero) {
  if (numero < 10) {
    numero = "0" + numero;
  }
  return numero;
}

//essa função faz com que os números menores que 10 sejam formatados com um zero à esquerda, para que o relógio fique com um formato consistente (por exemplo, "09" em vez de "9").

atualizarRelogio();
setInterval(atualizarRelogio, 1000); //a função setInterval chama a função atualizarRelogio a cada 1000 milissegundos, ou seja, a cada 1 segundo, para atualizar o relógio em tempo real

console.log(hora);