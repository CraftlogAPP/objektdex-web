/* ObjektDex – Teilen-Bild (og:image / twitter:image, 1200x630) im Stil des WinterDex-Bildes.
 * Wortwahl: keine Absolutaussagen (siehe Kampagnen-Regeln).
 *
 *   node tools/gen-og.js [ziel.png]      (Standard: og-image.png im Repo)
 *
 * Voraussetzung: Microsoft Edge (Windows). Pfad über $EDGE überschreibbar.
 */
// Abgelöst (22.12.2026): Die Teilen-Bilder kommen aus dem Landing-Baukasten (landing-system/teilenbild.js <repo-ordner>).
if (!process.argv.includes('--alt')) { console.error('Abgelöst: landing-system/teilenbild.js <repo-ordner> (alte Fassung mit --alt)'); process.exit(1); }
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const EDGE = process.env.EDGE || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const ROOT = path.join(__dirname, '..');
const OUT = process.argv[2] || path.join(ROOT, 'og-image.png');
const W = 1200, H = 630;
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'od-og-'));

const ICON = path.join(ROOT, 'objektdex-icon.png');
const icon = 'data:image/png;base64,' + fs.readFileSync(ICON).toString('base64');

const html = `<!doctype html><html lang="de"><head><meta charset="utf-8"><style>
  html,body{margin:0;width:${W}px;height:${H}px;overflow:hidden}
  .stage{position:relative;width:${W}px;height:${H}px;
    background:
      linear-gradient(rgba(52,216,166,.05) 1px,transparent 1px) 0 0/48px 48px,
      linear-gradient(90deg,rgba(52,216,166,.05) 1px,transparent 1px) 0 0/48px 48px,
      radial-gradient(760px 520px at 22% 45%,rgba(20,120,96,.45),transparent 70%),
      #07130f;
    font-family:'Segoe UI',system-ui,sans-serif;color:#eef7f3}
  .tile{position:absolute;left:92px;top:140px;width:350px;height:350px;border-radius:78px;overflow:hidden;
    box-shadow:0 26px 60px rgba(0,0,0,.55)}
  .tile img{width:100%;height:100%;display:block}
  .txt{position:absolute;left:548px;top:250px}
  .word{font-size:104px;font-weight:700;line-height:1;letter-spacing:-1px}
  .word span{color:#34D8A6}
  .tag{margin-top:30px;font-size:31px;font-weight:600;color:#34D8A6}
  .sub{margin-top:22px;font-size:24px;color:#a9bdb5}
  .url{margin-top:44px;font-size:21px;color:#6f857c}
</style></head><body><div class="stage">
  <div class="tile"><img src="${icon}" alt=""></div>
  <div class="txt">
    <div class="word">Objekt<span>Dex</span></div>
    <div class="tag">Hausbetreuung belegen</div>
    <div class="sub">Zeit &amp; Ort · Fotos · PDF mit Soll/Ist</div>
    <div class="url">objektdex.dexware.app · eine Dexware-App</div>
  </div>
</div></body></html>`;

const htmlPath = path.join(TMP, 'og.html');
fs.writeFileSync(htmlPath, html);
execFileSync(EDGE, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
  `--window-size=${W},${H}`, `--screenshot=${path.resolve(OUT)}`, 'file:///' + htmlPath.replace(/\\/g, '/')], { stdio: 'ignore' });
console.log(`wrote ${path.resolve(OUT)} (${W}x${H})`);
