/**
 * Reusable button component.
 */

/**
 * Create a button element.
 * @param {Object} props
 * @param {string} props.label
 * @param {Function} props.onClick
 * @param {string} [props.variant="primary"] - primary | secondary
 * @param {string} [props.ariaLabel]
 * @param {boolean} [props.disabled=false]
 * @returns {HTMLButtonElement}
 */
export function Button({ label, onClick, variant = "primary", ariaLabel, disabled = false }) {
  const button = document.createElement("button");
  button.textContent = label;
  button.className = `btn btn-${variant}`;
  button.type = "button"; // Explicitly set type
  button.disabled = disabled;
  
  button.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log("Button clicked:", label);
    if (onClick && !disabled) {
      onClick();
    }
  });
  if (ariaLabel) {
    button.setAttribute("aria-label", ariaLabel);
  }
  return button;
}

