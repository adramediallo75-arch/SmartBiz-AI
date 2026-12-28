// SMARTBIZ AI - MAIN JAVASCRIPT

document.addEventListener("DOMContentLoaded", function () {

console.log("SmartBiz AI is ready!");

// LANGUAGE
function changeLanguage(language) {
    localStorage.setItem("smartbiz_language", language);
    alert("Language preference saved: " + language);
}

// WELCOME USER
function welcomeUser() {
    const user = localStorage.getItem("smartbiz_name");
    const email = localStorage.getItem("smartbiz_email");

    if (user || email) {
        console.log("Welcome to SmartBiz AI!");
    }
}

// LOGIN
function login() {
    window.location.href = "login.html";
}

// LOGOUT
function logout() {
    localStorage.removeItem("smartbiz_name");
    localStorage.removeItem("smartbiz_email");
    localStorage.removeItem("smartbiz_user");

    alert("You have logged out.");
    window.location.href = "index.html";
}

// AI ASSISTANT DEMO
function aiAssistant() {
    const question = prompt("What do you need help with?");

    if (question && question.trim() !== "") {
        alert("Your request has been received. Real AI integration is coming soon!");
    }
}

// OPEN AI TOOLS
function openTool(toolName) {

    const tools = [
        "AI Writer",
        "AI Marketing",
        "AI Business Plan",
        "AI Invoice",
        "AI Translator",
        "AI Assistant"
    ];

    if (!tools.includes(toolName)) {
        alert("Unknown tool.");
        return;
    }

    alert(toolName + " is ready for future AI integration.");
}

// REGISTER FUNCTIONS
window.changeLanguage = changeLanguage;
window.welcomeUser = welcomeUser;
window.login = login;
window.logout = logout;
window.aiAssistant = aiAssistant;
window.openTool = openTool;

welcomeUser();

});
