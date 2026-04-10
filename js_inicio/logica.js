//declarqar variavel
let idade = 23;
let nome_sobrenome = " Leonardo";
let n1 = 10;
let n2 = 5;

//declarar constantes
const cpf = "123.456.789-10"

//Saida de dados no console
 console.log("Olá, mundo");0
 //alert quebra de linha é \n
 alert("Mensagem 1\n")
 //document quebra de linha é <br>
document.write("Mensagem 2 <br>")
document.write(" Bem Vindo," + nome_sobrenome); 
document.write("<br>Sua idade é: " + idade)
//alterar valor da variavel
idade = 23+1;
document.write("<br>Sua idade é: " + idade);
//tentando alterar o valor da constante
document.write("<br>" + cpf);

//operadores Aritiméticos (Matemático)
// + soma | -subt | * mult | / div | % resto da div
document.write("<br><br> --- Matemática ---")
document.write("<br> 1 + 1 = ");
document.write( 1 + 1);
document.write("<br>Soma: " + (n1 + n2))
document.write("<br>Subtração: " + (n1 - n2))
document.write("<br>Multiplicação: " + (n1 * n2))
document.write("<br>Divisão: " + (n1 / n2))
document.write("<br>Resto da Divisão: " + (n1 % n2))