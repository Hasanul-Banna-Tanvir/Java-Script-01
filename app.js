let nav = document.querySelector("nav");
let currentHeight = 0;
let bottomToTop = document.querySelector(".bottomToTop");
let body = document.querySelector("body");
let count = document.querySelector(".count");
let progressBar = document.querySelector(".progressBar");
window.addEventListener("scroll", function () {
  let totalHeight = body.clientHeight - window.innerHeight;
  let topToBottom = window.scrollY;
  let result = Math.round((topToBottom * 100) / totalHeight);
  count.innerHTML = result;
  bottomToTop.style.background = `conic-gradient(#8a0421 ${result}%, #8a0421 ${result}%, #b99e9e ${result}%)`;
  console.log(result);

  progressBar.style.width = result + "%";

  if (window.scrollY < currentHeight) {
    nav.classList.add("active");
  } else {
    nav.classList.remove("active");
  }
  currentHeight = window.scrollY;

  if (window.scrollY > 200) {
    bottomToTop.classList.add("btnActive");
  } else {
    bottomToTop.classList.remove("btnActive");
  }
});
