/******** dark/light mode */
const html = document.querySelector("html");
const btn = document.querySelector("#toggle");

if (localStorage.getItem("lightmode") == "true") {
  html.classList.add("light");
  btn.textContent = "dark";
}

function toggleTheme() {
  html.classList.toggle("light");

  if (html.classList.contains("light")) {
    btn.textContent = "dark";
    localStorage.setItem("lightmode", "true");
  } else {
    btn.textContent = "light";
    localStorage.setItem("lightmode", "false");
  }
}

btn.addEventListener("click", toggleTheme);
