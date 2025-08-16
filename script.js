const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const overlay = document.getElementById("overlay");
const newsletter = document.getElementById("newsletter");

const togglePopup = () => {
  overlay.classList.toggle("active");
  newsletter.classList.toggle("active");
};

// open on button click
openBtn.addEventListener("click", togglePopup);
// close on X click / overlay click
closeBtn.addEventListener("click", togglePopup);
overlay.addEventListener("click", togglePopup);

// close on Esc key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && newsletter.classList.contains("active")) {
    togglePopup();
  }
});
