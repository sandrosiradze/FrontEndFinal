let crewMembers = [];
let currentCrewIndex = 0;

document.addEventListener('DOMContentLoaded', async function() {
    console.log('👨‍🚀 Initializing Crew Page...');
    
    await loadCrew();

    if (crewMembers.length > 0) {
        displayCrewMember(0);
    }
});

async function loadCrew() {
    const loadingElement = document.getElementById('loading');
    const errorElement = document.getElementById('error');
    const contentElement = document.getElementById('crewContent');
    
    try {
        showElement(loadingElement);
        hideElement(errorElement);
        hideElement(contentElement);
        
        crewMembers = await fetchCrew();
        
        if (!crewMembers || crewMembers.length === 0) {
            throw new Error('No crew members found');
        }
        
        hideElement(loadingElement);
        showElement(contentElement);
        
        createCrewPagination();
        
        console.log(`✅ Loaded ${crewMembers.length} crew members`);
        
    } catch (error) {
        console.error('Error loading crew:', error);
        
        hideElement(loadingElement);
        showElement(errorElement);
        hideElement(contentElement);
    }
}

function createCrewPagination() {
    const paginationContainer = document.getElementById('crewPagination');
    
    if (!paginationContainer) return;
    
    paginationContainer.innerHTML = '';
    
    crewMembers.forEach((member, index) => {
        const button = document.createElement('button');
        button.className = 'crew-dot';
        button.setAttribute('aria-label', `View ${member.name}`);
        
        if (index === 0) {
            button.classList.add('active');
        }
        
        button.addEventListener('click', function() {
            displayCrewMember(index);
        });
        
        paginationContainer.appendChild(button);
    });
}

function displayCrewMember(index) {
    if (!crewMembers || index < 0 || index >= crewMembers.length) {
        console.error('Invalid crew member index:', index);
        return;
    }
    
    currentCrewIndex = index;
    const member = crewMembers[index];
    
    const crewRole = document.getElementById('crewRole');
    if (crewRole) {
        crewRole.textContent = member.role.toUpperCase();
    }

    const crewName = document.getElementById('crewName');
    if (crewName) {
        crewName.textContent = member.name.toUpperCase();
    }
    
    const crewBio = document.getElementById('crewBio');
    if (crewBio) {
        crewBio.textContent = member.bio;
    }
    
    const crewImage = document.getElementById('crewImage');
    if (crewImage) {
        crewImage.src = member.images.png;
        crewImage.alt = member.name;
    }
    
    updateActiveDots(index);
    
    console.log(`👤 Displaying: ${member.name} (${member.role})`);
}

function updateActiveDots(activeIndex) {
    const dots = document.querySelectorAll('.crew-dot');
    
    dots.forEach((dot, index) => {
        if (index === activeIndex) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

document.addEventListener('keydown', function(e) {
    if (!crewMembers || crewMembers.length === 0) return;
    
    if (e.key === 'ArrowLeft') {
        const newIndex = currentCrewIndex - 1;
        if (newIndex >= 0) {
            displayCrewMember(newIndex);
        }
    }
    
    if (e.key === 'ArrowRight') {
        const newIndex = currentCrewIndex + 1;
        if (newIndex < crewMembers.length) {
            displayCrewMember(newIndex);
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
