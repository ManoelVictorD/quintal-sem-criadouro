import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ler = (p) => readFileSync(join(process.cwd(), p), 'utf8');

// Regressão de CLS: fonte embutida pre-carregada, font-display optional
// e reserva métrica compatível, estado inicial no HTML sem JavaScript.
describe('cls e estado inicial: Quintal Sem Criadouro', () => {
  it('fontes pre-carregadas sem troca tardia', () => {
    const html = ler('index.html');
    expect(html).toContain('rel="preload" href="./src/fonts/liberation-sans-regular.woff2" as="font" type="font/woff2" crossorigin');
    expect(html).toContain('rel="preload" href="./src/fonts/liberation-sans-bold.woff2" as="font" type="font/woff2" crossorigin');
    const css = ler('src/styles.css');
    expect(css).not.toContain('font-display: swap');
    expect(css.match(/font-display: optional/g)).toHaveLength(2);
    expect(css).toContain('font-family: "Reserva"');
    expect(css).toContain('local("Arial")');
    expect(css).toContain('font-family: "Reserva Noto"');
    expect(css).toContain('size-adjust: 94.32%');
    expect(css).toContain('"Liberation Sans", "Reserva", "Reserva Noto", system-ui, sans-serif');
  });
  it('estado inicial presente no HTML', () => {
    const html = ler('index.html');
    expect(html).toContain('Nenhuma conferência ainda');
    expect(html).toContain('Nada salvo ainda');
  });
});
