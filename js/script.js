// === Message Us Form Script ===
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("messageUsForm");
  const popup = document.getElementById("popup");
  const popupContent = document.getElementById("popupContent");
  const closePopup = document.getElementById("closePopup");
  const messageContainer = document.getElementById("messageContainer");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const gender = document.getElementById("gender").value;
      const message = document.getElementById("message").value.trim();

      if (!name || !gender || !message) {
        alert("Please fill all fields!");
        return;
      }

      popupContent.innerHTML = `
        <b>Name:</b> ${name}<br>
        <b>Gender:</b> ${gender}<br>
        <b>Message:</b> ${message}
      `;
      popup.classList.remove("hidden");
      popup.classList.add("flex");

      const messageBox = document.createElement("div");
      messageBox.classList.add("border", "rounded-lg", "p-4", "shadow-sm", "bg-gray-50");
      messageBox.innerHTML = `
        <p><b>${name}</b> (${gender})</p>
        <p class="text-gray-600">${message}</p>
      `;
      if (messageContainer.querySelector(".text-sm")) {
        messageContainer.innerHTML = "";
      }
      messageContainer.appendChild(messageBox);

      form.reset();
    });

    closePopup.addEventListener("click", () => {
      popup.classList.add("hidden");
      popup.classList.remove("flex");
    });
  }

  // === Project Gallery Toggle ===
  const projectToggles = [
    { buttonId: "viewLibrary", galleryId: "libraryGallery" },
    { buttonId: "viewPlants", galleryId: "plantsGallery" },
    { buttonId: "viewPortfolio", galleryId: "portfolioGallery" },
  ];

  projectToggles.forEach(({ buttonId, galleryId }) => {
    const btn = document.getElementById(buttonId);
    const gallery = document.getElementById(galleryId);

    if (btn && gallery) {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        gallery.classList.toggle("hidden");
        btn.textContent = gallery.classList.contains("hidden")
          ? "View Details →"
          : "Hide Details ↑";
      });
    }
  });
});
