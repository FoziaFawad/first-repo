const changeBtn = document.getElementById("changeBtn");
const toggleBtn = document.getElementById("toggleBtn");
const message = document.getElementById("message");
const fact = document.getElementById("fact");

changeBtn.addEventListener("click", function () {
  message.textContent = "The text changed dynamically, just like a real website!";
});

toggleBtn.addEventListener("click", function () {
  fact.textContent = "Fun fact: images and buttons make web pages feel more interactive and engaging.";
});