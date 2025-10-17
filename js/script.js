const images = document.querySelectorAll(".gallery img");

const observerOptions = {
  root: null,
  threshold: 0.1,
  rootMargin: "100px 0px",
};

const onIntersection = (entries, observer) => {
  entries.forEach((entry) => {
    const img = entry.target;

    if (entry.isIntersecting) {
      img.classList.add("loading");
      const realSrc = img.dataset.src;

      if (!realSrc) {
        observer.unobserve(img);
        return;
      }

      if (img.src === realSrc) {
        observer.unobserve(img);
        return;
      }

      const onLoad = () => {
        img.classList.remove("loading");
        img.classList.add("loaded");
        observer.unobserve(img);

        img.removeEventListener("load", onLoad);
        img.removeEventListener("error", onError);
      };

      const onError = () => {
        img.classList.remove("loading");
        img.classList.add("loaded");
        observer.unobserve(img);

        img.removeEventListener("load", onLoad);
        img.removeEventListener("error", onError);
      };

      img.addEventListener("load", onLoad);
      img.addEventListener("error", onError);

      img.src = realSrc;
    }
  });
};

const observer = new IntersectionObserver(onIntersection, observerOptions);

images.forEach((img) => observer.observe(img));

const btn = document.getElementById("load-first");
if (btn) {
  btn.addEventListener("click", () => {
    const first = document.querySelector(".gallery img");
    if (first && first.dataset.src) {
      first.src = first.dataset.src;
    }
  });
}
