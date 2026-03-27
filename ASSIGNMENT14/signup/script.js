document.getElementById("form").addEventListener("submit", function(e){

    e.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let emailError = document.getElementById("emailError");
    let passwordError = document.getElementById("passwordError");
    let success = document.getElementById("success");

    emailError.innerText = "";
    passwordError.innerText = "";
    success.innerText = "";

    // Email validation
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){
        emailError.innerText = "Invalid email format";
        return;
    }

    // Password validation
    if(password.length < 6){
        passwordError.innerText = "Password must be at least 6 characters";
        return;
    }

    if(!/[A-Z]/.test(password)){
        passwordError.innerText = "Must contain uppercase letter";
        return;
    }

    if(!/[0-9]/.test(password)){
        passwordError.innerText = "Must contain a number";
        return;
    }

    // Success
    success.innerText = "Signup Successful!";
});