
// script.js - lógica do quiz

// Array de perguntas: cada item tem {question, choices:[], correctIndex}

const questions = [
  {
    question: 'Qual é a capital do Brasil?',
    choices: ['Rio de Janeiro', 'Brasília', 'São Paulo', 'Salvador'],
    correctIndex: 1
  },
  {
    question: 'Qual destes é um planeta do sistema solar?',
    choices: ['Lua', 'Plutão (classificação especial)', 'Marte', 'Estrela-do-Mar'],
    correctIndex: 2
  },
  {
    question: 'Quantos continentes existem normalmente reconhecidos?',
    choices: ['5', '6', '7', '8'],
    correctIndex: 2
  },
  {
    question: 'Qual elemento químico tem o símbolo O?',
    choices: ['Ouro', 'Oxigênio', 'Osmio', 'Ônix'],
    correctIndex: 1
  },
  {
    question: 'Quem escreveu "Dom Quixote"?',
    choices: ['Miguel de Cervantes', 'William Shakespeare', 'José Saramago', 'Machado de Assis'],
    correctIndex: 0
  }
];

// Estado do quiz
let currentIndex = 0;
let score = 0;

// Elementos do DOM
const questionEl = document.getElementById('question');
const choicesEl = document.getElementById('choices');
const nextBtn = document.getElementById('nextBtn');
const scoreEl = document.getElementById('score');
const resultSection = document.getElementById('result');
const quizSection = document.getElementById('quiz');
const resultText = document.getElementById('resultText');
const restartBtn = document.getElementById('restartBtn');

// Renderiza a pergunta atual
function renderQuestion(){
  // Limpa escolhas
  choicesEl.innerHTML = '';
  nextBtn.disabled = true; // desabilita Avançar até o usuário responder

  const q = questions[currentIndex];
  questionEl.textContent = q.question;

  q.choices.forEach((choiceText, i) => {
    const btn = document.createElement('button');
    btn.className = 'btn-choice';
    btn.textContent = choiceText;
    btn.dataset.index = i;
    btn.addEventListener('click', onChoiceClicked);
    choicesEl.appendChild(btn);
  });

  // Atualiza placar parcial (ex: Acertos: 0 / 5)
  scoreEl.textContent = `Acertos: ${score} / ${questions.length}`;
}

// Quando o usuário clica numa alternativa
function onChoiceClicked(e){
  const selectedBtn = e.currentTarget;
  const selectedIndex = Number(selectedBtn.dataset.index);

  // Bloqueia todas as alternativas
  const allButtons = Array.from(choicesEl.querySelectorAll('button'));
  allButtons.forEach(b => b.disabled = true);

  // Verifica se correto
  const correctIndex = questions[currentIndex].correctIndex;

  if(selectedIndex === correctIndex){
    selectedBtn.classList.add('correct');
    score += 1;
  } else {
    selectedBtn.classList.add('incorrect');
    // marca também a correta para feedback
    const correctBtn = allButtons.find(b => Number(b.dataset.index) === correctIndex);
    if(correctBtn) correctBtn.classList.add('correct');
  }

  // atualiza placar
  scoreEl.textContent = `Acertos: ${score} / ${questions.length}`;

  // habilita botão próxima
  nextBtn.disabled = false;
}

// Próxima pergunta ou finalizar
function nextQuestion(){
  currentIndex += 1;
  if(currentIndex >= questions.length){
    showResult();
  } else {
    renderQuestion();
    // scroll para topo do quiz (útil em telas pequenas)
    window.scrollTo({top:0,behavior:'smooth'});
  }
}

// Exibe tela final
function showResult(){
  quizSection.classList.add('hidden');
  resultSection.classList.remove('hidden');
  resultText.textContent = `Você acertou ${score} de ${questions.length} perguntas.`;
}

// Reinicia o quiz
function restartQuiz(){
  currentIndex = 0;
  score = 0;
  resultSection.classList.add('hidden');
  quizSection.classList.remove('hidden');
  renderQuestion();
}

// Eventos
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);

// Inicialização
renderQuestion();



