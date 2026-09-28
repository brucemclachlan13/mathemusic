import { describe, expect, it } from 'vitest';
import { parseRoute } from './route';

describe('parseRoute', () => {
  it.each(['', '#', '#play', '#p=1.4.4.d.120.f0', '#unknown'])('%s -> app', (hash) => {
    expect(parseRoute(hash)).toBe('app');
  });

  it.each(['#about', '#ABOUT', 'about'])('%s -> about', (hash) => {
    expect(parseRoute(hash)).toBe('about');
  });

  it('#resources -> resources', () => {
    expect(parseRoute('#resources')).toBe('resources');
  });
});
