import { D, el, extLink } from "./core.js";

function validBooks(list) {
  if (!Array.isArray(list)) return [];
  return list.filter(
    (book) =>
      book &&
      typeof book === "object" &&
      typeof book.title === "string" &&
      book.title.trim()
  );
}

export function render() {
  if (!D || typeof document === "undefined") return;

  const section = document.getElementById("books");
  if (!section) return;

  const wrap = el("div", "wrap");
  const records = validBooks(D.books);

  if (records.length === 0) {
    wrap.append(el("p", "book-empty", "No books yet."));
    section.append(wrap);
    return;
  }

  const list = el("ol", "book-list");

  records.forEach((book, index) => {
    const title = book.title.trim();

    const item = el("li", "book reveal");

    const accent = typeof book.accent === "string" ? book.accent.trim() : "";
    if (/^#[0-9a-fA-F]{6}$/.test(accent)) {
      item.style.setProperty("--accent", accent);
    }

    const num = el("span", "book-num mono", String(index + 1).padStart(2, "0"));
    num.setAttribute("aria-hidden", "true");
    item.append(num);

    const body = el("div", "book-body");

    const kicker = typeof book.kicker === "string" ? book.kicker.trim() : "";
    if (kicker) body.append(el("p", "book-kicker mono", kicker));

    const link = extLink("book-title", title, book.href);
    if (link) {
      link.setAttribute("aria-label", `${title} on Wikipedia (opens in a new tab)`);
      body.append(link);
    } else {
      body.append(el("span", "book-title", title));
    }

    const subtitle = typeof book.subtitle === "string" ? book.subtitle.trim() : "";
    if (subtitle) body.append(el("p", "book-subtitle", subtitle));

    const author = typeof book.author === "string" ? book.author.trim() : "";
    if (author) body.append(el("p", "book-author mono", author));

    const about = typeof book.about === "string" ? book.about.trim() : "";
    if (about) body.append(el("p", "book-about", about));

    const note = typeof book.note === "string" ? book.note.trim() : "";
    if (note) body.append(el("p", "book-note", note));

    const themes = Array.isArray(book.themes)
      ? book.themes.map((theme) => (typeof theme === "string" ? theme.trim() : "")).filter((theme) => theme)
      : [];
    if (themes.length) {
      const line = el("p", "book-themes mono");
      themes.forEach((theme, i) => {
        if (i) line.append(document.createTextNode(" / "));
        line.append(el("span", "book-theme", theme));
      });
      body.append(line);
    }

    item.append(body);
    list.append(item);
  });

  wrap.append(list);
  section.append(wrap);
}
