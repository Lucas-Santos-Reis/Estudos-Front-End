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
//Cria o botão reiniciar
const reiniciar = document.createElement("button");
reiniciar.type = "button"
reiniciar.id = "try_again";
reiniciar.textContent = "Tente Novamente";
const after_questions = document.getElementById("bottom")
after_questions.appendChild(reiniciar);

//Correção e Resultado
const div_resultados = document.createElement("div")
botao_enviar_resposta.addEventListener("click", correcao)
function correcao (){
    div_resultados.textContent = "";
    const resultado_por_questao = [];    
    for (let i = 1; i < (questions.length + 1); i++){
        let resposta_selecionada = null;
        const p_resultados = document.createElement('p')
        p_resultados.id = `exercicio_${i}`
        let name = `options_${i}`;
        let alternativas = document.getElementsByName(name);
        for (const item of alternativas){
            let unmarked = 0;
            for (let cont = 0; cont < alternativas.length ; cont++){
                unmarked = unmarked + 1
                console.log(unmarked)
                if (unmarked === questions.alternativas.length){
                    resultado_por_questao.push({
                    exercicio: i,
                    alternativa: null,
                    status: "Não respondido"});
                    p_resultados.textContent =`Exercício ${i}: ${resultado_por_questao[i-1].status}`;
                    return
                    }
                }
            if (item.checked === true){
                resposta_selecionada = item.value
                    if (resposta_selecionada === questions[i-1].gabarito){
                        //inserir função css acerto
                        resultado_por_questao.push({
                        exercicio: i,
                        alternativa: resposta_selecionada,
                        status: "Correto"});
                        p_resultados.textContent =`Exercício ${i}: ${resultado_por_questao[i-1].status}`;
                    }else{
                        resultado_por_questao.push({
                        exercicio: i,
                        alternativa: resposta_selecionada,
                        status: "Incorreto"});
                        p_resultados.textContent =`Exercício ${i}: ${resultado_por_questao[i-1].status}`;
                    }} 
                
                
                
                div_resultados.appendChild(p_resultados);
                container.appendChild(div_resultados) 
            }
        }
        
        console.log(resultado_por_questao)
} 




/*
const botao_resposta = document.getElementById("sent_answer");
const alternativas = document.getElementsByName("options"); //busca todas as alternativas (selecionadas ou não)
const resultado = document.getElementById("resultado"); //pega o <p> para exibir resposta
const reiniciar = document.getElementById("try_again")

botao_resposta.addEventListener("click", function(){
    let resposta_selecionada = null;
    for (const alternativa of alternativas) {
        if (alternativa.checked) {
            resposta_selecionada = alternativa.value;   
        }} //confere qual alternativa foi selecionada

    if (resposta_selecionada === null) {
        resultado.textContent = "Selecione uma alternativa!";
        return;} //verifica se houve seleção, caso contrário, encerra a função (return)

    verificar_resposta(resposta_selecionada)
    //corrige

    for (const alternativa of alternativas){
        alternativa.disabled = true
    } //desabilita as alternativas

    botao_resposta.disabled = true //desativa o botao
    })

function verificar_resposta(value) {
    if (value === "C"){
        resultado.textContent = "Parabéns, você acertou!";
    } else {
        resultado.textContent = "Infelizmente você errou.";
    }
}

reiniciar.addEventListener("click", function(){
    botao_resposta.disabled = false
    resultado.textContent = ""
    for (const alternativa of alternativas){
        alternativa.disabled = false
        alternativa.checked = false
    }
}) */
