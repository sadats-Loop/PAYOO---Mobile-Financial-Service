console.log("Login script loaded");

document.getElementById("login-Btn").addEventListener("click", function() {
console.log("Login button clicked");
const numberinput = document.getElementById("number-input").value;
const contactnumber = numberinput;
console.log(contactnumber);
const pininput = document.getElementById("pin-input").value;
const pin = pininput;
console.log(pin);         

if( pin === "1234") {
     alert("Login successful");
    window.location.assign("home.html");
} else {
    alert("Invalid credentials");
    return;
}
});