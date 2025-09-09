/* ===== Typing Effect ===== */
const texts = ["Web Developer 💻", "UI/UX Designer 🎨", "Problem Solver ⚡"];
let index = 0, charIndex = 0, currentText = "", isDeleting = false;

function type() {
  if (index >= texts.length) index = 0;
  currentText = texts[index];

  document.getElementById("typing").textContent =
    isDeleting
      ? currentText.substring(0, charIndex--)
      : currentText.substring(0, charIndex++);

  if (!isDeleting && charIndex === currentText.length + 1) {
    isDeleting = true;
    setTimeout(type, 1000);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    index++;
    setTimeout(type, 500);
  } else {
    setTimeout(type, isDeleting ? 80 : 150);
  }
}
type();

/* ===== Resume Download ===== */
document.getElementById('resumeDownloadBtn').addEventListener('click', function(e) {
  e.preventDefault();
  const url = this.href;
  const a = document.createElement('a');
  a.href = url;
  a.download = 'AK_sam_Resume.png';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
});