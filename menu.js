function toggleDark() {
  document.body.classList.toggle("dark");
}

let btn = document.getElementById("topBtn");
window.onscroll = function () {
  btn.style.display = document.documentElement.scrollTop > 100 ? "block" : "none";
};
function topFunction() {
  document.documentElement.scrollTop = 0;
}
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let message = document.getElementById("message").value.trim();
  let msg = document.getElementById("formMsg");

  if(name.length < 3) {
    msg.innerHTML = "<p class='text-danger'>Name must be at least 3 letters</p>";
    return;
  }

  if(email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    msg.innerHTML = "<p class='text-danger'>Please enter a valid email</p>";
    return;
  }

  if(phone !== "" && isNaN(phone)) {
    msg.innerHTML = "<p class='text-danger'>Phone must be numbers only</p>";
    return;
  }

  if(message.length === 0) {
    msg.innerHTML = "<p class='text-danger'>Please write a message</p>";
    return;
  }

  msg.innerHTML = "<p class='text-success'>Message sent successfully! ✅</p>";
  document.getElementById("contactForm").reset();
});