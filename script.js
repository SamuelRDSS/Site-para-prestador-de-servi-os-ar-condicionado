document.addEventListener("DOMContentLoaded", () => {
  const reveals = document.querySelectorAll(".reveal");
  const leadForm = document.getElementById("leadForm");
  const formStatus = document.getElementById("formStatus");

  const revealOnView = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealOnView.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  reveals.forEach((item) => revealOnView.observe(item));

  if (!leadForm || !formStatus) {
    return;
  }

  leadForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(leadForm);
    const nome = (formData.get("nome") || "").toString().trim();
    const bairro = (formData.get("bairro") || "").toString().trim();
    const servico = (formData.get("servico") || "").toString().trim();
    const mensagem = (formData.get("mensagem") || "").toString().trim();

    if (!nome || !mensagem) {
      formStatus.textContent = "Preencha pelo menos nome e necessidade para enviar seu pedido.";
      return;
    }

    const textoWhatsApp = [
      "Ola, vim pelo site da Clima Frio.",
      `Nome: ${nome}`,
      `Bairro: ${bairro || "Nao informado"}`,
      `Servico: ${servico || "Nao informado"}`,
      `Detalhes: ${mensagem}`
    ].join("\n");

    const url = `https://wa.me/5548999999999?text=${encodeURIComponent(textoWhatsApp)}`;

    formStatus.textContent = "Abrindo o WhatsApp com sua mensagem pronta...";
    window.open(url, "_blank", "noopener,noreferrer");
  });
});
