// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== NAVBAR SCROLL EFFECT ==========
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ========== PASSWORD STRENGTH METER ==========
    const passwordInput = document.getElementById('regPassword');
    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            const password = this.value;
            const strengthBar = document.getElementById('passwordStrengthBar');
            const strengthText = document.getElementById('passwordStrengthText');
            
            let strength = 0;
            
            // Check password criteria
            if (password.length >= 8) strength += 25;
            if (password.match(/[a-z]+/)) strength += 25;
            if (password.match(/[A-Z]+/)) strength += 25;
            if (password.match(/[0-9]+/)) strength += 25;
            if (password.match(/[$@#&!]+/)) strength += 25;
            
            // Cap at 100
            strength = Math.min(strength, 100);
            
            // Update progress bar
            strengthBar.style.width = strength + '%';
            
            // Update color and text
            if (strength <= 25) {
                strengthBar.className = 'progress-bar bg-danger';
                strengthText.textContent = 'Weak password';
            } else if (strength <= 50) {
                strengthBar.className = 'progress-bar bg-warning';
                strengthText.textContent = 'Fair password';
            } else if (strength <= 75) {
                strengthBar.className = 'progress-bar bg-info';
                strengthText.textContent = 'Good password';
            } else {
                strengthBar.className = 'progress-bar bg-success';
                strengthText.textContent = 'Strong password!';
            }
        });
    }

    // ========== SHOW/HIDE PASSWORD TOGGLE ==========
    const toggleButtons = document.querySelectorAll('.toggle-password');
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.closest('.input-group').querySelector('input');
            const icon = this.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });

    // ========== LOGIN FORM VALIDATION ==========
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail');
            const password = document.getElementById('loginPassword');
            let isValid = true;
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim()) {
                showError(email, 'Email is required');
                isValid = false;
            } else if (!emailRegex.test(email.value)) {
                showError(email, 'Please enter a valid email');
                isValid = false;
            } else {
                clearError(email);
            }
            
            // Password validation
            if (!password.value) {
                showError(password, 'Password is required');
                isValid = false;
            } else {
                clearError(password);
            }
            
            // If valid, show success message
            if (isValid) {
                showToast('Login successful! Redirecting...', 'success');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            }
        });
    }

    // ========== REGISTRATION FORM VALIDATION ==========
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const fullName = document.getElementById('fullName');
            const email = document.getElementById('regEmail');
            const password = document.getElementById('regPassword');
            const confirmPassword = document.getElementById('confirmPassword');
            const termsCheck = document.getElementById('termsCheck');
            let isValid = true;
            
            // Name validation
            if (!fullName.value.trim()) {
                showError(fullName, 'Full name is required');
                isValid = false;
            } else if (fullName.value.trim().length < 3) {
                showError(fullName, 'Name must be at least 3 characters');
                isValid = false;
            } else {
                clearError(fullName);
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim()) {
                showError(email, 'Email is required');
                isValid = false;
            } else if (!emailRegex.test(email.value)) {
                showError(email, 'Please enter a valid email');
                isValid = false;
            } else {
                clearError(email);
            }
            
            // Password validation
            if (!password.value) {
                showError(password, 'Password is required');
                isValid = false;
            } else if (password.value.length < 6) {
                showError(password, 'Password must be at least 6 characters');
                isValid = false;
            } else {
                clearError(password);
            }
            
            // Password match validation
            if (password.value !== confirmPassword.value) {
                showError(confirmPassword, 'Passwords do not match');
                isValid = false;
            } else if (confirmPassword.value) {
                clearError(confirmPassword);
            }
            
            // Terms validation
            if (!termsCheck.checked) {
                showToast('Please accept the Terms & Conditions', 'error');
                isValid = false;
            }
            
            // If valid, register user
            if (isValid) {
                // Store user data in localStorage
                const userData = {
                    name: fullName.value.trim(),
                    email: email.value.trim(),
                    password: password.value
                };
                localStorage.setItem('user', JSON.stringify(userData));
                
                showToast('Registration successful! Redirecting to login...', 'success');
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 1500);
            }
        });
    }

    // ========== AJAX: CHECK EMAIL AVAILABILITY ==========
    const checkEmailBtn = document.getElementById('checkEmailBtn');
    if (checkEmailBtn) {
        checkEmailBtn.addEventListener('click', function() {
            const email = document.getElementById('regEmail').value;
            const emailMsg = document.getElementById('emailCheckMsg');
            
            if (!email) {
                emailMsg.innerHTML = '<span class="text-warning">Please enter an email first</span>';
                return;
            }
            
            // Simulate AJAX request to check email
            emailMsg.innerHTML = '<span class="text-info"><i class="fas fa-spinner fa-spin"></i> Checking...</span>';
            
            setTimeout(() => {
                // Simulate existing emails in database
                const existingEmails = ['admin@example.com', 'test@example.com', 'user@example.com'];
                
                if (existingEmails.includes(email)) {
                    emailMsg.innerHTML = '<span class="text-danger"><i class="fas fa-times-circle"></i> Email already exists!</span>';
                    document.getElementById('regEmail').classList.add('is-invalid');
                } else {
                    emailMsg.innerHTML = '<span class="text-success"><i class="fas fa-check-circle"></i> Email is available!</span>';
                    document.getElementById('regEmail').classList.remove('is-invalid');
                    document.getElementById('regEmail').classList.add('is-valid');
                }
            }, 1000);
        });
    }

    // ========== SMOOTH SCROLLING ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // ========== SHOW DEMO CREDENTIALS ==========
    const demoBtn = document.getElementById('demoCredentials');
    if (demoBtn && window.location.pathname.includes('login.html')) {
        setTimeout(() => {
            demoBtn.style.display = 'block';
        }, 1000);
    }

    // ========== AUTO-SHOW MODAL ON HOMEPAGE ==========
    if (window.location.pathname === '/' || window.location.pathname === '/index.html') {
        setTimeout(() => {
            const modal = new bootstrap.Modal(document.getElementById('infoModal'));
            modal.show();
        }, 3000);
    }
});

