import { describe, expect, it } from 'vitest';
import { SCREEN_DATA } from './constants';
import type { Region } from './types';

const VALID_REGIONS: Region[] = ['North', 'Central', 'South', 'East', 'Historical'];

describe('SCREEN_DATA', () => {
  it('has unique ids', () => {
    const ids = SCREEN_DATA.map((screen) => screen.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(SCREEN_DATA)('$id has valid region and positive dimensions', (screen) => {
    expect(VALID_REGIONS).toContain(screen.region);
    expect(screen.width).toBeGreaterThan(0);
    expect(screen.height).toBeGreaterThan(0);
  });

  it.each(SCREEN_DATA)('$id has source and verifiedAt', (screen) => {
    expect(screen.source.trim().length).toBeGreaterThan(0);
    expect(screen.verifiedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it.each(SCREEN_DATA)('$id area matches width * height', (screen) => {
    // Areas are stored rounded to 2 decimal places. Tolerance is 0.05 rather
    // than 0.01 because officially published width/height are themselves
    // rounded, so their product can differ from a published area by more.
    expect(Math.abs(screen.area - screen.width * screen.height)).toBeLessThan(0.05);
  });
});
