// Show the current year in the footer
document.getElementById("yr").textContent = new Date().getFullYear();

// Fade items in as they scroll into view
var revealItems = document.querySelectorAll(".reveal");

function checkReveal() {
  for (var i = 0; i < revealItems.length; i++) {
    var item = revealItems[i];
    if (item.classList.contains("in")) {
      continue;
    }
    var rect = item.getBoundingClientRect();
    var windowHeight = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < windowHeight * 0.88) {
      var delay = item.getAttribute("data-delay");
      if (!delay) {
        delay = 0;
      }
      item.style.animationDelay = delay + "ms";
      item.classList.add("in");
    }
  }
}

window.addEventListener("scroll", checkReveal);
window.addEventListener("resize", checkReveal);
checkReveal();

// Animated numbers in the about section
var counters = document.querySelectorAll(".counter");
var hasCounted = false;

function startCounters() {
  if (hasCounted) {
    return;
  }
  hasCounted = true;

  for (var i = 0; i < counters.length; i++) {
    animateCounter(counters[i]);
  }
}

function animateCounter(counter) {
  var target = parseFloat(counter.getAttribute("data-target"));
  var current = 0;
  var step = target / 60;

  var timer = setInterval(function () {
    current += step;
    if (current >= target) {
      current = target;
    }

    if (target === 4.9) {
      counter.textContent = current.toFixed(1) + "★";
    } else {
      counter.textContent = Math.floor(current).toLocaleString() + "+";
    }

    if (current >= target) {
      clearInterval(timer);
    }
  }, 16);
}

function checkCounters() {
  var aboutSection = document.getElementById("about");
  var rect = aboutSection.getBoundingClientRect();
  var windowHeight = window.innerHeight || document.documentElement.clientHeight;
  if (rect.top < windowHeight * 0.6) {
    startCounters();
  }
}

window.addEventListener("scroll", checkCounters);
checkCounters();
