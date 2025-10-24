emailjs.init("wzSL8zohlrVyiQaOI"); // your public key
document
  .getElementById("contact-form")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    emailjs
      .sendForm("service_8574ugq", "template_leslxbg", this)
      .then(
        function () {
          alert("Message sent successfully");
        },
        function (error) {
          alert("Failed to send a message: " + error.text);
        }
      );
  });