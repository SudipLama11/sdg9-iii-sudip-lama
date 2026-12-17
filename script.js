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
            throw new Error("Data loading failed");
        }
        return response.json();
    })
    .then(data => {
        problems = data;
        filterProblems();
    })
    .catch(error => {
        container.textContent = "Unable to load infrastructure data.";
    });

// Display problems
function displayProblems(data) {
    container.innerHTML = "";

    // Update summary statistics
    document.getElementById("total-problems").textContent = data.length;

    document.getElementById("high-problems").textContent =
        data.filter(problem => problem.severity === "High").length;

    const totalHouseholds = data.reduce(
        (total, problem) => total + Number(problem.households), 0
    );

    document.getElementById("total-households").textContent =
        totalHouseholds;

    // Display problem cards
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

    resultsCount.textContent =
        `Showing ${data.length} of ${problems.length} problems`;

    emptyMessage.textContent = data.length === 0
        ? "No matching problems found."
        : "";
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

// Event listeners
searchInput.addEventListener("input", filterProblems);
categoryFilter.addEventListener("change", filterProblems);
sortSelect.addEventListener("change", filterProblems);