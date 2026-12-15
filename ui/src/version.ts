// The Hyland OpenArch version tested with the bundled CLI, and the choices built on it.
import type { VersionInfo } from './types';

export type VersionChoice = 'recommended' | 'latest' | 'custom';

// testedVersion returns the tested Hyland OpenArch version, or null when the CLI does not report it.
export function testedVersion(v: VersionInfo | null | undefined): string | null {
  const t = v?.openarchVersion?.trim();
  return t ? t : null;
}

// recommendedLabel is the Setup text of the recommended version.
export function recommendedLabel(tested: string | null): string {
  return tested ? `Recommended (${tested}, tested with this extension)` : 'Recommended (tested with this extension)';
}

// changeChoices returns the choices of the Change version dialog, the default first.
// Recommended is offered only when the tested version is known and is not the current one.
export function changeChoices(current: string, tested: string | null): VersionChoice[] {
  return tested && tested !== current ? ['recommended', 'latest', 'custom'] : ['latest', 'custom'];
}

// chosenVersion returns the tag for a choice, or '' when there is none.
export function chosenVersion(choice: VersionChoice, tested: string | null, tag: string): string {
  if (choice === 'recommended') {
    return tested ?? '';
  }
  return choice === 'latest' ? 'latest' : tag.trim();
}
