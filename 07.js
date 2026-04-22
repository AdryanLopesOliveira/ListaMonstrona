const prompt = require('prompt-sync')()
const idade = parseInt(prompt('digite sua idade: '))
const estudante = prompt('você é estudante?')
 if (estudante == "sim" || idade >= 60){
    console.log ('você possui um desconto! ')
 }else{
    console.log ('você não possui um desconto.')
 }