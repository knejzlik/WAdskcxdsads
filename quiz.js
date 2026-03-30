// Questions array with 10 questions, each with one correct answer
const questions = [
    {
        id: 1,
        question: "Jaké je hlavní město České republiky?",
        answers: [
            { value: 'a', text: 'Brno' },
            { value: 'b', text: 'Praha' },
            { value: 'c', text: 'Ostrava' },
            { value: 'd', text: 'Plzeň' }
        ],
        correct: 'b'
    },
    {
        id: 2,
        question: "Kolik kontinentů je na Zemi?",
        answers: [
            { value: 'a', text: '5' },
            { value: 'b', text: '6' },
            { value: 'c', text: '7' },
            { value: 'd', text: '8' }
        ],
        correct: 'c'
    },
    {
        id: 3,
        question: "Jaký je největší oceán na světě?",
        answers: [
            { value: 'a', text: 'Atlantský' },
            { value: 'b', text: 'Indický' },
            { value: 'c', text: 'Tichý' },
            { value: 'd', text: 'Severní ledový' }
        ],
        correct: 'c'
    },
    {
        id: 4,
        question: "Kdo napsal hru Romeo a Julie?",
        answers: [
            { value: 'a', text: 'Charles Dickens' },
            { value: 'b', text: 'William Shakespeare' },
            { value: 'c', text: 'Jane Austen' },
            { value: 'd', text: 'Mark Twain' }
        ],
        correct: 'b'
    },
    {
        id: 5,
        question: "Jaký chemický prvek má značku O?",
        answers: [
            { value: 'a', text: 'Zlato' },
            { value: 'b', text: 'Stříbro' },
            { value: 'c', text: 'Kyslík' },
            { value: 'd', text: 'Uhlík' }
        ],
        correct: 'c'
    },
    {
        id: 6,
        question: "V kterém roce začala první světová válka?",
        answers: [
            { value: 'a', text: '1914' },
            { value: 'b', text: '1918' },
            { value: 'c', text: '1939' },
            { value: 'd', text: '1945' }
        ],
        correct: 'a'
    },
    {
        id: 7,
        question: "Jaká je nejvyšší hora světa?",
        answers: [
            { value: 'a', text: 'K2' },
            { value: 'b', text: 'Mount Everest' },
            { value: 'c', text: 'Kilimandžáro' },
            { value: 'd', text: 'Alpy' }
        ],
        correct: 'b'
    },
    {
        id: 8,
        question: "Kolik nohou má pavouk?",
        answers: [
            { value: 'a', text: '6' },
            { value: 'b', text: '8' },
            { value: 'c', text: '10' },
            { value: 'd', text: '12' }
        ],
        correct: 'b'
    },
    {
        id: 9,
        question: "Jaká planeta je známá jako Rudá planeta?",
        answers: [
            { value: 'a', text: 'Venuše' },
            { value: 'b', text: 'Jupiter' },
            { value: 'c', text: 'Mars' },
            { value: 'd', text: 'Saturn' }
        ],
        correct: 'c'
    },
    {
        id: 10,
        question: "Kdo namaloval Monu Lisu?",
        answers: [
            { value: 'a', text: 'Vincent van Gogh' },
            { value: 'b', text: 'Pablo Picasso' },
            { value: 'c', text: 'Leonardo da Vinci' },
            { value: 'd', text: 'Michelangelo' }
        ],
        correct: 'c'
    }
];

let currentQuestionIndex = 0;
let quizSubmitted = false;
let userAnswers = {};

// Initialize the quiz
function initQuiz() {
    renderQuestion(currentQuestionIndex);
    updateNavigation();
}

