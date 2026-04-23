//entrada
let form = document.getElementById('imcForm');
form.addEventListener('submit', function (event) {
event.preventDefault();

let peso = parseFloat(document.getElementById('peso').value);
let altura = parseFloat(document.getElementById('altura').value);

//processamento
let imc = peso / (altura * altura);
let classificacao = '';

if (imc < 18.5) {
        classificacao = 'Abaixo do peso';
} else if (imc >= 18.5 && imc < 25) {
        classificacao = 'Peso normal';
} else if (imc >= 25 && imc < 30) {
        classificacao = 'Sobrepeso';
} else if (imc >= 30 && imc < 35) {
        classificacao = 'Obesidade grau 1';
} else if (imc >= 35 && imc < 40) {
        classificacao = 'Obesidade grau 2';
} else {
        classificacao = 'Obesidade grau 3';
}

//saída
let valorImc = document.getElementById('valorImc');
valorImc.textContent = `Seu IMC é: ${imc.toFixed(2)}`; 
    
let classificacaoImc = document.getElementById('classificacaoImc');
classificacaoImc.textContent = `Classificação: ${classificacao}`;
});