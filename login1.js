
function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "" || password === "") {
        alert("Please enter username and password");
    } 
    else if (username === "admin" && password === "12345") {
        alert("Login Successful!");
        window.location.href = "home.html";
    } 
    else {
        alert("Invalid Username or Password");
    }
}
