function toggleDesc(item) {
  const desc = item.querySelector(".edu-disc");

  if (desc.style.display === "block") {
    desc.style.display = "none";
  } else {
    desc.style.display = "block";
  }
}
// EmailJS integration
// Make sure to replace 'YOUR_PUBLIC_KEY', 'service_id', and 'template_id' with your actual EmailJS credentials.

 src="https://cdn.jsdelivr.net/npm/emailjs-com@3/dist/email.min.js">

(function(){
  emailjs.init("zEbrs-JqVjMRNw6Uh"); // your public key
})();

document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();

  emailjs.sendForm(
    "service_p72qbsq",
    "template_ftmqnib",
    this
  ).then(() => {
    alert("Message sent successfully!");
    this.reset();
  }).catch((error) => {
    alert("Failed to send message");
    console.error(error);
  });
});

