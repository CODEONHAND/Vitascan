// VitaScan Results Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initializeAnimations();
    setupEventListeners();
    updateDateTime();
    enhanceAccessibility();
});

// Initialize page animations
function initializeAnimations() {
    // Add fade-in animation to cards
    animateCards();
    
    // Start score animation after a short delay
    setTimeout(animateScore, 800);
}

// Animate cards entrance
function animateCards() {
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease-out';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
            card.classList.add('visible');
        }, index * 150);
    });
}

// Animate the VitaScore counter
function animateScore() {
    const scoreElement = document.getElementById('scoreNumber');
    if (!scoreElement) return;
    
    const targetScore = parseInt(scoreElement.textContent) || 75;
    scoreElement.textContent = '0';
    
    let currentScore = 0;
    const increment = Math.max(1, Math.ceil(targetScore / 50));
    
    const scoreAnimation = setInterval(() => {
        currentScore += increment;
        if (currentScore >= targetScore) {
            currentScore = targetScore;
            clearInterval(scoreAnimation);
        }
        scoreElement.textContent = currentScore;
    }, 40);
}