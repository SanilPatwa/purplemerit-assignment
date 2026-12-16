/** Lets a page with unsaved changes step in before an in-app link is followed. */
type Guard = (href: string) => boolean;

let guard: Guard | null = null;

export function setNavGuard(next: Guard | null) {
  guard = next;
}

/** True when the current page has taken over and the link should not be followed yet. */
export function blockedByGuard(href: string) {
  return guard?.(href) ?? false;
}
