document.addEventListener("DOMContentLoaded", function () {
  // Handle form submission
  const form = document.querySelector("form");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = form.querySelector("input[placeholder='Name']").value.trim();
    const email = form.querySelector("input[placeholder='Email']").value.trim();
    const subject = form.querySelector("input[placeholder='Subject']").value.trim();
    const message = form.querySelector("textarea").value.trim();

    if (!name || !email || !subject || !message) {
      alert("Please fill in all fields.");
    } else {
      alert("Message sent successfully!");
      form.reset();
    }
  });


});

