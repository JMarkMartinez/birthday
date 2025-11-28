const monthInput = document.getElementById('month');
const dayInput = document.getElementById('day');
const yearInput = document.getElementById('year');
const unlockBtn = document.getElementById('unlockBtn');

// Auto-focus on first input
monthInput.focus();

// Auto-advance to next input
monthInput.addEventListener('input', function() {
    if (this.value.length >= 2) {
        dayInput.focus();
    }
});

dayInput.addEventListener('input', function() {
    if (this.value.length >= 2) {
        yearInput.focus();
    }
});

// Prevent typing more than max digits
monthInput.addEventListener('input', function() {
    if (this.value.length > 2) {
        this.value = this.value.slice(0, 2);
    }
});

dayInput.addEventListener('input', function() {
    if (this.value.length > 2) {
        this.value = this.value.slice(0, 2);
    }
});

yearInput.addEventListener('input', function() {
    if (this.value.length > 4) {
        this.value = this.value.slice(0, 4);
    }
});

// Handle unlock button click
unlockBtn.addEventListener('click', function() {
    const month = monthInput.value;
    const day = dayInput.value;
    const year = yearInput.value;

    // Basic validation
    if (!month || !day) {
        alert('Please enter at least your birth month and day!');
        return;
    }

    if (parseInt(month) < 1 || parseInt(month) > 12) {
        alert('Please enter a valid month (1-12)!');
        return;
    }

    if (parseInt(day) < 1 || parseInt(day) > 31) {
        alert('Please enter a valid day (1-31)!');
        return;
    }

    // Fade out and redirect to cake page
    document.body.classList.add('fade-out');
    setTimeout(() => {
        window.location.href = 'bday.html';
    }, 600);
});

// Allow Enter key to submit
yearInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        unlockBtn.click();
    }
});

dayInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        unlockBtn.click();
    }
});

monthInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        unlockBtn.click();
    }
});