function checkPassword(){

    let password =
        document.getElementById("password").value;

    let score = 0;

    let feedback = [];

    // Length
    if(password.length >= 8){
        score++;
    } else{
        feedback.push("Use at least 8 characters");
    }

    // Uppercase
    if(/[A-Z]/.test(password)){
        score++;
    } else{
        feedback.push("Add uppercase letters");
    }

    // Lowercase
    if(/[a-z]/.test(password)){
        score++;
    } else{
        feedback.push("Add lowercase letters");
    }

    // Number
    if(/[0-9]/.test(password)){
        score++;
    } else{
        feedback.push("Add numbers");
    }

    // Symbols
    if(/[!@#$%^&*]/.test(password)){
        score++;
    } else{
        feedback.push("Add special characters");
    }

    let strength = "";

    if(score <= 2){
        strength = "Weak ❌";
    }
    else if(score <= 4){
        strength = "Medium ⚠️";
    }
    else{
        strength = "Strong ✅";
    }

    document.getElementById("result").innerHTML =
    `
    <h2>${strength}</h2>
    <p>${feedback.join("<br>")}</p>
    `;
}