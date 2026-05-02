import { describe, expect, it } from 'vitest';
import { registerServiceWorker } from './registerServiceWorker';

describe('registerServiceWorker', () => {
  it('does not throw when service workers are unavailable', () => {
    expect(() => registerServiceWorker()).not.toThrow();
  });
});
