const prompt = require('prompt-sync')()
let ques = Number(prompt("Quantas notas quer inserir? "))
let soma = 0

for (let i = 1; i <= ques; i++) {
    let nota = parseFloat(prompt(`Digite a nota ${i}: `))
    soma += nota 
}
let media = soma / ques
console.log(`A média das ${ques} notas é: ${media.toFixed(2)}`)