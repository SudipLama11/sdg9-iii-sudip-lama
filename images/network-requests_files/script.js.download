let problems = [];

const container = document.getElementById("road-container");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const sortSelect = document.getElementById("sort-select");
const resultsCount = document.getElementById("results-count");
const emptyMessage = document.getElementById("empty-message");
const reportForm = document.getElementById("report-form");
const formMessage = document.getElementById("form-message");

// Load saved reports and original data
fetch("data.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Data loading failed");
        }
        return response.json();
    })
    .then(data => {
        const savedProblems = JSON.parse(
            localStorage.getItem("infraTrackReports")
        ) || [];

        const savedFavourites = JSON.parse(
            localStorage.getItem("infraTrackFavourites")
        ) || [];

        problems = [...data, ...savedProblems];

        problems.forEach(problem => {
            problem.favourite = savedFavourites.includes(problem.id);
        });

        filterProblems();
    })
    .catch(error => {
        container.textContent = "Unable to load infrastructure data.";
    });

// Display problems and summary
function displayProblems(data) {
    container.innerHTML = "";

    document.getElementById("total-problems").textContent = data.length;

    document.getElementById("high-problems").textContent =
        data.filter(problem => problem.severity === "High").length;

    const totalHouseholds = data.reduce(
        (total, problem) => total + Number(problem.households), 0
    );

    document.getElementById("total-households").textContent =
        totalHouseholds;

    data.forEach(problem => {
        const card = document.createElement("article");
        card.className = "road-card";

        card.innerHTML = `
            <h3>${problem.location}</h3>
            <p><b>Category:</b> ${problem.type}</p>
            <p><b>Problem:</b> ${problem.problem}</p>
            <p><b>Severity:</b> ${problem.severity}</p>
            <p><b>Affected Households:</b> ${problem.households}</p>
            <p><b>Distance:</b> ${problem.distance || "Not provided"}</p>
            <p><b>Description:</b> ${problem.description}</p>
            <p><b>Date:</b> ${problem.date}</p>
            <button class="favourite-btn" data-id="${problem.id}">
                ${problem.favourite ? "★ Remove Favourite" : "☆ Add Favourite"}
            </button>
        `;

        container.appendChild(card);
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

// Search and filter events
searchInput.addEventListener("input", filterProblems);
categoryFilter.addEventListener("change", filterProblems);
sortSelect.addEventListener("change", filterProblems);

// Favourite buttons using event delegation
container.addEventListener("click", function(event) {
    if (event.target.classList.contains("favourite-btn")) {
        const id = Number(event.target.dataset.id);

        const problem = problems.find(item => item.id === id);

        if (problem) {
            problem.favourite = !problem.favourite;

            const favourites = problems
                .filter(item => item.favourite)
                .map(item => item.id);

            localStorage.setItem(
                "infraTrackFavourites",
                JSON.stringify(favourites)
            );

            filterProblems();
        }
    }
});

// Report form
reportForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const location = document.getElementById("road-name").value.trim();
    const type = document.getElementById("road-location").value;
    const severity = document.getElementById("road-condition").value;
    const households = Number(document.getElementById("road-length").value);
    const description = document.getElementById("road-description").value.trim();

    if (!location || !type || !severity || households < 1 || !description) {
        formMessage.textContent = "Please complete all fields correctly.";
        return;
    }

    const newProblem = {
        id: Date.now(),
        location: location,
        type: type,
        problem: description,
        severity: severity,
        households: households,
        distance: "Not provided",
        description: description,
        source: "Website report",
        date: new Date().toISOString().split("T")[0],
        favourite: false
    };

    problems.push(newProblem);

    const savedReports = problems.filter(
        problem => problem.source === "Website report"
    );

    localStorage.setItem(
        "infraTrackReports",
        JSON.stringify(savedReports)
    );

    reportForm.reset();

    formMessage.textContent = "Your report was submitted successfully!";

    filterProblems();
});