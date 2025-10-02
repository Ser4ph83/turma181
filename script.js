// Paradigma =>  um estilo, uma filosofia ou um conjunto de regras que define como um programador estrutura e organiza o seu código para resolver problemas

//algoritimo que gera um número
let numsec = Math.floor(Math.random() * 10) + 1;
console.log(numsec);
let tentativa = 0;

//função que compara os dados obtidos e faz um retorno para o usuario
function jogo() {
    
    let palpite = document.getElementById("palpite").value; 
    tentativa++; 

    if(palpite == numsec) {
        document.getElementById("resposta").innerText = `Acertou Mizeravii com ${tentativa} tentativas`;
        document.getElementById("foto").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMUglkI31HmelQtIeWkdg-JEQ9YFcrGElelg&s";
    } else {
        document.getElementById("resposta").innerText = "ErrouUUU";
    }
}
