
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");

const resultsSection = document.getElementById("results-section");
const resultsHeading = document.getElementById("results-heading");
const resultsContainer = document.getElementById("results-container");

// Search button functionality
searchBtn.addEventListener("click", searchRecommendations);

// Clear button functionality
clearBtn.addEventListener("click", clearResults);

// Search when Enter is pressed
searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchRecommendations();
    }
});

async function searchRecommendations() {

    const keyword = searchInput.value.trim().toLowerCase();

    let category;

    // Identify the search category
    if (keyword === "beach" || keyword === "beaches") {
        category = "beaches";
    }
    else if (keyword === "temple" || keyword === "temples") {
        category = "temples";
    }
    else if (keyword === "country" || keyword === "countries") {
        category = "countries";
    }
    else {
        resultsSection.style.display = "block";
        resultsHeading.textContent = "No matching category found";
        resultsContainer.innerHTML = "";
        return;
    }

    try {

        // Fetch data from JSON file
        const response = await fetch("travel_recommendation_api.json");

        if (!response.ok) {
            throw new Error("Unable to fetch travel data");
        }

        const data = await response.json();

        let recommendations = [];

        // Get recommendations according to category
        if (category === "beaches") {
            recommendations = data.beaches;
        }
        else if (category === "temples") {
            recommendations = data.temples;
        }
        else if (category === "countries") {

            // Get cities from all countries
            data.countries.forEach(country => {
                country.cities.forEach(city => {
                    recommendations.push(city);
                });
            });

        }

        displayResults(recommendations, category);

    }
    catch (error) {

        console.error("Error:", error);

        resultsSection.style.display = "block";
        resultsHeading.textContent = "Something went wrong!";
        resultsContainer.innerHTML =
            "<p>Unable to load recommendations. Please try again.</p>";

    }
}


// Display recommendations on the page
function displayResults(recommendations, category) {

    resultsContainer.innerHTML = "";

    resultsSection.style.display = "block";

    resultsHeading.textContent =
        "Recommended " + category.charAt(0).toUpperCase() + category.slice(1);

    recommendations.forEach(place => {

        const card = document.createElement("div");
        card.className = "result-card";

        const image = document.createElement("img");
        image.src = place.imageUrl;
        image.alt = place.name;

        const heading = document.createElement("h3");
        heading.textContent = place.name;

        const description = document.createElement("p");
        description.textContent = place.description;

        card.appendChild(image);
        card.appendChild(heading);
        card.appendChild(description);

        resultsContainer.appendChild(card);

    });

}


// Clear search results
function clearResults() {

    searchInput.value = "";

    resultsContainer.innerHTML = "";

    resultsHeading.textContent = "";

    resultsSection.style.display = "none";

}
