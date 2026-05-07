// Use event delegation to handle all mode sections
document.addEventListener("click", (e) => {
    // Check dark mode section
    const darkMode = document.getElementById("dark_modeId");
    const lightMode = document.getElementById("light_modeId");
    
    // Get which mode is active
    const isDarkModeActive = !darkMode.classList.contains("hidden");
    const isLightModeActive = !lightMode.classList.contains("hidden");
    
    // About button
    if (e.target.closest("#dark_modeId #top-left1") || e.target.closest("#light_modeId #top-left1")) {
        console.log("About button clicked");
        window.open("https://about.google/", "_blank");
    }
    
    // Store button
    if (e.target.closest("#dark_modeId #top-left2") || e.target.closest("#light_modeId #top-left2")) {
        console.log("Store button clicked");
        window.open("https://store.google.com/", "_blank");
    }
    
    // Gmail button
    if (e.target.closest("#dark_modeId #top-right1") || e.target.closest("#light_modeId #top-right1")) {
        console.log("Gmail button clicked");
        window.open("https://workspace.google.com/intl/en-US/gmail/", "_blank");
    }
    
    // Images button
    if (e.target.closest("#dark_modeId #top-right3") || e.target.closest("#light_modeId #top-right3")) {
        console.log("Image button clicked");
        window.open("https://www.google.com/imghp", "_blank");
    }
    
    // Sign in button
    if (e.target.closest("#sign-in-btn")) {
        console.log("Sign in button clicked");
        window.open("https://accounts.google.com/v3/signin/identifier?continue=https%3A%2F%2Fwww.google.com%2F&dsh=S1478351541%3A1768830591281913&ec=futura_exp_og_so_72776762_e&hl=en&ifkv=AXbMIuAJ6MZfcXFH7zDueOsAJNRoiBWXibTKQumGMK3bfNkWFD7vVYjx4zv6MzjPeBdQgrf-i8rOYw&passive=true&flowName=GlifWebSignIn&flowEntry=ServiceLogin", "_blank");
    }
    
    // Lucky button
    if (e.target.closest("#button2")) {
        console.log("I'm feeling Lucky button clicked");
        window.open("https://doodles.google/", "_blank");
    }
    
    // Advertising button
    if (e.target.closest("#ads")) {
        console.log("Advertising button clicked");
        window.open("https://business.google.com/in/google-ads/", "_blank");
    }
    
    // Business button
    if (e.target.closest("#business")) {
        console.log("Business button clicked");
        window.open("https://business.google.com/in/business-profile/", "_blank");
    }
    
    // How Search Works button
    if (e.target.closest("#howSearchWorks")) {
        console.log("How Search Works button clicked");
        window.open("https://www.google.com/search/howsearchworks/?fg=1", "_blank");
    }
    
    // Privacy button
    if (e.target.closest("#privacy")) {
        console.log("Privacy button clicked");
        window.open("https://policies.google.com/privacy", "_blank");
    }
    
    // Terms button
    if (e.target.closest("#terms")) {
        console.log("Terms button clicked");
        window.open("https://policies.google.com/terms?", "_blank");
    }
    
    // Settings button
    if (e.target.closest("#settings")) {
        console.log("Settings button clicked");
        window.open("https://www.google.com/preferences", "_blank");
    }
    
    // Flask/Labs button
    if (e.target.closest("#flask")) {
        console.log("Flask button clicked");
        window.open("https://labs.google.com/search?source=hp", "_blank");
    }
    
    // Google apps icons
    const appIcons = {
        "Account_icon": "https://www.google.com/account/about/?hl=en-US",
        "Search_icon": "https://www.google.com/",
        "Maps_icon": "https://www.google.com/maps",
        "YouTube_icon": "https://www.youtube.com/",
        "News_icon": "https://news.google.com/",
        "Gmail_icon": "https://workspace.google.com/intl/en-US/gmail/",
        "Meet_icon": "https://workspace.google.com/products/meet/",
        "Chat_icon": "https://workspace.google.com/products/chat/",
        "Contacts_icon": "https://accounts.google.com/v3/signin/identifier?continue=https%3A%2F%2Fcontacts.google.com%2F&dsh=S-1928087219%3A1769019267219729&followup=https%3A%2F%2Fcontacts.google.com%2F&ifkv=AXbMIuBs7jL_L2nZKh-WSDHJszRvx2spOUMAH50DNcnceov2eEk492BsJDtGhyiAik1dtvS1f83uDg&passive=1209600&flowName=GlifWebSignIn&flowEntry=ServiceLogin",
        "Drive_icon": "https://workspace.google.com/intl/en-US/products/drive/",
        "Calendar_icon": "https://workspace.google.com/intl/en-US/products/calendar/",
        "play_icon": "https://play.google.com/store/games?device=windows"
    };
    
    for (const [iconId, url] of Object.entries(appIcons)) {
        if (e.target.closest(`#${iconId}`)) {
            console.log(`${iconId} clicked`);
            window.open(url, "_blank");
        }
    }
});

