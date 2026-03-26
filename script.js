let total = 0;

function addToCart(price) {
  total += price;
  document.getElementById("total").innerText = total;
}

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  formMessage.innerText = "Your message has been sent successfully!";

  contactForm.reset();
});
