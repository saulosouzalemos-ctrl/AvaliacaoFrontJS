function exercicio5 () {
    const milhas = Number(prompt("Digite a distância em milhas: "))
    const quilometros = (milhas*1.60934)
    alert("As milhas em km é:"+ quilometros)
}
     const buttonexercicio5 = document.getElementById("exercício5")
 buttonexercicio5.addEventListener('click', () => {exercicio5() } )

function exercicio7 () {

    const distancia = Number(prompt("Digite a distância em quilometros:"))
    const metros = distancia*1000
    const centimetros = metros*100
    alert("A distância em metros é:"+ metros + "\n A distância em centímetros é:" + centimetros)
}
const buttonexercicio7 = document.getElementById("exercício7")
 buttonexercicio7.addEventListener('click', () => {exercicio7 () } )
 
 function exercicio12 () {

     const numero = Number(prompt("Digite um numero:"))
     if (numero > 0) {
         alert("O numero é positivo")
        } else if (numero < 0) {
            alert("O numero é negativo")
        } else {
            alert("O numero é zero")
        }
    }
    const buttonexercicio12 = document.getElementById("exercício7")
 buttonexercicio12.addEventListener('click', () => {exercicio12 () } )

 