const quizData = {
    easy: [
        {
            question: "What is a variable in programming?",
            options: ["A loop", "A function", "A container that stores data", "A comment"],
            correct: 2
        },
        {
            question: "What does HTML stand for?",
            options: ["Home Tool Markup Language", "Hyperlink Text Markup Language", "HyperText Markup Language", "High Tech Modern Language"],
            correct: 2
        },
        {
            question: "What is a loop used for in programming?",
            options: ["To comment code", "To repeat code multiple times", "To define functions", "To store data"],
            correct: 1
        },
        {
            question: "What is a strong password?",
            options: ["Your name", "password", "12345", "A combination of letters, numbers, and symbols"],
            correct: 3
        },
        {
            question: "What is JavaScript?",
            options: ["A text editor", "A database", "A programming language for web development", "An operating system"],
            correct: 2
        },
        {
            question: "What is a function in programming?",
            options: ["A data type", "A block of code that performs a specific task", "A variable", "A comment"],
            correct: 1
        },
        {
            question: "What does CSS stand for?",
            options: ["Computer Style Sheets", "Code Style Sheets", "Cascading Style Sheets", "Creative Style System"],
            correct: 2
        },
        {
            question: "What is encryption?",
            options: ["Downloading software", "Deleting data", "Copying files", "Converting data into a secret code"],
            correct: 3
        },
        {
            question: "What is a bug in programming?",
            options: ["An insect", "A feature", "An error or flaw in code", "A variable"],
            correct: 2
        },
        {
            question: "What is a firewall?",
            options: ["A database", "A physical wall", "A programming language", "A security system that controls network traffic"],
            correct: 3
        }
    ],

    medium: [
        {
            question: "What does OOP stand for?",
            options: ["Online Operating Program", "Object-Oriented Programming", "Optimized Output Protocol", "Object Output Process"],
            correct: 1
        },
        {
            question: "What is SQL injection?",
            options: ["A data structure", "A database query", "A cybersecurity attack that manipulates database queries", "A programming language"],
            correct: 2
        },
        {
            question: "What is an API?",
            options: ["A programming language", "Application Programming Interface - allows programs to communicate", "An application", "A database"],
            correct: 1
        },
        {
            question: "What is a cookie in web development?",
            options: ["A programming function", "Small data stored by the browser on the user's device", "A food item", "A database table"],
            correct: 1
        },
        {
            question: "What does HTTPS stand for?",
            options: ["HyperText Transfer Protocol Secure", "High Transfer Text Protocol System", "Hyper Transfer Text Protocol Standard", "Home Text Transfer Protocol Secure"],
            correct: 0
        },
        {
            question: "What is version control?",
            options: ["A programming language", "A system that tracks changes to code over time", "A database system", "An operating system"],
            correct: 1
        },
        {
            question: "What is XSS (Cross-Site Scripting)?",
            options: ["A security vulnerability where malicious scripts are injected", "A programming framework", "A database query", "A design pattern"],
            correct: 0
        },
        {
            question: "What is a database?",
            options: ["An organized collection of data", "A web browser", "A programming language", "An operating system"],
            correct: 0
        },
        {
            question: "What is authentication?",
            options: ["Creating backups", "Encrypting files", "Verifying who a user is", "Deleting data"],
            correct: 2
        },
        {
            question: "What is a framework in programming?",
            options: ["A comment", "A pre-built structure that simplifies development", "A variable", "A bug"],
            correct: 1
        }
    ],

    hard: [
        {
            question: "What is the time complexity of merge sort?",
            options: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"],
            correct: 1
        },
        {
            question: "What is a CSRF (Cross-Site Request Forgery) attack?",
            options: ["A database attack", "A password attack", "An attack that tricks users into executing unwanted actions", "A denial of service attack"],
            correct: 2
        },
        {
            question: "What is polymorphism in Object-Oriented Programming?",
            options: ["A data structure", "A variable scope", "The ability of objects to take multiple forms", "A loop type"],
            correct: 2
        },
        {
            question: "What is Docker?",
            options: ["A programming language", "A containerization platform for applications", "A database system", "A text editor"],
            correct: 1
        },
        {
            question: "What is a zero-day vulnerability?",
            options: ["A firewall rule", "A known security flaw", "A type of encryption", "A security vulnerability that is unknown to the vendor"],
            correct: 3
        },
        {
            question: "What is REST API?",
            options: ["An operating system", "Representational State Transfer - an architectural style for web services", "A database", "A programming language"],
            correct: 1
        },
        {
            question: "What is the difference between authentication and authorization?",
            options: ["Authentication verifies identity; authorization determines permissions", "Authorization verifies identity; authentication determines permissions", "They are the same", "Neither is related to security"],
            correct: 0
        },
        {
            question: "What is a distributed system?",
            options: ["A database", "A programming language", "A single computer", "A system with components on multiple networked computers"],
            correct: 3
        },
        {
            question: "What is penetration testing?",
            options: ["Authorized simulated cyber attacks to test security", "A coding practice", "A database query", "A programming framework"],
            correct: 0
        },
        {
            question: "What is a race condition?",
            options: ["A database error", "A bug where output depends on timing of events", "A type of loop", "A compiler error"],
            correct: 1
        }
    ]
};

