const STORAGE_KEYS = {
    CONTACT_SUBMISSIONS: 'spaceContactSubmissions',
    USER_PREFERENCES: 'spaceUserPreferences',
    THEME: 'spaceTheme'
};

function isLocalStorageAvailable() {
    try {
        const test = '__localStorage_test__';
        localStorage.setItem(test, test);
        localStorage.removeItem(test);
        return true;
    } catch (e) {
        console.warn('localStorage is not available:', e);
        return false;
    }
}

function saveToStorage(key, value) {
    if (!isLocalStorageAvailable()) {
        console.warn('Cannot save to localStorage - not available');
        return false;
    }
    
    try {
        const serialized = JSON.stringify(value);
        localStorage.setItem(key, serialized);
        console.log(`💾 Saved to localStorage: ${key}`);
        return true;
    } catch (error) {
        console.error('Error saving to localStorage:', error);
        return false;
    }
}

function getFromStorage(key, defaultValue = null) {
    if (!isLocalStorageAvailable()) {
        return defaultValue;
    }
    
    try {
        const item = localStorage.getItem(key);
        
        if (item === null) {
            return defaultValue;
        }
        
        return JSON.parse(item);
    } catch (error) {
        console.error('Error reading from localStorage:', error);
        return defaultValue;
    }
}

function removeFromStorage(key) {
    if (!isLocalStorageAvailable()) {
        return false;
    }
    
    try {
        localStorage.removeItem(key);
        console.log(`🗑️ Removed from localStorage: ${key}`);
        return true;
    } catch (error) {
        console.error('Error removing from localStorage:', error);
        return false;
    }
}

function clearStorage() {
    if (!isLocalStorageAvailable()) {
        return false;
    }
    
    try {
        localStorage.clear();
        console.log('🗑️ Cleared all localStorage data');
        return true;
    } catch (error) {
        console.error('Error clearing localStorage:', error);
        return false;
    }
}

function getStorageSize() {
    if (!isLocalStorageAvailable()) {
        return 0;
    }
    
    let total = 0;
    
    try {
        for (let key in localStorage) {
            if (localStorage.hasOwnProperty(key)) {
                total += key.length + (localStorage[key]?.length || 0);
            }
        }
    } catch (error) {
        console.error('Error calculating localStorage size:', error);
    }
    
    return total;
}

function saveContactSubmission(submission) {
    try {
        const existing = getContactSubmissions();
        
        const submissionWithTimestamp = {
            ...submission,
            timestamp: new Date().toISOString(),
            id: Date.now()
        };
        
        existing.push(submissionWithTimestamp);
        
        const success = saveToStorage(STORAGE_KEYS.CONTACT_SUBMISSIONS, existing);
        
        if (success) {
            console.log('✅ Contact submission saved successfully');
        }
        
        return success;
    } catch (error) {
        console.error('Error saving contact submission:', error);
        return false;
    }
}

function getContactSubmissions() {
    return getFromStorage(STORAGE_KEYS.CONTACT_SUBMISSIONS, []);
}

function getContactSubmissionCount() {
    const submissions = getContactSubmissions();
    return submissions.length;
}

function clearContactSubmissions() {
    const success = removeFromStorage(STORAGE_KEYS.CONTACT_SUBMISSIONS);
    
    if (success) {
        console.log('🗑️ All contact submissions cleared');
    }
    
    return success;
}

function getRecentSubmissions(count = 5) {
    const submissions = getContactSubmissions();
    
    return submissions.slice(-count).reverse();
}

function filterSubmissionsByDestination(destination) {
    const submissions = getContactSubmissions();
    return submissions.filter(sub => sub.destination === destination);
}

function searchSubmissions(query) {
    if (!query || !query.trim()) {
        return [];
    }
    
    const submissions = getContactSubmissions();
    const lowerQuery = query.toLowerCase();
    
    return submissions.filter(sub => {
        return sub.name.toLowerCase().includes(lowerQuery) ||
               sub.email.toLowerCase().includes(lowerQuery);
    });
}

function deleteSubmission(id) {
    try {
        const submissions = getContactSubmissions();
        const filtered = submissions.filter(sub => sub.id !== id);
        
        const success = saveToStorage(STORAGE_KEYS.CONTACT_SUBMISSIONS, filtered);
        
        if (success) {
            console.log(`🗑️ Deleted submission with ID: ${id}`);
        }
        
        return success;
    } catch (error) {
        console.error('Error deleting submission:', error);
        return false;
    }
}

function exportSubmissions() {
    const submissions = getContactSubmissions();
    return JSON.stringify(submissions, null, 2);
}

function importSubmissions(jsonString) {
    try {
        const submissions = JSON.parse(jsonString);
        
        if (!Array.isArray(submissions)) {
            throw new Error('Invalid data format - must be an array');
        }
        
        return saveToStorage(STORAGE_KEYS.CONTACT_SUBMISSIONS, submissions);
    } catch (error) {
        console.error('Error importing submissions:', error);
        return false;
    }
}

function getStorageStats() {
    const submissions = getContactSubmissions();
    const size = getStorageSize();
    
    return {
        totalSubmissions: submissions.length,
        storageSize: size,
        storageSizeKB: (size / 1024).toFixed(2),
        isAvailable: isLocalStorageAvailable()
    };
}