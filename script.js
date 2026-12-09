let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");


    if (document.body.classList.contains("dark-mode")) {

        themeBtn.innerText = "Light Mode";

    }

    else {

        themeBtn.innerText = "Dark Mode";

    }

});


function showGreeting() {
    let hour = new Date().getHours();
    let message = "";

    if (hour >= 5 && hour < 12) {
        message = "Good Morning Sir!";
    }
    else if (hour >= 12 && hour < 17) {
        message = "Good Afternoon Sir!";
    }
    else if (hour >= 17 && hour < 21) {
        message = "Good Evening!";
    }
    else {
        message = "Good Night!";
    }

    document.getElementById("greeting").innerText = message;
}
showGreeting();

document.getElementById("contactform").onsubmit = function(e) {
    e.preventDefault();
    let email = document.querySelector('[name="email"]').value;
    alert("Message sent successfully to " + email + "!");
    this.reset();
};

let year = document.getElementById("year");
year.innerText = new Date().getFullYear();