// Quiz State
let currentLevel = '';
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;

// DOM Elements
const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultsScreen = document.getElementById('resultsScreen');
const levelButtons = document.querySelectorAll('.level-btn');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const questionNumber = document.getElementById('questionNumber');
const currentScore = document.getElementById('currentScore');
const progressFill = document.getElementById('progressFill');
const nextBtn = document.getElementById('nextBtn');
const finalScore = document.getElementById('finalScore');
const correctAnswers = document.getElementById('correctAnswers');
const incorrectAnswers = document.getElementById('incorrectAnswers');
const difficultyLevel = document.getElementById('difficultyLevel');
const percentage = document.getElementById('percentage');
const resultMessage = document.getElementById('resultMessage');
const resultIcon = document.getElementById('resultIcon');
const retryBtn = document.getElementById('retryBtn');
const homeBtn = document.getElementById('homeBtn');

function initQuiz(level) {
    currentLevel = level;
    currentQuestions = [...quizData[level]];
    currentQuestionIndex = 0;
    score = 0;
    selectedAnswer = null;
    
    shuffleArray(currentQuestions);
    
    showScreen('quiz');
    loadQuestion();
}

// Shuffle array function
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function loadQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    selectedAnswer = null;
    
    questionText.textContent = question.question;
    
    questionNumber.textContent = `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;
    progressFill.style.width = `${((currentQuestionIndex + 1) / currentQuestions.length) * 100}%`;
    
    currentScore.textContent = `Score: ${score}`;
    
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionBtn = document.createElement('button');
        optionBtn.className = 'option';
        optionBtn.textContent = option;
        optionBtn.addEventListener('click', () => selectAnswer(index));
        optionsContainer.appendChild(optionBtn);
    });
    
    // Hide next button
    nextBtn.classList.add('hidden');
}

// Select Answer
function selectAnswer(index) {
    if (selectedAnswer !== null) return;
    
    selectedAnswer = index;
    const question = currentQuestions[currentQuestionIndex];
    const optionButtons = document.querySelectorAll('.option');
    
    optionButtons.forEach(btn => {
        btn.classList.add('disabled');
        btn.style.pointerEvents = 'none';
    });
    
    optionButtons[index].classList.add('selected');
    
    if (index === question.correct) {
        optionButtons[index].classList.add('correct');
        score++;
        currentScore.textContent = `Score: ${score}`;
    } else {
        optionButtons[index].classList.add('incorrect');
        optionButtons[question.correct].classList.add('correct');
    }
    
    nextBtn.classList.remove('hidden');
}

// Next Question
function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < currentQuestions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    showScreen('results');
    
    const totalQuestions = currentQuestions.length;
    const correct = score;
    const incorrect = totalQuestions - correct;
    const percent = Math.round((correct / totalQuestions) * 100);
    
    finalScore.textContent = correct;
    correctAnswers.textContent = correct;
    incorrectAnswers.textContent = incorrect;
    difficultyLevel.textContent = currentLevel.charAt(0).toUpperCase() + currentLevel.slice(1);
    percentage.textContent = `${percent}%`;
    
    if (percent >= 90) {
        resultIcon.textContent = 'Wow !';
        resultMessage.textContent = 'Outstanding! You\'re a quiz master!';
    } else if (percent >= 70) {
        resultIcon.textContent = '☺';
        resultMessage.textContent = 'Great job! Well done!';
    } else if (percent >= 50) {
        resultIcon.textContent = ':)';
        resultMessage.textContent = 'Good effort! Keep practicing!';
    } else {
        resultIcon.textContent = ':(';
        resultMessage.textContent = 'Keep learning! You can do better!';
    }
}

function showScreen(screen) {
    startScreen.classList.add('hidden');
    quizScreen.classList.add('hidden');
    resultsScreen.classList.add('hidden');
    
    if (screen === 'start') {
        startScreen.classList.remove('hidden');
    } else if (screen === 'quiz') {
        quizScreen.classList.remove('hidden');
    } else if (screen === 'results') {
        resultsScreen.classList.remove('hidden');
    }
}

// Event Listeners
levelButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const level = btn.getAttribute('data-level');
        initQuiz(level);
    });
});

nextBtn.addEventListener('click', nextQuestion);

retryBtn.addEventListener('click', () => {
    initQuiz(currentLevel);
});

homeBtn.addEventListener('click', () => {
    showScreen('start');
});