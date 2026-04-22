const prompt = require('prompt-sync')()
let soma = 0
let numb = Number(prompt("Digite um número: "))
while(numb !== 0){
    soma += numb
    numb = Number(prompt("Digite o próximo (ou 0 para parar): "))
} console.log(`${soma}`)
