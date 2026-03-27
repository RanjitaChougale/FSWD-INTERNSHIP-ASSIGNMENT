document.getElementById("myForm").addEventListener("submit", function(event){

    event.preventDefault(); 
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let valid = true;

   
    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("passwordError").innerText = "";
    document.getElementById("successMessage").innerText = "";

    // Name validation
    if(name === ""){
        document.getElementById("nameError").innerText = "Name is required";
        valid = false;
    }

    // Email validation
    if(email === "" || !email.includes("@")){
        document.getElementById("emailError").innerText = "Enter valid email";
        valid = false;
    }

    // Password validation
    if(password.length < 6){
        document.getElementById("passwordError").innerText = "Password must be at least 6 characters";
        valid = false;
    }

    // Success
    if(valid){
        document.getElementById("successMessage").innerText = "Form submitted successfully!";
    }

});