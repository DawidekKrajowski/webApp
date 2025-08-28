document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector(".download-btn");

  function buttonFunction() {
    button.textContent = "🚀 Downloading...";
    setTimeout(() => {
      button.textContent = "✅ Download Started!";
    }, 2000);
  }

  button.addEventListener("click", buttonFunction);

  //---Volume--
const video = document.getElementById("gameVideo"); // Make sure your <video> has id="gameVideo"
  if(video) {
    video.volume = 0.4;   // Set volume to 50%
    video.muted = false;  // Unmute if you want audible autoplay
    video.play().catch(err => {
      console.log("Autoplay blocked by browser, user interaction needed:", err);
    });
  }
});
