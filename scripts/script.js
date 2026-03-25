const botao = document.getElementById("botaoTema");
const corpoPagina = document.body;
const caixa = document.getElementById("caixa");
const titulo = document.getElementById("titulo");
const texto = document.getElementById("texto");

let modoEscuroAtivo = false;
botao.addEventListener("click", () => {
    if(modoEscuroAtivo === false){
        corpoPagina.style.backgroundColor = "#1E1E1E";
        corpoPagina.style.color = "#FFFFFF"

        caixa.style.backgroundColor = "#333333";
        caixa.style.border = "1px solid #ffffff";
        caixa.style.borderRadius = "10px";

        botao.style.backgroundColor = "#FFFFFF";
        botao.style.color = "#000000";
        botao.style.border = "none";

        titulo.style.color = "#de54f0ff";
        texto.style.color ="#af0098dd";

        botao.innerText = "Ativar modo claro";

        modoEscuroAtivo = true;
    }
    else{
        corpoPagina.style.backgroundColor = "#FFFFFF";
        corpoPagina.style.color = "#000000";

        caixa.style.backgroundColor = "#F4F4F4"
        caixa.style.border = "1px solid #ccccc"
        caixa.style.borderRadius = "10px";

        botao.style.backgroundColor = "#000000";
        botao.style.color = "#ff00eaff";
        botao.style.border = "none";

        titulo.style.color = "#222222";
        texto.style.color = "#333333";

        botao.innerText = "ativar modo escuro";

        modoEscuroAtivo = false;
    }
})
