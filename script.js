// 1. AQUI É ONDE VOCÊ EDITA AS SUAS PERGUNTAS!
const questions = [
    {
        question: "Qual é a capital do Brasil?",
        options: ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"],
        correct: 2 // Brasília (terceira opção)
    },
    {
        question: "Quantos planetas existem no Sistema Solar?",
        options: ["Sete", "Oito", "Nove", "Dez"],
        correct: 1 // Oito (segunda opção)
    },
    {
        question: "Qual é o maior animal terrestre?",
        options: ["Elefante Africano", "Girafa", "Rinoceronte", "Urso Polar"],
        correct: 0 // Elefante (primeira opção)
    },
     {
        question: "Quem pintou a Mona Lisa?",
        options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
        correct: 2 // Da Vinci (terceira opção)
    }
];

let currentQuestionIndex = 0;
let score = 0;

// Pegando os elementos do HTML
const questionTextElement = document.getElementById('question-text');
const optionButtons = document.querySelectorAll('.option-btn');
const nextButton = document.getElementById('next-btn');
const quizArea = document.getElementById('quiz');
const resultArea = document.getElementById('result');
const scoreCountSpan = document.getElementById('score-count');
const totalCountSpan = document.getElementById('total-count');


// Função para carregar a pergunta na tela
function loadQuestion() {
    resetState(); 
    
    let currentQuestionData = questions[currentQuestionIndex];
    questionTextElement.innerText = (currentQuestionIndex + 1) + ". " + currentQuestionData.question;

    optionButtons.forEach((button, index) => {
        button.innerText = currentQuestionData.options[index];
    });
}

// Limpa cores e habilita botões
function resetState() {
    nextButton.style.display = 'none';
    optionButtons.forEach(button => {
        button.classList.remove('correct', 'incorrect');
        button.disabled = false;
    });
}

// Função principal: Verifica a resposta e muda a cor
function checkAnswer(selectedIndex) {
    let correctIndex = questions[currentQuestionIndex].correct;
    
    // Desabilita todos os botões após o clique
    optionButtons.forEach(btn => btn.disabled = true);

    if (selectedIndex === correctIndex) {
        // Acertou: Adiciona a classe CSS 'correct' (verde)
        optionButtons[selectedIndex].classList.add('correct');
        score++;
    } else {
        // Errou: Adiciona a classe CSS 'incorrect' (vermelho)
        optionButtons[selectedIndex].classList.add('incorrect');
        
        // Mostra a correta em verde
        optionButtons[correctIndex].classList.add('correct');
    }

    // Mostra o botão "Próxima Pergunta"
    nextButton.style.display = 'block';
}

// Função para ir para a próxima pergunta ou finalizar
function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

// Função para mostrar a tela final de resultado
function showResults() {
    quizArea.style.display = 'none'; 
    resultArea.style.display = 'block'; 
    
    scoreCountSpan.innerText = score;
    totalCountSpan.innerText = questions.length;
}

// Função para reiniciar o quiz
function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    quizArea.style.display = 'block';
    resultArea.style.display = 'none';
    loadQuestion();
}

// Inicia o quiz
loadQuestion();