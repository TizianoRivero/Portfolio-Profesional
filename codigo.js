// formulario

const FORM_URL = "https://docs.google.com/forms/u/0/d/e/1FAIpQLSebKITYGbr-oHfBlkWspAG-fMk_zP4Hp_XIvGQKrLu6oauXQQ/formResponse";

const entryNombre = "entry.597062600"; 
const entryEmail = "entry.815859";
const entryMensaje = "entry.1394677062";

const form = document.getElementById("contactForm");
const btn = document.getElementById("sendBtn");
const status = document.getElementById("formStatus");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  btn.disabled = true;
  btn.textContent = "Enviando…";
  status.textContent = "Procesando envío…";

  const data = new FormData();
  data.append(entryNombre, form.nombre.value);
  data.append(entryEmail, form.email.value);
  data.append(entryMensaje, form.mensaje.value);

  try {
    await fetch(FORM_URL, {
      method: "POST",
      mode: "no-cors",
      body: data
    });

    status.textContent = "✔️ Enviado, gracias!";
    btn.textContent = "Enviado";
    form.reset();

  } catch (err) {
    status.textContent = "❌ Ups, algo falló. Probá de nuevo.";
    btn.textContent = "Reintentar";
  }

  btn.disabled = false;
});

// GSAP scroll animations

gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray("section").forEach(sec => {
  gsap.from(sec, {
    scrollTrigger: {
      trigger: sec,
      start: "top 85%",
      toggleActions: "play none none reverse"
    },
    opacity: 0,
    y: 40,
    duration: 0.6,
    ease: "power2.out"
  });
});

// carrusel de certificaciones

const track = document.getElementById("certTrack");
const next = document.getElementById("certNext");
const prev = document.getElementById("certPrev");

next.addEventListener("click", ()=>{
  track.scrollBy({ left: 320, behavior: "smooth" });
});

prev.addEventListener("click", ()=>{
  track.scrollBy({ left: -320, behavior: "smooth" });
});

