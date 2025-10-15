/**
 * Card component for content grouping.
 */

/**
 * Create a card element.
 * @param {Object} props
 * @param {string} [props.title]
 * @param {string | HTMLElement} props.content
 * @param {string} [props.className]
 * @returns {HTMLDivElement}
 */
export function Card({ title, content, className = "" }) {
  const card = document.createElement("div");
  card.className = `card ${className}`;

  if (title) {
    const titleEl = document.createElement("h3");
    titleEl.className = "card-title";
    titleEl.textContent = title;
    card.appendChild(titleEl);
  }

  const contentEl = document.createElement("div");
  contentEl.className = "card-content";
  if (typeof content === "string") {
    contentEl.innerHTML = content;
  } else {
    contentEl.appendChild(content);
  }
  card.appendChild(contentEl);

  return card;
}

