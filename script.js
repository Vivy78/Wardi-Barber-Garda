// Menu a tendina su telefono
(function () {
  var btn = document.getElementById("menuBtn");
  var menu = document.getElementById("menu");
  if (btn && menu) btn.addEventListener("click", function () { menu.classList.toggle("open"); });
})();

// Carosello scorrevole (galleria)
(function () {
  var track = document.getElementById("track");
  if (!track) return;
  var prev = document.getElementById("prev");
  var next = document.getElementById("next");
  function step() { return track.querySelector(".slide").getBoundingClientRect().width + 12; }
  if (prev) prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: "smooth" }); });
  if (next) next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: "smooth" }); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") track.scrollBy({ left: -step(), behavior: "smooth" });
    if (e.key === "ArrowRight") track.scrollBy({ left: step(), behavior: "smooth" });
  });
})();
