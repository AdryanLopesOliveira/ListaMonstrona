const prompt = require('prompt-sync')()
const nascimento = parseInt(prompt('que ano você nasceu? '))
let idade = (2026-nascimento)
if (idade >= 18)
    {
  
    console.log(`você pode entrar, você é maior de idade.`)
    
}else{console.log(`você NÃO pode entrar, você é menor de idade!`)}