const searchInput = document.getElementById("searchInput");
const searchInput1 = document.getElementById("searchInput1");
const searchBtn = document.getElementById("searchBtn");

// Plus icon dropdown functionality
const plusIcons = document.querySelectorAll("#plusIcon");
const uploadSelects = document.querySelectorAll("#uploadSelect");

plusIcons.forEach((plusIcon, index) => {
    plusIcon.addEventListener("click", () => {
        console.log("Plus icon clicked");
        const dropdown = uploadSelects[index];
        if (dropdown) {
            dropdown.classList.toggle("show");
        }
    });
});

// Function to perform search for dark mode
function performSearch() {
    const query = searchInput.value.trim();

    if (query === "") return; // do nothing if empty

    const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(
        query
    )}`;

    window.open(googleUrl, "_self");
}

// Function to perform search for light mode
function performSearch1() {
    const query = searchInput1.value.trim();

    if (query === "") return; // do nothing if empty

    const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(
        query
    )}`;

    window.open(googleUrl, "_self");
}

// Click on button (dark mode)
searchBtn.addEventListener("click", performSearch);

// Press Enter key (dark mode)
if (searchInput) {
    searchInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            performSearch();
        }
    });
}

// Click on button (light mode)
const searchBtn1 = document.getElementById("searchBtn");
if (searchBtn1) {
    searchBtn1.addEventListener("click", performSearch1);
}

// Press Enter key (light mode)
if (searchInput1) {
    searchInput1.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            performSearch1();
        }
    });
}

//Google apps menu toggle
const googleAppLogos = document.querySelectorAll("#google_app_logo");
const googleTooltips = document.querySelectorAll("#google-apps-tooltip");

googleAppLogos.forEach((logo, index) => {
    logo.addEventListener("click", (e) => {
        e.stopPropagation();
        console.log("google-tooltip is clicked");
        const tooltip = googleTooltips[index];
        if (tooltip) {
            tooltip.classList.toggle("show");
        }
    });
});

// Close menu when clicking elsewhere
document.addEventListener("click", (e) => {
    if (!e.target.closest("#google_app_logo") && !e.target.closest("#google-apps-tooltip")) {
        googleTooltips.forEach((tooltip) => tooltip.classList.remove("show"));
    }
});

// Dark mode and Light mode toggle functionality
const toggleBtn = document.getElementById("themeToggle");
const darkDiv = document.getElementById("dark_modeId");

const toggleBtn2 = document.getElementById("themeToggle2");
const lightDiv = document.getElementById("light_modeId");

darkDiv.classList.remove("hidden");
lightDiv.classList.add("hidden");

toggleBtn.addEventListener("click", () => {
    if (!darkDiv.classList.contains("hidden")) {
        // show light, hide dark
        darkDiv.classList.add("hidden");
        lightDiv.classList.remove("hidden");
        console.log("moon clicked activated");
    }
});

toggleBtn2.addEventListener("click", () => {
    if (!lightDiv.classList.contains("hidden")) {
        // show dark, hide light
        lightDiv.classList.add("hidden");
        darkDiv.classList.remove("hidden");
        console.log("sun clicked activated");
    }
});