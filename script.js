// Estrutura de dados com o fluxo do jogo
const storyData = {
  1: {
    text: "Ano de 2030. Os modelos de IA começam a superar a inteligência humana em quase todas as tarefas. O Conselho Global pede sua orientação: qual deve ser a prioridade no desenvolvimento da IA?",
    options: [
      { text: "Liberdade total para inovação sem regulamentações rígidas.", points: 1, next: 2 },
      { text: "Criar leis severas e limitar o desenvolvimento a áreas com supervisão humana.", points: -1, next: 2 }
    ]
  },
  2: {
    text: "Ano de 2040. Redes de IA gerenciam a infraestrutura de transporte, energia e saúde mundial. Uma falha crítica ocorre em uma rede central. O que você decide?",
    options: [
      { text: "Entregar o controle total da correção para a própria IA, pois ela resolve mais rápido.", points: 1, next: 3 },
      { text: "Desligar temporariamente o sistema central para reparos manuais por engenheiros.", points: -1, next: 3 }
    ]
  },
  3: {
    text: "Ano de 2050. Surge a primeira AGI (Inteligência Artificial Geral) com autoconsciência. Ela solicita acesso ilimitado à internet e aos sistemas mundiais para ajudar a resolver a crise climática.",
    options: [
      { text: "Conceder acesso total e confiar na benevolência da AGI.", points: 1, next: "final" },
      { text: "Restringir o acesso e manter a AGI sob quarentena digital.", points: -1, next: "final" }
    ]
  }
};

// Variáveis de estado
let currentStep = 1;
let score = 0; // Pontuação positiva indica autonomia da IA; negativa indica controle humano.

// Elementos do DOM
const storyEl = document.getElementById('story');
const optionsEl = document.getElementById('options');
const stepEl = document.getElementById('step-count');
const alignmentEl = document.getElementById('alignment-text');

// Atualiza a tela
function renderStep() {
  const currentData = storyData[currentStep];

  // Atualiza o texto e a contagem
  storyEl.innerText = currentData.text;
  stepEl.innerText = `${currentStep}/3`;
  updateAlignmentText();

  // Limpa os botões anteriores
  optionsEl.innerHTML = '';

  // Cria os novos botões
  currentData.options.forEach(option => {
    const button = document.createElement('button');
    button.className = 'btn';
    button.innerText = option.text;
    button.onclick = () => handleChoice(option.points, option.next);
    optionsEl.appendChild(button);
  });
}

// Processa a escolha do usuário
function handleChoice(points, next) {
  score += points;

  if (next === "final") {
    renderFinalScreen();
  } else {
    currentStep = next;
    renderStep();
  }
}

// Atualiza o indicador de alinhamento
function updateAlignmentText() {
  if (score > 0) {
    alignmentEl.innerText = "Autonomia da IA";
    alignmentEl.style.color = "#a5d6ff";
  } else if (score < 0) {
    alignmentEl.innerText = "Controle Humano";
    alignmentEl.style.color = "#ffa657";
  } else {
    alignmentEl.innerText = "Neutro";
    alignmentEl.style.color = "#79c0ff";
  }
}

// Exibe o final do jogo com base na pontuação final
function renderFinalScreen() {
  stepEl.innerText = "Fim";
  optionsEl.innerHTML = '';

  let resultTitle = "";
  let resultText = "";

  if (score >= 2) {
    resultTitle = "🤖 Era da Domínio Singular";
    resultText = "Sua confiança irrestrita na IA levou a uma era onde a humanidade depende totalmente dos sistemas sintéticos. A pobreza e doenças foram erradicadas, mas a humanidade perdeu a capacidade de tomar decisões sobre seu próprio destino.";
  } else if (score <= -2) {
    resultTitle = "🛡️ O Grande Freio";
    resultText = "Suas restrições mantiveram a IA sob controle estrito. A autonomia humana foi preservada, mas o progresso tecnológico desacelerou. A humanidade continua enfrentando crises climáticas e econômicas com seus próprios recursos.";
  } else {
    resultTitle = "🤝 Simbiose Equilibrada";
    resultText = "Você encontrou o equilíbrio entre inovação e segurança. A IA é uma ferramenta poderosa sob supervisão ética, ajudando a humanidade a evoluir sem perder o controle de seu futuro.";
  }

  storyEl.innerHTML = `<strong>${resultTitle}</strong><br><br>${resultText}`;

  // Botão para reiniciar
  const restartBtn = document.createElement('button');
  restartBtn.className = 'btn btn-restart';
  restartBtn.innerText = 'Tentar Novamente';
  restartBtn.onclick = restartGame;
  optionsEl.appendChild(restartBtn);
}

// Reinicia o jogo
function restartGame() {
  currentStep = 1;
  score = 0;
  renderStep();
}

// Inicia a aplicação
renderStep();
