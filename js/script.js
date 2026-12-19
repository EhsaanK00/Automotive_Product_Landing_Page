const form = document.getElementById("enquiryForm");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const model = document.getElementById("model").value;
        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("formMessage");

        if (name === "" || email === "" || model === "" || message === "") {
            formMessage.textContent = "Please fill in all required fields.";
            formMessage.style.color = "red";
        } else {
            formMessage.textContent = "Thank you! Your enquiry has been submitted successfully.";
            formMessage.style.color = "green";

            form.reset();
        }
    });
}
