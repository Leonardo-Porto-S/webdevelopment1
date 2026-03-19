// tipos primitivos
var boolean = false; 
console.log(`A variavel ${boolean} tem o tipo ${typeof(boolean)}`);

var number = 1;
console.log(`A variavel ${number} tem o tipo ${typeof(number)}`);

// usando variavel global 
var nome = 'Leo';
function nomeDaFuncao() {
    var sobrenome = 'Porto'
    console.log(sobrenome);
}

console.log(nome);
nomeDaFuncao();

// comparação 
var comparacao = "0" == 0;
console.log(comparacao);

var comparacaoIndentica = '0' === 0; 
console.log(comparacaoIndentica);

// operadores aritimeticos
var mult = 5 * 56;
console.log(mult);

var divi = 100 / 25;
console.log(divi);

// operadores relacionais 
// >, <, ==, !=, <=, >=
// maior ou igual
var maiorOuIgual = 5 >= 6
console.log(maiorOuIgual);

var diferente = 4 != 8;
console.log(diferente);

// operadores logicos 
// && (e), || (ou), ! (not)
var e = true && true;
console.log(e);

var ou = true || false;
console.log(ou)

varnot = !true;
console.log(not);