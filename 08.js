const prompt = require('prompt-sync')()
const senha = '1234'
const acesso = prompt('digite sua senha: ')

if(senha === acesso){
    console.log('acesso permitido')
}else{
    console.log('acesso negado')
}
