// Auth System JavaScript
class AuthSystem {
    constructor() {
        this.currentUser = null;
        this.demoAccount = {
            email: 'demo@pedidosexpress.com',
            password: 'Demo@123',
            name: 'Usuario Demo'
        };
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadUserSession();
        this.setupPasswordValidation();
    }

    bindEvents() {
        // Tab switching
        document.getElementById('loginTab').addEventListener('click', () => this.switchTab('login'));
        document.getElementById('registerTab').addEventListener('click', () => this.switchTab('register'));

        // Form submissions
        document.getElementById('loginForm').addEventListener('submit', (e) => this.handleLogin(e));
        document.getElementById('registerForm').addEventListener('submit', (e) => this.handleRegister(e));

        // Real-time validation
        document.getElementById('registerPassword').addEventListener('input', (e) => this.validatePassword(e.target.value));
        document.getElementById('confirmPassword').addEventListener('input', (e) => this.validateConfirmPassword());
        
        // Email validation
        document.getElementById('registerEmail').addEventListener('blur', (e) => this.validateEmail(e.target.value, 'registerEmailError'));
        document.getElementById('loginEmail').addEventListener('blur', (e) => this.validateEmail(e.target.value, 'loginEmailError'));

        // Name validation
        document.getElementById('registerName').addEventListener('blur', (e) => this.validateName(e.target.value));
    }

    switchTab(tab) {
        // Update tab buttons
        document.querySelectorAll('.toggle-btn').forEach(btn => btn.classList.remove('active'));
        document.getElementById(tab + 'Tab').classList.add('active');

        // Update forms
        document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
        document.getElementById(tab + 'Form').classList.add('active');

        // Clear errors
        this.clearAllErrors();
    }

    handleLogin(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;
        
        // Validate inputs
        if (!this.validateLoginForm(email, password)) {
            return;
        }

        // Show loading
        this.showLoading('loginForm');

        // Simulate API call
        setTimeout(() => {
            const user = this.authenticateUser(email, password);
            if (user) {
                this.loginUser(user);
            } else {
                this.showError('loginPasswordError', 'Credenciales incorrectas');
                this.hideLoading('loginForm');
            }
        }, 1000);
    }

    handleRegister(e) {
        e.preventDefault();
        
        const name = document.getElementById('registerName').value.trim();
        const email = document.getElementById('registerEmail').value.trim();
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const acceptTerms = document.getElementById('acceptTerms').checked;

        // Validate inputs
        if (!this.validateRegisterForm(name, email, password, confirmPassword, acceptTerms)) {
            return;
        }

        // Show loading
        this.showLoading('registerForm');

        // Simulate API call
        setTimeout(() => {
            const user = this.createUser(name, email, password);
            if (user) {
                this.loginUser(user);
                Swal.fire({
                    title: '¡Registro exitoso!',
                    text: 'Tu cuenta ha sido creada correctamente',
                    icon: 'success',
                    confirmButtonText: 'Continuar'
                });
            } else {
                this.showError('registerEmailError', 'Este email ya está registrado');
                this.hideLoading('registerForm');
            }
        }, 1000);
    }

    validateLoginForm(email, password) {
        let isValid = true;

        if (!email) {
            this.showError('loginEmailError', 'El email es obligatorio');
            isValid = false;
        } else if (!this.isValidEmail(email)) {
            this.showError('loginEmailError', 'Ingresa un email válido');
            isValid = false;
        }

        if (!password) {
            this.showError('loginPasswordError', 'La contraseña es obligatoria');
            isValid = false;
        }

        return isValid;
    }

    validateRegisterForm(name, email, password, confirmPassword, acceptTerms) {
        let isValid = true;

        // Name validation
        if (!name) {
            this.showError('registerNameError', 'El nombre es obligatorio');
            isValid = false;
        } else if (name.length < 2) {
            this.showError('registerNameError', 'El nombre debe tener al menos 2 caracteres');
            isValid = false;
        }

        // Email validation
        if (!email) {
            this.showError('registerEmailError', 'El email es obligatorio');
            isValid = false;
        } else if (!this.isValidEmail(email)) {
            this.showError('registerEmailError', 'Ingresa un email válido');
            isValid = false;
        }

        // Password validation
        if (!password) {
            this.showError('registerPasswordError', 'La contraseña es obligatoria');
            isValid = false;
        } else if (!this.isPasswordValid(password)) {
            this.showError('registerPasswordError', 'La contraseña no cumple los requisitos');
            isValid = false;
        }

        // Confirm password validation
        if (!confirmPassword) {
            this.showError('confirmPasswordError', 'Confirma tu contraseña');
            isValid = false;
        } else if (password !== confirmPassword) {
            this.showError('confirmPasswordError', 'Las contraseñas no coinciden');
            isValid = false;
        }

        // Terms validation
        if (!acceptTerms) {
            Swal.fire({
                title: 'Términos y Condiciones',
                text: 'Debes aceptar los términos y condiciones para continuar',
                icon: 'warning',
                confirmButtonText: 'Entendido'
            });
            isValid = false;
        }

        return isValid;
    }

