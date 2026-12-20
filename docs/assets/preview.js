// Scales the homepage previews on the Process page to fit their box.
// Each [data-preview] box holds one element drawn at a fixed width
// (500px or 1280px), which is shrunk to the box's real width.
const previews = document.querySelectorAll("[data-preview]");

function fitPreviews() {
  previews.forEach((box) => {
    const inner = box.firstElementChild;
    const scale = box.clientWidth / Number(box.dataset.preview);
    inner.style.transform = `scale(${scale})`;
  });
}

fitPreviews();
window.addEventListener("resize", fitPreviews);
