

function submitForm() {
    localStorage.setItem('name', document.getElementById("nameInput").value);
    localStorage.setItem('email', document.getElementById("emailInput").value);

    let name = localStorage.getItem('name');
    let email = localStorage.getItem('email');
    alert("Name: " + name + "\nEmail: " + email);
}