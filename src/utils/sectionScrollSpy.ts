export interface SectionAnchor {
  id: string;
  top: number;
}

/**
 * Pure deterministic scroll-spy helper: returns the ID of the latest section
 * whose top position has crossed the viewport activation offset.
 */
export function getActiveSectionId(
  sections: ReadonlyArray<SectionAnchor>,
  scrollY: number,
  activationOffset = 140
): string | null {
  if (sections.length === 0) return null;

  const sorted = [...sections].sort((a, b) => a.top - b.top);
  const probeY = Math.max(0, scrollY) + Math.max(0, activationOffset);

  let activeId: string | null = null;
  for (const section of sorted) {
    if (section.top <= probeY) {
      activeId = section.id;
    } else {
      break;
    }
  }

  return activeId;
}

/**
 * Pure threshold helper for displaying the floating Back-to-Top button.
 */
export function shouldShowBackToTop(scrollY: number, threshold = 560): boolean {
  return Number.isFinite(scrollY) && scrollY >= threshold;
}
