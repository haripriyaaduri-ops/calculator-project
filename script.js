// Login Form Submit
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // Simple check
    if(username === "admin" && password === "1234") {
        window.location.href = "calculator.html";  // Redirect to calculator page
    } else {
        alert("Invalid username or password");
    }
});

// Calculator functions (if needed)
function appendNumber(num) {
    document.getElementById("display").value += num;
}

function calculate() {
    const result = eval(document.getElementById("display").value);
    document.getElementById("display").value = result;
}