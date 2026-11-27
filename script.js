(() => {
  const $ = s => document.querySelector(s);

  // Menu do celular
  const btn = $(".menu-toggle"), nav = $(".main-nav");
  const fechar = () => { nav && nav.classList.remove("open"); btn && btn.setAttribute("aria-expanded", "false"); };
  if (btn && nav) btn.addEventListener("click", () => {
    const aberto = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!aberto));
    nav.classList.toggle("open", !aberto);
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") fechar(); });

  const ano = $("#ano");
  if (ano) ano.textContent = new Date().getFullYear();

  // Foto: se não existir, o quadrado amarelo aparece no lugar
  const foto = $(".profile-photo");
  if (foto) {
    const falhou = () => { foto.style.display = "none"; };
    foto.addEventListener("error", falhou);
    if (foto.complete && !foto.naturalWidth) falhou();
  }

  // Barra de diagnóstico: enche conforme a leitura e termina em "Pronto para uso"
  const fill = $(".progress .fill"), tag = $(".progress .tag");
  const progresso = () => {
    if (!fill || !tag) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(100, Math.round(window.scrollY / max * 100)) : 100;
    fill.style.width = p + "%";
    const pronto = p >= 100;
    tag.textContent = pronto ? "Pronto para uso ✓" : "Diagnóstico " + p + "%";
    tag.classList.toggle("done", pronto);
    const x = fill.offsetWidth, w = tag.offsetWidth;
    tag.style.left = Math.max(0, Math.min(x - w, window.innerWidth - w)) + "px";
  };
  progresso();
  window.addEventListener("scroll", progresso, { passive: true });
  window.addEventListener("resize", progresso);
  window.addEventListener("load", progresso);

  const EMAIL = "joaodeybson111@gmail.com";
  const abrirEmail = (assunto, corpo) => {
    window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(assunto) + "&body=" + encodeURIComponent(corpo);
  };
  const servico = new URLSearchParams(window.location.search).get("servico");

  // Contato
  const contato = $("#form-contato");
  if (contato) {
    const f = contato.elements;
    if (servico) [...f.assunto.options].forEach(o => { if (o.value === servico) f.assunto.value = servico; });
    contato.addEventListener("submit", e => {
      e.preventDefault();
      abrirEmail(f.assunto.value, "Olá, meu nome é " + f.nome.value + ".\n\n" + f.mensagem.value);
    });
  }

  // Agendamento
  const agenda = $("#form-agendamento");
  if (agenda) {
    const f = agenda.elements, status = $("#status-agenda");
    const hoje = new Date(); hoje.setMinutes(hoje.getMinutes() - hoje.getTimezoneOffset());
    f.data.min = hoje.toISOString().slice(0, 10);
    if (servico) [...f.servico.options].forEach(o => { if (o.value === servico) f.servico.value = servico; });
    agenda.addEventListener("submit", e => {
      e.preventDefault();
      const [a, m, d] = f.data.value.split("-");
      const corpo = [
        "PEDIDO DE AGENDAMENTO", "",
        "Nome: " + f.nome.value,
        "Contato: " + f.contato.value,
        "Serviço: " + f.servico.value,
        "Equipamento: " + f.equipamento.value,
        "Data preferida: " + d + "/" + m + "/" + a,
        "Período: " + f.periodo.value, "",
        "Descrição do problema:", f.mensagem.value
      ].join("\n");
      abrirEmail("Agendamento: " + f.servico.value, corpo);
      if (status) { status.textContent = "Seu aplicativo de e-mail foi aberto com o pedido pronto. É só enviar. Se nada abriu, escreva para " + EMAIL + "."; status.classList.add("show"); }
    });
  }
})();
