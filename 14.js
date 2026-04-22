const prompt = require('prompt-sync')()
let numbU = Number(prompt("Digite um número: "))
let result = 1
for (let i = 1; i <= numbU; i++){
    result *= i
    console.log(result)
}

