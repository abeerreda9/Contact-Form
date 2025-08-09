// Form validation and handling
class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.submitBtn = this.form.querySelector('.submit-btn');
        this.successMessage = document.getElementById('successMessage');
        
        this.fields = {
            fullName: {
                element: document.getElementById('fullName'),
                errorElement: document.getElementById('fullNameError'),
                validation: this.validateFullName.bind(this)
            },
            email: {
                element: document.getElementById('email'),
                errorElement: document.getElementById('emailError'),
                validation: this.validateEmail.bind(this)
            },
            subject: {
                element: document.getElementById('subject'),
                errorElement: document.getElementById('subjectError'),
                validation: this.validateSubject.bind(this)
            },
            message: {
                element: document.getElementById('message'),
                errorElement: document.getElementById('messageError'),
                validation: this.validateMessage.bind(this)
            }
        };
        
        this.init();
    }
    
    init() {
        // Add event listeners
        this.form.addEventListener('submit', this.handleSubmit.bind(this));
        
        // Add real-time validation
        Object.values(this.fields).forEach(field => {
            field.element.addEventListener('blur', () => this.validateField(field));
            field.element.addEventListener('input', () => this.clearError(field));
        });
        
        // Add keyboard navigation
        this.form.addEventListener('keydown', this.handleKeyboardNavigation.bind(this));
    }
    
    // Validation methods
    validateFullName(value) {
        if (!value.trim()) {
            return 'Full name is required';
        }
        if (value.trim().length < 2) {
            return 'Full name must be at least 2 characters long';
        }
        if (value.trim().length > 50) {
            return 'Full name must be less than 50 characters';
        }
        if (!/^[a-zA-Z\s]+$/.test(value.trim())) {
            return 'Full name can only contain letters and spaces';
        }
        return null;
    }
    
    validateEmail(value) {
        if (!value.trim()) {
            return 'Email address is required';
        }
        
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(value.trim())) {
            return 'Please enter a valid email address';
        }
        
        // Additional checks for common email issues
        if (value.includes('..') || value.includes('--')) {
            return 'Email address contains invalid characters';
        }
        
        if (value.length > 254) {
            return 'Email address is too long';
        }
        
        return null;
    }
    
    validateSubject(value) {
        if (!value.trim()) {
            return 'Subject is required';
        }
        if (value.trim().length < 5) {
            return 'Subject must be at least 5 characters long';
        }
        if (value.trim().length > 100) {
            return 'Subject must be less than 100 characters';
        }
        return null;
    }
    
    validateMessage(value) {
        if (!value.trim()) {
            return 'Message is required';
        }
        if (value.trim().length < 10) {
            return 'Message must be at least 10 characters long';
        }
        if (value.trim().length > 1000) {
            return 'Message must be less than 1000 characters';
        }
        return null;
    }
    
    // Field validation
    validateField(field) {
        const value = field.element.value;
        const error = field.validation(value);
        
        if (error) {
            this.showError(field, error);
            return false;
        } else {
            this.clearError(field);
            return true;
        }
    }
    
    // Error handling
    showError(field, message) {
        field.element.classList.add('error');
        field.errorElement.textContent = message;
        field.errorElement.style.display = 'block';
    }
    
    clearError(field) {
        field.element.classList.remove('error');
        field.errorElement.textContent = '';
        field.errorElement.style.display = 'none';
    }
    
    // Form submission
    async handleSubmit(event) {
        event.preventDefault();
        
        // Validate all fields
        let isValid = true;
        Object.values(this.fields).forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });
        
        if (!isValid) {
            // Focus on first error
            const firstError = Object.values(this.fields).find(field => 
                field.element.classList.contains('error')
            );
            if (firstError) {
                firstError.element.focus();
            }
            return;
        }
        
        // Show loading state
        this.setLoadingState(true);
        
        try {
            // Simulate form submission (replace with actual API call)
            await this.submitForm();
            
            // Show success message
            this.showSuccessMessage();
            
            // Reset form
            this.resetForm();
            
        } catch (error) {
            console.error('Form submission error:', error);
            this.showSubmissionError();
        } finally {
            this.setLoadingState(false);
        }
    }
    
    // Simulate form submission
    async submitForm() {
        return new Promise((resolve) => {
            setTimeout(() => {
                // Simulate API call delay
                resolve();
            }, 2000);
        });
    }
    
    // Loading state management
    setLoadingState(loading) {
        if (loading) {
            this.submitBtn.classList.add('loading');
            this.submitBtn.disabled = true;
        } else {
            this.submitBtn.classList.remove('loading');
            this.submitBtn.disabled = false;
        }
    }
    
    // Success message
    showSuccessMessage() {
        this.form.style.display = 'none';
        this.successMessage.style.display = 'block';
        
        // Auto-hide success message after 5 seconds
        setTimeout(() => {
            this.successMessage.style.display = 'none';
            this.form.style.display = 'block';
        }, 5000);
    }
    
    // Submission error
    showSubmissionError() {
        alert('There was an error submitting your form. Please try again.');
    }
    
    // Reset form
    resetForm() {
        this.form.reset();
        Object.values(this.fields).forEach(field => {
            this.clearError(field);
        });
    }
    
    // Keyboard navigation
    handleKeyboardNavigation(event) {
        if (event.key === 'Enter' && event.target.tagName !== 'TEXTAREA') {
            event.preventDefault();
            this.moveToNextField(event.target);
        }
    }
    
    moveToNextField(currentField) {
        const fieldNames = Object.keys(this.fields);
        const currentIndex = fieldNames.findIndex(name => 
            this.fields[name].element === currentField
        );
        
        if (currentIndex < fieldNames.length - 1) {
            const nextFieldName = fieldNames[currentIndex + 1];
            this.fields[nextFieldName].element.focus();
        }
    }
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Initialize form when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ContactForm();
    
    // Add some nice touches
    addFormEnhancements();
});

// Additional enhancements
function addFormEnhancements() {
    // Add character counters for textarea
    const messageField = document.getElementById('message');
    const messageError = document.getElementById('messageError');
    
    messageField.addEventListener('input', debounce(() => {
        const length = messageField.value.length;
        const maxLength = 1000;
        
        if (length > maxLength * 0.8) {
            const remaining = maxLength - length;
            if (remaining >= 0) {
                messageError.textContent = `${remaining} characters remaining`;
                messageError.style.display = 'block';
                messageError.style.color = remaining < 100 ? '#e74c3c' : '#7f8c8d';
            }
        } else {
            messageError.style.display = 'none';
        }
    }, 300));
    
    // Add smooth scrolling for error focus
    const originalFocus = HTMLElement.prototype.focus;
    HTMLElement.prototype.focus = function() {
        if (this.classList.contains('error')) {
            this.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'center' 
            });
        }
        originalFocus.call(this);
    };
    
    // Add form analytics (optional)
    let formStartTime = Date.now();
    let fieldVisitCount = {};
    
    const formFields = {
        fullName: document.getElementById('fullName'),
        email: document.getElementById('email'),
        subject: document.getElementById('subject'),
        message: document.getElementById('message')
    };
    
    Object.keys(formFields).forEach(fieldName => {
        const field = formFields[fieldName];
        field.addEventListener('focus', () => {
            fieldVisitCount[fieldName] = (fieldVisitCount[fieldName] || 0) + 1;
        });
    });
    
    // Log form completion time
    document.getElementById('contactForm').addEventListener('submit', () => {
        const completionTime = Date.now() - formStartTime;
        console.log(`Form completed in ${completionTime}ms`);
        console.log('Field visit counts:', fieldVisitCount);
    });
} 