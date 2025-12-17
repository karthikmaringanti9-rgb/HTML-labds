// -------------------------
// API CALL 1 (async/await)
// Get travel destinations
// -------------------------
async function loadDestinations() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    return response.json();  // returns a Promise
}

// -------------------------
// API CALL 2 (Promise chaining)
// Load weather info for each destination
// -------------------------
function loadWeather(userId) {
    return fetch(`https://jsonplaceholder.typicode.com/todos/${userId}`)
        .then(res => res.json());  // Promise chaining
}

// -------------------------
// Combine API calls + update UI
// -------------------------
async function loadTravelData() {
    const container = document.getElementById("travelContainer");
    container.innerHTML = "<p>Loading travel data...</p>";

    try {
        // 1) Fetch destination list using async/await
        const destinations = await loadDestinations();

        // 2) For each destination, fetch weather using Promise chaining
        const cards = await Promise.all(
            destinations.map(async (dest) => {
                const weather = await loadWeather(dest.id); // async + Promise chain

                return `
                    <div class="travel-card">
                        <h3>${dest.name}</h3>
                        <p><strong>City:</strong> ${dest.address.city}</p>
                        <p><strong>Email:</strong> ${dest.email}</p>
                        <p><strong>Weather:</strong> ${weather.title}</p>
                    </div>
                `;
            })
        );

        // 3) Update DOM with all cards
        container.innerHTML = cards.join("");

    } catch (error) {
        container.innerHTML = "<p>Failed to load data.</p>";
        console.error("Error loading travel data:", error);
    }
}

// -------------------------
// Button → trigger API loading
// -------------------------
document.getElementById("loadDataBtn").addEventListener("click", loadTravelData);
