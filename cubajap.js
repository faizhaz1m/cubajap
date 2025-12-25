const backdrop = document.getElementById("menuBackdrop");

openMenu.onclick = () => {
  menuOverlay.classList.add("active");
  backdrop.classList.add("active");
};

closeMenu.onclick = () => {
  menuOverlay.classList.remove("active");
  backdrop.classList.remove("active");
};

backdrop.onclick = () => {
  menuOverlay.classList.remove("active");
  backdrop.classList.remove("active");
};

const popupBackdrop = document.getElementById("popupBackdrop");
const closePopup = document.getElementById("closePopup");

// close popup
closePopup.onclick = () => {
  popupBackdrop.style.display = "none";
};
