const passwordDisplay = document.getElementById('passwordDisplay');
const copyBtn = document.getElementById('copyBtn');
const copyMsg = document.getElementById('copyMsg');
const lengthSlider = document.getElementById('lengthSlider');
const lengthVal = document.getElementById('lengthVal');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateBtn = document.getElementById('generateBtn');
const strengthText = document.getElementById('strengthText');

const CHAR_SETS = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()-_=+[]{}|;:,.<>?'
};

// Cryptographically secure random integer generator
function getSecureRandomInt(max) {
    const array = new Uint32Array(1);
    window.crypto.getRandomValues(array);
    return array[0] % max;
}

// Fisher-Yates shuffle using secure random numbers
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = getSecureRandomInt(i + 1);
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function generatePassword() {
    const length = parseInt(lengthSlider.value, 10);
    let allowedChars = '';
    let guaranteedChars = [];

    if (uppercaseEl.checked) {
        allowedChars += CHAR_SETS.uppercase;
        guaranteedChars.push(CHAR_SETS.uppercase[getSecureRandomInt(CHAR_SETS.uppercase.length)]);
    }
    if (lowercaseEl.checked) {
        allowedChars += CHAR_SETS.lowercase;
        guaranteedChars.push(CHAR_SETS.lowercase[getSecureRandomInt(CHAR_SETS.lowercase.length)]);
    }
    if (numbersEl.checked) {
        allowedChars += CHAR_SETS.numbers;
        guaranteedChars.push(CHAR_SETS.numbers[getSecureRandomInt(CHAR_SETS.numbers.length)]);
    }
    if (symbolsEl.checked) {
        allowedChars += CHAR_SETS.symbols;
        guaranteedChars.push(CHAR_SETS.symbols[getSecureRandomInt(CHAR_SETS.symbols.length)]);
    }

    if (allowedChars === '') {
        alert('Please select at least one character type!');
        return;
    }

    let passwordChars = [...guaranteedChars];
    for (let i = guaranteedChars.length; i < length; i++) {
        passwordChars.push(allowedChars[getSecureRandomInt(allowedChars.length)]);
    }

    const finalPassword = shuffleArray(passwordChars).join('');
    passwordDisplay.value = finalPassword;
    updateStrength(length, guaranteedChars.length);
}

function updateStrength(length, typesCount) {
    if (length >= 14 && typesCount >= 3) {
        strengthText.textContent = 'Very Strong';
        strengthText.style.color = '#4ade80';
    } else if (length >= 10 && typesCount >= 2) {
        strengthText.textContent = 'Medium';
        strengthText.style.color = '#facc15';
    } else {
        strengthText.textContent = 'Weak';
        strengthText.style.color = '#f87171';
    }
}

lengthSlider.addEventListener('input', () => {
    lengthVal.textContent = lengthSlider.value;
    generatePassword();
});

[uppercaseEl, lowercaseEl, numbersEl, symbolsEl].forEach(el => {
    el.addEventListener('change', generatePassword);
});

generateBtn.addEventListener('click', generatePassword);

copyBtn.addEventListener('click', () => {
    if (!passwordDisplay.value) return;
    navigator.clipboard.writeText(passwordDisplay.value).then(() => {
        copyMsg.classList.add('show');
        setTimeout(() => copyMsg.classList.remove('show'), 2000);
    });
});

// Generate an initial password on page load
generatePassword();
