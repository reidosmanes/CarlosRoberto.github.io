const cursor = document.querySelector(".cursor");
document.addEventListener("mousemove", e => {
  cursor.style.left = e.pageX + "px";
  cursor.style.top = e.pageY + "px";
});
document.querySelectorAll('.contador').forEach(el => {
  let start = 0;
  const end = parseInt(el.dataset.target);
  const duration = 2000;
  const step = end / (duration / 16);
  const update = () => {
    start += step;
    if (start < end) {
      el.textContent = Math.floor(start);
      requestAnimationFrame(update);
    } else el.textContent = end + "+";
  };
  update();
});
const audioHover = new Audio('hover.mp3');
document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => audioHover.play());
});
