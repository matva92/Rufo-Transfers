(() => {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  const reference = "RT-" + Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("").toUpperCase();

  function whatsappUrl(href) {
    const url = new URL(href);
    const text = url.searchParams.get("text") || "";
    const code = "Ref. " + reference;
    if (!text.endsWith(code)) url.searchParams.set("text", (text + " " + code).trim());
    return url.href;
  }

  window.rufoContact = { reference, whatsappUrl };
  const selector = 'a[href^="https://api.whatsapp.com/send"]';
  document.querySelectorAll(selector).forEach(link => { link.href = whatsappUrl(link.href); });
  function recordClick(event) {
    const link = event.target.closest?.(selector);
    if (!link || (event.type === "auxclick" && event.button !== 1)) return;
    window.dataLayer?.push({
      event: "transfer_whatsapp_click",
      contact_id: reference,
      language: document.documentElement.lang
    });
  }
  document.addEventListener("click", recordClick);
  document.addEventListener("auxclick", recordClick);
})();
