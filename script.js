function verificarAposentadoria() {
  const idade = Number(document.getElementById("idade").value);
  const tempo = Number(document.getElementById("contribuicao").value);
  const resultado = document.getElementById("resAposentadoria");

  if (idade >= 65 || tempo >= 30) {
    resultado.innerText = "Você pode se aposentar.";
    resultado.style.color = "green";
  } else {
    resultado.innerText = "Você ainda não pode se aposentar.";
    resultado.style.color = "red";
  }
}

function calcularIMC() {
  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value);
  const campoResultado = document.getElementById("resIMC");

  if (peso > 0 && altura > 0) {
    const imc = peso / (altura * altura);
    let classificacao = "";
    if (imc < 18.5) {
      classificacao = "Abaixo do peso";
    } else if (imc >= 18.5 && imc <= 24.9) {
      classificacao = "Peso normal";
    } else if (imc >= 25 && imc <= 29.9) {
      classificacao = "Sobrepeso";
    } else if (imc >= 30 && imc <= 34.9) {
      classificacao = "Obesidade grau I";
    } else if (imc >= 35 && imc <= 39.9) {
      classificacao = "Obesidade grau II";
    } else {
      classificacao = "Obesidade grau III (mórbida)";
    }

    campoResultado.innerHTML = `Seu IMC é <strong>${imc.toFixed(2)}</strong>. <br> Classificação: <strong>${classificacao}</strong>`;
  } else {
    campoResultado.innerText =
      "Por favor, insira valores válidos para peso e altura.";
  }
}
