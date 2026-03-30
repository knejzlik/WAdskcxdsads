// Correct answers for the quiz
const correctAnswers = {
    q1: 'b',  // Praha
    q2: 'c'   // 7 kontinentů
};

function submitQuestion(questionNum) {
    const questionName = 'q' + questionNum;
    const correctAnswer = correctAnswers[questionName];
    const page = document.getElementById('page' + questionNum);
    const options = page.querySelectorAll('.answer-option');
    const selectedOption = page.querySelector('input[name="' + questionName + '"]:checked');
    
    // Disable all inputs on this page
    const inputs = page.querySelectorAll('input[type="radio"]');
    inputs.forEach(function(input) {
        input.disabled = true;
    });
    
    // Disable the submit button
    const submitBtn = page.querySelector('.submit-btn');
    submitBtn.disabled = true;
    
    // Highlight correct and incorrect answers
    options.forEach(function(option) {
        const input = option.querySelector('input');
        if (input.value === correctAnswer) {
            option.classList.add('correct');
        } else if (selectedOption && input.value === selectedOption.value && input.value !== correctAnswer) {
            option.classList.add('incorrect');
        }
    });
}
