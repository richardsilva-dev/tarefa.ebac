function calcularIMC() {
  // Pega os valores digitados
  let peso = parseFloat(document.getElementById("peso").value);
  let altura = parseFloat(document.getElementById("altura").value);

  // Verificação de dados válidos
  if (isNaN(peso) || isNaN(altura) || altura <= 0) {
    document.getElementById("resultado").innerText = "Por favor, insira valores válidos.";
    document.getElementById("classificacao").innerText = "";
    return;
  }

  // Fórmula do IMC
  let imc = peso / (altura * altura);

  // Exibe o valor com 2 casas decimais
  document.getElementById("resultado").innerText = "Seu IMC é: " + imc.toFixed(2);

  // Classificação segundo a OMS
  let classificacao = "";
  if (imc < 18.5) {
    classificacao = "Abaixo do peso";
  } else if (imc >= 18.5 && imc < 24.9) {
    classificacao = "Peso normal";
  } else if (imc >= 25 && imc < 29.9) {
    classificacao = "Sobrepeso";
  } else if (imc >= 30 && imc < 34.9) {
    classificacao = "Obesidade grau I";
  } else if (imc >= 35 && imc < 39.9) {
    classificacao = "Obesidade grau II";
  } else {
    classificacao = "Obesidade grau III";
  }

  // Mostra a classificação
  document.getElementById("classificacao").innerText = "Classificação: " + classificacao;
}