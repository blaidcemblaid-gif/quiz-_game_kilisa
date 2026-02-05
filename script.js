let candidatoId = localStorage.getItem("candidato_id");
let nivel = parseInt(localStorage.getItem("nivel")) || 1;
let vidas = parseInt(localStorage.getItem("vidas")) || 3;

const perguntaEl = document.getElementById("pergunta");
const opcoesEl = document.getElementById("opcoes");
const infoEl = document.getElementById("info");

const perguntas = {
    1: [
        { pergunta:"HTML é o quê?", opcoes:["Linguagem de marcação","Banco de dados","Sistema"], correta:0 },
        { pergunta:"Qual tag define parágrafo?", opcoes:["<p>","<div>","<h1>"], correta:0 },
        { pergunta:"HTML é usado para?", opcoes:["Estilizar","Estruturar","Programar"], correta:1 }
    ],
    2: [
        { pergunta:"CSS serve para?", opcoes:["Estilização","Estrutura","Programação"], correta:0 },
        { pergunta:"Propriedade que muda cor?", opcoes:["color","font","background"], correta:0 },
        { pergunta:"Qual seletor seleciona ID?", opcoes:[".","#","*"], correta:1 }
    ],
    3: [
        { pergunta:"JS é usado para?", opcoes:["Estilo","Interatividade","Banco de dados"], correta:1 },
        { pergunta:"Função alert?", opcoes:["alert()","console.log()","prompt()"], correta:0 },
        { pergunta:"Variável em JS?", opcoes:["var","int","let"], correta:2 }
    ]
};

let perguntaAtual = 0;

function carregarPergunta() {
    const q = perguntas[nivel][perguntaAtual];
    perguntaEl.textContent = q.pergunta;
    opcoesEl.innerHTML = "";
    q.opcoes.forEach((op,i)=>{
        const btn = document.createElement("button");
        btn.textContent = op;
        btn.onclick = ()=>verificarResposta(i);
        opcoesEl.appendChild(btn);
    });
    infoEl.textContent = `Nível: ${nivel} | Vidas: ${vidas}`;
}

function verificarResposta(resposta){
    const q = perguntas[nivel][perguntaAtual];
    if(resposta===q.correta){
        proximoNivel();
    } else {
        vidas--;
        atualizarProgresso();
        if(vidas<=0){
            alert("Perdeu todas as chances! Reiniciando...");
            nivel=1; vidas=3; atualizarProgresso(); perguntaAtual=0;
        }
        carregarPergunta();
    }
}

function proximoNivel(){
    perguntaAtual++;
    if(perguntaAtual>=perguntas[nivel].length){
        if(nivel<3){
            nivel++; perguntaAtual=0;
            atualizarProgresso();
        } else {
            finalizarQuiz();
            return;
        }
    }
    carregarPergunta();
}

function atualizarProgresso(){
    fetch("atualizar.php",{
        method:"POST",
        headers:{"Content-Type":"application/x-www-form-urlencoded"},
        body:`id=${candidatoId}&nivel=${nivel}&vidas=${vidas}`
    });
    localStorage.setItem("nivel",nivel);
    localStorage.setItem("vidas",vidas);
}

function finalizarQuiz(){
    fetch("finalizar.php",{
        method:"POST",
        headers:{"Content-Type":"application/x-www-form-urlencoded"},
        body:`id=${candidatoId}`
    }).then(()=>{
        const nome = localStorage.getItem("nome_jogador");
        const mensagem = `Olá! Meu nome é ${nome}. Concluí o Quiz Kilisa e recebi 50% de desconto na inscrição.`;
        const whatsappURL = `https://wa.me/258868537645?text=${encodeURIComponent(mensagem)}`;

        document.body.innerHTML = `
            <div class="card center">
                <h2>🎉 Parabéns, ${nome}!</h2>
                <p>Você concluiu todos os níveis.</p>
                <p>Ganhou <strong>50% de desconto</strong> na inscrição.</p>
                <a href="${whatsappURL}" target="_blank" class="btn">Enviar mensagem no WhatsApp</a>
            </div>
        `;
    });
}

carregarPergunta();
