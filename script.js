function toggleRead(button) {
  const card = button.closest(".card");
  const moreText = card.querySelector(".more-text");

  if (moreText.style.display === "inline") {
    moreText.style.display = "none";
    button.textContent = "Read More";
  } else {
    moreText.style.display = "inline";
    button.textContent = "Read Less";
  }
}