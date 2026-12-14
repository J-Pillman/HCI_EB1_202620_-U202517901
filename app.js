document.addEventListener("DOMContentLoaded", () => {
  /* ========================================================================
     UTILIDAD: BANNER DE NOTIFICACIÓN GLOBAL
     ======================================================================== */
  const toastBanner = document.getElementById("toast-banner");
  let toastTimeout = null;

  function showToast(message) {
    toastBanner.innerHTML = `<span>${message}</span><button type="button" class="btn-sm btn-outline" id="close-toast">Cerrar</button>`;
    toastBanner.classList.remove("hidden");

    document.getElementById("close-toast").addEventListener("click", () => {
      toastBanner.classList.add("hidden");
    });

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastBanner.classList.add("hidden");
    }, 5500);
  }

  /* ========================================================================
     NAVEGACIÓN ENTRE LAS 3 INTERFACES (BARRA SUPERIOR)
     ======================================================================== */
  const navLinks = document.querySelectorAll(".nav-link");
  const views = document.querySelectorAll(".view-section");
  const brandTitle = document.getElementById("dynamic-brand-title");
  const globalSearchBox = document.getElementById("global-search-box");
  const searchInput = document.getElementById("search-input");
  const btnLargeText = document.getElementById("btn-large-text");

  function switchView(targetId, clickedButton) {
    views.forEach((view) => view.classList.add("hidden"));
    document.getElementById(targetId).classList.remove("hidden");

    navLinks.forEach((btn) => btn.classList.remove("active"));
    if (clickedButton) clickedButton.classList.add("active");

    // Ajustar encabezado superior según boceto de cada segmento
    if (targetId === "view-inicio") {
      brandTitle.textContent = "Marketplace Conecta";
      globalSearchBox.classList.remove("hidden");
      searchInput.placeholder = "Buscar producto...";
      btnLargeText.classList.add("hidden");
    } else if (targetId === "view-comparador") {
      brandTitle.textContent = "Marketplace Conecta : Comparador";
      globalSearchBox.classList.remove("hidden");
      searchInput.placeholder = "Buscar productos, ofertas...";
      btnLargeText.classList.add("hidden");
    } else if (targetId === "view-guiada") {
      brandTitle.textContent = "Marketplace Conecta";
      globalSearchBox.classList.add("hidden");
      btnLargeText.classList.remove("hidden");
    }
  }

  navLinks.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-target");
      const scrollTarget = btn.getAttribute("data-scroll");
      switchView(target, btn);

      if (scrollTarget) {
        const panel = document.getElementById(scrollTarget);
        if (panel) panel.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  /* ========================================================================
     PANTALLA 1 (SEGMENTO 1 - COMPRA RÁPIDA)
     ======================================================================== */
  const ordersList = document.getElementById("orders-list");
  let orderCounter = 1235;

  function addNewOrderToStatus(productName, priceText) {
    const newOrderId = orderCounter++;
    const li = document.createElement("li");
    li.className = "order-item";
    li.innerHTML = `
      <span class="status-circle status-active"></span>
      <div>
        <strong>Pagado - Confirmado ✓</strong>
        <p>Pedido #${newOrderId}: ${productName} (${priceText})</p>
      </div>
    `;
    ordersList.prepend(li);
    showToast(`✓ Compra confirmada: ${productName} registrado en "Estado de mis pedidos" (Pedido #${newOrderId}).`);
  }

  // 1.1 Sugerencia IA: Aceptar, Rechazar, Editar
  const aiCard = document.getElementById("ai-suggestion-card");
  const aiItemName = document.getElementById("ai-item-name");
  const aiItemPrice = document.getElementById("ai-item-price");
  const aiEditForm = document.getElementById("ai-edit-form");
  const btnEditAi = document.getElementById("btn-edit-ai");
  const btnSaveAiEdit = document.getElementById("btn-save-ai-edit");
  const btnCancelAiEdit = document.getElementById("btn-cancel-ai-edit");
  const btnAcceptAi = document.getElementById("btn-accept-ai");
  const btnRejectAi = document.getElementById("btn-reject-ai");

  let currentAiProduct = "Zapatillas T42 (Recompra)";
  let currentAiPrice = "S/ 149";

  btnEditAi.addEventListener("click", () => {
    aiEditForm.classList.remove("hidden");
    btnEditAi.classList.add("hidden");
  });

  btnCancelAiEdit.addEventListener("click", () => {
    aiEditForm.classList.add("hidden");
    btnEditAi.classList.remove("hidden");
  });

  btnSaveAiEdit.addEventListener("click", () => {
    const newName = document.getElementById("edit-ai-product").value.trim();
    const newPrice = document.getElementById("edit-ai-price").value.trim();
    if (newName && newPrice) {
      currentAiProduct = newName;
      currentAiPrice = `S/ ${newPrice}`;
      aiItemName.textContent = currentAiProduct;
      aiItemPrice.innerHTML = `${currentAiPrice} total &nbsp; Envío incluido`;
    }
    aiEditForm.classList.add("hidden");
    btnEditAi.classList.remove("hidden");
    showToast("Sugerencia IA actualizada con tus preferencias.");
  });

  btnAcceptAi.addEventListener("click", () => {
    addNewOrderToStatus(currentAiProduct, currentAiPrice);
    btnAcceptAi.textContent = "Aceptado ✓";
    btnAcceptAi.classList.add("confirmed-state");
    btnAcceptAi.disabled = true;
  });

  btnRejectAi.addEventListener("click", () => {
    aiCard.innerHTML = `
      <h2>Sugerencia descartada</h2>
      <p class="meta-text">Hemos tomado nota para no repetir esta recomendación hoy.</p>
      <button type="button" class="btn-outline btn-sm" id="btn-restore-ai" style="margin-top:10px;">Restaurar sugerencia</button>
    `;
    document.getElementById("btn-restore-ai").addEventListener("click", () => {
      location.reload();
    });
  });

  // 1.2 Botones "Comprar" en productos recomendados
  document.querySelectorAll(".btn-buy-s1").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-name");
      const price = btn.getAttribute("data-price");
      addNewOrderToStatus(name, price);
      btn.textContent = "Comprado ✓";
      btn.classList.add("confirmed-state");
    });
  });

  // 1.3 Búsqueda en tiempo real y filtros por etiquetas
  const productCardsS1 = document.querySelectorAll(".product-row-card");
  const filterChips = document.querySelectorAll(".chip-filter");
  const btnClearFilters = document.getElementById("btn-clear-s1-filters");
  let activeTagFilter = null;

  function filterProductsS1() {
    const query = searchInput.value.toLowerCase().trim();
    productCardsS1.forEach((card) => {
      const title = card.getAttribute("data-title").toLowerCase();
      const tags = card.getAttribute("data-tags").toLowerCase();
      const matchesSearch = !query || title.includes(query) || tags.includes(query);
      const matchesTag = !activeTagFilter || tags.includes(activeTagFilter.toLowerCase());
      card.classList.toggle("hidden", !(matchesSearch && matchesTag));
    });
  }

  searchInput.addEventListener("input", () => {
    filterProductsS1();
  });

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const selected = chip.getAttribute("data-filter");
      if (activeTagFilter === selected) {
        activeTagFilter = null;
        filterChips.forEach((c) => c.classList.remove("active"));
        btnClearFilters.classList.add("hidden");
      } else {
        activeTagFilter = selected;
        filterChips.forEach((c) => {
          c.classList.toggle("active", c.getAttribute("data-filter") === selected);
        });
        btnClearFilters.classList.remove("hidden");
      }
      filterProductsS1();
    });
  });

  btnClearFilters.addEventListener("click", () => {
    activeTagFilter = null;
    searchInput.value = "";
    filterChips.forEach((c) => c.classList.remove("active"));
    btnClearFilters.classList.add("hidden");
    filterProductsS1();
  });

  /* ========================================================================
     PANTALLA 2 (SEGMENTO 2 - COMPARADOR)
     ======================================================================== */
  const btnEditCriteria = document.getElementById("btn-edit-criteria");
  const btnViewReviews = document.getElementById("btn-view-reviews");
  const btnIgnoreAi = document.getElementById("btn-ignore-ai");
  const panelEditCriteria = document.getElementById("panel-edit-criteria");
  const panelReviews = document.getElementById("panel-reviews");

  const cardProdA = document.getElementById("card-prod-a");
  const cardProdB = document.getElementById("card-prod-b");
  const verdictA = document.getElementById("verdict-prod-a");
  const verdictB = document.getElementById("verdict-prod-b");
  const btnBuyA = document.getElementById("btn-buy-a");
  const btnBuyB = document.getElementById("btn-buy-b");

  // Mostrar/ocultar Editar Criterios
  btnEditCriteria.addEventListener("click", () => {
    panelEditCriteria.classList.toggle("hidden");
    panelReviews.classList.add("hidden");
  });

  // Mostrar/ocultar Ver Reseñas
  btnViewReviews.addEventListener("click", () => {
    panelReviews.classList.toggle("hidden");
    panelEditCriteria.classList.add("hidden");
  });

  // Recalcular cuál producto sale "Recomendado ✓"
  document.querySelectorAll('input[name="ai-priority"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      if (e.target.value === "precio-base") {
        // Producto B pasa a ser Recomendado ✓
        verdictA.classList.add("hidden");
        cardProdA.classList.remove("recommended-card");
        btnBuyA.className = "btn-outline btn-buy-s2";

        verdictB.classList.remove("hidden");
        cardProdB.classList.add("recommended-card");
        btnBuyB.className = "btn-accent btn-buy-s2";
        showToast("IA recalculada: Producto B marcado como Recomendado ✓ por menor precio base.");
      } else {
        // Producto A vuelve a ser Recomendado ✓
        verdictB.classList.add("hidden");
        cardProdB.classList.remove("recommended-card");
        btnBuyB.className = "btn-outline btn-buy-s2";

        verdictA.classList.remove("hidden");
        cardProdA.classList.add("recommended-card");
        btnBuyA.className = "btn-accent btn-buy-s2";
        showToast("IA recalculada: Producto A marcado como Recomendado ✓ por seguridad y garantía.");
      }
    });
  });

  // Ignorar IA (oculta insignias de recomendación automática)
  let aiIgnored = false;
  btnIgnoreAi.addEventListener("click", () => {
    aiIgnored = !aiIgnored;
    if (aiIgnored) {
      verdictA.classList.add("hidden");
      verdictB.classList.add("hidden");
      cardProdA.classList.remove("recommended-card");
      cardProdB.classList.remove("recommended-card");
      btnIgnoreAi.textContent = "↺ Activar IA";
      btnIgnoreAi.classList.add("active-toggle");
      showToast("Recomendaciones automáticas de IA ocultadas. Puedes comparar libremente.");
    } else {
      verdictA.classList.remove("hidden");
      cardProdA.classList.add("recommended-card");
      btnIgnoreAi.textContent = "✕ Ignorar IA";
      btnIgnoreAi.classList.remove("active-toggle");
    }
  });

  // Filtros superiores de la tabla comparativa
  const s2Selects = [
    document.getElementById("filter-price"),
    document.getElementById("filter-warranty"),
    document.getElementById("filter-return"),
    document.getElementById("filter-seller")
  ];

  s2Selects.forEach((sel) => {
    sel.addEventListener("change", () => {
      const tableRows = document.querySelectorAll("#comparison-table tbody tr");
      tableRows.forEach((row) => (row.style.backgroundColor = ""));

      if (sel.id === "filter-price" && sel.value !== "all") {
        document.querySelector('[data-row="precio"]').style.backgroundColor = "#FFF7ED";
      } else if (sel.id === "filter-warranty" && sel.value !== "all") {
        document.querySelector('[data-row="garantia"]').style.backgroundColor = "#FFF7ED";
      } else if (sel.id === "filter-return" && sel.value !== "all") {
        document.querySelector('[data-row="devolucion"]').style.backgroundColor = "#FFF7ED";
      } else if (sel.id === "filter-seller" && sel.value !== "all") {
        document.querySelector('[data-row="resenas"]').style.backgroundColor = "#FFF7ED";
      }
    });
  });

  // Comprar en Segmento 2: Mostrar "Pago confirmado" y bloquear doble clic
  function handleComparatorPurchase(button) {
    if (button.disabled) return;
    const prodName = button.getAttribute("data-product");
    button.textContent = "Pago confirmado ✓";
    button.classList.remove("btn-accent", "btn-outline");
    button.classList.add("btn-accent", "confirmed-state");
    button.disabled = true;

    // Deshabilitar también el otro botón para prevenir doble compra accidental
    btnBuyA.disabled = true;
    btnBuyB.disabled = true;

    document.getElementById("s2-payment-note").textContent =
      `✓ Pago confirmado para ${prodName}. Botón bloqueado para evitar doble clic.`;
    showToast(`✓ Pago confirmado (${prodName}). No se realizarán cargos duplicados.`);
  }

  btnBuyA.addEventListener("click", () => handleComparatorPurchase(btnBuyA));
  btnBuyB.addEventListener("click", () => handleComparatorPurchase(btnBuyB));

  /* ========================================================================
     PANTALLA 3 (SEGMENTO 3 - COMPRA GUIADA)
     ======================================================================== */
  // 3.1 Botón A+ Texto grande
  btnLargeText.addEventListener("click", () => {
    const isLarge = document.body.classList.toggle("large-text-mode");
    btnLargeText.setAttribute("aria-pressed", String(isLarge));
    btnLargeText.classList.toggle("active-toggle", isLarge);
    btnLargeText.textContent = isLarge ? "A- Texto normal" : "A+ Texto grande";
  });

  // 3.2 Asistente IA (Voz/Texto)
  const assistantBubble = document.getElementById("assistant-live-box");
  const btnTalkAssistant = document.getElementById("btn-talk-assistant");
  const btnRepeatVoice = document.getElementById("btn-repeat-voice");
  const btnPauseVoice = document.getElementById("btn-pause-voice");
  const btnHumanAgent = document.getElementById("btn-human-agent");
  const chkCompanion = document.getElementById("chk-companion");

  let currentStep = 2;
  let lastAssistantMessage =
    "Hola, estamos en el Paso 2. Escribe tu dirección de entrega para continuar.";
  let isPaused = false;

  function speakAssistant(text) {
    lastAssistantMessage = text;
    isPaused = false;
    btnPauseVoice.textContent = "⏸ Pausar";
    assistantBubble.textContent = `🔊 "${text}"`;

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "es-PE";
      window.speechSynthesis.speak(utterance);
    }
  }

  btnTalkAssistant.addEventListener("click", () => {
    const stepMessages = {
      1: "Paso 1 listo: Has elegido Auriculares X por 120 soles con envío incluido.",
      2: "Estamos en el Paso 2. Escribe tu calle y distrito en el recuadro blanco, por ejemplo: Av. Lima 123, Miraflores.",
      3: "Estamos en el Paso 3. Elige si prefieres pagar con tarjeta o pago contra entrega.",
      4: "Último paso: Revisa que tu dirección y monto estén correctos antes de confirmar tu compra."
    };
    speakAssistant(stepMessages[currentStep]);
  });

  btnRepeatVoice.addEventListener("click", () => {
    speakAssistant(lastAssistantMessage);
  });

  btnPauseVoice.addEventListener("click", () => {
    isPaused = !isPaused;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (isPaused) {
      btnPauseVoice.textContent = "▶ Reanudar";
      assistantBubble.textContent = "⏸ Audio en pausa. Presiona Reanudar o Repetir cuando estés listo.";
    } else {
      speakAssistant(lastAssistantMessage);
    }
  });

  btnHumanAgent.addEventListener("click", () => {
    const msg = "Conectando con un asesor humano de Marketplace Conecta... Tiempo de espera estimado: 1 minuto.";
    assistantBubble.textContent = `👤 ${msg}`;
    showToast(msg);
  });

  chkCompanion.addEventListener("change", () => {
    if (chkCompanion.checked) {
      showToast("Modo acompañante activado: Se enviará un enlace de seguimiento a tu familiar.");
    } else {
      showToast("Modo acompañante desactivado.");
    }
  });

  // 3.3 Navegación de pasos (Atrás / Continuar) y validación de dirección
  const stepHeading = document.getElementById("step-heading");
  const progressPercent = document.getElementById("progress-percent");
  const progressFill = document.getElementById("progress-fill");
  const inputAddress = document.getElementById("input-address");
  const addressValidationMsg = document.getElementById("address-validation-msg");
  const btnStepBack = document.getElementById("btn-step-back");
  const btnStepNext = document.getElementById("btn-step-next");

  function renderGuidedStep() {
    const percentages = { 1: 25, 2: 50, 3: 75, 4: 100 };
    const pct = percentages[currentStep];

    stepHeading.textContent = `Progreso: Paso ${currentStep} de 4`;
    progressPercent.textContent = `${pct} %`;
    progressFill.style.width = `${pct}%`;

    // Mostrar solo el contenido del paso actual
    document.getElementById("step-content-2").classList.toggle("hidden", currentStep !== 2);
    document.getElementById("step-content-3").classList.toggle("hidden", currentStep !== 3);
    document.getElementById("step-content-4").classList.toggle("hidden", currentStep !== 4);

    // Actualizar indicadores visuales de lista
    const doneList = document.getElementById("guided-steps-list");
    const upcomingList = document.getElementById("upcoming-steps-list");

    const stepLabels = [
      { num: 1, text: "Paso 1: Producto elegido" },
      { num: 2, text: "Paso 2: Dirección de entrega" },
      { num: 3, text: "Paso 3: Medio de pago" },
      { num: 4, text: "Paso 4: Confirmar compra" }
    ];

    doneList.innerHTML = "";
    upcomingList.innerHTML = "";

    stepLabels.forEach((item) => {
      const li = document.createElement("li");
      if (item.num < currentStep) {
        li.className = "step-done";
        li.textContent = `✓ ${item.text}`;
        doneList.appendChild(li);
      } else if (item.num === currentStep) {
        li.className = "step-current";
        li.textContent = `▶ ${item.text}`;
        doneList.appendChild(li);
      } else {
        li.textContent = `○ ${item.text}`;
        upcomingList.appendChild(li);
      }
    });

    if (currentStep === 4) {
      document.getElementById("confirm-address-preview").textContent =
        `Dirección: ${inputAddress.value.trim()}`;
      document.getElementById("confirm-payment-preview").textContent =
        `Pago: ${document.getElementById("select-payment").value}`;
      btnStepNext.textContent = "Confirmar compra ✓";
    } else {
      btnStepNext.textContent = "Continuar →";
    }
  }

  inputAddress.addEventListener("input", () => {
    if (inputAddress.value.trim() !== "") {
      inputAddress.classList.remove("input-error");
      addressValidationMsg.classList.remove("error-active");
      addressValidationMsg.textContent = "✓ Dirección válida";
    } else {
      addressValidationMsg.textContent = "[Validación: campo obligatorio]";
    }
  });

  btnStepNext.addEventListener("click", () => {
    if (currentStep === 2) {
      if (inputAddress.value.trim() === "") {
        inputAddress.classList.add("input-error");
        addressValidationMsg.classList.add("error-active");
        addressValidationMsg.textContent = "⚠ Por favor escribe tu dirección antes de continuar.";
        inputAddress.focus();
        speakAssistant("Falta tu dirección de entrega. Escríbela en el campo obligatorio para avanzar.");
        return;
      }
      currentStep = 3;
      renderGuidedStep();
      speakAssistant("Muy bien. Ahora estamos en el Paso 3: elige tu medio de pago.");
    } else if (currentStep === 3) {
      currentStep = 4;
      renderGuidedStep();
      speakAssistant("Paso 4 de 4: Revisa tu dirección y medio de pago antes de confirmar.");
    } else if (currentStep === 4) {
      btnStepNext.textContent = "¡Compra confirmada! ✓";
      btnStepNext.classList.add("confirmed-state");
      btnStepNext.disabled = true;
      showToast("✓ ¡Tu compra guiada de Auriculares X (S/ 120.00) fue confirmada con éxito!");
      speakAssistant("¡Felicidades! Tu compra fue confirmada y llegará mañana.");
    }
  });

  btnStepBack.addEventListener("click", () => {
    if (currentStep > 2) {
      currentStep--;
      btnStepNext.disabled = false;
      btnStepNext.classList.remove("confirmed-state");
      renderGuidedStep();
    } else {
      showToast("Ya te encuentras en el Paso 2. El Paso 1 (Auriculares X) ya está seleccionado.");
    }
  });
});