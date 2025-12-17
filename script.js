const fakeDestinations = [
    //  International Destinations
    { name: "Paris, France", region: "Europe", flag: "🇫🇷", population: "2.1M", language: "French" },
    { name: "Tokyo, Japan", region: "Asia", flag: "🇯🇵", population: "9.3M", language: "Japanese" },
    { name: "New York, USA", region: "Americas", flag: "🇺🇸", population: "8.4M", language: "English" },
    { name: "Sydney, Australia", region: "Oceania", flag: "🇦🇺", population: "5.3M", language: "English" },
    { name: "Cairo, Egypt", region: "Africa", flag: "🇪🇬", population: "9.5M", language: "Arabic" },
    { name: "Rome, Italy", region: "Europe", flag: "🇮🇹", population: "2.8M", language: "Italian" },
    { name: "Bangkok, Thailand", region: "Asia", flag: "🇹🇭", population: "10.5M", language: "Thai" },
    { name: "Rio de Janeiro, Brazil", region: "Americas", flag: "🇧🇷", population: "6.7M", language: "Portuguese" },

    // 🇮🇳 India – Major Cities
    { name: "New Delhi, India", region: "Asia", flag: "🇮🇳", population: "32M", language: "Hindi" },
    { name: "Mumbai, Maharashtra, India", region: "Asia", flag: "🇮🇳", population: "20.4M", language: "Marathi / Hindi" },
    { name: "Bengaluru, Karnataka, India", region: "Asia", flag: "🇮🇳", population: "12.3M", language: "Kannada" },
    { name: "Chennai, Tamil Nadu, India", region: "Asia", flag: "🇮🇳", population: "11.5M", language: "Tamil" },
    { name: "Kolkata, West Bengal, India", region: "Asia", flag: "🇮🇳", population: "14.9M", language: "Bengali" },

    //  Andhra Pradesh
    { name: "Visakhapatnam, Andhra Pradesh, India", region: "Asia", flag: "🇮🇳", population: "2.4M", language: "Telugu" },
    { name: "Vijayawada, Andhra Pradesh, India", region: "Asia", flag: "🇮🇳", population: "1.9M", language: "Telugu" },
    { name: "Tirupati, Andhra Pradesh, India", region: "Asia", flag: "🇮🇳", population: "0.5M", language: "Telugu" },
    { name: "Guntur, Andhra Pradesh, India", region: "Asia", flag: "🇮🇳", population: "0.8M", language: "Telugu" },

    //  Telangana
    { name: "Hyderabad, Telangana, India", region: "Asia", flag: "🇮🇳", population: "10.5M", language: "Telugu / Urdu" },
    { name: "Warangal, Telangana, India", region: "Asia", flag: "🇮🇳", population: "0.8M", language: "Telugu" },
    { name: "Nizamabad, Telangana, India", region: "Asia", flag: "🇮🇳", population: "0.6M", language: "Telugu" },
    { name: "Karimnagar, Telangana, India", region: "Asia", flag: "🇮🇳", population: "0.4M", language: "Telugu" },

    //  Other Popular Indian Destinations
    { name: "Jaipur, Rajasthan, India", region: "Asia", flag: "🇮🇳", population: "4.1M", language: "Hindi" },
    { name: "Agra, Uttar Pradesh, India", region: "Asia", flag: "🇮🇳", population: "1.7M", language: "Hindi" },
    { name: "Goa, India", region: "Asia", flag: "🇮🇳", population: "1.5M", language: "Konkani" },
    { name: "Kochi, Kerala, India", region: "Asia", flag: "🇮🇳", population: "2.1M", language: "Malayalam" }
];

const destinationsDiv = document.getElementById('destinations');
const loadBtn = document.getElementById('load-btn');
const filterEurope = document.getElementById('filter-europe');
const filterAsia = document.getElementById('filter-asia');
const showAll = document.getElementById('show-all');
const loading = document.getElementById('loading');
const countSpan = document.getElementById('count');
const timeSpan = document.getElementById('time');

let allDestinations = [];
function fakeApiCall() {
    return new Promise((resolve) => {
        const delay = Math.random() * 1000 + 1000;
        
        setTimeout(() => {
            resolve([...fakeDestinations]); // Return a copy of our data
        }, delay);
    });
}
function showLoading(show) {
    loading.style.display = show ? 'block' : 'none';
}

function displayDestinations(destinations) {
    destinationsDiv.innerHTML = '';
    
    if (destinations.length === 0) {
        destinationsDiv.innerHTML = '<p>No destinations found!</p>';
        return;
    }
    
    destinations.forEach(destination => {
        const card = document.createElement('div');
        card.className = 'destination-card';
        
        card.innerHTML = `
            <div class="flag">${destination.flag}</div>
            <h3>${destination.name}</h3>
            <p><strong>Region:</strong> ${destination.region}</p>
            <p><strong>Population:</strong> ${destination.population}</p>
            <p><strong>Language:</strong> ${destination.language}</p>
        `;
        
        destinationsDiv.appendChild(card);
    });

    countSpan.textContent = destinations.length;
    const now = new Date();
    timeSpan.textContent = now.toLocaleTimeString();
}
async function loadDestinations() {
    showLoading(true);
    
    try {
        const data = await fakeApiCall();
        allDestinations = data;
        displayDestinations(allDestinations);
        console.log('Data loaded successfully!');
    } catch (error) {
        console.error('Error loading data:', error);
        destinationsDiv.innerHTML = '<p>Error loading destinations. Please try again.</p>';
    } finally {
        showLoading(false);
    }
}
function filterByRegion(region) {
    if (region === 'all') {
        displayDestinations(allDestinations);
    } else {
        const filtered = allDestinations.filter(dest => dest.region === region);
        displayDestinations(filtered);
    }
}
loadBtn.addEventListener('click', () => {
    loadDestinations();
});

filterEurope.addEventListener('click', () => {
    if (allDestinations.length === 0) {
        alert('Please load destinations first!');
        return;
    }
    filterByRegion('Europe');
});

filterAsia.addEventListener('click', () => {
    if (allDestinations.length === 0) {
        alert('Please load destinations first!');
        return;
    }
    filterByRegion('Asia');
});

showAll.addEventListener('click', () => {
    if (allDestinations.length === 0) {
        alert('Please load destinations first!');
        return;
    }
    filterByRegion('all');
});
async function loadWithRealAPI() {
    try {
        // This is a real, simple API - but we'll keep it commented for beginners
        /*
        const response = await fetch('https://restcountries.com/v3.1/all');
        const countries = await response.json();
        console.log('Real API loaded', countries.length, 'countries');
        */
    } catch (error) {
        console.log('Real API failed, using fake data');
    }
}
function chainExample() {
    console.log("=== Promise Chaining Example ===");
    const myPromise = new Promise((resolve) => {
        setTimeout(() => {
            resolve("First step completed");
        }, 1000);
    });
    myPromise
        .then((result) => {
            console.log(result);
            return "Second step completed";
        })
        .then((result) => {
            console.log(result);
            return "Third step completed";
        })
        .then((result) => {
            console.log(result);
            console.log("All steps done!");
        })
        .catch((error) => {
            console.error("Error:", error);
        });
}
window.addEventListener('load', () => {
    console.log("Page loaded!");
    chainExample(); 
});
console.log("Travel website loaded. Click 'Load Destinations' to begin!");