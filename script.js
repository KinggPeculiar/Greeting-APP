function greet() {
    let name = document.getElementById("name").value;
    let time = document.getElementById("time").value.toLowerCase();
    
    if (!name) {
    name = "Friend";
    }

    let message = "";

    switch (time) {
    case "morning":
        message = `Good morning, ${name}!`;
        break;
    case "afternoon":
        message = `Good afternoon, ${name}!`;
        break;
    case "evening":
        message = `Good evening, ${name}!`;
        break;
    default:
        message = `Hello, ${name}! Please pick a valid time.`;
    }

    document.getElementById("greeting").textContent = message;
}
