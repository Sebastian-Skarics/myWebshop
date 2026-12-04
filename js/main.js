document.addEventListener("DOMContentLoaded", () => {
  initCookieBanner();
  initShopCart();
  initContactForm();
});

function initCookieBanner() {
  const STORAGE_KEY = "gisporbus_cookie_consent";

  function showBanner() {
    if (document.getElementById("cookie-banner")) return;

    const banner = document.createElement("section");
    banner.id = "cookie-banner";
    banner.className = "cookie-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-labelledby", "cookie-title");
    banner.setAttribute("aria-describedby", "cookie-desc");

    banner.innerHTML = `
      <h2 id="cookie-title" style="margin-top:0; font-size:1.2rem;">Cookie-Einstellungen (Demo)</h2>
      <p id="cookie-desc">
        Wir nutzen technisch notwendige Speicherungen für den Warenkorb sowie optionale
        Analyse-Cookies. Details finden Sie in unserer <a href="./privacy.html">Datenschutzerklärung</a>.
      </p>
      <div class="cookie-actions">
        <button type="button" class="btn-secondary" id="cookie-essential">Nur notwendige</button>
        <button type="button" class="btn-primary" id="cookie-accept-all">Alle akzeptieren</button>
      </div>
    `;

    document.body.appendChild(banner);
    document.getElementById("cookie-essential").focus();

    document.getElementById("cookie-essential").addEventListener("click", () => {
      localStorage.setItem(STORAGE_KEY, "essential");
      banner.remove();
    });

    document.getElementById("cookie-accept-all").addEventListener("click", () => {
      localStorage.setItem(STORAGE_KEY, "all");
      banner.remove();
    });
  }

  if (!localStorage.getItem(STORAGE_KEY)) {
    showBanner();
  }

  const triggers = document.querySelectorAll("#open-cookie-settings, [data-open-cookie-settings]");
  triggers.forEach((btn) => btn.addEventListener("click", showBanner));
}

function initShopCart() {
  const addBtn = document.getElementById("add-to-cart-btn");
  const clearBtn = document.getElementById("clear-cart-btn");
  const cartSummary = document.getElementById("cart-summary");
  const cartStatus = document.getElementById("cart-status");
  const checkoutForm = document.getElementById("checkout-form");

  if (!addBtn || !cartSummary) return;

  const PRICE = 24.99;
  let qty = Number(localStorage.getItem("gisporbus_cart_qty") || 0);

  function renderCart() {
    localStorage.setItem("gisporbus_cart_qty", String(qty));
    if (qty === 0) {
      cartSummary.textContent = "Ihr Warenkorb ist derzeit leer.";
      if (checkoutForm) checkoutForm.hidden = true;
    } else {
      const total = (qty * PRICE).toFixed(2).replace(".", ",");
      cartSummary.textContent = `${qty}x Legends of Gisporbus (PC-Vollversion) – Gesamt: ${total} €`;
      if (checkoutForm) checkoutForm.hidden = false;
    }
  }

  addBtn.addEventListener("click", () => {
    qty += 1;
    renderCart();
    cartStatus.textContent = "Legends of Gisporbus wurde zum Warenkorb hinzugefügt.";
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      qty = 0;
      renderCart();
      cartStatus.textContent = "Der Warenkorb wurde geleert.";
    });
  }

  if (checkoutForm) {
    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("checkout-email").value.trim();
      const name = document.getElementById("checkout-name").value.trim();
      if (!name || !email.includes("@")) {
        cartStatus.textContent = "Bitte geben Sie Ihren Namen und eine gültige E-Mail-Adresse ein.";
        return;
      }
      qty = 0;
      renderCart();
      checkoutForm.reset();
      cartStatus.textContent = `Demo-Bestellung abgeschlossen! Lizenzschlüssel wäre an ${email} gesendet worden.`;
    });
  }

  renderCart();
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const status = document.getElementById("contact-status");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let firstInvalid = null;

    const fields = [
      { id: "contact-name", msg: "Bitte geben Sie Ihren Namen ein." },
      { id: "contact-email", msg: "Bitte geben Sie eine gültige E-Mail-Adresse ein." },
      { id: "contact-message", msg: "Bitte geben Sie eine Nachricht ein." }
    ];

    fields.forEach(({ id, msg }) => {
      const input = document.getElementById(id);
      const errorEl = document.getElementById(`${id}-error`);
      const val = input.value.trim();
      const isValid = id === "contact-email" ? val.includes("@") && val.includes(".") : val.length > 0;

      if (!isValid) {
        input.setAttribute("aria-invalid", "true");
        errorEl.textContent = msg;
        if (!firstInvalid) firstInvalid = input;
      } else {
        input.removeAttribute("aria-invalid");
        errorEl.textContent = "";
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      status.textContent = "";
      return;
    }

    form.reset();
    status.textContent = "Ihre Nachricht wurde erfolgreich simuliert.";
  });
}