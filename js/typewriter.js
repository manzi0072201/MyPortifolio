// ===================================
// TYPEWRITER EFFECT
// Live typing animation for hero section
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    initTypewriter();
});

function initTypewriter() {
    const texts = [
        'Software Developer',
        'Backend Specialist',
        'Full-Stack Engineer',
        'Problem Solver',
        'Code Enthusiast'
    ];

    const typewriterElement = document.querySelector('.typewriter');
    const cursorElement = document.querySelector('.cursor');

    if (!typewriterElement) return;

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isPaused = false;

    function type() {
        const currentText = texts[textIndex];

        if (!isDeleting && charIndex <= currentText.length) {
            // Typing
            typewriterElement.textContent = currentText.substring(0, charIndex);
            charIndex++;

            if (charIndex > currentText.length) {
                // Pause at the end
                isPaused = true;
                setTimeout(() => {
                    isPaused = false;
                    isDeleting = true;
                    type();
                }, 2000); // Pause for 2 seconds
                return;
            }

            setTimeout(type, 100); // Typing speed

        } else if (isDeleting && charIndex >= 0) {
            // Deleting
            typewriterElement.textContent = currentText.substring(0, charIndex);
            charIndex--;

            if (charIndex < 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                setTimeout(type, 500); // Pause before typing next text
                return;
            }

            setTimeout(type, 50); // Deleting speed (faster)
        }
    }

    // Start typing after a short delay
    setTimeout(type, 500);

    // Animate name with fade-in and scale
    animateNameTyping();
}

function animateNameTyping() {
    const nameElement = document.getElementById('typed-name');
    if (!nameElement) return;

    const fullName = 'MANZI K. Bonheur';
    nameElement.textContent = '';
    nameElement.style.opacity = '0';

    let charIndex = 0;

    function typeNameChar() {
        if (charIndex < fullName.length) {
            if (charIndex === 0) {
                nameElement.style.opacity = '1';
            }
            nameElement.textContent += fullName[charIndex];
            charIndex++;
            setTimeout(typeNameChar, 80); // Typing speed for name
        }
    }

    // Start typing the name after a brief delay
    setTimeout(typeNameChar, 300);
}

// Blinking cursor animation is handled in CSS
