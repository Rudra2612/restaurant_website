function validateForm() {
    var name = document.getElementById("name").value;
    var password = document.getElementById("password").value;
    var mobile = document.getElementById("mobile").value;
	var email = document.getElementById("email").value;
	var city = document.getElementById("city").value;

    var nameRegex = /^[a-zA-Z\s]+$/;
    var passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,20}$/;
    var mobileRegex = /^[0-9]{10}$/;
	var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	var cityRegex = /^[a-zA-Z\s]+$/;

	
    var valid = true;

    // Name validation
    if (!nameRegex.test(name)) {
        document.getElementById("nameError").innerHTML = "Please enter a valid name";
        valid = false;
    } else {
        document.getElementById("nameError").innerHTML = "";
    }

    // Password validation
    if (!passwordRegex.test(password)) {
		document.getElementById("passwordError").innerHTML = "Password must contain at least one digit,one lowercase " 
		document.getElementById("passwordError1").innerHTML = " and one uppercase letter, and be 6-20 characters long";
        valid = false;
    } else {
        document.getElementById("passwordError").innerHTML = "";
    }

    // Mobile number validation
    if (!mobileRegex.test(mobile)) {
        document.getElementById("mobileError").innerHTML = "Please enter a valid 10-digit mobile number";
        valid = false;
    } else {
        document.getElementById("mobileError").innerHTML = "";
    }
	
	 // Email validation
    if (!emailRegex.test(email)) {
        document.getElementById("emailError").innerHTML = "Invalid email format";
        valid = false;
    } else {
        document.getElementById("emailError").innerHTML = "";
    }
	
	 // city validation
    if (!cityRegex.test(city)) {
        document.getElementById("cityError").innerHTML = "Please enter a valid city";
        valid = false;
    } else {
        document.getElementById("cityError").innerHTML = "";
    }
	
    return valid;
}