// Function to switch between forms (DOM Manipulation & Events)
function showForm(formType) {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const tabs = document.querySelectorAll('.tab');

    if (formType === 'login') {
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
        tabs[0].classList.add('active');
        tabs[1].classList.remove('active');
    } else {
        loginForm.classList.remove('active');
        registerForm.classList.add('active');
        tabs[0].classList.remove('active');
        tabs[1].classList.add('active');
    }
}

// Function to toggle password visibility (DOM & Events)
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const icon = input.nextElementSibling; // The eye icon
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Validation functions (Regex)
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Simple email regex
    return regex.test(email);
}

function validatePassword(password) {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/; // 8+ chars, upper, lower, number, special
    return regex.test(password);
}

function validateUsername(username) {
    return username.length >= 3; // Simple: at least 3 chars
}

// Handle form submissions (Events & DOM)
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent actual submit (no backend)
    
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    
    // Clear previous errors
    const errors = this.querySelectorAll('.error');
    errors.forEach(err => err.textContent = '');
    
    let valid = true;
    
    if (!email) {
        errors[0].textContent = 'Email is required';
        valid = false;
    } else if (!validateEmail(email)) {
        errors[0].textContent = 'Invalid email format';
        valid = false;
    }
    
    if (!password) {
        errors[1].textContent = 'Password is required';
        valid = false;
    }
    
    if (valid) {
        alert('Login successful! (Simulated)');
    }
});

document.getElementById('register-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('reg-username').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-password').value;
    const confirmPassword = document.getElementById('reg-confirm-password').value;
    
    // Clear previous errors
    const errors = this.querySelectorAll('.error');
    errors.forEach(err => err.textContent = '');
    
    let valid = true;
    
    if (!username) {
        errors[0].textContent = 'Username is required';
        valid = false;
    } else if (!validateUsername(username)) {
        errors[0].textContent = 'Username must be at least 3 characters';
        valid = false;
    }
    
    if (!email) {
        errors[1].textContent = 'Email is required';
        valid = false;
    } else if (!validateEmail(email)) {
        errors[1].textContent = 'Invalid email format';
        valid = false;
    }
    
    if (!password) {
        errors[2].textContent = 'Password is required';
        valid = false;
    } else if (!validatePassword(password)) {
        errors[2].textContent = 'Password must be 8+ chars with uppercase, lowercase, number, and special char';
        valid = false;
    }
    
    if (!confirmPassword) {
        errors[3].textContent = 'Confirm password is required';
        valid = false;
    } else if (password !== confirmPassword) {
        errors[3].textContent = 'Passwords do not match';
        valid = false;
    }
    
    if (valid) {
        alert('Registration successful! (Simulated)');
    }
});

// Show login form by default
showForm('login');