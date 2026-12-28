// SmartBiz AI - Main JavaScript

document.addEventListener("DOMContentLoaded", function () {

    console.log("SmartBiz AI is ready!");

    // Language selection
    function changeLanguage(language) {
        localStorage.setItem("smartbiz_language", language);
        alert("Language changed to " + language);
    }

    // Welcome message
    function welcomeUser() {
        const user = localStorage.getItem("smartbiz_user");

        if (user) {
            console.log("Welcome back, " + user);
        }
    }

    // Demo login
    function login() {
        const email = prompt("Enter your email:");

        if (email) {
            localStorage.setItem("smartbiz_user", email);
            alert("Welcome to SmartBiz AI!");
        }
    }

    // Logout
    function logout() {
        localStorage.removeItem("smartbiz_user");
        alert("You have logged out.");
    }

    // AI demo
    function aiAssistant() {
        const question = prompt("What do you need help with?");

        if (question) {
            alert("Your request has been received. AI integration coming soon!");
        }
    }

    // Make functions available
    window.changeLanguage = changeLanguage;
    window.login = login;
    window.logout = logout;
    window.aiAssistant = aiAssistant;

    welcomeUser();

});
