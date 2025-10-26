function validateForm() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Email regex validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (email === "" || password === "") {
        alert("❌ Please fill all the fields!");
    }
    else if (!email.match(emailPattern)) {
        alert("⚠️ Please enter a valid email address!");
    }
    else if (password.length < 6) {
        alert("🔑 Password must be at least 6 characters long!");
    }
    else {
        alert("✅ Login Successful!");
    }
}