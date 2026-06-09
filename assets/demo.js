/* Mini-framework del demo: barra superior (inicio + idioma), pie de contacto,
   e i18n por atributos data-en/data-es. Inglés por defecto. */
(function () {
  const KEY = "nosaraDemoLang";
  let lang = localStorage.getItem(KEY) || "en";        // inglés por defecto

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-en]").forEach((el) => {
      const t = el.getAttribute("data-" + lang);
      if (t != null) {
        if (el.dataset.i18nHtml === "1") el.innerHTML = t; else el.textContent = t;
      }
    });
    const tt = document.querySelector("title[data-en]");
    if (tt) document.title = tt.getAttribute("data-" + lang) || document.title;
    document.querySelectorAll(".demo-langbtn").forEach((b) => { b.textContent = lang === "en" ? "ES" : "EN"; });
    window.dispatchEvent(new CustomEvent("demolang", { detail: lang }));
  }

  window.DemoLang = {
    get: () => lang,
    set: (l) => { lang = l; localStorage.setItem(KEY, l); apply(); },
    toggle: () => window.DemoLang.set(lang === "en" ? "es" : "en"),
    t: (en, es) => (lang === "en" ? en : es),
  };

  window.DemoUI = {
    /* opts: {home:bool, homeHref, brandEn, brandEs, subEn, subEs, foot:bool} */
    bar(opts) {
      opts = opts || {};
      document.body.classList.add("demo-has-bar");
      const bar = document.createElement("div");
      bar.className = "demo-topbar";
      const home = opts.home === false ? "" :
        `<a class="demo-home" href="${opts.homeHref || "../"}" data-en="‹ Home" data-es="‹ Inicio">‹ Home</a>`;
      const sub = (opts.subEn || opts.subEs)
        ? `<small data-en="${opts.subEn || ""}" data-es="${opts.subEs || opts.subEn || ""}">${opts.subEn || ""}</small>` : "";
      bar.innerHTML = home +
        `<div class="demo-brand"><span data-en="${opts.brandEn || "Nosara Digital Twin"}" data-es="${opts.brandEs || opts.brandEn || "Gemelo Digital de Nosara"}">${opts.brandEn || "Nosara Digital Twin"}</span>${sub}</div>` +
        `<button class="demo-langbtn" aria-label="language / idioma"></button>`;
      document.body.appendChild(bar);
      bar.querySelector(".demo-langbtn").addEventListener("click", () => window.DemoLang.toggle());
      if (opts.foot !== false) {
        const f = document.createElement("div");
        f.className = "demo-foot";
        f.innerHTML = 'Emmanuel G. · <a href="mailto:adcdesarrollocomunitario@gmail.com">adcdesarrollocomunitario@gmail.com</a>';
        document.body.appendChild(f);
      }
      apply();
    },
    apply,
  };

  if (document.readyState !== "loading") setTimeout(apply, 0);
  else document.addEventListener("DOMContentLoaded", apply);
})();
