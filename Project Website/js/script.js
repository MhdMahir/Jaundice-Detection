/* Reveal animation on scroll */
const revealEls = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.15 }
);

revealEls.forEach((el) => observer.observe(el));

/* Button light tracking */
document.querySelectorAll(".btn-fx").forEach((btn) => {
  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    btn.style.setProperty("--x", `${e.clientX - rect.left}px`);
    btn.style.setProperty("--y", `${e.clientY - rect.top}px`);
  });
});

/* Image upload preview */
const uploadInput = document.getElementById("imageInput");
const previewContainer = document.getElementById("uploadPreview");

if (uploadInput && previewContainer) {
  uploadInput.addEventListener("change", () => {
    previewContainer.innerHTML = ""; // clear old previews

    Array.from(uploadInput.files).forEach((file) => {
      if (!file.type.startsWith("image/")) return;

      const img = document.createElement("img");
      img.src = URL.createObjectURL(file);

      img.onload = () => URL.revokeObjectURL(img.src);

      previewContainer.appendChild(img);
    });

    // ❌ DO NOT reset input.value here
    // This was the bug
  });
}

/* Backend integration */
function uploadImage() {
  const fileInput = document.getElementById("imageInput");

  if (!fileInput || fileInput.files.length === 0) {
    alert("Please select an image");
    return;
  }

  const file = fileInput.files[0];

  const formData = new FormData();
  formData.append("image", file);

  fetch("http://127.0.0.1:5000/predict", {
    method: "POST",
    body: formData
  })
    .then((res) => res.json())
    .then((data) => {
      alert(
        `Prediction: ${data.prediction}\nConfidence: ${data.confidence}`
      );
    })
    .catch((err) => {
      console.error(err);
      alert("Backend not reachable");
    });
}
