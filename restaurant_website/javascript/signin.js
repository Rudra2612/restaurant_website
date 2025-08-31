function validateForm() {
	var password = document.getElementById("password").value;
    var mobile = document.getElementById("mobile").value;
	
	var passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,20}$/;
    var mobileRegex = /^[0-9]{10}$/;
	
	
    var valid = true;
	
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
	
	 return valid;
}
