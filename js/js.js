document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("vtSearchInput");
    const clearFilterBtn = document.getElementById("vtClearFilter");
    const moduleCols = Array.from(document.querySelectorAll(".vt-module-col"));
    const moduleCountEl = document.getElementById("vtModuleCount");
    const emptyStateEl = document.getElementById("vtEmptyState");
    const currentDateEl = document.getElementById("vtCurrentDate");
  
    const cadastroForm = document.getElementById("vtCadastroForm");
    const recuperarSenhaForm = document.getElementById("vtRecuperarSenhaForm");
    const btnSair = document.getElementById("vtBtnSair");
  
    const toastEl = document.getElementById("vtFeedbackToast");
    const toastMessageEl = document.getElementById("vtToastMessage");
    const toastInstance = toastEl && typeof bootstrap !== "undefined"
      ? new bootstrap.Toast(toastEl, { delay: 3200 })
      : null;
  
    function showToast(message) {
      if (!toastEl || !toastMessageEl) return;
      toastMessageEl.textContent = message;
      if (toastInstance) {
        toastInstance.show();
      }
    }
  
    // Exibe data formatada no cabeçalho do gestor
    if (currentDateEl) {
      const now = new Date();
      const formatted = now.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      });
      currentDateEl.textContent = "Visual Tec • " + formatted;
    }
  
    // Filtro dinâmico de módulos no menu do gestor
    function filterModules() {
      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      let visibleCount = 0;
  
      moduleCols.forEach(function (col) {
        const title = (col.querySelector(".vt-card-title")?.textContent || "").toLowerCase();
        const desc = (col.querySelector(".vt-card-text")?.textContent || "").toLowerCase();
        const keywords = (col.getAttribute("data-keywords") || "").toLowerCase();
  
        const matches = !query || title.includes(query) || desc.includes(query) || keywords.includes(query);
        col.classList.toggle("d-none", !matches);
  
        if (matches) {
          visibleCount += 1;
        }
      });
  
      if (moduleCountEl) {
        moduleCountEl.textContent = visibleCount === 1 ? "1 módulo" : visibleCount + " módulos";
      }
  
      if (emptyStateEl) {
        emptyStateEl.classList.toggle("d-none", visibleCount > 0);
      }
    }
  
    if (searchInput) {
      searchInput.addEventListener("input", filterModules);
    }
  
    if (clearFilterBtn && searchInput) {
      clearFilterBtn.addEventListener("click", function () {
        searchInput.value = "";
        filterModules();
        searchInput.focus();
      });
    }
  
    // Ações diretas dos botões e links dos módulos
    document.querySelectorAll(".vt-select-module, .vt-action-link").forEach(function (el) {
      el.addEventListener("click", function (event) {
        if (el.tagName === "A") {
          event.preventDefault();
        }
        const moduleName = el.getAttribute("data-module") || "Módulo";
        showToast("Acessando: " + moduleName);
      });
    });
  
    // Atalhos do menu suspenso do gestor
    document.querySelectorAll(".vt-dropdown [data-action]").forEach(function (item) {
      item.addEventListener("click", function () {
        const action = item.getAttribute("data-action");
        if (action === "recuperar-senha" && typeof bootstrap !== "undefined") {
          const modalEl = document.getElementById("vtRecuperarSenhaModal");
          if (modalEl) bootstrap.Modal.getOrCreateInstance(modalEl).show();
        } else if (action === "novo-cadastro" && typeof bootstrap !== "undefined") {
          const modalEl = document.getElementById("vtCadastroModal");
          if (modalEl) bootstrap.Modal.getOrCreateInstance(modalEl).show();
        }
      });
    });
  
    if (btnSair) {
      btnSair.addEventListener("click", function () {
        showToast("Sessão do gestor encerrada.");
      });
    }
  
    // Envio do modal de Cadastro
    if (cadastroForm) {
      cadastroForm.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!cadastroForm.checkValidity()) {
          cadastroForm.classList.add("was-validated");
          return;
        }
  
        const nome = document.getElementById("vtNomeCompleto")?.value.trim() || "Usuário";
        const perfil = document.getElementById("vtPerfilAcesso")?.value || "Perfil";
  
        const modalEl = document.getElementById("vtCadastroModal");
        if (modalEl && typeof bootstrap !== "undefined") {
          bootstrap.Modal.getOrCreateInstance(modalEl).hide();
        }
  
        cadastroForm.reset();
        cadastroForm.classList.remove("was-validated");
        showToast('Cadastro de "' + nome + '" (' + perfil + ") registrado.");
      });
    }
  
    // Envio do modal de Recuperação de Senha
    if (recuperarSenhaForm) {
      recuperarSenhaForm.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!recuperarSenhaForm.checkValidity()) {
          recuperarSenhaForm.classList.add("was-validated");
          return;
        }
  
        const email = document.getElementById("vtEmailRecuperacao")?.value.trim() || "usuário";
  
        const modalEl = document.getElementById("vtRecuperarSenhaModal");
        if (modalEl && typeof bootstrap !== "undefined") {
          bootstrap.Modal.getOrCreateInstance(modalEl).hide();
        }
  
        recuperarSenhaForm.reset();
        recuperarSenhaForm.classList.remove("was-validated");
        showToast("Link de recuperação enviado para " + email + ".");
      });
    }
  });