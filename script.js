document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contactForm");
    const message = document.getElementById("successMessage");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;

        if (name === "" || email === "") {
            message.style.color = "red";
            message.innerHTML = "Please fill all the fields!";
            return;
        }

        message.style.color = "green";
        message.innerHTML = "Message Sent Successfully!";

        form.reset();
    });

});