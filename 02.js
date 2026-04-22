const prompt = require('prompt-sync')()
const idade = parseFloat(prompt('digite sua idade: '))
let dias = 365.25
let result = parseFloat(idade*dias)

console.log(`sua idade em dias é:${result} `)