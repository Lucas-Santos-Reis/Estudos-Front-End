// QUESTÕES
const questions = [
    {
        enunciado: "Quantos átomos há na molécula de água?",
        alternativas: 
             {
                A: "1 átomo",
                B: "2 átomos",
                C: "3 átomos",
                D: "4 átomos"
            },
        gabarito: "C"
    },
    {
        enunciado: "Quantos átomos há na molécula de ácido sulfúrico?",
        alternativas:
            {
                A: "4 átomos",
                B: "5 átomos",
                C: "6 átomos",
                D: "7 átomos",

            },
        gabarito: "D"
    },
    {
        enunciado: "Quantos átomos há na molécula de gás oxigênio?",
        alternativas: 
            {
                A: "1 átomo",
                B: "2 átomos",
                C: "3 átomos",
                D: "4 átomos"
            }, 
        gabarito: "B"
    }
]

//Exibe as questões
const container = document.getElementById("question");
for (let q = 0; q < questions.length; q++) {

    // Cria a seção da questão
    const divisoria = document.createElement("section");
    divisoria.id = `questao_${q + 1}`;

    // Cria o enunciado
    const pergunta = document.createElement("h2");
    pergunta.textContent = `${q + 1} - ${questions[q].enunciado}`;

    divisoria.appendChild(pergunta);

    // Percorre as alternativas da questão atual
    for (const chave in questions[q].alternativas) {

        // Cria o input
        const input_alternativa = document.createElement("input");
        input_alternativa.type = "radio";
        input_alternativa.name = `options_${q + 1}`;
        input_alternativa.id = `questao_${q + 1}_${chave}`;
        input_alternativa.value = chave;

        // Cria o label
        const label_input_alternativa = document.createElement("label");
        label_input_alternativa.textContent =
            questions[q].alternativas[chave];

        label_input_alternativa.htmlFor = input_alternativa.id;

        // Adiciona os elementos à seção
        divisoria.appendChild(input_alternativa);
        divisoria.appendChild(label_input_alternativa);
        divisoria.appendChild(document.createElement("br"));
    }
    // Adiciona a seção completa ao container
    container.appendChild(divisoria);
}

//Cria o botão resposta
const botao_enviar_resposta = document.createElement("button");
botao_enviar_resposta.type = "button"
botao_enviar_resposta.id = "sent_answer";
botao_enviar_resposta.textContent = "Enviar Respostas";
container.appendChild(botao_enviar_resposta);

//Correção e Resultado
const div_resultados = document.createElement("div")
div_resultados.id = "resultados";
// Adiciona a área de resultados ao container
container.appendChild(div_resultados);
// Evento do botão de respostas
botao_enviar_resposta.addEventListener("click", correcao);
function correcao() {     
    botao_enviar_resposta.disabled = true //desabilita o botão

    // Limpa resultados anteriores
    div_resultados.textContent = "";
    const resultado_por_questao = [];
    let total_acertos = 0;

    // Percorre todas as questões
    for (let i = 1; i < questions.length + 1; i++) {
        let resposta_selecionada = null;
        const p_resultados = document.createElement("p");
        p_resultados.id = `exercicio_${i}`;
        const name = `options_${i}`;
        const alternativas = document.getElementsByName(name);

        // Procura a alternativa selecionada e bloqueia as alternativas
        for (const item of alternativas) {
            item.disabled = true 
            if (item.checked) {
                resposta_selecionada = item.value;
            }}

        // Verifica se a questão foi respondida e corrige
        if (resposta_selecionada === null) {
            resultado_por_questao.push({
                exercicio: i,
                alternativa: null,
                status: "Não respondida"});
        } else if (resposta_selecionada === questions[i - 1].gabarito) {
            resultado_por_questao.push({
                exercicio: i,
                alternativa: resposta_selecionada,
                status: "Correto"
            });
            total_acertos++;
        } else {
            resultado_por_questao.push({
                exercicio: i,
                alternativa: resposta_selecionada,
                status: "Incorreto"
            });
        }

        // Exibe o resultado da questão
        p_resultados.textContent =
            `Exercício ${i}: ${resultado_por_questao[i - 1].status}`;

        div_resultados.appendChild(p_resultados);
    }

    // Exibe a pontuação final
    const pontuacao = document.createElement("h3");
    pontuacao.textContent =
        `Você acertou ${total_acertos} de ${questions.length} questões.`;
    div_resultados.appendChild(pontuacao);
}

//Cria o botão reiniciar
const reiniciar = document.createElement("button");
reiniciar.type = "button"
reiniciar.id = "try_again";
reiniciar.textContent = "Tente Novamente";
const after_questions = document.getElementById("bottom")
after_questions.appendChild(reiniciar);

reiniciar.addEventListener("click", restart)
function restart(){
    console.log("clicado")
    div_resultados.textContent = ""; //apaga o conteúdo da div
    botao_enviar_resposta.disabled = false //habilita o botão

    for (let i = 1; i < questions.length + 1; i++) {
        const name = `options_${i}`;
        const alternativas = document.getElementsByName(name);
        for (const alternativa of alternativas){
            alternativa.disabled = false; //habilita as alternativas
            alternativa.checked = false; //desmarca as alternativas
    }}
}