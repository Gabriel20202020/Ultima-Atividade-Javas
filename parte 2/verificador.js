//verificador de senha



let mensagem = document.getElementById("mensagem")

function compararSenha(){
let senha1 = document.getElementById("senha1").value
let senha2 = document.getElementById("senha2").value
    if(senha1 == "" || senha2 === ""){
        mensagem.innerText = "Tu é burro é? Coloque a senha doido"
        mensagem.style.color = "red"
    }
    else if(senha1 === senha2){
        mensagem.innerText = "Ufaaa você não é burro"
        mensagem.style.color = "Verde"
    }
    else{
        mensagem.innerText = "Você conseguiu ter a capacidade de errar um bag facíl desse"
        mensagem.style.color = "orange"
    }
}
