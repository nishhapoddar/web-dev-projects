// Fetch data from the JSON file
let travelData = {};

fetch('./travel.json')
  .then(response => response.json())
  .then(data => {
    travelData = data;
    console.log('Travel data loaded successfully:', data);
  })
  .catch(error => {
    console.error('Error fetching travel data:', error);
  });

// Get DOM elements
const searchBtn = document.getElementById('searchBtn');
const resetBtn = document.getElementById('resetBtn');
const searchInput = document.getElementById('searchInput');
const resultsContainer = document.getElementById('results');

// Event listeners
searchBtn.addEventListener('click', handleSearch);
resetBtn.addEventListener('click', handleReset);
searchInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    handleSearch();
  }
});

// Handle search function
function handleSearch() {
  const keyword = searchInput.value.trim().toLowerCase();
  
  if (!keyword) {
    alert('Please enter a keyword to search');
    return;
  }

  resultsContainer.innerHTML = '';

  // Array of keywords for different categories
  const beachKeywords = ['beach', 'beaches'];
  const templeKeywords = ['temple', 'temples'];
  const countryKeywords = ['country', 'countries', 'australia', 'japan', 'brazil'];

  let results = [];

  // Check for beaches
  if (beachKeywords.some(k => keyword.includes(k))) {
    results = results.concat(travelData.beaches || []);
  }

  // Check for temples
  if (templeKeywords.some(k => keyword.includes(k))) {
    results = results.concat(travelData.temples || []);
  }

  // Check for countries
  if (travelData.countries) {
    travelData.countries.forEach(country => {
      if (
        keyword.includes(country.name.toLowerCase()) ||
        countryKeywords.some(k => keyword.includes(k))
      ) {
        results = results.concat(country.cities || []);
      }
    });
  }

  // Display results
  if (results.length > 0) {
    displayResults(results);
  } else {
    resultsContainer.innerHTML = '<p class="no-results">No destinations found. Try searching for "beach", "temple", or country names.</p>';
  }
}

// Display results function
function displayResults(results) {
  resultsContainer.innerHTML = '';

  results.forEach(result => {
    const resultCard = document.createElement('div');
    resultCard.className = 'result-card';

    // Get the time zone for the destination if available
    let timeInfo = '';
    if (result.name && result.name.includes('Tokyo')) {
      timeInfo = getTimeInTimeZone('Asia/Tokyo');
    } else if (result.name && result.name.includes('Sydney')) {
      timeInfo = getTimeInTimeZone('Australia/Sydney');
    } else if (result.name && result.name.includes('Rio')) {
      timeInfo = getTimeInTimeZone('America/Sao_Paulo');
    } else if (result.name && result.name.includes('Kyoto')) {
      timeInfo = getTimeInTimeZone('Asia/Tokyo');
    } else if (result.name && result.name.includes('Melbourne')) {
      timeInfo = getTimeInTimeZone('Australia/Melbourne');
    } else if (result.name && result.name.includes('São Paulo')) {
      timeInfo = getTimeInTimeZone('America/Sao_Paulo');
    } else if (result.name && result.name.includes('Bora Bora')) {
      timeInfo = getTimeInTimeZone('Pacific/Tahiti');
    } else if (result.name && result.name.includes('Copacabana')) {
      timeInfo = getTimeInTimeZone('America/Rio_Branco');
    } else if (result.name && result.name.includes('Angkor')) {
      timeInfo = getTimeInTimeZone('Asia/Bangkok');
    } else if (result.name && result.name.includes('Taj')) {
      timeInfo = getTimeInTimeZone('Asia/Kolkata');
    }

    resultCard.innerHTML = `
      <img src="${result.imageUrl}" alt="${result.name}" onerror="this.src='https://via.placeholder.com/300x250?text=No+Image'">
      <div class="result-content">
        <h3>${result.name}</h3>
        <p>${result.description}</p>
        ${timeInfo ? `<p class="result-time">${timeInfo}</p>` : ''}
      </div>
    `;

    resultsContainer.appendChild(resultCard);
  });
}

// Get time in specific timezone (Optional Task 10)
function getTimeInTimeZone(timeZone) {
  const options = {
    timeZone: timeZone,
    hour12: true,
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric'
  };

  const currentTime = new Date().toLocaleTimeString('en-US', options);
  return `🕐 Current Time: ${currentTime}`;
}

// Handle reset function
function handleReset() {
  searchInput.value = '';
  resultsContainer.innerHTML = '';
}

console.log('Travel website script loaded successfully');
