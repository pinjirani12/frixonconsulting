/* Frixon Consulting — site script */

/* ==== EDIT THESE ==== */
const SITE = {
  email: "info@frixonconsulting.in",
  // Free form service: get a key at https://web3forms.com (enter your email, key is mailed to you).
  // Until a key is added, the form opens the visitor's email app instead.
  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY"
};
/* ==================== */

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector(".menu");
if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));
}

// Year in footer
document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

// Highlight tab on friction-materials page while scrolling
const tabs = document.querySelectorAll(".tabs a");
if (tabs.length && "IntersectionObserver" in window) {
  const map = {};
  tabs.forEach(t => map[t.getAttribute("href").slice(1)] = t);
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        tabs.forEach(t => t.classList.remove("on"));
        map[e.target.id] && map[e.target.id].classList.add("on");
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  Object.keys(map).forEach(id => { const s = document.getElementById(id); s && io.observe(s); });
}

// Enquiry form
const form = document.querySelector("form.enquiry");
if (form) {
  const msg = form.querySelector(".form-msg");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    if (data.botcheck) return; // spam trap

    const useApi = SITE.web3formsKey && !SITE.web3formsKey.startsWith("YOUR_");
    if (!useApi) {
      const body = `Name: ${data.name}\nCompany: ${data.company}\nPhone: ${data.phone}\nEmail: ${data.email}\nSegment: ${data.segment}\nService: ${data.service}\n\n${data.message}`;
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Website enquiry - " + (data.company || data.name))}&body=${encodeURIComponent(body)}`;
      return;
    }

    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true; btn.textContent = "Sending…";
    msg.className = "form-msg";
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: SITE.web3formsKey,
          subject: "New enquiry from frixonconsulting.in",
          from_name: "Frixon Consulting Website",
          ...data
        })
      });
      const out = await res.json();
      if (out.success) {
        form.reset();
        msg.textContent = "Thank you. We have received your enquiry and will respond within one working day.";
        msg.classList.add("ok");
      } else throw new Error(out.message);
    } catch (err) {
      msg.textContent = `Sorry, something went wrong. Please email us at ${SITE.email}.`;
      msg.classList.add("err");
    } finally {
      btn.disabled = false; btn.textContent = "Send enquiry";
    }
  });
}
