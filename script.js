// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Create confetti animation
    createConfetti();
    
    // Add sparkle effects
    createSparkles();
    
    // Add click interaction for extra celebration
    addClickEffects();
});

// Function to create falling confetti
function createConfetti() {
    const confettiContainer = document.querySelector('.confetti-container');
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#fd79a8', '#ffd700'];
    
    // Create initial confetti burst
    for (let i = 0; i < 50; i++) {
        createConfettiPiece(confettiContainer, colors);
    }
    
    // Continue creating confetti every 300ms
    setInterval(() => {
        createConfettiPiece(confettiContainer, colors);
    }, 300);
}

function createConfettiPiece(container, colors) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    
    // Random position
    confetti.style.left = Math.random() * 100 + '%';
    
    // Random color
    const color = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.background = color;
    
    // Random size
    const size = Math.random() * 8 + 6;
    confetti.style.width = size + 'px';
    confetti.style.height = size + 'px';
    
    // Random animation duration
    const duration = Math.random() * 3 + 3;
    confetti.style.animationDuration = duration + 's';
    
    // Random delay
    confetti.style.animationDelay = Math.random() * 2 + 's';
    
    container.appendChild(confetti);
    
    // Remove confetti after animation
    setTimeout(() => {
        if (confetti.parentNode) {
            confetti.parentNode.removeChild(confetti);
        }
    }, (duration + 2) * 1000);
}

// Function to create sparkle effects
function createSparkles() {
    const container = document.querySelector('.container');
    const sparkleSymbols = ['✨', '⭐', '💫', '🌟'];
    
    setInterval(() => {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.textContent = sparkleSymbols[Math.floor(Math.random() * sparkleSymbols.length)];
        
        // Random position
        sparkle.style.left = Math.random() * 90 + '%';
        sparkle.style.top = Math.random() * 90 + '%';
        
        // Random size
        sparkle.style.fontSize = (Math.random() * 1.5 + 0.5) + 'rem';
        
        container.appendChild(sparkle);
        
        // Remove sparkle after animation
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 2000);
    }, 1000);
}

// Add click effects for interaction
function addClickEffects() {
    const body = document.body;
    
    body.addEventListener('click', function(e) {
        // Create burst of confetti at click position
        createClickBurst(e.clientX, e.clientY);
        
        // Add temporary excitement to title
        const title = document.querySelector('.main-title');
        title.style.animation = 'none';
        title.offsetHeight; // Trigger reflow
        title.style.animation = 'titleBounce 0.5s ease-in-out';
        
        // Add sound effect simulation (visual feedback)
        createSoundWave(e.clientX, e.clientY);
    });
}

function createClickBurst(x, y) {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#ffd700', '#fd79a8'];
    
    for (let i = 0; i < 15; i++) {
        const burst = document.createElement('div');
        burst.style.position = 'fixed';
        burst.style.left = x + 'px';
        burst.style.top = y + 'px';
        burst.style.width = '8px';
        burst.style.height = '8px';
        burst.style.background = colors[Math.floor(Math.random() * colors.length)];
        burst.style.borderRadius = '50%';
        burst.style.pointerEvents = 'none';
        burst.style.zIndex = '20';
        
        const angle = (Math.PI * 2 * i) / 15;
        const distance = Math.random() * 100 + 50;
        const duration = Math.random() * 1 + 0.5;
        
        burst.animate([
            {
                transform: `translate(0, 0) scale(1)`,
                opacity: 1
            },
            {
                transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`,
                opacity: 0
            }
        ], {
            duration: duration * 1000,
            easing: 'ease-out'
        });
        
        document.body.appendChild(burst);
        
        setTimeout(() => {
            if (burst.parentNode) {
                burst.parentNode.removeChild(burst);
            }
        }, duration * 1000);
    }
}

function createSoundWave(x, y) {
    const wave = document.createElement('div');
    wave.style.position = 'fixed';
    wave.style.left = (x - 25) + 'px';
    wave.style.top = (y - 25) + 'px';
    wave.style.width = '50px';
    wave.style.height = '50px';
    wave.style.border = '3px solid rgba(255, 255, 255, 0.8)';
    wave.style.borderRadius = '50%';
    wave.style.pointerEvents = 'none';
    wave.style.zIndex = '19';
    
    wave.animate([
        {
            transform: 'scale(0)',
            opacity: 1
        },
        {
            transform: 'scale(3)',
            opacity: 0
        }
    ], {
        duration: 600,
        easing: 'ease-out'
    });
    
    document.body.appendChild(wave);
    
    setTimeout(() => {
        if (wave.parentNode) {
            wave.parentNode.removeChild(wave);
        }
    }, 600);
}

// Add birthday countdown or celebration messages
function addCelebrationMessages() {
    const messages = [
        "🎉 Eww Nakiya 🎉",
        "🎂 buhahahah 🎂", 
        "🎁 dan wayasai 🎁",
        "✨ You're OLD! ✨"
    ];
    
    let messageIndex = 0;
    
    // Create a message display element
    const messageDisplay = document.createElement('div');
    messageDisplay.style.position = 'fixed';
    messageDisplay.style.bottom = '20px';
    messageDisplay.style.left = '50%';
    messageDisplay.style.transform = 'translateX(-50%)';
    messageDisplay.style.background = 'rgba(0, 0, 0, 0.7)';
    messageDisplay.style.color = 'white';
    messageDisplay.style.padding = '15px 25px';
    messageDisplay.style.borderRadius = '25px';
    messageDisplay.style.fontSize = 'clamp(1rem, 3vw, 1.5rem)';
    messageDisplay.style.textAlign = 'center';
    messageDisplay.style.zIndex = '25';
    messageDisplay.style.opacity = '0';
    messageDisplay.style.transition = 'opacity 0.5s ease';
    
    document.body.appendChild(messageDisplay);
    
    // Show messages periodically
    setInterval(() => {
        messageDisplay.textContent = messages[messageIndex];
        messageDisplay.style.opacity = '1';
        
        setTimeout(() => {
            messageDisplay.style.opacity = '0';
        }, 3000);
        
        messageIndex = (messageIndex + 1) % messages.length;
    }, 3000);
}

// Initialize celebration messages
setTimeout(addCelebrationMessages, 2000);
