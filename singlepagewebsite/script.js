function addRecommendation() {
  const recommendation = document.getElementById("new_recommendation");
  const message = recommendation.value.trim();
  if (!message) return;

  const element = document.createElement("div");
  element.className = "recommendation";
  element.innerHTML = `<span>&#8220;</span>${message}<span>&#8221;</span>`;
  document.getElementById("all_recommendations").appendChild(element);

  recommendation.value = "";
  showPopup(true);
}

function showPopup(bool) {
  if (bool) {
    document.getElementById('popup').style.visibility = 'visible'
  } else {
    document.getElementById('popup').style.visibility = 'hidden'
  }
}
