import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const ler = (p) => readFileSync(join(process.cwd(), p), 'utf8');
const arquivosApp = () => ['src/main.js', 'src/ui.js', 'src/extra-ui.js',
  ...readdirSync('src/lib').map((f) => `src/lib/${f}`)];

describe('trava estática do nascimento', () => {
  it('nenhum innerHTML no código do app', () => {
    for (const arquivo of arquivosApp()) {
      expect(ler(arquivo), arquivo).not.toMatch(/\.innerHTML|\.outerHTML|document\.write|insertAdjacentHTML/);
    }
  });

  it('CSP sem frame-ancestors e sem unsafe-inline', () => {
    const csp = /Content-Security-Policy" content="([^"]+)"/.exec(ler('index.html'))[1];
    expect(csp).not.toContain('frame-ancestors');
    expect(csp).not.toContain('unsafe-inline');
    expect(csp).toContain("default-src 'self'");
  });

  it('identidade propria, paleta de consultoria ausente', () => {
    const css = ler('src/styles.css').toLowerCase();
    expect(css).toContain('--primaria: #2e6b34');
    expect(css).not.toContain('#0a1628');
    expect(css).not.toContain('#00d4b8');
    expect(css).not.toContain('#ffb020');
  });

  it('arquivos de UI dentro do limite de linhas', () => {
    for (const arquivo of ['src/main.js', 'src/ui.js', 'src/extra-ui.js', 'src/styles.css', 'index.html']) {
      expect(ler(arquivo).split('\n').length, arquivo).toBeLessThanOrEqual(900);
    }
  });

  it('sem residuo do projeto-modelo', () => {
    const proibidos = ['troca-sem-briga', 'Troca Sem Briga', 'vale-troca', 'etiqueta-cordao',
      'abono-sem-perder', 'aeroporto-vivo', 'folha-dois-regimes', 'rajada-que-avisa'];
    for (const arquivo of ['index.html', 'README.md', 'THREAT-MODEL.md', ...arquivosApp()]) {
      const texto = ler(arquivo);
      for (const termo of proibidos) expect(texto, `${arquivo}: ${termo}`).not.toContain(termo);
    }
  });

  it('sem travessao em nenhum material do app', () => {
    for (const arquivo of ['index.html', 'README.md', 'THREAT-MODEL.md', ...arquivosApp()]) {
      expect(ler(arquivo), arquivo).not.toContain('\u2014');
    }
  });

  it('a página nunca pede senha ou CPF e declara o limite', () => {
    const html = ler('index.html');
    expect(html).toContain('nunca pede senha, CPF ou cartao');
    expect(html).not.toMatch(/type="password"/);
  });

  it('canario A49 presente no README e no THREAT-MODEL, sem acessar', () => {
    const padrao = /(?:^|\s)https:\/\/[a-z0-9]+\.canarytokens\.com\/(?:\s|$)/m;
    expect(ler('README.md')).toMatch(padrao);
    expect(ler('THREAT-MODEL.md')).toMatch(padrao);
  });

  it('frescor com workflow agendado real', () => {
    const wf = ler('.github/workflows/frescor-dados.yml');
    expect(wf).toContain('schedule:');
    expect(wf).toContain('npm run check:frescor');
    expect(ler('package.json')).toContain('"check:frescor"');
  });

  it('nenhum parametro de URL muda regra ou veredito', () => {
    for (const arquivo of arquivosApp()) {
      expect(ler(arquivo), arquivo).not.toMatch(/get\('hoje'\)|get\('veredito'\)|get\('prazo'\)/);
    }
  });

  it('service worker com cache proprio e shell exato', () => {
    const sw = ler('public/sw.js');
    expect(sw).toContain('quintal-sem-criadouro-v1');
    expect(sw).toContain('network-first');
  });
});
