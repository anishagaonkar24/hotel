function checkName() {
    let name = document.getElementById("name").value.trim();

    if (name.length < 3) {
        document.getElementById("nameError").innerHTML = "Name must be at least 3 characters";
        return false;
    } else {
        document.getElementById("nameError").innerHTML = "";
        return true;
    }
}

function validateEmail() {
    let email = document.getElementById("email").value.trim();
    let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        document.getElementById("emailError").innerHTML = "Email is required";
        return false;
    }

    if (!pattern.test(email)) {
        document.getElementById("emailError").innerHTML = "Invalid email format";
        return false;
    }

    document.getElementById("emailError").innerHTML = "";
    return true;
}

function calculateTotal() {
    let room = document.getElementById("roomType").value;
    let nights = document.getElementById("nights").value;

    if (room === "" || nights === "") {
        document.getElementById("totalPrice").value = "";
        return;
    }

    let total = parseInt(room) * parseInt(nights);

    if (!isNaN(total)) {
        document.getElementById("totalPrice").value = total;
    }
}

function clearMessage() {
    document.getElementById("bookingForm").reset();
    document.getElementById("bookingMessage").style.display = "none";
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
}

document.getElementById("bookingForm").addEventListener("submit", function (e) {
    let nameValid = checkName();
    let emailValid = validateEmail();
    let room = document.getElementById("roomType").value;
    let nights = document.getElementById("nights").value;

    if (!nameValid || !emailValid || room === "" || nights === "") {
        e.preventDefault();
        alert("Please fill all fields correctly");
    }
});

document.querySelector("#title").onmouseover = function () {
    this.style.color = "#e74c3c";
};

document.querySelector("#title").onmouseout = function () {
    this.style.color = "";
};