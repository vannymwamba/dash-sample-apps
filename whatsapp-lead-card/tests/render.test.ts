import { describe, it, expect } from 'vitest';
import { render } from '../lib/render';

describe('render', () => {
  it('replaces variables with selections', () => {
    const template = 'Hello {{name}}, your car {{make}} is ready.';
    const result = render(template, { name: 'Alice', make: 'Tesla' });
    expect(result).toBe('Hello Alice, your car Tesla is ready.');
  });

  it('omits missing variables', () => {
    const template = 'Hello {{name}}, your car {{make}} is ready.';
    const result = render(template, { name: 'Alice' });
    expect(result).toBe('Hello Alice, your car  is ready.');
  });
});
