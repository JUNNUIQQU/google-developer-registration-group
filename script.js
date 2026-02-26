function showAuth() {
    document.getElementById("intro").classList.add("hidden");
    document.getElementById("authBox").classList.remove("hidden");
}

function showRegister() {
    document.getElementById("authBox").classList.add("hidden");
    document.getElementById("registerBox").classList.remove("hidden");
}

function submitForm(event) {
    event.preventDefault();
    document.getElementById("successMsg").innerText =
        "🎉 Congratulations Trainer! You are registered. We will call you soon!";
}