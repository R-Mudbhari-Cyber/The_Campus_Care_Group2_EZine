import type {
  ApaReference,
  ReferenceCategory,
  StakeholderRole,
  StudentScenario,
} from '../data/ezineContent';

export function filterReferences(
  references: ApaReference[],
  category: ReferenceCategory,
  searchQuery: string
): ApaReference[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return references.filter((ref) => {
    const matchesCategory = category === 'all' || ref.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    return (
      ref.citation.toLowerCase().includes(normalizedQuery) ||
      ref.evidenceRole.toLowerCase().includes(normalizedQuery) ||
      ref.urlLabel.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function filterStakeholders(
  stakeholders: StakeholderRole[],
  roleFilter: 'All' | StakeholderRole['badgeRole']
): StakeholderRole[] {
  if (roleFilter === 'All') {
    return stakeholders;
  }
  return stakeholders.filter((item) => item.badgeRole === roleFilter);
}

export function togglePledgeId(selectedIds: string[], id: string): string[] {
  if (selectedIds.includes(id)) {
    return selectedIds.filter((item) => item !== id);
  }
  return [...selectedIds, id];
}

export function calculateScrollProgress(scrollY: number, docHeight: number, viewportHeight: number): number {
  const maxScroll = docHeight - viewportHeight;
  if (maxScroll <= 0) {
    return 0;
  }
  const ratio = (scrollY / maxScroll) * 100;
  return Math.max(0, Math.min(100, Math.round(ratio)));
}

export function getScenarioStepSummary(
  scenario: StudentScenario,
  mode: 'status-quo' | 'pathway'
): { count: number; headline: string } {
  if (mode === 'status-quo') {
    return {
      count: scenario.statusQuoSteps.length,
      headline: `Fragmented route (${scenario.statusQuoSteps.length} friction points)`,
    };
  }
  return {
    count: scenario.pathwaySteps.length,
    headline: `Ontario Campus Care Pathway (${scenario.pathwaySteps.length} guided steps)`,
  };
}

export function clampSpreadIndex(index: number, totalSpreads: number): number {
  if (totalSpreads <= 0) {
    return 0;
  }
  return Math.max(0, Math.min(totalSpreads - 1, index));
}

export function getNextSpreadIndex(currentIndex: number, totalSpreads: number): number {
  return clampSpreadIndex(currentIndex + 1, totalSpreads);
}

export function getPrevSpreadIndex(currentIndex: number, totalSpreads: number): number {
  return clampSpreadIndex(currentIndex - 1, totalSpreads);
}

export function calculateSpreadProgress(currentIndex: number, totalSpreads: number): number {
  if (totalSpreads <= 1) {
    return 100;
  }
  const clamped = clampSpreadIndex(currentIndex, totalSpreads);
  return Math.round(((clamped + 1) / totalSpreads) * 100);
}

export function formatSpreadCounter(currentIndex: number, totalSpreads: number): string {
  const current = String(clampSpreadIndex(currentIndex, totalSpreads) + 1).padStart(2, '0');
  const total = String(Math.max(1, totalSpreads)).padStart(2, '0');
  return `${current} / ${total}`;
}
