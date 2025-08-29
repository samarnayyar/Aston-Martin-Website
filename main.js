document.getElementById("contactForm").addEventListener("submit", function(e){
    
    e.preventDefault();
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let institute = document.getElementById("institute").value;
    let message = document.getElementById("message").value;

    if (name === "" || email === "" || phone === "" || institute === "" || message === ""){
        alert("Fill the the form completely");
        return;
    }

    if (phone.length !== 10){
        alert("Phone number must be 10 digits.");
        return;
    }
    
    if (isNaN(phone)){
        alert("Phone number must be numbers only.");
        return;
    }

    if (!email.includes("@")){
        alert("Not a valid email ID.");
        return;
    }

    console.log("Form Submitted:");
    console.log("Name: " + name);
    console.log("Email: " + email);
    console.log("Phone: " + phone);
    console.log("Institute: " + institute);
    console.log("Message: " + message);

    document.getElementById("successmessage").style.display = "block";
    document.getElementById("contactForm").reset();
});
