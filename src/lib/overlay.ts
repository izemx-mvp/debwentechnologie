/** Stops the page behind an overlay from scrolling, without a layout jump. Returns the undo. */
export function lockScroll(): () => void {
  const root = document.documentElement;
  const gap = window.innerWidth - root.clientWidth;
  root.style.overflow = "hidden";
  if (gap > 0) root.style.paddingRight = `${gap}px`;
  return () => {
    root.style.overflow = "";
    root.style.paddingRight = "";
  };
}

/** Keeps Tab and Shift+Tab cycling through the given elements. */
export function trapTab(event: KeyboardEvent, elements: HTMLElement[]) {
  if (event.key !== "Tab" || elements.length === 0) return;
  const index = elements.indexOf(document.activeElement as HTMLElement);
  const last = elements.length - 1;
  if (event.shiftKey ? index <= 0 : index === -1 || index === last) {
    event.preventDefault();
    elements[event.shiftKey ? last : 0]?.focus();
  }
}

export function focusableIn(container: HTMLElement | null): HTMLElement[] {
  return Array.from(
    container?.querySelectorAll<HTMLElement>(
      "a[href], button:not([disabled]), input, select, textarea",
    ) ?? [],
  );
}
