//inicio

let mensagem = document.getElementById ("mensagem")

function calcularNumeros(){
    let valor1 = Number(document.getElementById ("valor1").value)
    let valor2 = Number(document.getElementById ("valor2").value)

    mensagem.innerText = `A sua resposta é ${valor1 + valor2}`

   
}
function calcularNumeros(){
    let valor1 = Number(document.getElementById ("valor1").value)
    let valor2 = Number(document.getElementById ("valor2").value)

     mensagem.innerText = `A sua resposta é ${valor1 - valor2}`
}
function calcularNumeros(){
    let valor1 = Number(document.getElementById ("valor1").value)
    let valor2 = Number(document.getElementById ("valor2").value)

     mensagem.innerText = `A sua resposta é ${valor1 * valor2}`
}
function calcularNumeros(){
    let valor1 = Number(document.getElementById ("valor1").value)
    let valor2 = Number(document.getElementById ("valor2").value)

     mensagem.innerText = `A sua resposta é ${valor1 / valor2}`
}


