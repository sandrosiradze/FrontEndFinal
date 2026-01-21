let technologies = [];
let currentTechnologyIndex = 0;

document.addEventListener('DOMContentLoaded', async function() {
    console.log('🚀 Initializing Technology Page...');
    
    await loadTechnology();
    
    if (technologies.length > 0) {
        displayTechnology(0);
    }
});

async function loadTechnology() {
    const loadingElement = document.getElementById('loading');
    const errorElement = document.getElementById('error');
    const contentElement = document.getElementById('technologyContent');
    
    try {
        showElement(loadingElement);
        hideElement(errorElement);
        hideElement(contentElement);
        
        technologies = await fetchTechnology();
        
        if (!technologies || technologies.length === 0) {
            throw new Error('No technology data found');
        }
        
        hideElement(loadingElement);
        showElement(contentElement);
        
        createTechnologyPagination();
        
        console.log(`✅ Loaded ${technologies.length} technologies`);
        
    } catch (error) {
        console.error('Error loading technology:', error);
        
        hideElement(loadingElement);
        showElement(errorElement);
        hideElement(contentElement);
    }
}

function createTechnologyPagination() {
    const paginationContainer = document.getElementById('technologyPagination');
    
    if (!paginationContainer) return;
    
    paginationContainer.innerHTML = '';
    
    technologies.forEach((tech, index) => {
        const button = document.createElement('button');
        button.className = 'technology-number';
        button.textContent = (index + 1).toString();
        button.setAttribute('aria-label', `View ${tech.name}`);
        
        if (index === 0) {
            button.classList.add('active');
        }
        
        button.addEventListener('click', function() {
            displayTechnology(index);
        });
        
        paginationContainer.appendChild(button);
    });
}

function displayTechnology(index) {
    if (!technologies || index < 0 || index >= technologies.length) {
        console.error('Invalid technology index:', index);
        return;
    }
    
    currentTechnologyIndex = index;
    const tech = technologies[index];
    
    const technologyName = document.getElementById('technologyName');
    if (technologyName) {
        technologyName.textContent = tech.name.toUpperCase();
    }
    
    const technologyDescription = document.getElementById('technologyDescription');
    if (technologyDescription) {
        technologyDescription.textContent = tech.description;
    }
    
    const technologyImage = document.getElementById('technologyImage');
    if (technologyImage) {
        technologyImage.src = tech.images.portrait;
        technologyImage.alt = tech.name;
    }
    
    updateActiveNumbers(index);
    
    console.log(`🛸 Displaying: ${tech.name}`);
}

function updateActiveNumbers(activeIndex) {
    const numbers = document.querySelectorAll('.technology-number');
    
    numbers.forEach((number, index) => {
        if (index === activeIndex) {
            number.classList.add('active');
        } else {
            number.classList.remove('active');
        }
    });
}

let resizeTimeout;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        if (technologies.length > 0) {
            displayTechnology(currentTechnologyIndex);
        }
    }, 250);
});

document.addEventListener('keydown', function(e) {
    if (!technologies || technologies.length === 0) return;
    
    if (e.key === 'ArrowLeft') {
        const newIndex = currentTechnologyIndex - 1;
        if (newIndex >= 0) {
            displayTechnology(newIndex);
        }
    }
    
    if (e.key === 'ArrowRight') {
        const newIndex = currentTechnologyIndex + 1;
        if (newIndex < technologies.length) {
            displayTechnology(newIndex);
        }
    }

    const keyNum = parseInt(e.key);
    if (!isNaN(keyNum) && keyNum >= 1 && keyNum <= technologies.length) {
        displayTechnology(keyNum - 1);
    }
});

let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
}, false);

document.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            const newIndex = currentTechnologyIndex + 1;
            if (newIndex < technologies.length) {
                displayTechnology(newIndex);
            }
        } else {
            const newIndex = currentTechnologyIndex - 1;
            if (newIndex >= 0) {
                displayTechnology(newIndex);
            }
        }
    }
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
