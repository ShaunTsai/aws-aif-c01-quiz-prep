let questions = [];
let currentQuestion = null;
let userAnswers = {};
let aiExplanations = {}; // Cache AI explanations to avoid re-calling API

// Load questions on page load
document.addEventListener('DOMContentLoaded', async () => {
    await loadQuestions();
    renderQuestionList();
    loadFromLocalStorage();
});

async function loadQuestions() {
    try {
        const response = await fetch('/api/questions');
        questions = await response.json();
    } catch (error) {
        console.error('Failed to load questions:', error);
        alert('Failed to load questions. Please refresh the page.');
    }
}

function renderQuestionList() {
    const listContainer = document.getElementById('questionList');
    listContainer.innerHTML = '';
    
    questions.forEach(q => {
        const item = document.createElement('div');
        item.className = 'question-item';
        item.onclick = () => selectQuestion(q.id);
        
        // Add status class
        if (userAnswers[q.id]) {
            const isCorrect = userAnswers[q.id] === q.correct_answer;
            item.classList.add(isCorrect ? 'correct' : 'incorrect');
        }
        
        const typeLabel = q.type === 'multiple' ? 'Multi' : 
                         q.type === 'matching' ? 'Match' : 'Single';
        
        item.innerHTML = `
            <div class="question-item-header">
                <span class="question-number">Q${q.id}</span>
                <span class="question-type">${typeLabel}</span>
            </div>
            <div class="question-preview">${q.question.substring(0, 60)}...</div>
        `;
        
        listContainer.appendChild(item);
    });
    
    updateStats();
}

function selectQuestion(questionId) {
    currentQuestion = questions.find(q => q.id === questionId);
    if (!currentQuestion) return;
    
    // Update active state
    document.querySelectorAll('.question-item').forEach((item, index) => {
        item.classList.remove('active');
        if (questions[index].id === questionId) {
            item.classList.add('active');
        }
    });
    
    renderQuestion();
}

function renderQuestion() {
    const displayContainer = document.getElementById('questionDisplay');
    const optionsContainer = document.getElementById('optionsContainer');
    const explanationContainer = document.getElementById('explanationContainer');
    
    // Hide explanation initially
    explanationContainer.style.display = 'none';
    
    // Display question with explanation button if available
    const hasExplanation = aiExplanations[currentQuestion.id];
    const explanationButton = hasExplanation ? 
        `<button class="show-explanation-btn" onclick="toggleExplanation()">💡 Show AI Explanation</button>` : '';
    
    displayContainer.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center;">
            <h3>Question ${currentQuestion.id}</h3>
            ${explanationButton}
        </div>
        <p style="margin-top: 15px; line-height: 1.6;">${currentQuestion.question}</p>
    `;
    
    // Display options
    optionsContainer.innerHTML = '';
    Object.entries(currentQuestion.options).forEach(([key, value]) => {
        const option = document.createElement('div');
        option.className = 'option';
        option.onclick = () => selectAnswer(key);
        
        // Show previous answer if exists
        if (userAnswers[currentQuestion.id]) {
            if (key === currentQuestion.correct_answer) {
                option.classList.add('correct');
            } else if (key === userAnswers[currentQuestion.id]) {
                option.classList.add('incorrect');
            }
        }
        
        option.innerHTML = `
            <span class="option-label">${key}.</span>
            <span>${value}</span>
        `;
        
        optionsContainer.appendChild(option);
    });
    
    // Show cached explanation if user already answered wrong
    if (hasExplanation && userAnswers[currentQuestion.id] !== currentQuestion.correct_answer) {
        // Don't auto-show, let user click the button
    }
}

async function selectAnswer(answer) {
    if (!currentQuestion) return;
    
    // Store answer
    userAnswers[currentQuestion.id] = answer;
    saveToLocalStorage();
    
    // Check if correct
    const isCorrect = answer === currentQuestion.correct_answer;
    
    // Update UI
    renderQuestionList();
    
    if (!isCorrect) {
        // Check if we already have explanation cached
        if (aiExplanations[currentQuestion.id]) {
            // Use cached explanation
            document.getElementById('explanationContent').textContent = aiExplanations[currentQuestion.id];
            document.getElementById('explanationContainer').style.display = 'block';
            renderQuestion(); // Re-render to show the button
        } else {
            // Show loading
            document.getElementById('loading').style.display = 'block';
            document.getElementById('explanationContainer').style.display = 'none';
            
            // Get AI explanation from API
            try {
                const response = await fetch('/api/explain', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        question_id: currentQuestion.id,
                        user_answer: answer
                    })
                });
                
                const data = await response.json();
                
                // Hide loading
                document.getElementById('loading').style.display = 'none';
                
                if (data.explanation) {
                    // Cache the explanation
                    aiExplanations[currentQuestion.id] = data.explanation;
                    saveToLocalStorage();
                    
                    // Show explanation
                    document.getElementById('explanationContent').textContent = data.explanation;
                    document.getElementById('explanationContainer').style.display = 'block';
                    renderQuestion(); // Re-render to show the button
                } else if (data.error) {
                    alert('Failed to get explanation: ' + data.error);
                }
            } catch (error) {
                document.getElementById('loading').style.display = 'none';
                console.error('Failed to get explanation:', error);
                alert('Failed to get AI explanation. Please try again.');
            }
        }
    } else {
        // Correct answer - just update the display
        renderQuestion();
        document.getElementById('explanationContainer').style.display = 'none';
    }
}

function updateStats() {
    const answered = Object.keys(userAnswers).length;
    const correct = Object.values(userAnswers).filter((answer, index) => {
        const qId = Object.keys(userAnswers)[index];
        const question = questions.find(q => q.id === parseInt(qId));
        return question && answer === question.correct_answer;
    }).length;
    
    const score = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    
    document.getElementById('progress').textContent = `${answered} / ${questions.length}`;
    document.getElementById('score').textContent = `Score: ${score}%`;
}

function toggleExplanation() {
    const explanationContainer = document.getElementById('explanationContainer');
    const explanation = aiExplanations[currentQuestion.id];
    
    if (explanation) {
        if (explanationContainer.style.display === 'none') {
            document.getElementById('explanationContent').textContent = explanation;
            explanationContainer.style.display = 'block';
        } else {
            explanationContainer.style.display = 'none';
        }
    }
}

function saveToLocalStorage() {
    try {
        localStorage.setItem('userAnswers', JSON.stringify(userAnswers));
        localStorage.setItem('aiExplanations', JSON.stringify(aiExplanations));
    } catch (e) {
        console.error('Failed to save to localStorage:', e);
    }
}

function loadFromLocalStorage() {
    try {
        const savedAnswers = localStorage.getItem('userAnswers');
        const savedExplanations = localStorage.getItem('aiExplanations');
        
        if (savedAnswers) {
            userAnswers = JSON.parse(savedAnswers);
        }
        if (savedExplanations) {
            aiExplanations = JSON.parse(savedExplanations);
        }
        
        renderQuestionList();
        updateStats();
    } catch (e) {
        console.error('Failed to load from localStorage:', e);
    }
}
