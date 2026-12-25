// Static contact form: validate fields and prepare a message in the visitor's email app.
const contactForm = document.querySelector("#contact-form");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  const data = new FormData(contactForm);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const subject = String(data.get("subject") || "").trim();
  const message = String(data.get("message") || "").trim();
  const body = `From: ${name}\nReply email: ${email}\n\n${message}`;
  const mailto = `mailto:ali.pourfereydoon@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const note = document.querySelector("#form-note");
  if (note) note.textContent = "Your email application should open with the message prepared. Review it and press Send there.";
  window.location.href = mailto;
});
