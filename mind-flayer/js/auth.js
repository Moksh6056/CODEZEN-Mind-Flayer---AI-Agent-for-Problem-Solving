/* ===================================
   AUTHENTICATION & LOGIN LOGIC
   =================================== */

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    initializeIntroAnimation();
    initializeParticles();
    initializeLoginHandlers();
});

/* ========= INTRO ANIMATION ========= */
// Intro sequence (8s + skip) is handled by intro-enhanced.js
function initializeIntroAnimation() {
    // No-op: intro-enhanced.js runs the Eleven vs Vecna 8-second sequence
}

/* ========= PARTICLES INITIALIZATION ========= */
function initializeParticles() {
    // Check if tsParticles is loaded
    if (typeof tsParticles !== 'undefined') {
        tsParticles.load("particles-js", {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: ["#8b5cf6", "#ec4899", "#4a9eff"]
                },
                shape: {
                    type: "circle"
                },
                opacity: {
                    value: 0.5,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: "#8b5cf6",
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1,
                    direction: "none",
                    random: true,
                    straight: false,
                    out_mode: "out",
                    bounce: false
                }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: {
                        enable: true,
                        mode: "grab"
                    },
                    onclick: {
                        enable: true,
                        mode: "push"
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 0.5
                        }
                    },
                    push: {
                        particles_nb: 4
                    }
                }
            },
            retina_detect: true
        });
    }
}

/* ========= LOGIN HANDLERS ========= */
function initializeLoginHandlers() {
    // Google Sign In
    const googleBtn = document.getElementById('googleSignIn');
    if (googleBtn) {
        googleBtn.addEventListener('click', handleGoogleSignIn);
    }
    
    // Email/Password Form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleEmailLogin);
    }
    
    // Password Toggle
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            const icon = togglePassword.querySelector('i');
            icon.classList.toggle('fa-eye');
            icon.classList.toggle('fa-eye-slash');
        });
    }
    
    // Sign Up Link
    const signupLink = document.getElementById('signupLink');
    if (signupLink) {
        signupLink.addEventListener('click', (e) => {
            e.preventDefault();
            showToast('Sign up functionality coming soon!', 'info');
        });
    }
}

/* ========= GOOGLE SIGN IN ========= */
function handleGoogleSignIn() {
    // Show loading state
    const googleBtn = document.getElementById('googleSignIn');
    const originalContent = googleBtn.innerHTML;
    
    googleBtn.disabled = true;
    googleBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Signing in...</span>';
    
    // Simulate OAuth flow (in production, this would use actual Google OAuth)
    setTimeout(() => {
        // Mock successful authentication
        const mockUser = {
            name: 'John Doe',
            email: 'john.doe@example.com',
            picture: 'https://ui-avatars.com/api/?name=John+Doe&background=8b5cf6&color=fff'
        };
        
        // Store user data
        localStorage.setItem('mindflayer_user', JSON.stringify(mockUser));
        localStorage.setItem('mindflayer_auth', 'google');
        
        // Show success message
        showToast('Successfully signed in with Google!', 'success');
        
        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    }, 1500);
}

/* ========= EMAIL LOGIN ========= */
function handleEmailLogin(e) {
    e.preventDefault();
    
    // Get form values
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;
    
    // Clear previous errors
    clearErrors();
    
    // Validate inputs
    if (!validateEmail(email)) {
        showError('email', 'Please enter a valid email address');
        return;
    }
    
    if (!validatePassword(password)) {
        showError('password', 'Password must be at least 8 characters');
        return;
    }
    
    // Show loading state
    const submitBtn = document.querySelector('.submit-btn');
    const originalContent = submitBtn.innerHTML;
    
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Signing in...</span>';
    
    // Simulate API call
    setTimeout(() => {
        // Mock successful authentication
        const mockUser = {
            name: email.split('@')[0],
            email: email,
            picture: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=8b5cf6&color=fff`
        };
        
        // Store user data
        if (remember) {
            localStorage.setItem('mindflayer_user', JSON.stringify(mockUser));
            localStorage.setItem('mindflayer_auth', 'email');
        } else {
            sessionStorage.setItem('mindflayer_user', JSON.stringify(mockUser));
            sessionStorage.setItem('mindflayer_auth', 'email');
        }
        
        // Show success message
        showToast('Successfully signed in!', 'success');
        
        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    }, 1500);
}

/* ========= VALIDATION FUNCTIONS ========= */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePassword(password) {
    return password.length >= 8;
}

function showError(fieldId, message) {
    const errorElement = document.getElementById(`${fieldId}Error`);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('active');
        
        const inputElement = document.getElementById(fieldId);
        if (inputElement) {
            inputElement.style.borderColor = 'var(--error)';
        }
    }
}

function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(error => {
        error.classList.remove('active');
    });
    
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.style.borderColor = '';
    });
}

/* ========= TOAST NOTIFICATIONS ========= */
function showToast(message, type = 'info') {
    // Remove existing toast if any
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    // Add icon based on type
    let icon = '';
    switch(type) {
        case 'success':
            icon = '<i class="fas fa-check-circle"></i>';
            break;
        case 'error':
            icon = '<i class="fas fa-exclamation-circle"></i>';
            break;
        case 'warning':
            icon = '<i class="fas fa-exclamation-triangle"></i>';
            break;
        default:
            icon = '<i class="fas fa-info-circle"></i>';
    }
    
    toast.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.75rem;">
            ${icon}
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

/* ========= UTILITY FUNCTIONS ========= */
// Check if user is already authenticated
function checkAuth() {
    const user = localStorage.getItem('mindflayer_user') || sessionStorage.getItem('mindflayer_user');
    if (user) {
        // User is already logged in, redirect to dashboard
        window.location.href = 'dashboard.html';
    }
}

// Call on page load (but not on initial load to allow seeing the intro)
setTimeout(checkAuth, 100);

// Add slideOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);