    validateEmail(email, errorElementId) {
        if (!email) {
            this.showError(errorElementId, 'El email es obligatorio');
            return false;
        }
        
        if (!this.isValidEmail(email)) {
            this.showError(errorElementId, 'Ingresa un email válido');
            return false;
        }
        
        this.clearError(errorElementId);
        return true;
    }

    validateName(name) {
        if (!name) {
            this.showError('registerNameError', 'El nombre es obligatorio');
            return false;
        }
        
        if (name.length < 2) {
            this.showError('registerNameError', 'El nombre debe tener al menos 2 caracteres');
            return false;
        }
        
        this.clearError('registerNameError');
        return true;
    }

    validatePassword(password) {
        const requirements = {
            length: password.length >= 8,
            lowercase: /[a-z]/.test(password),
            uppercase: /[A-Z]/.test(password),
            number: /\d/.test(password),
            symbol: /[!@#$%^&*(),.?":{}|<>]/.test(password)
        };

        // Update requirement indicators
        Object.keys(requirements).forEach(req => {
            const element = document.getElementById(`req-${req}`);
            const icon = element.querySelector('i');
            
            if (requirements[req]) {
                element.classList.add('valid');
                icon.className = 'fas fa-check';
            } else {
                element.classList.remove('valid');
                icon.className = 'fas fa-times';
            }
        });

        return Object.values(requirements).every(req => req);
    }

    validateConfirmPassword() {
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (!confirmPassword) {
            this.clearError('confirmPasswordError');
            return false;
        }

        if (password !== confirmPassword) {
            this.showError('confirmPasswordError', 'Las contraseñas no coinciden');
            return false;
        }

        this.clearError('confirmPasswordError');
        return true;
    }

    isPasswordValid(password) {
        return this.validatePassword(password);
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    authenticateUser(email, password) {
        // Check demo account
        if (email === this.demoAccount.email && password === this.demoAccount.password) {
            return this.demoAccount;
        }

        // Check localStorage for registered users
        const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
        
        return user || null;
    }

    createUser(name, email, password) {
        // Check if email already exists
        const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        const existingUser = users.find(u => u.email === email);
        
        if (existingUser) {
            return null;
        }

        // Create new user
        const newUser = {
            id: Date.now().toString(),
            name,
            email,
            password,
            createdAt: new Date().toISOString()
        };

        // Save to localStorage
        users.push(newUser);
        localStorage.setItem('registeredUsers', JSON.stringify(users));

        return newUser;
    }

    loginUser(user) {
        this.currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        // Hide loading
        this.hideLoading('loginForm');
        this.hideLoading('registerForm');

        // Show success message
        Swal.fire({
            title: '¡Bienvenido!',
            text: `Hola ${user.name}, has iniciado sesión correctamente`,
            icon: 'success',
            confirmButtonText: 'Continuar'
        }).then(() => {
            // Redirect to main page
            window.location.href = 'index.html';
        });
    }

    loadUserSession() {
        const userData = localStorage.getItem('currentUser');
        if (userData) {
            this.currentUser = JSON.parse(userData);
            // If user is already logged in, redirect to main page
            if (window.location.pathname.includes('auth.html')) {
                window.location.href = 'index.html';
            }
        }
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        window.location.href = 'auth.html';
    }

    showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
        }
    }

    clearError(elementId) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.style.display = 'none';
        }
    }

    clearAllErrors() {
        const errorElements = document.querySelectorAll('.error-message');
        errorElements.forEach(element => {
            element.textContent = '';
            element.style.display = 'none';
        });
    }

    showLoading(formId) {
        const form = document.getElementById(formId);
        const button = form.querySelector('.auth-btn');
        const btnText = button.querySelector('.btn-text');
        const btnLoading = button.querySelector('.btn-loading');

        button.disabled = true;
        btnText.classList.add('hidden');
        btnLoading.classList.remove('hidden');
    }

    hideLoading(formId) {
        const form = document.getElementById(formId);
        const button = form.querySelector('.auth-btn');
        const btnText = button.querySelector('.btn-text');
        const btnLoading = button.querySelector('.btn-loading');

        button.disabled = false;
        btnText.classList.remove('hidden');
        btnLoading.classList.add('hidden');
    }

    setupPasswordValidation() {
        // Initial validation
        const passwordInput = document.getElementById('registerPassword');
        if (passwordInput) {
            this.validatePassword(passwordInput.value);
        }
    }
}

// Global functions
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.nextElementSibling;
    const icon = button.querySelector('i');

    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

function fillDemoCredentials() {
    document.getElementById('loginEmail').value = 'demo@pedidosexpress.com';
    document.getElementById('loginPassword').value = 'Demo@123';
    
    // Switch to login tab
    document.getElementById('loginTab').click();
    
    Swal.fire({
        title: 'Credenciales Demo',
        text: 'Se han llenado las credenciales de demostración. Haz clic en "Iniciar Sesión" para continuar.',
        icon: 'info',
        confirmButtonText: 'Entendido'
    });
}

// Initialize auth system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.authSystem = new AuthSystem();
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AuthSystem;
}
