let destinations = [];
let currentDestinationIndex = 0;

document.addEventListener('DOMContentLoaded', async function() {
    console.log('🌍 Initializing Destination Page...');
    
    await loadDestinations();
    
    if (destinations.length > 0) {
        displayDestination(0);
    }
});

async function loadDestinations() {
    const loadingElement = document.getElementById('loading');
    const errorElement = document.getElementById('error');
    const contentElement = document.getElementById('destinationContent');
    
    try {
        showElement(loadingElement);
        hideElement(errorElement);
        hideElement(contentElement);
        
        destinations = await fetchDestinations();
        
        if (!destinations || destinations.length === 0) {
            throw new Error('No destinations found');
        }
        
        hideElement(loadingElement);
        showElement(contentElement);
        
        createDestinationTabs();
        
        console.log(`✅ Loaded ${destinations.length} destinations`);
        
    } catch (error) {
        console.error('Error loading destinations:', error);
        
        hideElement(loadingElement);
        showElement(errorElement);
        hideElement(contentElement);
    }
}

function createDestinationTabs() {
    const tabsContainer = document.getElementById('destinationTabs');
    
    if (!tabsContainer) return;
    
    tabsContainer.innerHTML = '';
    
    destinations.forEach((destination, index) => {
        const button = document.createElement('button');
        button.className = 'destination-tab';
        button.textContent = destination.name.toUpperCase();
        button.setAttribute('role', 'tab');
        button.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
        
        if (index === 0) {
            button.classList.add('active');
        }
        
        button.addEventListener('click', function() {
            displayDestination(index);
        });
        
        tabsContainer.appendChild(button);
    });
}

function displayDestination(index) {
    if (!destinations || index < 0 || index >= destinations.length) {
        console.error('Invalid destination index:', index);
        return;
    }
    
    currentDestinationIndex = index;
    const destination = destinations[index];
    
    const planetImage = document.getElementById('planetImage');
    if (planetImage) {
        planetImage.src = destination.images.png;
        planetImage.alt = destination.name;
    }
    
    const planetName = document.getElementById('planetName');
    if (planetName) {
        planetName.textContent = destination.name.toUpperCase();
    }
    
    const planetDescription = document.getElementById('planetDescription');
    if (planetDescription) {
        planetDescription.textContent = destination.description;
    }
    
    const planetDistance = document.getElementById('planetDistance');
    if (planetDistance) {
        planetDistance.textContent = destination.distance.toUpperCase();
    }
    
    const planetTravel = document.getElementById('planetTravel');
    if (planetTravel) {
        planetTravel.textContent = destination.travel.toUpperCase();
    }
    
    updateActiveTabs(index);
    
    console.log(`📍 Displaying: ${destination.name}`);
}

function updateActiveTabs(activeIndex) {
    const tabs = document.querySelectorAll('.destination-tab');
    
    tabs.forEach((tab, index) => {
        if (index === activeIndex) {
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
        } else {
            tab.classList.remove('active');
            tab.setAttribute('aria-selected', 'false');
        }
    });
}

document.addEventListener('keydown', function(e) {
    if (!destinations || destinations.length === 0) return;
    
    if (e.key === 'ArrowLeft') {
        const newIndex = currentDestinationIndex - 1;
        if (newIndex >= 0) {
            displayDestination(newIndex);
        }
    }
    
    if (e.key === 'ArrowRight') {
        const newIndex = currentDestinationIndex + 1;
        if (newIndex < destinations.length) {
            displayDestination(newIndex);
        }
    }
});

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
