document.addEventListener('DOMContentLoaded', function() {
    console.log('📧 Initializing Contact Page...');
    
    const form = document.getElementById('contactForm');
    
    if (!form) {
        console.error('Contact form not found');
        return;
    }
    
    form.addEventListener('submit', handleFormSubmit);
    
    setupRealtimeValidation(['name', 'email', 'phone', 'message']);
    
    displaySavedContacts();
    
    const clearBtn = document.getElementById('clearContactsBtn');
    if (clearBtn) {
        clearBtn.addEventListener('click', handleClearContacts);
    }
});

function handleFormSubmit(e) {
    e.preventDefault();
    
    console.log('📝 Processing form submission...');
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        destination: document.getElementById('destination').value,
        message: document.getElementById('message').value
    };
    
    const validation = validateContactForm(formData);
    
    if (!validation.isValid) {
        console.log('❌ Form validation failed');
        console.log('Errors:', validation.errors);
        return;
    }
    
    const saved = saveContactSubmission(formData);
    
    if (saved) {
        console.log('✅ Form submitted successfully!');
        
        showSuccessMessage();
        
        resetForm();
        
        displaySavedContacts();
    } else {
        console.error('❌ Failed to save form data');
        alert('Error saving form data. Please try again.');
    }
}

function showSuccessMessage() {
    const successMessage = document.getElementById('successMessage');
    
    if (successMessage) {
        successMessage.classList.remove('hidden');
        
        setTimeout(() => {
            successMessage.classList.add('hidden');
        }, 5000);
    }
}

function resetForm() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.reset();
    }
    
    clearAllErrors(['name', 'email', 'phone', 'message']);
}

function displaySavedContacts() {
    const savedContactsContainer = document.getElementById('savedContactsContainer');
    const contactsList = document.getElementById('contactsList');
    const contactCount = document.getElementById('contactCount');
    
    if (!contactsList || !contactCount) return;
    
    const submissions = getRecentSubmissions(5);
    const totalCount = getContactSubmissionCount();
    
    contactCount.textContent = totalCount;
    
    if (savedContactsContainer) {
        if (totalCount > 0) {
            savedContactsContainer.classList.remove('hidden');
        } else {
            savedContactsContainer.classList.add('hidden');
            return;
        }
    }
    
    contactsList.innerHTML = '';
    
    submissions.forEach(contact => {
        const contactCard = createContactCard(contact);
        contactsList.appendChild(contactCard);
    });
    
    console.log(`📋 Displayed ${submissions.length} saved contacts`);
}

function createContactCard(contact) {
    const card = document.createElement('div');
    card.className = 'contact-card';
    
    const date = new Date(contact.timestamp);
    const formattedDate = date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    card.innerHTML = `
        <p>${sanitizeInput(contact.name)}</p>
        <p>📧 ${sanitizeInput(contact.email)}</p>
        <p>📱 ${sanitizeInput(contact.phone)}</p>
        <p>🌍 Destination: <strong>${sanitizeInput(contact.destination)}</strong></p>
        <p>💬 ${sanitizeInput(contact.message)}</p>
        <p style="font-size: 12px; color: rgba(208, 214, 249, 0.6); margin-top: 8px;">
            📅 ${formattedDate}
        </p>
    `;
    
    return card;
}

function handleClearContacts() {
    const totalCount = getContactSubmissionCount();
    
    if (totalCount === 0) {
        alert('No contacts to clear.');
        return;
    }
    
    const confirmed = confirm(
        `Are you sure you want to clear all ${totalCount} saved contact(s)? This cannot be undone.`
    );
    
    if (confirmed) {
        const cleared = clearContactSubmissions();
        
        if (cleared) {
            console.log('🗑️ All contacts cleared');
            displaySavedContacts();
            alert('All contacts have been cleared successfully.');
        } else {
            console.error('Failed to clear contacts');
            alert('Error clearing contacts. Please try again.');
        }
    }
}

let autoSaveTimeout;

function setupAutoSave() {
    const formFields = ['name', 'email', 'phone', 'destination', 'message'];
    
    formFields.forEach(fieldId => {
        const input = document.getElementById(fieldId);
        
        if (input) {
            input.addEventListener('input', function() {
                clearTimeout(autoSaveTimeout);
                
                autoSaveTimeout = setTimeout(() => {
                    saveFormDraft();
                }, 1000);
            });
        }
    });
}

function saveFormDraft() {
    const draft = {
        name: document.getElementById('name')?.value || '',
        email: document.getElementById('email')?.value || '',
        phone: document.getElementById('phone')?.value || '',
        destination: document.getElementById('destination')?.value || 'Moon',
        message: document.getElementById('message')?.value || ''
    };
    
    saveToStorage('formDraft', draft);
    console.log('💾 Form draft auto-saved');
}

function loadFormDraft() {
    const draft = getFromStorage('formDraft', null);
    
    if (!draft) return;
    
    const hasData = Object.values(draft).some(value => value.trim() !== '');
    
    if (hasData) {
        const restore = confirm('We found a saved draft. Would you like to restore it?');
        
        if (restore) {
            document.getElementById('name').value = draft.name || '';
            document.getElementById('email').value = draft.email || '';
            document.getElementById('phone').value = draft.phone || '';
            document.getElementById('destination').value = draft.destination || 'Moon';
            document.getElementById('message').value = draft.message || '';
            
            console.log('📋 Form draft restored');
        } else {
            removeFromStorage('formDraft');
        }
    }
}

function clearFormDraft() {
    removeFromStorage('formDraft');
}

function exportContacts() {
    const jsonData = exportSubmissions();
    const blob = new Blob([jsonData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `space-contacts-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    console.log('📥 Contacts exported');
}

function showElement(element) {
    if (element) {
        element.classList.remove('hidden');
    }
}

function hideElement(element) {
    if (element) {
        element.classList.add('hidden');
    }
}