// ========== HELPER FUNCTIONS ==========

// Show error message
function showError(input, message) {
    input.classList.add('is-invalid');
    const feedbackDiv = input.closest('.mb-3')?.querySelector('.invalid-feedback') || 
                        input.parentElement?.parentElement?.querySelector('.invalid-feedback');
    if (feedbackDiv) {
        feedbackDiv.textContent = message;
        feedbackDiv.style.display = 'block';
    }
}

// Clear error message
function clearError(input) {
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
    const feedbackDiv = input.closest('.mb-3')?.querySelector('.invalid-feedback') ||
                        input.parentElement?.parentElement?.querySelector('.invalid-feedback');
    if (feedbackDiv) {
        feedbackDiv.style.display = 'none';
    }
}

// Show toast notification
function showToast(message, type = 'success') {
    // Remove existing toasts
    const existingToasts = document.querySelectorAll('.toast-notification');
    existingToasts.forEach(toast => toast.remove());
    
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast-notification alert alert-${type === 'success' ? 'success' : 'danger'} shadow-lg`;
    toast.innerHTML = `
        <div class="d-flex align-items-center">
            <div class="me-3">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'} fa-2x"></i>
            </div>
            <div>
                <strong>${type === 'success' ? 'Success!' : 'Error!'}</strong>
                <div>${message}</div>
            </div>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Add animation to style
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Pre-fill demo credentials for testing
function fillDemoCredentials() {
    const emailInput = document.getElementById('loginEmail');
    const passwordInput = document.getElementById('loginPassword');
    
    if (emailInput && passwordInput) {
        emailInput.value = 'demo@example.com';
        passwordInput.value = 'demo123';
    }
}

// Add demo fill button if on login page
if (window.location.pathname.includes('login.html')) {
    setTimeout(() => {
        const form = document.querySelector('#loginForm');
        if (form) {
            const demoBtn = document.createElement('button');
            demoBtn.type = 'button';
            demoBtn.className = 'btn btn-secondary w-100 mt-2';
            demoBtn.innerHTML = '<i class="fas fa-flask me-2"></i>Use Demo Credentials';
            demoBtn.onclick = fillDemoCredentials;
            form.appendChild(demoBtn);
        }
    }, 500);
} 
