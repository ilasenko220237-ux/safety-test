const questions = [
    {
        question: "Какое максимальное время непрерывной работы за компьютером рекомендуется без перерыва?",
        answers: ["2 часа", "1 час", "30 минут", "4 часа"],
        correct: 1
    },
    {
        question: "Что нужно сделать в первую очередь при обнаружении запаха гари или дыма в помещении?",
        answers: ["Открыть окна для проветривания", "Сообщить руководителю и покинуть помещение", "Продолжить работу", "Поискать источник запаха"],
        correct: 1
    },
    {
        question: "Как правильно организовать освещение рабочего места?",
        answers: ["Использовать только искусственное освещение", "Естественный свет должен падать слева", "Естественный свет должен падать справа", "Освещение не имеет значения"],
        correct: 1
    },
    {
        question: "Какое расстояние должно быть между глазами и монитором?",
        answers: ["20-30 см", "50-70 см", "80-100 см", "10-15 см"],
        correct: 1
    },
    {
        question: "Что запрещено делать на рабочем месте с электрооборудованием?",
        answers: ["Пить чай или кофе", "Работать с поврежденными розетками и проводами", "Использовать ноутбук", "Делать перерывы"],
        correct: 1
    },
    {
        question: "Как часто рекомендуется делать перерывы при работе за компьютером?",
        answers: ["Каждые 2 часа на 30 минут", "Каждые 45-60 минут на 10-15 минут", "Только во время обеда", "Перерывы не нужны"],
        correct: 1
    },
    {
        question: "Что нужно сделать перед началом работы за компьютером?",
        answers: ["Сразу начать работать", "Проверить исправность оборудования и организовать рабочее место", "Выпить кофе", "Проверить социальные сети"],
        correct: 1
    },
    {
        question: "Какая температура воздуха оптимальна для работы в офисе?",
        answers: ["15-18°C", "22-24°C", "28-30°C", "Температура не важна"],
        correct: 1
    },
    {
        question: "Что делать при возгорании электрооборудования?",
        answers: ["Тушить водой", "Отключить питание и использовать углекислотный огнетушитель", "Открыть окна", "Залить песком"],
        correct: 1
    },
    {
        question: "Как правильно сидеть за рабочим столом?",
        answers: ["Спина должна быть прямая, ноги на полу под углом 90°", "Можно сидеть как угодно", "Ноги должны быть скрещены", "Спина должна быть расслаблена и согнута"],
        correct: 0
    }
];

let currentQuestion = 0;
let userAnswers = new Array(questions.length).fill(null);
let score = 0;

function initQuiz() {
    const container = document.getElementById('quizContainer');
    container.innerHTML = '';
    
    questions.forEach((q, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question-container';
        questionDiv.id = `question${index}`;
        
        let answersHtml = '';
        q.answers.forEach((answer, ansIndex) => {
            answersHtml += `
                <div class="answer-option" onclick="selectAnswer(${index}, ${ansIndex})" id="q${index}a${ansIndex}">
                    ${answer}
                </div>
            `;
        });
        
        questionDiv.innerHTML = `
            <div class="question-number">Вопрос ${index + 1} из ${questions.length}</div>
            <div class="question-text">${q.question}</div>
            <div class="answers">
                ${answersHtml}
            </div>
        `;
        
        container.appendChild(questionDiv);
    });
    
    showQuestion(0);
    updateProgressBar();
}

function showQuestion(index) {
    document.querySelectorAll('.question-container').forEach(q => q.classList.remove('active'));
    document.getElementById(`question${index}`).classList.add('active');
    
    if (userAnswers[index] !== null) {
        document.querySelectorAll(`#question${index} .answer-option`).forEach((opt, i) => {
            if (i === userAnswers[index]) {
                opt.classList.add('selected');
            }
        });
        document.getElementById('btnNext').disabled = false;
    } else {
        document.getElementById('btnNext').disabled = true;
    }
    
    document.getElementById('btnPrev').style.visibility = index === 0 ? 'hidden' : 'visible';
    document.getElementById('btnNext').textContent = index === questions.length - 1 ? 'Завершить тест' : 'Далее →';
    
    updateProgressBar();
}

function selectAnswer(questionIndex, answerIndex) {
    document.querySelectorAll(`#question${questionIndex} .answer-option`).forEach(opt => {
        opt.classList.remove('selected');
    });
    
    document.getElementById(`q${questionIndex}a${answerIndex}`).classList.add('selected');
    userAnswers[questionIndex] = answerIndex;
    document.getElementById('btnNext').disabled = false;
}

function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion(currentQuestion);
    } else {
        showResults();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion(currentQuestion);
    }
}

function updateProgressBar() {
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
}

function showResults() {
    score = 0;
    questions.forEach((q, index) => {
        if (userAnswers[index] === q.correct) score++;
    });
    
    const percentage = Math.round((score / questions.length) * 100);
    
    document.getElementById('quizContainer').style.display = 'none';
    document.getElementById('navigationButtons').style.display = 'none';
    document.querySelector('.progress-bar').style.display = 'none';
    
    const resultContainer = document.getElementById('resultContainer');
    resultContainer.classList.add('active');
    
    document.getElementById('scoreCircle').textContent = percentage + '%';
    
    let message = '', color = '';
    if (percentage >= 90) { message = '🏆 Отлично! Вы отлично знаете технику безопасности!'; color = '#4caf50'; } 
    else if (percentage >= 70) { message = '👍 Хорошо! Вы хорошо разбираетесь в теме.'; color = '#8bc34a'; } 
    else if (percentage >= 50) { message = '⚠️ Удовлетворительно. Стоит повторить материал.'; color = '#ff9800'; } 
    else { message = '❌ Нужно серьезно изучить технику безопасности!'; color = '#f44336'; }
    
    document.getElementById('resultMessage').textContent = message;
    document.getElementById('resultMessage').style.color = color;
    document.getElementById('scoreCircle').style.background = color;
    
    document.getElementById('resultDetails').innerHTML = `
        Правильных ответов: ${score} из ${questions.length}<br>
        Процент правильных ответов: ${percentage}%
    `;
}

function restartTest() {
    currentQuestion = 0;
    userAnswers = new Array(questions.length).fill(null);
    score = 0;
    
    document.getElementById('quizContainer').style.display = 'block';
    document.getElementById('navigationButtons').style.display = 'flex';
    document.querySelector('.progress-bar').style.display = 'block';
    document.getElementById('resultContainer').classList.remove('active');
    
    initQuiz();
}

document.addEventListener('DOMContentLoaded', initQuiz);