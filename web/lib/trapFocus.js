/** Keeps Tab inside an open dialog. Call it from a keydown handler. */
export function trapFocus(event, dialog) {
  if (event.key !== "Tab" || !dialog) return;
  const items = [...dialog.querySelectorAll("a[href], button, input, textarea")].filter(
    (el) => !el.disabled && el.offsetParent !== null
  );
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  const current = document.activeElement;
  const outside = !items.includes(current);
  if (event.shiftKey ? outside || current === first : current === last || !dialog.contains(current)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
}
