class InteractiveAI {
    constructor() {
        this.leftPupil = document.querySelector('.left-eye .pupil');
        this.rightPupil = document.querySelector('.right-eye .pupil');
        this.leftBlink = document.querySelector('.left-blink');
        this.rightBlink = document.querySelector('.right-blink');
        this.expressionIndicator = document.getElementById('expression');
        this.statusText = document.getElementById('status');
        this.aiHead = document.querySelector('.ai-head');
        
        this.mouseX = 0;
        this.mouseY = 0;
        this.blinkInterval = null;
        this.expressionState = 'neutral';
        
        this.init();
    }
    
    init() {
        document.addEventListener('mousemove', (e) => this.trackMouse(e));
        this.aiHead.addEventListener('click', () => this.onHeadClick());
        this.aiHead.addEventListener('mouseenter', () => this.onMouseEnter());
        this.aiHead.addEventListener('mouseleave', () => this.onMouseLeave());
        
        this.startRandomBlinks();
        this.startRandomExpressions();
    }
    
    trackMouse(event) {
        this.mouseX = event.clientX;
        this.mouseY = event.clientY;
        this.updatePupilPosition();
    }
    
    updatePupilPosition() {
        const eyes = [
            { pupil: this.leftPupil, eyeElement: document.querySelector('.left-eye') },
            { pupil: this.rightPupil, eyeElement: document.querySelector('.right-eye') }
        ];
        
        eyes.forEach(({ pupil, eyeElement }) => {
            const eyeRect = eyeElement.getBoundingClientRect();
            const eyeCenterX = eyeRect.left + eyeRect.width / 2;
            const eyeCenterY = eyeRect.top + eyeRect.height / 2;
            
            const angle = Math.atan2(this.mouseY - eyeCenterY, this.mouseX - eyeCenterX);
            const distance = 22; // Maximum distance pupil can move
            
            const pupilX = Math.cos(angle) * distance;
            const pupilY = Math.sin(angle) * distance;
            
            pupil.style.transform = `translate(calc(-50% + ${pupilX}px), calc(-50% + ${pupilY}px))`;
        });
    }
    
    blink() {
        this.leftBlink.classList.add('blinking');
        this.rightBlink.classList.add('blinking');
        
        setTimeout(() => {
            this.leftBlink.classList.remove('blinking');
            this.rightBlink.classList.remove('blinking');
        }, 300);
    }
    
    startRandomBlinks() {
        const randomBlink = () => {
            const delay = Math.random() * 4000 + 3000; // 3-7 seconds
            this.blinkInterval = setTimeout(() => {
                this.blink();
                randomBlink();
            }, delay);
        };
        randomBlink();
    }
    
    startRandomExpressions() {
        const expressions = ['watching', 'curious', 'happy', 'thinking', 'focused', 'dreaming'];
        const updateExpression = () => {
            const randomExpression = expressions[Math.floor(Math.random() * expressions.length)];
            this.setExpression(randomExpression);
            
            const delay = Math.random() * 3000 + 2000;
            setTimeout(updateExpression, delay);
        };
        updateExpression();
    }
    
    setExpression(expression) {
        this.expressionState = expression;
        const messages = {
            'watching': '👀 Watching...',
            'curious': '🤔 Curious...',
            'happy': '😊 Happy!',
            'thinking': '💭 Thinking...',
            'focused': '🎯 Focused!',
            'dreaming': '✨ Dreaming...'
        };
        
        this.expressionIndicator.textContent = messages[expression];
        this.expressionIndicator.style.animation = 'none';
        setTimeout(() => {
            this.expressionIndicator.style.animation = 'expressionPulse 2s ease-in-out infinite';
        }, 10);
    }
    
    onHeadClick() {
        this.blink();
        
        const reactions = ['Whoa!', 'Hey! 👋', 'Woah! 😲', 'Cool! ⭐', 'Awesome! 🚀', 'Fun! 🎉'];
        this.statusText.textContent = reactions[Math.floor(Math.random() * reactions.length)];
        
        this.aiHead.style.animation = 'none';
        this.aiHead.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            this.aiHead.style.animation = 'headGlow 3s ease-in-out infinite, headBounce 0.6s ease-in-out';
            this.aiHead.style.transform = 'scale(1)';
        }, 100);
        
        // Return to normal message after 2 seconds
        setTimeout(() => {
            this.statusText.textContent = 'Move your mouse • Click me • Watch me blink';
        }, 2000);
    }
    
    onMouseEnter() {
        this.statusText.textContent = '👀 I see you!';
        this.setExpression('curious');
    }
    
    onMouseLeave() {
        this.statusText.textContent = 'Come back! 👋';
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new InteractiveAI();
});
