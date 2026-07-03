/* Riley Stillman — main.js */

/* ---------- reveal on scroll ---------- */
(function reveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
})();

/* ---------- nav: hairline appears once scrolled ---------- */
(function navSolid() {
  const nav = document.getElementById("nav");
  if (!nav) return;
  const onScroll = () => nav.classList.toggle("solid", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

/* ============================================================
   NOTES FROM THE WORK — Substack RSS
   ------------------------------------------------------------
   A static page can't read an external feed directly (browser
   CORS), so this expects a small same-origin endpoint that
   returns the parsed feed as JSON.

   TO GO LIVE:
   1. When Riley's Substack exists, set SUBSTACK_FEED in
      functions/journal.js to its feed URL
      (e.g. https://HANDLE.substack.com/feed).
   2. Deploy on Cloudflare Pages. The function at
      functions/journal.js runs automatically at /journal.
   Until then, this falls back to the three sample cards already
   in the HTML, so the section always looks finished.
   ============================================================ */
const FEED_ENDPOINT = "/journal";

(function journalFeed() {
  const grid = document.getElementById("journal-grid");
  if (!grid || !FEED_ENDPOINT) return; // no endpoint yet -> keep the sample posts
  fetch(FEED_ENDPOINT)
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(data => {
      const items = (data.items || []).slice(0, 3);
      if (!items.length) return; // Substack has no posts yet -> keep the samples
      grid.innerHTML = items.map(it => `
        <a class="jcard" href="${it.url}" target="_blank" rel="noopener">
          <span class="jdate">${it.date}</span>
          <h3>${it.title}</h3>
          <p>${it.excerpt || ""}</p>
          <span class="jread">Read on Substack &rarr;</span>
        </a>`).join("");
    })
    .catch(() => { /* fetch failed -> keep the samples */ });
})();

/* ============================================================
   FORMS — Formspree
   ------------------------------------------------------------
   TO GO LIVE: create a free Formspree form at formspree.io,
   then paste its endpoint below (looks like
   https://formspree.io/f/abcdwxyz). Both the email capture and
   the inquiry form post to it. Until a real endpoint is set,
   submissions are caught locally and the visitor sees a friendly
   note instead of an error.
   ============================================================ */
const FORMSPREE = "https://formspree.io/f/YOUR_FORM_ID"; // <-- replace before launch

function handleForm(formEl, msgEl, okText, resetLabel) {
  if (!formEl) return;
  const btn = formEl.querySelector("button[type=submit]");
  const original = btn ? btn.textContent : "";
  formEl.addEventListener("submit", (e) => {
    e.preventDefault();

    if (FORMSPREE.includes("YOUR_FORM_ID")) {
      msgEl.textContent = "Almost ready. Connect a Formspree form to start receiving these.";
      msgEl.className = "form-feedback err";
      return;
    }
    if (btn) { btn.disabled = true; btn.textContent = "Sending..."; }

    fetch(FORMSPREE, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(formEl) })
      .then(r => {
        if (r.ok) { formEl.reset(); msgEl.textContent = okText; msgEl.className = "form-feedback ok"; }
        else throw new Error();
      })
      .catch(() => { msgEl.textContent = "Something went wrong. Try again in a moment, or email hello@rileystillman.coach."; msgEl.className = "form-feedback err"; })
      .finally(() => { if (btn) { btn.disabled = false; btn.textContent = resetLabel || original; } });
  });
}

handleForm(
  document.getElementById("capture-form"),
  document.getElementById("capture-msg"),
  "You're on the list. Talk soon.",
  "Subscribe"
);
handleForm(
  document.getElementById("inquiry-form"),
  document.getElementById("inquiry-msg"),
  "Got it. Riley will be in touch shortly.",
  "Request a conversation"
);
