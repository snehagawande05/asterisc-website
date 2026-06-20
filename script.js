 // =========================================================
// ASTERISC TECHNOCART — script.js
// =========================================================

// ---- STEP 1: Replace with your deployed Apps Script Web App URL ----
// Go to: Google Sheets → Extensions → Apps Script → Deploy → New deployment
// Choose "Web app", execute as "Me", access "Anyone" → copy the URL below.
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxexPo1bOHvqSX0tRx-wW8lUlLx4iESf1HNBsMIcTDVUvdq70Om_-ITaWsLVth6y93rKg/exec";


// =========================================================
// MOBILE NAV TOGGLE
// =========================================================
const navToggle = document.getElementById("navToggle");
const navLinks  = document.getElementById("navLinks");

navToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close nav when any link is clicked (mobile)
navLinks?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});


// =========================================================
// FOOTER — AUTO YEAR
// =========================================================
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();


// =========================================================
// CONTACT FORM — SUBMIT TO GOOGLE SHEETS VIA APPS SCRIPT
// =========================================================
const form      = document.getElementById("contactForm");
const statusEl  = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

form?.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Safety check — make sure the URL has been set
  if (!APPS_SCRIPT_URL || APPS_SCRIPT_URL.includes("PASTE_YOUR")) {
    setStatus("Form isn't connected yet — add your Apps Script URL in script.js.", "error");
    return;
  }

  // Build the data payload
  const data = {
    name:        form.name.value.trim(),
    email:       form.email.value.trim(),
    phone:       form.phone.value.trim(),
    course:      form.course.value,
    message:     form.message.value.trim(),
    submittedAt: new Date().toISOString()
  };

  // Disable button while sending
  submitBtn.disabled    = true;
  submitBtn.textContent = "Sending…";
  setStatus("", "");

  try {
    // NOTE: Apps Script web apps don't return CORS headers for cross-origin reads.
    // We use mode: "no-cors" — this means we can't read the response body or status,
    // but if no network error is thrown, the request reached the server successfully.
    // This is the standard reliable pattern for static-site → Apps Script forms.
    await fetch(APPS_SCRIPT_URL, {
      method:  "POST",
      mode:    "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body:    JSON.stringify(data)
    });

    form.reset();
    setStatus("Thanks! Your message has been sent — we'll get back to you within a day.", "success");

  } catch (err) {
    console.error("Form submit error:", err);
    setStatus("Something went wrong. Please try again or email us directly.", "error");

  } finally {
    submitBtn.disabled    = false;
    submitBtn.textContent = "Send message";
  }
});


// =========================================================
// HELPER — SET FORM STATUS MESSAGE
// =========================================================
function setStatus(text, type) {
  statusEl.textContent = text;
  statusEl.classList.remove("is-success", "is-error");
  if (type === "success") statusEl.classList.add("is-success");
  if (type === "error")   statusEl.classList.add("is-error");
}