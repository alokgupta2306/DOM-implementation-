// DOM Implementation Assignment JavaScript

// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Get references to DOM elements
    const greetingElement = document.getElementById('greeting');
    const nameInput = document.getElementById('nameInput');
    const greetButton = document.getElementById('greetButton');
    const redBox = document.getElementById('red-box');
    const blueBox = document.getElementById('blue-box');
    const greenBox = document.getElementById('green-box');
    const yellowBox = document.getElementById('yellow-box');
    
    // Function to update greeting message
    function updateGreeting() {
        const userName = nameInput.value.trim();
        if (userName) {
            greetingElement.textContent = `Hello, ${userName}`;
        } else {
            greetingElement.textContent = 'Hello';
        }
    }
    
    // Function to change box background color
    function changeBoxColor(box, colorClass) {
        // Remove all color classes first
        box.classList.remove('red-bg', 'blue-bg', 'green-bg', 'yellow-bg');
        // Add the specific color class
        box.classList.add(colorClass);
    }
    
    // Event listener for greet button
    greetButton.addEventListener('click', updateGreeting);
    
    // Event listener for Enter key in input field
    nameInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            updateGreeting();
        }
    });
    
    // Event listeners for color boxes
    redBox.addEventListener('click', function() {
        changeBoxColor(redBox, 'red-bg');
    });
    
    blueBox.addEventListener('click', function() {
        changeBoxColor(blueBox, 'blue-bg');
    });
    
    greenBox.addEventListener('click', function() {
        changeBoxColor(greenBox, 'green-bg');
    });
    
    yellowBox.addEventListener('click', function() {
        changeBoxColor(yellowBox, 'yellow-bg');
    });
    
    // Optional: Add visual feedback when boxes are clicked
    const allBoxes = document.querySelectorAll('.box');
    allBoxes.forEach(box => {
        box.addEventListener('click', function() {
            // Add a small animation effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
});