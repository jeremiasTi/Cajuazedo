import { afterEach, describe, expect, it } from 'vitest';

import { aplicarTemaSazonal, useTemaSazonal } from '@/composables/useTemaSazonal';

describe('aplicarTemaSazonal', () => {
  afterEach(() => window.history.replaceState(null, '', '/'));

  it('aplica data-tema no <html> durante o período', () => {
    aplicarTemaSazonal(new Date(2026, 11, 20));

    expect(document.documentElement.dataset.tema).toBe('natal');
    expect(useTemaSazonal().tema.value.id).toBe('natal');
  });

  it('remove data-tema fora do período', () => {
    aplicarTemaSazonal(new Date(2026, 11, 20));
    aplicarTemaSazonal(new Date(2027, 1, 10));

    expect(document.documentElement.dataset.tema).toBeUndefined();
    expect(useTemaSazonal().tema.value).toBeNull();
  });

  it('respeita ?tema= na URL', () => {
    window.history.replaceState(null, '', '/?tema=natal');
    aplicarTemaSazonal(new Date(2026, 6, 1));
    expect(document.documentElement.dataset.tema).toBe('natal');

    window.history.replaceState(null, '', '/?tema=nenhum');
    aplicarTemaSazonal(new Date(2026, 11, 20));
    expect(document.documentElement.dataset.tema).toBeUndefined();
  });
});
