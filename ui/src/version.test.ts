import { describe, expect, it } from 'vitest';
import { changeChoices, chosenVersion, recommendedLabel, testedVersion } from './version';

describe('testedVersion', () => {
  it('reads openarchVersion', () => {
    expect(testedVersion({ version: '0.16.0', openarchVersion: '1.0.90' })).toBe('1.0.90');
  });
  it('is null for an older CLI or no result', () => {
    expect(testedVersion({ version: '0.15.1' })).toBeNull();
    expect(testedVersion({ version: '0.15.1', openarchVersion: ' ' })).toBeNull();
    expect(testedVersion(null)).toBeNull();
  });
});

describe('recommendedLabel', () => {
  it('names the version when it is known', () => {
    expect(recommendedLabel('1.0.90')).toBe('Recommended (1.0.90, tested with this extension)');
    expect(recommendedLabel(null)).toBe('Recommended (tested with this extension)');
  });
});

describe('changeChoices', () => {
  it('offers Recommended first when it differs from the current version', () => {
    expect(changeChoices('latest', '1.0.90')).toEqual(['recommended', 'latest', 'custom']);
  });
  it('leaves Recommended out when it is unknown or already running', () => {
    expect(changeChoices('1.0.90', '1.0.90')).toEqual(['latest', 'custom']);
    expect(changeChoices('latest', null)).toEqual(['latest', 'custom']);
  });
});

describe('chosenVersion', () => {
  it('maps each choice to a tag', () => {
    expect(chosenVersion('recommended', '1.0.90', '')).toBe('1.0.90');
    expect(chosenVersion('recommended', null, '')).toBe('');
    expect(chosenVersion('latest', '1.0.90', 'x')).toBe('latest');
    expect(chosenVersion('custom', null, ' 1.0.100 ')).toBe('1.0.100');
  });
});
