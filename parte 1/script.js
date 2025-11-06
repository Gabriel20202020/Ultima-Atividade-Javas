let mudou = false
function mudarcor(){
    if(mudou === false){
        document.body.style.backgroundColor = "Black"
        mudou = true //Agora mudou a  cor
    }
else{
    document.body.style.backgroundColor = "White"
    mudou = false //agora mudou a cor
}
}

