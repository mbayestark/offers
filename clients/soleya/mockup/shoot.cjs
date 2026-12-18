// Captures the example screenshots of the fictional Soleya site into clients/soleya/assets/.
// Usage: node clients/soleya/mockup/shoot.cjs <tmpdir>   (needs Playwright + ImageMagick)
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const path = require('path');
const out = process.argv[2] || '/tmp';
const page = 'file://' + path.join(__dirname, 'index.html');
const assets = path.join(__dirname, '..', 'assets');
const shots = [
  ['home', 'exemple-vitrine-accueil', 1280, 800, 1],
  ['listing', 'exemple-vitrine-fiche-mobile', 390, 664, 3],
  ['search', 'exemple-agence-recherche', 1280, 800, 1],
  ['msearch', 'exemple-agence-recherche-mobile', 390, 664, 3],
  ['admin', 'exemple-agence-ajout-bien', 1280, 800, 1],
  ['crm', 'exemple-plateforme-demandes', 1280, 800, 1],
];
(async () => {
  const b = await chromium.launch();
  for (const [hash, name, w, h, dpr] of shots) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dpr });
    await p.goto(page + '#' + hash);
    await p.evaluate(() => document.fonts.ready);
    const png = path.join(out, name + '.png');
    await p.screenshot({ path: png });
    execFileSync('convert', [png, '-quality', '82', path.join(assets, name + '.webp')]);
    await p.close();
  }
  await b.close();
})();
