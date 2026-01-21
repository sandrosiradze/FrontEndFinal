const API_URL = 'https://raw.githubusercontent.com/bekkalomsadze/API-space-tourism/refs/heads/main/data.json';

async function fetchSpaceData() {
    try {
        console.log('📡 Fetching space data from API...');
        
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        console.log('✅ Space data fetched successfully');
        return data;
        
    } catch (error) {
        console.error('❌ Error fetching space data:', error);
        
        return null;
    }
}

async function fetchDestinations() {
    try {
        const data = await fetchSpaceData();
        
        if (!data || !data.destinations) {
            throw new Error('Destinations data not available');
        }
        
        console.log(`📍 Loaded ${data.destinations.length} destinations`);
        return data.destinations;
        
    } catch (error) {
        console.error('Error fetching destinations:', error);
        return [];
    }
}

async function fetchCrew() {
    try {
        const data = await fetchSpaceData();
        
        if (!data || !data.crew) {
            throw new Error('Crew data not available');
        }
        
        console.log(`👨‍🚀 Loaded ${data.crew.length} crew members`);
        return data.crew;
        
    } catch (error) {
        console.error('Error fetching crew:', error);
        return [];
    }
}

async function fetchTechnology() {
    try {
        const data = await fetchSpaceData();
        
        if (!data || !data.technology) {
            throw new Error('Technology data not available');
        }
        
        console.log(`🚀 Loaded ${data.technology.length} technologies`);
        return data.technology;
        
    } catch (error) {
        console.error('Error fetching technology:', error);
        return [];
    }
}

async function fetchWithRetry(url, retries = 3, delay = 1000) {
    for (let i = 0; i < retries; i++) {
        try {
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            
            const data = await response.json();
            return data;
            
        } catch (error) {
            console.warn(`Attempt ${i + 1} failed:`, error.message);
            
            if (i === retries - 1) {
                console.error('All retry attempts failed');
                return null;
            }
            
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
    
    return null;
}

const apiCache = {
    data: null,
    timestamp: null,
    ttl: 5 * 60 * 1000,
    
    get() {
        if (!this.data || !this.timestamp) {
            return null;
        }
        
        const isExpired = Date.now() - this.timestamp > this.ttl;
        
        if (isExpired) {
            console.log('⏱️ Cache expired, fetching fresh data...');
            this.clear();
            return null;
        }
        
        console.log('💾 Using cached data');
        return this.data;
    },
    
    set(data) {
        this.data = data;
        this.timestamp = Date.now();
    },
    
    clear() {
        this.data = null;
        this.timestamp = null;
    }
};

async function fetchSpaceDataWithCache(useCache = true) {
    if (useCache) {
        const cached = apiCache.get();
        if (cached) {
            return cached;
        }
    }
    
    const data = await fetchSpaceData();
    
    if (data && useCache) {
        apiCache.set(data);
    }
    
    return data;
}