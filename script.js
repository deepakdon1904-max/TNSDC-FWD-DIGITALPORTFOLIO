// Simple form handling

document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("contactForm");

  const responseMsg = document.getElementById("responseMsg");

  form.addEventListener("submit", function (event) {

    event.preventDefault();

    responseMsg.textContent = "✅ Thank you! Your query has been submitted.";

    form.reset();

  });

});