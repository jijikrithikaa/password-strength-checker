const passwordInput = document.getElementById('password');
const strengthText = document.getElementById('strength-text');
const strengthEmoji = document.getElementById('strength-emoji');
const strengthBar = document.getElementById('strength-bar-fill');
const funMessage = document.getElementById('fun-message');
const copyBtn = document.getElementById('copy-btn');
const strengthGif = document.getElementById('strength-gif');

const hints = {
    length: document.getElementById('hint-length'),
    uppercase: document.getElementById('hint-uppercase'),
    number: document.getElementById('hint-number'),
    symbol: document.getElementById('hint-symbol')
};

passwordInput.addEventListener('input', () => {
    const value = passwordInput.value;
    const strength = getPasswordStrength(value);

    strengthText.textContent = `Strength: ${strength.label}`;
    strengthEmoji.textContent = strength.emoji;
    strengthBar.style.width = strength.width;
    strengthBar.style.background = strength.color;
    funMessage.textContent = strength.message;

    // Update hints
    hints.length.classList.toggle('completed', value.length >= 6);
    hints.uppercase.classList.toggle('completed', /[a-z]/.test(value) && /[A-Z]/.test(value));
    hints.number.classList.toggle('completed', /[0-9]/.test(value));
    hints.symbol.classList.toggle('completed', /[^a-zA-Z0-9]/.test(value));

    // Emoji and GIF animation
    if(strength.label === 'Strong') {
        strengthEmoji.style.transform = 'rotate(360deg)';
        strengthGif.src = 'https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif'; // Party GIF
        launchConfetti();
    } else if(strength.label === 'Medium') {
        strengthEmoji.style.transform = 'rotate(15deg)';
        strengthGif.src = 'https://media.giphy.com/media/l0HlBO7eyXzSZkJri/giphy.gif'; // Cool GIF
    } else {
        strengthEmoji.style.transform = 'rotate(0deg)';
        strengthGif.src = 'https://media.giphy.com/media/l3vR85PnGsBwu1PFK/giphy.gif'; // Funny confused GIF
    }
});

// Copy button
copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(passwordInput.value);
    alert('Password copied to clipboard! 📋');
});

// Theme toggle
const toggle = document.getElementById('theme-toggle');
toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    toggle.textContent = document.body.classList.contains('dark-mode') ? '☀️ Light Mode' : '🌙 Dark Mode';
});

// Share button
document.getElementById('share-btn').addEventListener('click', () => {
    const message = encodeURIComponent("I just created a super strong password! 🔐 Try it yourself! 💪");
    window.open(`https://twitter.com/intent/tweet?text=${message}`, '_blank');
});

// Password strength function
function getPasswordStrength(password) {
    let score = 0;
    if(password.length >= 6) score++;
    if(password.match(/[a-z]/) && password.match(/[A-Z]/)) score++;
    if(password.match(/[0-9]/)) score++;
    if(password.match(/[^a-zA-Z0-9]/)) score++;

    if(score <= 1) {
        return {label: 'Weak', color: 'red', width: '25%', emoji: '😬', message: 'Oops! Try adding numbers & symbols 😅'};
    }
    if(score === 2 || score === 3) {
        return {label: 'Medium', color: 'orange', width: '60%', emoji: '😎', message: 'Nice! But can be stronger 💪'};
    }
    if(score === 4) {
        return {label: 'Strong', color: 'green', width: '100%', emoji: '🔥', message: 'Awesome! Your password is 🔐 super strong! 🎉'};
    }
}

// Confetti
function launchConfetti() {
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });
}
