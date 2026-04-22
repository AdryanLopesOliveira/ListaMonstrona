const prompt = require('prompt-sync')()
let salario = parseFloat(prompt('digite sua salário: '))
let aumento = 1.15
let result = (salario*aumento)

console.log (`você recebeu um aumento de R$${result.toFixed(2)}`)
