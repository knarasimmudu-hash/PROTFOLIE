const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("contactForm");
const statusText = document.getElementById("formStatus");
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  statusText.textContent = "పంపిస్తోంది...";
  const data = Object.fromEntries(new FormData(form).entries());
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    statusText.textContent = result.message;
    if (response.ok) form.reset();
  } catch (error) {
    statusText.textContent = "సర్వర్‌కు కనెక్ట్ కాలేకపోయాము. సర్వర్ నడుస్తోందో చూడండి.";
  }
});
