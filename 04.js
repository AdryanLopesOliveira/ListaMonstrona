const prompt = require('prompt-sync')()
const num = parseInt(prompt('digite um número:'))

if(num % 2 === 0){
    console.log('seu número é par')
}else{
    console.log ('seu número é ímpar')
}

