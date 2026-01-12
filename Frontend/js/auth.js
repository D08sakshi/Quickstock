const BASE_URL = "http://localhost:5000/api/auth";

// LOGIN
function login() {
    fetch(`${BASE_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            username: document.getElementById("loginUsername").value,
            password: document.getElementById("loginPassword").value
        })
    })
    .then(res => res.json())
    .then(data => {
    document.getElementById("loginMsg").innerText = data.message;

    if (data.success) {
        // ✅ STORE SESSION
        localStorage.setItem("loggedIn", "true");
        localStorage.setItem("role", data.role);
        localStorage.setItem(
            "username",
            document.getElementById("loginUsername").value
        );

        if (data.role === "admin") {
            window.location.href = "admin-dashboard.html";
        } 
        else if (data.role === "customer") {
            window.location.href = "customer-dashboard.html";
        }
    }
})

    .catch(err => console.error(err));
}

// REGISTER
function register() {
    fetch(`${BASE_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            username: document.getElementById("regUsername").value,
            password: document.getElementById("regPassword").value,
            role: document.getElementById("role").value
        })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("regMsg").innerText = data.message;
    })
    .catch(err => console.error(err));
}
