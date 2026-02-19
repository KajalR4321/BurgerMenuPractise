const burger = document.getElementById("burger");
const navbar = document.getElementById("navbar");

if (burger) {
  burger.addEventListener("click", (e) => {
    console.log("Hey you clicked me");
    e.stopPropagation();
    navbar.classList.toggle("open");

    // Simple animation for the burger icon itself
    if (navbar.classList.contains("open")) {
      // burger.style.transform = "rotate(90deg)";
      burger.style.color = "#111010"; // Change color when open
    } else {
      burger.style.transform = "rotate(0deg)";
      burger.style.color = "white";
    }
  });
}
