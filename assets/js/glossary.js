(() => {
  const entries = JSON.parse(document.currentScript.dataset.terms);
  const terms = new Map();
  for (const entry of entries) {
    for (const alias of [entry.term, entry.abbr, ...(entry.forms || [])]) {
      if (alias) terms.set(alias.toLowerCase(), entry);
    }
  }
  if (!terms.size) return;

  const alternatives = [...terms.keys()]
    .sort((a, b) => b.length - a.length)
    .map(term => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");
  const word = "[\\p{L}\\p{M}\\p{N}_]";
  const pattern = new RegExp(`(?<!${word})(?:${alternatives})(?!${word})`, "giu");
  const skip = [
    "a", "abbr", "button", "code", "pre", "kbd", "samp", "script", "style",
    "h1", "h2", "h3", "h4", "h5", "h6", "summary", "figcaption", "svg", "math",
    "textarea", "select", "[hidden]", "[aria-hidden='true']", ".not-prose",
  ].join(",");
  const seen = new Set();
  let positionOpenDefinition;
  window.addEventListener("resize", () => positionOpenDefinition?.());
  window.addEventListener("scroll", () => positionOpenDefinition?.(), { capture: true });

  for (const content of document.querySelectorAll("#content .content")) {
    const walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT, {
      acceptNode: node => node.parentElement.closest(skip)
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT,
    });
    // Collect nodes before inserting controls so the walk stays in document order.
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    for (const node of textNodes) {
      const fragment = document.createDocumentFragment();
      let end = 0;
      for (const match of node.data.matchAll(pattern)) {
        const entry = terms.get(match[0].toLowerCase());
        if (!entry || seen.has(entry)) continue;
        seen.add(entry);

        if (!HTMLElement.prototype.showPopover) {
          const abbreviation = document.createElement("abbr");
          abbreviation.title = entry.definition;
          abbreviation.textContent = match[0];
          fragment.append(node.data.slice(end, match.index), abbreviation);
          end = match.index + match[0].length;
          continue;
        }

        const button = document.createElement("button");
        button.type = "button";
        button.className = "glossary-term";
        button.textContent = match[0];
        button.setAttribute("aria-expanded", "false");

        const definition = document.createElement("span");
        definition.id = `glossary-definition-${seen.size}`;
        definition.className = "glossary-definition";
        definition.textContent = entry.definition;
        definition.popover = "auto";
        button.setAttribute("aria-controls", definition.id);
        button.setAttribute("aria-describedby", definition.id);

        const term = document.createElement("span");
        term.append(button, definition);
        const isOpen = () => definition.matches(":popover-open");
        const position = () => {
          const anchor = button.getBoundingClientRect();
          const { clientWidth, clientHeight } = document.documentElement;
          const { offsetWidth, offsetHeight } = definition;
          const inset = 8;
          const left = Math.max(inset, Math.min(anchor.left, clientWidth - offsetWidth - inset));
          const above = anchor.bottom + offsetHeight > clientHeight - inset
            && anchor.top > clientHeight - anchor.bottom;
          const top = above ? anchor.top - offsetHeight : anchor.bottom;
          definition.style.left = `${left}px`;
          definition.style.top = `${Math.max(inset, Math.min(top, clientHeight - offsetHeight - inset))}px`;
        };
        const show = () => {
          if (isOpen()) return;
          definition.showPopover();
          positionOpenDefinition = position;
          position();
        };
        term.addEventListener("pointerenter", event => {
          if (event.pointerType === "mouse") show();
        });
        term.addEventListener("pointerleave", event => {
          if (event.pointerType === "mouse" && !button.matches(":focus-visible")) {
            definition.hidePopover();
          }
        });
        button.addEventListener("focus", () => {
          if (button.matches(":focus-visible")) show();
        });
        button.addEventListener("blur", () => definition.hidePopover());
        button.addEventListener("click", () => {
          if (isOpen()) definition.hidePopover();
          else show();
        });
        definition.addEventListener("toggle", () => {
          button.setAttribute("aria-expanded", String(isOpen()));
          if (!isOpen() && positionOpenDefinition === position) positionOpenDefinition = undefined;
        });

        fragment.append(node.data.slice(end, match.index), term);
        end = match.index + match[0].length;
      }
      if (end) {
        fragment.append(node.data.slice(end));
        node.replaceWith(fragment);
      }
    }
  }
})();
