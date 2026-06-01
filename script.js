// =====================
// AOS Animation
// =====================

AOS.init({
  duration: 1000,
  once: true
});


// =====================
// Typing Effect
// =====================

const typing = document.getElementById("typing");

const textArray = [
  "Frontend Developer",
  "React Developer",
  "Full Stack Developer",
  "Django Developer"
];

let textIndex = 0;
let charIndex = 0;

function typeText() {

  if (charIndex < textArray[textIndex].length) {

    typing.innerHTML += textArray[textIndex].charAt(charIndex);

    charIndex++;

    setTimeout(typeText, 100);

  } else {

    setTimeout(eraseText, 1500);

  }
}

function eraseText() {

  if (charIndex > 0) {

    typing.innerHTML =
      textArray[textIndex].substring(0, charIndex - 1);

    charIndex--;

    setTimeout(eraseText, 50);

  } else {

    textIndex++;

    if (textIndex >= textArray.length) {
      textIndex = 0;
    }

    setTimeout(typeText, 300);
  }
}

typeText();


// =====================
// Dark Mode Toggle
// =====================

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {

    themeToggle.innerHTML = "☀️";

  } else {

    themeToggle.innerHTML = "🌙";

  }

});


// =====================
// Active Navbar Link
// =====================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop = section.offsetTop;

    if (pageYOffset >= sectionTop - 200) {

      current = section.getAttribute("id");

    }

  });

  navLinks.forEach(link => {

    link.classList.remove("active");

    if (link.getAttribute("href") === `#${current}`) {

      link.classList.add("active");

    }

  });

});


// =====================
// Scroll To Top Button
// =====================

const scrollBtn = document.createElement("button");

scrollBtn.innerHTML = "↑";

scrollBtn.id = "scrollTopBtn";

document.body.appendChild(scrollBtn);

scrollBtn.style.position = "fixed";
scrollBtn.style.bottom = "20px";
scrollBtn.style.right = "20px";
scrollBtn.style.padding = "12px 16px";
scrollBtn.style.border = "none";
scrollBtn.style.borderRadius = "50%";
scrollBtn.style.background = "#ffbf00";
scrollBtn.style.color = "#000";
scrollBtn.style.fontSize = "18px";
scrollBtn.style.cursor = "pointer";
scrollBtn.style.display = "none";
scrollBtn.style.zIndex = "999";

window.addEventListener("scroll", () => {

  if (window.scrollY > 300) {

    scrollBtn.style.display = "block";

  } else {

    scrollBtn.style.display = "none";

  }

});

scrollBtn.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


// =====================
// Contact Form Alert
// =====================
const form = document.querySelector(".contact-form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = form.querySelector("input[type='text']").value;
  const email = form.querySelector("input[type='email']").value;
  const message = form.querySelector("textarea").value;

  const res = await fetch("http://127.0.0.1:8000/api/contact/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, email, message })
  });

  const data = await res.json();

  if (data.status === "success") {
    alert("Message sent successfully 🚀");
    form.reset();
  }
});


// =====================
// Loading Animation
// =====================

window.addEventListener("load", () => {

  document.body.style.opacity = "1";

});

document.body.style.opacity = "0";
document.body.style.transition = "1s";


// =====================
// Console Message
// =====================

console.log("Rishikesh Portfolio Loaded Successfully 🚀");