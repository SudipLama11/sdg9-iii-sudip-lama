let problems = [];

const container = document.getElementById("road-container");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const sortSelect = document.getElementById("sort-select");
const resultsCount = document.getElementById("results-count");
const emptyMessage = document.getElementById("empty-message");

// Load data from data.json
fetch("data.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Data could not be loaded");
        }
        return response.json();
    })
    .then(data => {
        problems = data;
        filterProblems();
    })
    .catch(error => {
        container.innerHTML = "Unable to load infrastructure data.";
    });

// Display problems
function displayProblems(data) {
    container.innerHTML = "";

    data.forEach(problem => {
        container.innerHTML += `
            <article class="road-card">
                <h3>${problem.location}</h3>
                <p><b>Category:</b> ${problem.type}</p>
                <p><b>Problem:</b> ${problem.problem}</p>
                <p><b>Severity:</b> ${problem.severity}</p>
                <p><b>Affected Households:</b> ${problem.households}</p>
                <p><b>Distance:</b> ${problem.distance}</p>
                <p><b>Description:</b> ${problem.description}</p>
                <p><b>Date:</b> ${problem.date}</p>
            </article>
        `;
    });

    resultsCount.textContent = `Showing ${data.length} of ${problems.length} problems`;

    if (data.length === 0) {
        emptyMessage.textContent = "No matching problems found.";
    } else {
        emptyMessage.textContent = "";
    }
}

// Search, filter and sort
function filterProblems() {
    const search = searchInput.value.toLowerCase().trim();
    const category = categoryFilter.value;
    const sort = sortSelect.value;

    let filtered = problems.filter(problem => {
        const matchesSearch =
            problem.location.toLowerCase().includes(search) ||
            problem.problem.toLowerCase().includes(search) ||
            problem.type.toLowerCase().includes(search) ||
            problem.severity.toLowerCase().includes(search) ||
            problem.description.toLowerCase().includes(search);

        const matchesCategory =
            category === "all" || problem.type === category;

        return matchesSearch && matchesCategory;
    });

    if (sort === "low-high") {
        filtered.sort((a, b) => a.households - b.households);
    }

    if (sort === "high-low") {
        filtered.sort((a, b) => b.households - a.households);
    }

    displayProblems(filtered);
}

// Search while typing
searchInput.addEventListener("input", filterProblems);

// Filter by category
categoryFilter.addEventListener("change", filterProblems);

// Sort by households
sortSelect.addEventListener("change", filterProblems);