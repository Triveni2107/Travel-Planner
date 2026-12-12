
// =================================
// 1. LOGIN FUNCTIONALITY
// =================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        const errorMessage = document.getElementById("errorMessage");

        if (email !== "" && password !== "") {

            alert("Login Successful! Welcome to Travel Planner.");

            window.location.href = "home.html";

        } else {

            errorMessage.textContent = "Please enter valid details.";

        }

    });

}


// =================================
// 2. LOGIN PAGE TRAVEL QUOTES
// =================================

const loginQuote = document.getElementById("travelQuote");

const quotes = [
    "The world is waiting for you. Pack your dreams!",
    "Life is short and the world is wide.",
    "Collect moments, not things.",
    "Adventure awaits. Go find it!",
    "Travel far, explore more, live fully."
];

if (loginQuote) {

    const randomQuote = Math.floor(Math.random() * quotes.length);

    loginQuote.textContent = quotes[randomQuote];

}


// =================================
// 3. HOME PAGE TRAVEL QUOTES
// =================================

const homeQuote = document.getElementById("homeQuote");

const homeQuotes = [
    "Life is short and the world is wide.",
    "Collect moments, not things.",
    "Adventure awaits. Go find it!",
    "Travel far, explore more, live fully.",
    "The world is waiting for you!",
    "Every journey begins with a single step."
];

if (homeQuote) {

    const randomIndex = Math.floor(Math.random() * homeQuotes.length);

    homeQuote.textContent = homeQuotes[randomIndex];

}


// =================================
// 4. SEARCH DESTINATIONS
// =================================

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

function searchDestinations() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const cards = document.querySelectorAll(".destination-card");

    let found = 0;

    cards.forEach(function(card) {

        const destination = card.dataset.name;

        if (destination.includes(searchValue)) {

            card.style.display = "block";
            found++;

        } else {

            card.style.display = "none";

        }

    });

    const noResults = document.getElementById("noResults");

    noResults.hidden = found !== 0;

    document.getElementById("destinations").scrollIntoView({
        behavior: "smooth"
    });

}

if (searchBtn && searchInput) {

    searchBtn.addEventListener("click", searchDestinations);

    searchInput.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            searchDestinations();
        }

    });

}


// =================================
// 5. VIEW TRIP DETAILS
// =================================

const detailButtons = document.querySelectorAll(".details-btn");

detailButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const details = button.nextElementSibling;

        if (details.hidden) {

            details.hidden = false;
            button.textContent = "Hide Details";

        } else {

            details.hidden = true;
            button.textContent = "View Details";

        }

    });

});


// =================================
// 6. LOGOUT FUNCTIONALITY
// =================================

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function() {

        const confirmLogout = confirm("Are you sure you want to logout?");

        if (confirmLogout) {

            window.location.href = "index.html";

        }

    });

}