// Render the current question
function renderQuestion(index) {
    const quizContent = document.getElementById('quiz-content');
    const question = questions[index];
    
    let html = '<h2>Otázka ' + (index + 1) + ': ' + question.question + '</h2>';
    html += '<div class="answers">';
    
    question.answers.forEach(function(answer) {
        const isChecked = userAnswers[question.id] === answer.value ? 'checked' : '';
        const isDisabled = quizSubmitted ? 'disabled' : '';
        html += '<label class="answer-option" id="q' + question.id + '-' + answer.value + '">';
        html += '<input type="radio" name="q' + question.id + '" value="' + answer.value + '" ' + isChecked + ' ' + isDisabled + ' onchange="saveAnswer(' + question.id + ', \'' + answer.value + '\')">';
        html += '<span>' + answer.text + '</span>';
        html += '</label>';
    });
    
    html += '</div>';
    quizContent.innerHTML = html;
    
    // If quiz is submitted, show correct/incorrect answers
    if (quizSubmitted) {
        highlightAnswers(question);
    }
}

// Save user's answer
function saveAnswer(questionId, answerValue) {
    if (!quizSubmitted) {
        userAnswers[questionId] = answerValue;
        sessionStorage.setItem('userAnswers', JSON.stringify(userAnswers));
    }
}

// Navigate to previous question
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        renderQuestion(currentQuestionIndex);
        updateNavigation();
    }
}

// Navigate to next question
function nextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        renderQuestion(currentQuestionIndex);
        updateNavigation();
    }
}

// Update navigation buttons state
function updateNavigation() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const counter = document.getElementById('question-counter');
    
    prevBtn.disabled = currentQuestionIndex === 0;
    nextBtn.disabled = currentQuestionIndex === questions.length - 1;
    counter.textContent = (currentQuestionIndex + 1) + ' / ' + questions.length;
}

// Evaluate the quiz
function evaluateQuiz() {
    quizSubmitted = true;
    
    // Calculate score
    let score = 0;
    questions.forEach(function(question) {
        if (userAnswers[question.id] === question.correct) {
            score++;
        }
    });
    
    // Store results in session storage
    const results = {
        score: score,
        total: questions.length,
        userAnswers: userAnswers,
        timestamp: new Date().toISOString()
    };
    sessionStorage.setItem('quizResults', JSON.stringify(results));
    
    // Highlight all answers
    renderQuestion(currentQuestionIndex);
    
    // Disable navigation and evaluate button
    document.getElementById('prev-btn').disabled = true;
    document.getElementById('next-btn').disabled = true;
    document.getElementById('evaluate-btn').disabled = true;
    
    // Show result
    const resultDiv = document.getElementById('result');
    resultDiv.textContent = 'Výsledek: ' + score + ' / ' + questions.length;
    if (score >= questions.length / 2) {
        resultDiv.className = 'result success';
    } else {
        resultDiv.className = 'result error';
    }
}

// Highlight correct and incorrect answers
function highlightAnswers(question) {
    const correctAnswer = question.correct;
    const userAnswer = userAnswers[question.id];
    
    // Highlight correct answer
    const correctOption = document.getElementById('q' + question.id + '-' + correctAnswer);
    if (correctOption) {
        correctOption.classList.add('correct');
    }
    
    // Highlight incorrect answer if user selected wrong answer
    if (userAnswer && userAnswer !== correctAnswer) {
        const incorrectOption = document.getElementById('q' + question.id + '-' + userAnswer);
        if (incorrectOption) {
            incorrectOption.classList.add('incorrect');
        }
    }
}

// Load saved answers from session storage on page load
window.onload = function() {
    const savedAnswers = sessionStorage.getItem('userAnswers');
    if (savedAnswers) {
        userAnswers = JSON.parse(savedAnswers);
    }
    
    const savedResults = sessionStorage.getItem('quizResults');
    if (savedResults) {
        const results = JSON.parse(savedResults);
        quizSubmitted = true;
        userAnswers = results.userAnswers;
        
        // Show result immediately
        const resultDiv = document.getElementById('result');
        resultDiv.textContent = 'Výsledek: ' + results.score + ' / ' + results.total;
        if (results.score >= results.total / 2) {
            resultDiv.className = 'result success';
        } else {
            resultDiv.className = 'result error';
        }
        
        // Disable buttons
        document.getElementById('evaluate-btn').disabled = true;
    }
    
    initQuiz();
};
