const VALIDATION_PATTERNS = {
    EMAIL: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
    
    PHONE: /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}$/,
    
    NAME: /^[a-zA-Z\s]{2,}$/,
    
    URL: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/
};

function validateEmail(email) {
    if (!email || typeof email !== 'string') {
        return false;
    }
    
    return VALIDATION_PATTERNS.EMAIL.test(email.trim());
}

function validatePhone(phone) {
    if (!phone || typeof phone !== 'string') {
        return false;
    }
    
    return VALIDATION_PATTERNS.PHONE.test(phone.trim());
}

function validateName(name) {
    if (!name || typeof name !== 'string') {
        return false;
    }
    
    return name.trim().length >= 2;
}

function validateRequired(value) {
    return Boolean(value && value.trim().length > 0);
}

function validateMinLength(value, minLength) {
    if (!value || typeof value !== 'string') {
        return false;
    }
    
    return value.trim().length >= minLength;
}

function validateMaxLength(value, maxLength) {
    if (!value || typeof value !== 'string') {
        return false;
    }
    
    return value.trim().length <= maxLength;
}

function showError(fieldId, message) {
    const errorElement = document.getElementById(fieldId + 'Error');
    const inputElement = document.getElementById(fieldId);
    
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
    
    if (inputElement) {
        inputElement.classList.add('error');
        inputElement.setAttribute('aria-invalid', 'true');
    }
}

function clearError(fieldId) {
    const errorElement = document.getElementById(fieldId + 'Error');
    const inputElement = document.getElementById(fieldId);
    
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
    
    if (inputElement) {
        inputElement.classList.remove('error');
        inputElement.removeAttribute('aria-invalid');
    }
}

function clearAllErrors(fieldIds) {
    fieldIds.forEach(fieldId => {
        clearError(fieldId);
    });
}

function sanitizeInput(input) {
    if (!input || typeof input !== 'string') {
        return '';
    }
    
    return input
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;')
        .replace(/\//g, '&#x2F;')
        .trim();
}

function formatPhoneNumber(phone) {
    if (!phone) return '';
    
    const cleaned = phone.replace(/\D/g, '');
    
    if (cleaned.length === 10) {
        return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
    }
    
    return phone;
}

function validateContactForm(formData) {
    const errors = {};
    let isValid = true;
    
    if (!validateRequired(formData.name)) {
        errors.name = 'Name is required';
        showError('name', errors.name);
        isValid = false;
    } else if (!validateMinLength(formData.name, 2)) {
        errors.name = 'Name must be at least 2 characters';
        showError('name', errors.name);
        isValid = false;
    } else {
        clearError('name');
    }
    
    if (!validateRequired(formData.email)) {
        errors.email = 'Email is required';
        showError('email', errors.email);
        isValid = false;
    } else if (!validateEmail(formData.email)) {
        errors.email = 'Please enter a valid email address (e.g., user@example.com)';
        showError('email', errors.email);
        isValid = false;
    } else {
        clearError('email');
    }
    
    if (!validateRequired(formData.phone)) {
        errors.phone = 'Phone number is required';
        showError('phone', errors.phone);
        isValid = false;
    } else if (!validatePhone(formData.phone)) {
        errors.phone = 'Please enter a valid phone number (e.g., +1-234-567-8900)';
        showError('phone', errors.phone);
        isValid = false;
    } else {
        clearError('phone');
    }
    
    if (!validateRequired(formData.message)) {
        errors.message = 'Message is required';
        showError('message', errors.message);
        isValid = false;
    } else if (!validateMinLength(formData.message, 10)) {
        errors.message = 'Message must be at least 10 characters';
        showError('message', errors.message);
        isValid = false;
    } else {
        clearError('message');
    }
    
    return {
        isValid,
        errors
    };
}

function setupRealtimeValidation(fieldIds) {
    fieldIds.forEach(fieldId => {
        const input = document.getElementById(fieldId);
        
        if (input) {
            input.addEventListener('input', function() {
                clearError(fieldId);
            });
            
            input.addEventListener('blur', function() {
                const value = this.value;
                
                if (!value.trim()) return;

                switch (fieldId) {
                    case 'email':
                        if (!validateEmail(value)) {
                            showError(fieldId, 'Please enter a valid email address');
                        }
                        break;
                    
                    case 'phone':
                        if (!validatePhone(value)) {
                            showError(fieldId, 'Please enter a valid phone number');
                        }
                        break;
                    
                    case 'name':
                        if (!validateMinLength(value, 2)) {
                            showError(fieldId, 'Name must be at least 2 characters');
                        }
                        break;
                    
                    case 'message':
                        if (!validateMinLength(value, 10)) {
                            showError(fieldId, 'Message must be at least 10 characters');
                        }
                        break;
                }
            });
        }
    });
}
