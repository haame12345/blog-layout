function readMore(button) {
  const article = button.parentElement;
  alert("Reading more about: " + article.querySelector("h2").innerText);
}
