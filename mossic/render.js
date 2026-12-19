const contactLabels = {
  en: "Contact", zh: "联系方式", es: "Contacto", ja: "連絡先",
  ko: "연락처", fr: "Contact", de: "Kontakt", ru: "Контакты",
  pt: "Contato", it: "Contatti", ar: "التواصل", hi: "संपर्क"
};
const config = {
  updated: "2026-12-19",
  effective: "2026-12-19",
  operator: "【OPERATOR NAME】",
  email: "mossic-player@outlook.com"
};
const kind = document.body.dataset.policy;
const params = new URLSearchParams(location.search);
let lang = Object.hasOwn(languages, params.get("lang")) ? params.get("lang") : "en";
const picker = document.querySelector(".languages");
const article = document.querySelector("article");
const nav = document.querySelector("nav");
function element(tag, text) {
  const el = document.createElement(tag);
  el.textContent = text;
  return el;
}
function render() {
  const labels = languages[lang];
  const index = kind === "privacy" ? 0 : 1;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = labels[index + 1];
  picker.replaceChildren();
  for (const [key, value] of Object.entries(languages)) {
    const button = element("button", value[0]);
    button.type = "button";
    button.lang = key;
    button.setAttribute("aria-pressed", String(key === lang));
    button.onclick = () => {
      lang = key;
      const url = new URL(location.href);
      url.searchParams.set("lang", key);
      history.replaceState(null, "", url);
      render();
      picker.querySelector('[aria-pressed="true"]').focus();
    };
    picker.append(button);
  }
  article.replaceChildren(element("h1", labels[index + 1]));
  article.append(element("p", labels[3] + " · " + config.updated),
    element("p", labels[4] + " · " + config.effective));
  labels[index + 5].split("|").forEach((heading, i) => {
    const section = document.createElement("section");
    section.append(element("h2", (i + 1) + ". " + heading));
    if (kind === "privacy" && i === 7) {
      const contact = document.createElement("p");
      const email = element("a", config.email);
      email.href = "mailto:" + config.email;
      contact.append(contactLabels[lang] + "：", email);
      section.append(contact);
    } else {
      section.append(element("p", kind === "terms" && i === 7 ? disputeNotice[lang] : body[lang][index][i]));
    }
    if (kind === "privacy" && i === 3) {
      section.append(element("p", accountNotice[lang]));
      for (const [name, url] of [
        ["YouTube", "https://policies.google.com/privacy"],
        ["Twitch", "https://www.twitch.tv/p/en/legal/privacy-notice/"],
        ["TikTok", "https://www.tiktok.com/legal/page/row/privacy-policy/en"],
        ["Apple", "https://www.apple.com/legal/privacy/"]
      ]) {
        const link = element("a", name);
        link.href = url;
        section.append(link, document.createTextNode(" · "));
      }
    }
    article.append(section);
  });
  nav.replaceChildren();
  for (const [page, title] of [["privacy", labels[1]], ["terms", labels[2]]]) {
    const link = element("a", title);
    link.href = page + ".html?lang=" + lang;
    if (page === kind) link.setAttribute("aria-current", "page");
    nav.append(link);
  }
}
render();
