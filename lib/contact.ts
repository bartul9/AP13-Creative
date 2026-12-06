/** Prefill the on-page lead form and scroll to it (single-page site). */
export const PREFILL_EVENT = "ap13:prefill";

export function prefillContact(topic: string, estimate?: string) {
  window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: { topic, estimate } }));
}
