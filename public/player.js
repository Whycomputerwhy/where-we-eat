
const profileButton = document.getElementById("player-profile");
const playerName = document.getElementById("player-name");
const overlay = document.getElementById("username-overlay");
const usernameInput = document.getElementById("username-input");
const saveButton = document.getElementById("save-username");
const cancelButton = document.getElementById("cancel-username");

const STORAGE_KEY = "whereWeEatUsername";

function updatePlayerName() {
  playerName.textContent =
    localStorage.getItem(STORAGE_KEY) || "Player";
}

function closeUsernamePopup() {
  overlay.hidden = true;
  profileButton.focus();
}

profileButton.addEventListener("click", () => {
  usernameInput.value = localStorage.getItem(STORAGE_KEY) || "";
  overlay.hidden = false;
  usernameInput.focus();
});

saveButton.addEventListener("click", () => {
  const name = usernameInput.value.trim();

  if (!name) {
    alert("Please enter a username!");
    return;
  }

  localStorage.setItem(STORAGE_KEY, name);
  updatePlayerName();
  closeUsernamePopup();
});

cancelButton.addEventListener("click", closeUsernamePopup);

usernameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") saveButton.click();
  if (event.key === "Escape") closeUsernamePopup();
});

updatePlayerName();
