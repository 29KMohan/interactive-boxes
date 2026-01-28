document.addEventListener("DOMContentLoaded", () => {
  const bundles = document.querySelectorAll(".bundle");
  const total = document.querySelector(".total b");

  function activateBundle(bundle) {
    bundles.forEach(b => b.classList.remove("active"));
    bundle.classList.add("active");

    const radio = bundle.querySelector("input[type='radio']");
    radio.checked = true;
    total.textContent = `DKK ${radio.dataset.price}.00`;
  }

  document.querySelectorAll(".bundle-header").forEach(header => {
    header.addEventListener("click", () => {
      activateBundle(header.closest(".bundle"));
    });
  });

  document.querySelectorAll("input, select").forEach(el => {
    el.addEventListener("click", e => e.stopPropagation());
  });
});
