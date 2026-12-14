/* Surf the World Wide Web — the π easter egg on the LAD/W partners page.
   Everything is drawn at 320x200 and scaled up with crisp pixels, in an EGA-ish palette. */
(function(){
  const HOSTS = [{"f": "s000.webp", "n": "ACOUSTHETICS"}, {"f": "s001.webp", "n": "AH UM DESIGN STUDIO"}, {"f": "s002.webp", "n": "ALLIED WOODSHOP"}, {"f": "s003.webp", "n": "AMY BESSONE"}, {"f": "s004.webp", "n": "ANDREA CLAIRE STUDIO"}, {"f": "s005.webp", "n": "ANGEL CITY LUMBER"}, {"f": "s006.webp", "n": "ANOTHER HUMAN"}, {"f": "s007.webp", "n": "BAKER FABRICS"}, {"f": "s008.webp", "n": "BASE COLLABORATIVE"}, {"f": "s009.webp", "n": "BASK"}, {"f": "s010.webp", "n": "BENJAMIN BALL STUDIO"}, {"f": "s011.webp", "n": "BIJOU KARMAN + HANNAH M BROWN + MOLLY BOUNDS STUDIOS"}, {"f": "s012.webp", "n": "BILLINGS"}, {"f": "s013.webp", "n": "BLOCK SHOP"}, {"f": "s014.webp", "n": "BOLT BOLT"}, {"f": "s015.webp", "n": "BROOK PERDIGON TEXTILES"}, {"f": "s016.webp", "n": "BRENDAN MONROE"}, {"f": "s017.webp", "n": "CANDID HOME"}, {"f": "s018.webp", "n": "CARBON SHACK"}, {"f": "s019.webp", "n": "CARLA'S"}, {"f": "s020.webp", "n": "CAROLINE GEYS"}, {"f": "s021.webp", "n": "CHET ARCHITECTURE"}, {"f": "s022.webp", "n": "CLAY CA"}, {"f": "s023.webp", "n": "COPPER STUDIO"}, {"f": "s024.webp", "n": "COPPERHEAD FURNITURE"}, {"f": "s025.webp", "n": "CORNER BOOTH"}, {"f": "s026.webp", "n": "CORRIE IN COLOR"}, {"f": "s027.webp", "n": "COSMIC VINYL"}, {"f": "s028.webp", "n": "CREATURES"}, {"f": "s029.webp", "n": "CURATOR KRISTOPHER SWICK"}, {"f": "s030.webp", "n": "CURATOR NADIA KHAGANI"}, {"f": "s031.webp", "n": "CURRENT INTERESTS"}, {"f": "s032.webp", "n": "DANNY DOORDECK"}, {"f": "s033.webp", "n": "DENVIR ENTERPRISES"}, {"f": "s034.webp", "n": "DREDGE"}, {"f": "s035.webp", "n": "DUSK AND SUN"}, {"f": "s036.webp", "n": "EDGE SOUND RESEARCH"}, {"f": "s037.webp", "n": "ENTLER"}, {"f": "s038.webp", "n": "ERIC TRINE"}, {"f": "s039.webp", "n": "ESTUDIO PERSONA"}, {"f": "s040.webp", "n": "EVAH FAN"}, {"f": "s041.webp", "n": "FACE GUTS"}, {"f": "s042.webp", "n": "FAITH ANN YOUNG"}, {"f": "s043.webp", "n": "FIVE CHURCHES"}, {"f": "s044.webp", "n": "FOLK LOUNGE"}, {"f": "s045.webp", "n": "FORAGER CRAFTS"}, {"f": "s046.webp", "n": "FROGTOWN FLORA"}, {"f": "s047.webp", "n": "FROZEN HAN"}, {"f": "s048.webp", "n": "FUNG + BLATT"}, {"f": "s049.webp", "n": "HENRY BUILT"}, {"f": "s050.webp", "n": "HOUSE MOUSE"}, {"f": "s051.webp", "n": "HUBBA HUBBA"}, {"f": "s052.webp", "n": "JAMES NAISH"}, {"f": "s053.webp", "n": "JASON KOHARIK"}, {"f": "s054.webp", "n": "JM STUDIOS"}, {"f": "s055.webp", "n": "KALON"}, {"f": "s057.webp", "n": "LANG"}, {"f": "s058.webp", "n": "LAUN"}, {"f": "s059.webp", "n": "LAUREN ROSENBLOOM"}, {"f": "s060.webp", "n": "LENITA BY GRITA"}, {"f": "s061.webp", "n": "LGS"}, {"f": "s062.webp", "n": "LOOKOUT AND WONDERLAND"}, {"f": "s063.webp", "n": "LOVERS"}, {"f": "s064.webp", "n": "M/PAL"}, {"f": "s065.webp", "n": "MADERA"}, {"f": "s066.webp", "n": "MARTA"}, {"f": "s067.webp", "n": "MATTHEW ALEXANDER DESIGN"}, {"f": "s068.webp", "n": "MERCHANT MODERN"}, {"f": "s069.webp", "n": "MORGAN PECK"}, {"f": "s070.webp", "n": "MR STUDIO"}, {"f": "s071.webp", "n": "MT. WASHINGTON POTTERY"}, {"f": "s072.webp", "n": "NCA STUDIO"}, {"f": "s073.webp", "n": "NONI"}, {"f": "s074.webp", "n": "NOW VOYAGER"}, {"f": "s075.webp", "n": "OFFICE42"}, {"f": "s076.webp", "n": "OFORO"}, {"f": "s077.webp", "n": "ORCA"}, {"f": "s078.webp", "n": "PAPER CHASE PRESS"}, {"f": "s079.webp", "n": "PEARL AND MAUDE"}, {"f": "s080.webp", "n": "PLANT MATERIAL"}, {"f": "s081.webp", "n": "PLANTS & SPACES"}, {"f": "s082.webp", "n": "POGANY STUDIO"}, {"f": "s083.webp", "n": "PUBLIC ART COMPANY"}, {"f": "s084.webp", "n": "RAD"}, {"f": "s085.webp", "n": "RAVENHILL STUDIO"}, {"f": "s086.webp", "n": "RFRM COLLECTIVE"}, {"f": "s087.webp", "n": "RI RI KU"}, {"f": "s088.webp", "n": "SARA BRIGHT"}, {"f": "s089.webp", "n": "SCALA"}, {"f": "s090.webp", "n": "SEA VIEW"}, {"f": "s091.webp", "n": "SERPENTINE"}, {"f": "s092.webp", "n": "SHOW ROOM LA"}, {"f": "s093.webp", "n": "SHURE DESIGN STUDIO"}, {"f": "s094.webp", "n": "SMALL GREEN DOOR"}, {"f": "s095.webp", "n": "SMALL WHIRLED"}, {"f": "s096.webp", "n": "SNYDER DEPASS"}, {"f": "s097.webp", "n": "SOFT GEOMETRY"}, {"f": "s098.webp", "n": "SOFT SYSTEMS"}, {"f": "s099.webp", "n": "SPEEDBOAT"}, {"f": "s100.webp", "n": "STUDIO ANAND SHETH"}, {"f": "s101.webp", "n": "STUDIO EL LEON"}, {"f": "s102.webp", "n": "STUDIO MURNANE"}, {"f": "s103.webp", "n": "STUDIO RODEHUTH"}, {"f": "s104.webp", "n": "SUSAN MADDUX"}, {"f": "s105.webp", "n": "SWIKE"}, {"f": "s106.webp", "n": "TERREMOTO"}, {"f": "s107.webp", "n": "THE BRUTALIST MAGAZINE"}, {"f": "s108.webp", "n": "THE FEEL"}, {"f": "s109.webp", "n": "THE LOCAL REAL ESTATE"}, {"f": "s110.webp", "n": "THE PIT"}, {"f": "s111.webp", "n": "TIMOTHY KANU"}, {"f": "s112.webp", "n": "TODO SOMETHING, INC"}, {"f": "s113.webp", "n": "TWENTY ONE TONNES"}, {"f": "s114.webp", "n": "UGLY THINGS ET AL"}, {"f": "s115.webp", "n": "WAKA WAKA"}, {"f": "s116.webp", "n": "WARKENTIN ASSOCIATES"}, {"f": "s117.webp", "n": "WIDE EYE"}, {"f": "s118.webp", "n": "WOODBURY"}, {"f": "s119.webp", "n": "WORKPLACE ROMANCE"}, {"f": "s120.webp", "n": "ZAKKA BAKKA"}, {"f": "s121.webp", "n": "ADI GOODRICH"}];
  const W = 320, H = 200, HORIZON = 112, SURF = 150;
  const C = {black:'#000000', blue:'#0000AA', green:'#00AA00', cyan:'#00AAAA', red:'#AA0000', magenta:'#AA00AA', brown:'#AA5500', lgray:'#AAAAAA',
             dgray:'#555555', lblue:'#5555FF', lgreen:'#55FF55', lcyan:'#55FFFF', lred:'#FF5555', lmagenta:'#FF55FF', yellow:'#FFFF55', white:'#FFFFFF', sand:'#FFD27F'};
  const CALM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ZONES = [
    {name: 'Manhattan Beach', line: 'The pier is long. Your board is short. Hang on.', land: 'mb',
     sky: ['#6FA6D6', '#A9CDE6', '#DCEBF2'], sea: ['#7FB4C4', '#3E86A6', '#1E5579'], hills: ['#6FB48F', '#2F8A5F']},
    {name: 'Venice', line: 'Palm trees to the right. Weirdos to the right. Waves straight ahead.', land: 'venice',
     sky: ['#5E9BD1', '#9CC6E4', '#E0EEF3'], sea: ['#7DB6C2', '#3A84A2', '#1C5276'], hills: ['#6AB08C', '#2C855B']},
    {name: 'Santa Monica', line: 'The Ferris wheel waves hello. Do not wave back. Keep your hands on the board.', land: 'sm',
     sky: ['#5B92C9', '#A3C4DD', '#EDE7D6'], sea: ['#86B2B8', '#3D7F9C', '#1D4D70'], hills: ['#72AE8C', '#2E8058']},
    {name: 'Malibu', line: 'Houses on stilts. Rocks on purpose. Watch the gulls.', land: 'malibu',
     sky: ['#6F8DBF', '#C9B8B2', '#F3D39E'], sea: ['#B5A98C', '#4F7C93', '#22476A'], hills: ['#6E9C82', '#2D6E50']},
    {name: 'El Matador', line: 'The sun is going down. So are you, if you hit a rock.', land: 'matador',
     sky: ['#3E3B6E', '#C8687A', '#F4A65E'], sea: ['#D58F6A', '#6A5E80', '#2A2C55'], hills: ['#4F7468', '#24503F']}
  ];
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  // colours drift from one stretch of coast to the next instead of jumping
  function pal(key, i){
    const z = Math.max(0, zone), into = (dist - z * ZONE_LEN) / ZONE_LEN, nz = Math.min(4, z + 1);
    const k = z === 4 ? 0 : Math.max(0, (into - .6) / .4);
    return mix(ZONES[z][key][i], ZONES[nz][key][i], k);
  }
  function grad(y0, y1, stops){
    // one colour per pixel row, so the gradient stays chunky like the old games
    const n = y1 - y0;
    for (let y = 0; y < n; y++){
      const p = y / Math.max(1, n - 1) * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(p));
      ctx.fillStyle = mix(stops[i], stops[i + 1], p - i); ctx.fillRect(0, y0 + y, W, 1);
    }
  }
  const ZONE_LEN = 1250;
  // partner prizes, a few per ride (virtual prizes, real partners)
  const PRIZES = [
    {logo: 'also', prize: "An ALSO e-bike", line: 'You won an ALSO e-bike! Pedal power for the ride home.'},
    {logo: 'scobybaby', prize: "scobybaby kombucha", line: 'You made it to scobybaby kombucha. Fermented, refreshed.'},
    {logo: 'little-sun', prize: "Little Sun calimocho", line: 'A can of Little Sun calimocho washes ashore. Cheers.'},
    {logo: 'condesa-gin', prize: "Condesa Gin", line: 'You found a bottle of Condesa Gin. Sunset cocktails, sorted.'},
    {logo: 'skyduster', prize: "A Skyduster beer", line: 'You won a cold Skyduster beer. Earned it.'},
    {logo: 'best-day', prize: "Best Day Brewing", line: 'Best Day Brewing! A cold one, any speed.'},
    {logo: 'wonderwerk', prize: "Wonderwerk natural wine", line: 'A bottle of Wonderwerk natural wine, saved for the sunset.'},
    {logo: 'natural-spirit', prize: "Natural Spirit water", line: 'Natural Spirit sparkling water. Stay hydrated out there.'},
    {logo: 'cann', prize: "A CANN Social Tonic", line: 'A CANN Social Tonic. Take the wave at your own pace.'},
    {logo: 'gantri', prize: "A Gantri lamp", line: 'You won a Gantri lamp, for when the sun goes down.'},
    {logo: 'lumens', prize: "A Lumens lamp", line: 'A Lumens lamp! Now rethink your whole living room.'},
    {logo: 'heller', prize: "A Heller chair", line: 'You won a Heller chair. Finally, somewhere to sit.'},
    {logo: 'lenita-by-grita', prize: "Lenita by Grita flowers", line: 'A bouquet from Lenita by Grita. Very good for morale.'},
    {logo: 'madera', prize: "A MADERA dance", line: 'You made it to the MADERA dance floor. One song, then back out.'},
    {logo: 'luma', prize: "A Luma invite", line: 'A Luma invite pops up: see you there at seven.'},
    {logo: 'adobe', prize: "An Adobe Firefly wave", line: 'Adobe Firefly generated you a bigger wave. Thanks?'},
    {logo: 'nomadory', prize: "A Nomadory rug", line: 'You won a Nomadory rug for the beach house you will have someday.'},
    {logo: 'alora', prize: 'An Alora light', line: 'You won an Alora light. Sculptural, and much easier to spot than a buoy.'},
    {logo: 'patreon', prize: 'A Patreon page', line: 'Patreon called. Ever think of posting your surfing skills for your supporters?'},
    {logo: 'small-green-door', prize: "A Small Green Door dance floor", line: 'Small Green Door opened up. It is a dance floor now.'}
  ];
  const PRIZE_PER_RIDE = 6;

  // ---------- overlay ----------
  const css = `
  .surf{position:fixed;inset:0;z-index:100;background:rgba(0,0,0,.28);display:flex;align-items:center;justify-content:center;font-family:"Courier New",Courier,monospace;color:#fff;touch-action:none;-webkit-user-select:none;user-select:none}
  .surf[hidden]{display:none}
  .surf .frame{position:relative;width:min(94vw,calc((100vh - 90px) * 1.6),1000px);background:#000;border-radius:11px;overflow:hidden;
    box-shadow:0 0 0 .5px rgba(0,0,0,.4),0 24px 70px rgba(0,0,0,.45)}
  .surf .tbar{height:36px;display:flex;align-items:center;justify-content:center;position:relative;background:#E9E9E9;border-bottom:1px solid #C9C9C9;
    font:600 13px -apple-system,BlinkMacSystemFont,"Helvetica Neue",Helvetica,Arial,sans-serif;color:#333}
  .surf .tbar .dots{position:absolute;left:12px;top:0;bottom:0;display:flex;align-items:center;gap:8px}
  .surf .tbar .dots span,.surf .tbar .dots button{width:12px;height:12px;border-radius:50%;border:0;padding:0;display:block;box-shadow:inset 0 0 0 .5px rgba(0,0,0,.2)}
  .surf .tbar .dots button{background:#FF5F57;cursor:pointer;position:relative}
  .surf .tbar .dots button::after{content:"";position:absolute;inset:-14px -8px}
  .surf .tbar .dots button:focus-visible{outline:2px solid #0A64D8;outline-offset:2px}
  .surf .tbar .dots .y{background:#FEBC2E}.surf .tbar .dots .g{background:#28C840}
  .surf .stage{position:relative;width:100%;aspect-ratio:320/200}
  .surf canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;image-rendering:crisp-edges;display:block}
  .surf .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;padding:1.2% 1.6%;font-weight:700;font-size:clamp(11px,1.9vw,20px);letter-spacing:.06em;text-transform:uppercase;pointer-events:none;color:#fff;text-shadow:2px 2px 0 #0000AA}
  .surf .hud .r{text-align:right}
  .surf .tb{position:absolute;right:8px;top:0;bottom:0;display:flex;align-items:center;gap:6px;z-index:3}
  .surf .tb button{all:unset;cursor:pointer;background:#C0C0C0;color:#000;font:700 11px/1 "Courier New",monospace;padding:6px 8px;min-width:24px;text-align:center;box-shadow:inset -2px -2px 0 #555,inset 2px 2px 0 #fff}
  .surf .tb button:focus-visible{outline:3px solid #FFFF55;outline-offset:2px}
  .surf .stage .tbin{top:auto;bottom:1.6%;right:1.6%}
  /* Sierra-style message box */
  .surf .box{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2;width:min(86%,560px);background:#fff;color:#000;padding:clamp(14px,2.6vw,26px) clamp(16px,3vw,30px);
    box-shadow:0 0 0 3px #fff,0 0 0 7px #AA0000,0 0 0 10px #fff,0 0 0 13px #AA0000;font-size:clamp(13px,1.9vw,19px);line-height:1.45;text-align:center}
  .surf .box[hidden]{display:none}
  .surf .box h2{font:700 clamp(15px,2.4vw,24px)/1.2 "Courier New",monospace;letter-spacing:.04em;margin:0 0 .5em;color:#0000AA;text-transform:uppercase}
  .surf .box p{margin:0 0 .6em}
  .surf .box .btns{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin-top:.8em}
  .surf .box button{all:unset;cursor:pointer;font:700 clamp(13px,1.8vw,17px)/1 "Courier New",monospace;text-transform:uppercase;letter-spacing:.06em;padding:.6em 1em;background:#fff;color:#000;box-shadow:0 0 0 2px #000;min-height:20px}
  .surf .box button:hover,.surf .box button:focus-visible{background:#0000AA;color:#fff;outline:none}
  .surf .pick{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:.6em 0 .2em}
  .surf .pick button{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 4px;font-size:clamp(10px,1.4vw,13px);letter-spacing:.02em;line-height:1.15;text-transform:uppercase;box-shadow:0 0 0 2px #AAAAAA}
  .surf .pick button[aria-pressed="true"]{box-shadow:0 0 0 3px #0000AA;background:#55FFFF;color:#000}
  .surf .pick canvas{position:static;width:48px;height:48px}
  /* dial-up window */
  .surf .dial{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2;width:min(88%,430px);background:#C0C0C0;color:#000;box-shadow:inset -2px -2px 0 #555,inset 2px 2px 0 #fff,0 0 0 1px #000;font:13px/1.4 "Courier New",monospace}
  .surf .dial[hidden]{display:none}
  .surf .dial .t{background:#0000AA;color:#fff;font-weight:700;padding:4px 8px;font-size:13px}
  .surf .dial .in{padding:16px 16px 18px}
  .surf .dial .bar{height:16px;margin-top:12px;background:#fff;box-shadow:inset 2px 2px 0 #555,inset -2px -2px 0 #fff;padding:2px}
  .surf .dial .bar i{display:block;height:100%;width:0;background:repeating-linear-gradient(90deg,#0000AA 0 10px,transparent 10px 12px)}
  .surf .toast{position:absolute;left:50%;top:13%;transform:translateX(-50%);z-index:2;font-weight:700;font-size:clamp(11px,1.8vw,18px);text-transform:uppercase;letter-spacing:.05em;color:#FFFF55;text-shadow:2px 2px 0 #AA0000;white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .25s}
  .surf .toast.on{opacity:1}
  .surf .prize{position:absolute;left:50%;bottom:6%;transform:translate(-50%,8px);z-index:2;max-width:86%;background:#fff;color:#000;text-align:center;
    font:700 clamp(11px,1.7vw,16px)/1.35 "Courier New",monospace;padding:.6em 1em;box-shadow:0 0 0 2px #fff,0 0 0 4px #AA0000;pointer-events:none;opacity:0;transition:opacity .25s,transform .25s}
  .surf .prize.on{opacity:1;transform:translate(-50%,0)}
  .surf .turn{display:none;position:absolute;left:0;right:0;bottom:64px;text-align:center;font:700 12px/1.3 "Courier New",monospace;letter-spacing:.06em;text-transform:uppercase;color:#55FFFF}
  @media (orientation: portrait) and (max-width: 700px){ .surf .turn{display:block;position:fixed;bottom:40px;left:50%;right:auto;transform:translateX(-50%);width:max-content;background:#000;color:#55FFFF;padding:8px 12px} .surf .frame{width:96vw} }
  .surf .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
  `;
  let prizeEl, root, stage, cv, ctx, hudL, hudR, box, dial, toastEl, live, soundBtn, opener;
  function build(){
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    root = document.createElement('div'); root.className = 'surf'; root.hidden = true;
    root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Surf the World Wide Web, a game');
    root.innerHTML = `<div class="frame"><div class="tbar"><div class="dots"><button type="button" class="xdot" aria-label="Close the game"></button><span class="y" aria-hidden="true"></span><span class="g" aria-hidden="true"></span></div>Surf the World Wide Web
        <div class="tb"><button type="button" class="snd" aria-pressed="false">Sound: off</button></div></div><div class="stage"><canvas width="${W}" height="${H}" role="img" aria-label="Pixel-art game: the LAD/W sun surfs a board along the Los Angeles coast, jumping waves and catching prizes from LAD/W partners. Tap, click or press Space to jump."></canvas>
        <div class="hud" aria-hidden="true"><div class="l"></div><div class="r"></div></div>
        <div class="toast" aria-hidden="true"></div><div class="prize" aria-hidden="true"></div>
        <div class="dial" hidden></div><div class="box" hidden></div></div></div>
      <p class="turn" aria-hidden="true">Turn your phone sideways for more ocean</p>
      <div class="sr" role="status" aria-live="polite"></div>`;
    document.body.appendChild(root);
    stage = root.querySelector('.stage'); cv = root.querySelector('canvas'); ctx = cv.getContext('2d');
    hudL = root.querySelector('.hud .l'); hudR = root.querySelector('.hud .r'); box = root.querySelector('.box'); dial = root.querySelector('.dial');
    toastEl = root.querySelector('.toast'); prizeEl = root.querySelector('.prize'); live = root.querySelector('.sr'); soundBtn = root.querySelector('.snd');
    soundBtn.addEventListener('click', () => { sound = !sound; soundBtn.textContent = 'Sound: ' + (sound ? 'on' : 'off'); soundBtn.setAttribute('aria-pressed', String(sound)); if (sound) audio(); });
    root.querySelector('.xdot').addEventListener('click', close);
    // click outside the game window to put it away, unless you are mid-wave
    root.addEventListener('pointerdown', e => { if (e.target === root && state !== 'play') close(); });
    // controls: tap / click the water, space or up arrow
    stage.addEventListener('pointerdown', e => { if (!e.target.closest('button,.box,.dial')) { e.preventDefault(); jump(); } });
    root.addEventListener('keydown', e => {
      if (e.key === 'Escape'){ e.preventDefault(); e.stopPropagation(); close(); return; }
      if ((e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w') && state === 'play'){ e.preventDefault(); jump(); }
      if (e.key === 'Tab'){ // keep focus inside the game
        const f = [...root.querySelectorAll('button')].filter(b => b.offsetParent !== null);
        if (!f.length) return; const i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0){ e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1){ e.preventDefault(); f[0].focus(); }
      }
    });
    root.tabIndex = -1;
  }
  const say = m => { live.textContent = ''; setTimeout(() => live.textContent = m, 40); };

  // ---------- sound (off until asked) ----------
  let sound = false, ac = null;
  function audio(){ if (!ac){ try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){} } if (ac && ac.state === 'suspended') ac.resume(); return ac; }
  function tone(f, t0, d, type = 'square', vol = .06, f2){
    if (!sound || !audio()) return;
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + t0;
    o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.linearRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d + .02);
  }
  function noise(t0, d, vol = .05){
    if (!sound || !audio()) return;
    const n = ac.createBuffer(1, ac.sampleRate * d, ac.sampleRate), a = n.getChannelData(0);
    for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1;
    const s = ac.createBufferSource(), g = ac.createGain(), t = ac.currentTime + t0; s.buffer = n;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(g); g.connect(ac.destination); s.start(t);
  }
  function modem(){
    // dial tones, then the handshake screech
    [[697,1209],[770,1336],[852,1477],[697,1336],[941,1336],[770,1209],[852,1209]].forEach((p, i) => { tone(p[0], i * .12, .09, 'sine', .05); tone(p[1], i * .12, .09, 'sine', .05); });
    tone(2100, .95, .55, 'sine', .05); tone(1650, 1.55, .25, 'square', .03, 1850); noise(1.8, .9, .04); tone(980, 1.8, .9, 'sawtooth', .02, 2400); tone(1200, 2.75, .4, 'square', .025, 600);
  }
  const fanfare = () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .08, .14, 'square', .045)); };
  const blip = () => { tone(880, 0, .07, 'square', .05); tone(1320, .07, .09, 'square', .05); };
  const splash = () => { noise(0, .45, .07); tone(220, 0, .4, 'sawtooth', .04, 60); };

  // ---------- images ----------
  const img = {};
  function load(f){ if (!img[f]){ img[f] = new Image(); img[f].src = '../shapes/' + f; } return img[f]; }
  const ok = im => im && im.complete && im.naturalWidth;
  function drawShape(f, x, y, s){
    const im = load(f); if (!ok(im)) return;
    const k = s / Math.max(im.naturalWidth, im.naturalHeight), w = Math.max(1, Math.round(im.naturalWidth * k)), h = Math.max(1, Math.round(im.naturalHeight * k));
    ctx.drawImage(im, Math.round(x - w / 2), Math.round(y - h / 2), w, h);
  }

  // ---------- game state ----------
  let state = 'off', raf = 0, last = 0, t = 0;
  const RIDER = 's056.webp';   // always the LAD/W sun on the board
  let won = [], prizeBag = [], nextPrize = 520;
  let dist, speed, lives, got, ent, nextOb, nextPick, zone, inv, shake, sunY;
  const P = {x: 64, y: SURF, vy: 0, air: false, tilt: 0};
  let buffered = 0;
  function reset(){
    dist = 0; speed = 72; lives = 3; got = []; ent = []; nextOb = 260; nextPick = 120; zone = -1; inv = 0; shake = 0;
    won = []; prizeBag = PRIZES.slice().sort(() => Math.random() - .5).slice(0, PRIZE_PER_RIDE); nextPrize = 520;
    P.y = SURF; P.vy = 0; P.air = false; P.tilt = 0;
  }
  function jump(){
    if (state !== 'play') return;
    if (!P.air){ P.vy = -235; P.air = true; buffered = 0; tone(330, 0, .08, 'square', .03, 660); }
    else buffered = .18;            // pressed a hair early: jump again the moment you land
  }

  // ---------- spawning ----------
  const rnd = (a, b) => a + Math.random() * (b - a);
  function spawnObstacle(){
    const z = Math.min(zone, 4), kinds = ['wave'];
    if (z >= 1) kinds.push('rock'); if (z >= 2) kinds.push('wave', 'rock'); if (z >= 3) kinds.push('gull');
    const k = kinds[Math.floor(Math.random() * kinds.length)];
    if (k === 'wave') ent.push({k, x: W + 20, y: SURF, w: 22, h: 20});
    if (k === 'rock') ent.push({k, x: W + 20, y: SURF + 2, w: 16, h: 11});
    if (k === 'gull') ent.push({k, x: W + 20, y: SURF - rnd(58, 66), w: 14, h: 7, ph: rnd(0, 6)});   // up high: only a mistimed jump finds them
  }
  function spawnPickups(){
    const h = HOSTS[Math.floor(Math.random() * HOSTS.length)]; load(h.f);
    const high = Math.random() < .45;
    ent.push({k: 'host', h, x: W + 16, y: high ? SURF - rnd(26, 40) : SURF - 6, w: 14, h2: 14, bob: rnd(0, 6)});
  }

  // ---------- update ----------
  function update(dt){
    t += dt; dist += speed * dt; speed = Math.min(96, 62 + dist / 190);
    const z = Math.min(4, Math.floor(dist / ZONE_LEN));
    if (z !== zone){ zone = z; banner(); }
    if (dist >= ZONE_LEN * 5){ finish(); return; }
    // the surfer
    if (P.air){ P.vy += 470 * dt; P.y += P.vy * dt; if (P.y >= SURF){ P.y = SURF; P.vy = 0; P.air = false; if (buffered > 0) jump(); } }
    if (buffered > 0) buffered -= dt;
    P.tilt = P.air ? Math.max(-.5, Math.min(.5, P.vy / 400)) : Math.sin(t * 3) * .06;
    if (inv > 0) inv -= dt; if (shake > 0) shake -= dt;
    // spawns by distance travelled
    if (dist > nextOb){ spawnObstacle(); nextOb = dist + rnd(200, 310) - zone * 10; }
    if (dist > nextPick){ spawnPickups(); nextPick = dist + rnd(70, 130); }
    if (dist > nextPrize && prizeBag.length){ const p = prizeBag.pop(); loadLogo(p.logo); ent.push({k: 'prize', p, x: W + 16, y: SURF - rnd(16, 34), bob: rnd(0, 6)}); nextPrize = dist + rnd(900, 1050); }
    // move + collide
    for (const e of ent){
      e.x -= speed * dt * (e.k === 'gull' ? 1.25 : 1);
      if (e.k === 'gull') e.y += Math.sin(t * 6 + e.ph) * .25;
      if (e.dead) continue;
      const px = P.x, py = P.y - 12;           // centre of rider + board
      if (e.k === 'prize'){
        const ey = e.y + Math.sin(t * 2.4 + e.bob) * 2;
        if (Math.abs(e.x - px) < 15 && Math.abs(ey - py) < 17){ e.dead = true; won.push(e.p); fanfare(); prizeToast(e.p.line); }
        continue;
      }
      if (e.k === 'host'){
        const ey = e.y + Math.sin(t * 3 + e.bob) * 2;
        if (Math.abs(e.x - px) < 13 && Math.abs(ey - py) < 15){ e.dead = true; got.push(e.h.n); blip(); toast('+ ' + e.h.n); }
      } else if (inv <= 0){
        let hit = false;
        if (e.k === 'wave') hit = Math.abs(e.x - px) < 8 && P.y > SURF - 10;
        if (e.k === 'rock') hit = Math.abs(e.x - px) < 7 && P.y > SURF - 5;
        if (e.k === 'gull') hit = Math.abs(e.x - px) < 7 && Math.abs(e.y - (P.y - 16)) < 6;
        if (hit){ e.dead = true; wipeout(e.k); return; }
      }
    }
    ent = ent.filter(e => e.x > -30 && !(e.dead && (e.k === 'host' || e.k === 'prize')));
  }

  // ---------- draw ----------
  function dither(y0, y1, a, b){
    ctx.fillStyle = a; ctx.fillRect(0, y0, W, y1 - y0);
    ctx.fillStyle = b;
    for (let y = y0; y < y1; y++) for (let x = (y % 2); x < W; x += 2) ctx.fillRect(x, y, 1, 1);
  }
  function sky(){
    grad(0, HORIZON - 4, [pal('sky', 0), pal('sky', 1), pal('sky', 2)]);
    // the LAD/W sun, sinking as you go
    const p = Math.min(1, dist / (ZONE_LEN * 5)); sunY = 38 + p * 56;
    cartoonSun(222 - p * 20, sunY, 9 + p * 3, p);
  }
  // a friendly cartoon sun for the sky (the LAD/W sun is busy surfing)
  function cartoonSun(cx, cy, r, p){
    const body = mix('#FFD84A', '#FF9A3C', p), ray = mix('#FFE27A', '#FFB45A', p), line = '#7A4A12';
    cx = Math.round(cx); cy = Math.round(cy); r = Math.round(r);
    // rays, slowly turning
    ctx.fillStyle = ray;
    for (let k = 0; k < 12; k++){
      const a = k * Math.PI / 6 + t * .25, l = k % 2 ? r + 5 : r + 8;
      for (let d = r + 2; d < l; d++) ctx.fillRect(Math.round(cx + Math.cos(a) * d) - 1, Math.round(cy + Math.sin(a) * d) - 1, 2, 2);
    }
    ctx.fillStyle = body; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = mix(body, '#FFFFFF', .35); ctx.fillRect(cx - Math.round(r * .55), cy - Math.round(r * .6), 2, 2);   // shine
    // face: two eyes that blink now and then, a smile, rosy cheeks
    const blink = (t % 4) < .12;
    ctx.fillStyle = line;
    if (blink){ ctx.fillRect(cx - 4, cy - 2, 3, 1); ctx.fillRect(cx + 2, cy - 2, 3, 1); }
    else { ctx.fillRect(cx - 4, cy - 3, 2, 2); ctx.fillRect(cx + 3, cy - 3, 2, 2); }
    ctx.fillRect(cx - 3, cy + 2, 1, 1); ctx.fillRect(cx - 2, cy + 3, 5, 1); ctx.fillRect(cx + 3, cy + 2, 1, 1);
    ctx.fillStyle = '#FF8A7A'; ctx.fillRect(cx - 7, cy, 2, 1); ctx.fillRect(cx + 6, cy, 2, 1);
  }
  function hills(par){
    // Santa Monica mountains: a hazy far range and a nearer one
    [[par * .6, pal('hills', 0), .75, 160], [par, pal('hills', 1), 1, 0]].forEach(([pr, col, sc, shift]) => {
      const off = ((dist * pr) + shift) % 320;
      ctx.fillStyle = col;
      for (let i = -1; i < 3; i++){
        const bx = i * 320 - off;
        ctx.beginPath(); ctx.moveTo(bx, HORIZON - 4);
        [[0,-14],[30,-26],[60,-18],[95,-34],[130,-22],[170,-30],[210,-16],[250,-28],[290,-20],[320,-14]].forEach(([dx,dy]) => ctx.lineTo(bx + dx, HORIZON - 4 + dy * sc * (zone >= 3 ? 1.25 : .85)));
        ctx.lineTo(bx + 320, HORIZON - 4); ctx.fill();
      }
    });
  }
  function px(x, y, w, h, c){ ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); }
  function palm(x, base){
    px(x, base - 34, 2, 34, '#7A6450');
    ctx.fillStyle = '#3F6B3E';
    [[-9,-36,9,2],[2,-36,9,2],[-7,-39,6,2],[2,-39,6,2],[-4,-41,9,2],[-11,-34,4,2],[9,-34,4,2]].forEach(([dx,dy,w,h]) => ctx.fillRect(Math.round(x + dx), base + dy, w, h));
  }
  function landmarks(){
    const base = HORIZON - 2, scroll = dist * .55;
    // each zone's landmark sits ahead of where the zone starts
    ZONES.forEach((zn, i) => {
      const lx = i * ZONE_LEN * .55 + 210 - scroll;
      if (lx < -260 || lx > W + 260) return;
      if (zn.land === 'mb'){ // Manhattan Beach pier + roundhouse
        px(lx - 120, base - 8, 150, 2, '#8B7E6E'); for (let k = -120; k < 30; k += 9) px(lx + k, base - 6, 1, 8, '#5E554B');
        px(lx + 22, base - 18, 16, 10, '#F1EDE4'); px(lx + 20, base - 21, 20, 3, '#B9463A'); px(lx + 28, base - 25, 3, 4, '#B9463A');
      }
      if (zn.land === 'venice'){ // palms + the sign
        for (let k = 0; k < 6; k++) palm(lx - 110 + k * 38 + (k % 2) * 6, base);
        px(lx - 30, base - 30, 2, 30, '#4A4A4A'); px(lx + 30, base - 30, 2, 30, '#4A4A4A'); px(lx - 30, base - 32, 62, 8, '#F4F1E8');
        ctx.fillStyle = '#1F3A6B'; ctx.font = 'bold 7px "Courier New", monospace'; ctx.textBaseline = 'top'; ctx.fillText('VENICE', lx - 22, base - 32);
      }
      if (zn.land === 'sm'){ // pier, ferris wheel (turning), coaster
        px(lx - 110, base - 8, 190, 2, '#8B7E6E'); for (let k = -110; k < 80; k += 9) px(lx + k, base - 6, 1, 8, '#5E554B');
        const cx = lx, cy = base - 34, r = 24;
        ctx.strokeStyle = '#D8D4CC'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        for (let k = 0; k < 8; k++){ const a = t * .6 + k * Math.PI / 4; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); ctx.stroke(); px(cx + Math.cos(a) * r - 1, cy + Math.sin(a) * r - 1, 3, 3, [C.yellow, C.lcyan, C.lmagenta, C.lgreen][k % 4]); }
        px(cx - 1, cy, 2, base - 8 - cy, '#6A6A6A');
        ctx.strokeStyle = '#E9E4DA'; ctx.beginPath(); ctx.moveTo(lx + 30, base - 8); ctx.quadraticCurveTo(lx + 45, base - 40, lx + 60, base - 20); ctx.quadraticCurveTo(lx + 72, base - 4, lx + 80, base - 26); ctx.stroke();
      }
      if (zn.land === 'malibu'){ // cliffs and houses on stilts
        ctx.fillStyle = '#8E7258'; ctx.beginPath(); ctx.moveTo(lx - 140, base); ctx.lineTo(lx - 120, base - 30); ctx.lineTo(lx - 40, base - 36); ctx.lineTo(lx + 10, base - 22); ctx.lineTo(lx + 60, base - 30); ctx.lineTo(lx + 120, base); ctx.fill();
        [[-100, '#F2EEE6'], [-70, '#E9D9B5'], [-40, '#CFE0E3'], [20, '#F2EEE6'], [50, '#E5C2A8']].forEach(([dx, c]) => { px(lx + dx, base - 14, 18, 9, c); px(lx + dx - 1, base - 16, 20, 2, '#6E5848'); px(lx + dx + 2, base - 5, 1, 5, '#4E4640'); px(lx + dx + 14, base - 5, 1, 5, '#4E4640'); });
      }
      if (zn.land === 'matador'){ // sea stacks with an arch
        ctx.fillStyle = '#4E4048';
        [[-90, 26], [-40, 36], [30, 22], [80, 30]].forEach(([dx, h]) => { ctx.beginPath(); ctx.moveTo(lx + dx - 10, base + 4); ctx.lineTo(lx + dx - 7, base - h); ctx.lineTo(lx + dx + 6, base - h + 4); ctx.lineTo(lx + dx + 10, base + 4); ctx.fill(); });
        px(lx - 52, base - 30, 22, 5, '#4E4048'); px(lx - 52, base - 30, 4, 34, '#4E4048');
      }
    });
  }
  function water(){
    px(0, HORIZON - 4, W, 4, zone >= 4 ? '#C9A27E' : '#E6D2A6');
    px(0, HORIZON - 1, W, 1, zone >= 4 ? '#B08A6C' : '#CDB78D');
    grad(HORIZON, H, [pal('sea', 0), pal('sea', 1), pal('sea', 2)]);
    // sun glitter and swell lines, lighter than the water around them
    const glint = zone >= 3 ? '#F6D9A8' : '#E8F4F6', swell = mix(pal('sea', 1), '#FFFFFF', .28);
    for (let i = 0; i < 40; i++){
      const y = HORIZON + 4 + (i * 37 % 84), sp = .3 + (y - HORIZON) / 90, x = ((i * 53 - dist * sp) % (W + 20) + W + 20) % (W + 20) - 10;
      px(x, y, 4 + (i % 3) * 3, 1, y < 136 ? glint : swell);
    }
  }
  const logos = {};
  function loadLogo(n){ if (!logos[n]){ logos[n] = new Image(); logos[n].src = 'logos/' + n + '.png'; } return logos[n]; }
  function drawPrize(e){
    const x = Math.round(e.x), y = Math.round(e.y + Math.sin(t * 2.4 + e.bob) * 2), r = 11;
    // a glowing bubble with the partner's logo inside
    ctx.fillStyle = 'rgba(255,240,170,.35)'; ctx.beginPath(); ctx.arc(x, y, r + 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#E8B23A'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, r - .5, 0, Math.PI * 2); ctx.stroke();
    const im = loadLogo(e.p.logo);
    if (ok(im)){ const k = 15 / Math.max(im.naturalWidth, im.naturalHeight); ctx.drawImage(im, x - im.naturalWidth * k / 2, y - im.naturalHeight * k / 2, im.naturalWidth * k, im.naturalHeight * k); }
    const s = Math.floor(t * 6) % 4;                          // twinkle
    px(x + [10, -12, 8, -9][s], y + [-11, -6, 9, 8][s], 2, 2, '#FFF6B0'); px(x + [-10, 11, -7, 12][s], y + [9, 6, -12, -3][s], 1, 1, '#FFFFFF');
  }
  function drawEnt(e){
    if (e.k === 'prize'){ if (!e.dead) drawPrize(e); return; }
    if (e.k === 'host'){ if (!e.dead) drawShape(e.h.f, e.x, e.y + Math.sin(t * 3 + e.bob) * 2, 14); return; }
    if (e.k === 'wave'){
      const x = Math.round(e.x), y = SURF + 2;
      ctx.fillStyle = mix(pal('sea', 1), '#FFFFFF', .18); ctx.beginPath(); ctx.moveTo(x - 16, y); ctx.quadraticCurveTo(x - 6, y - 20, x + 6, y - 20); ctx.quadraticCurveTo(x + 12, y - 19, x + 10, y - 12); ctx.lineTo(x + 18, y); ctx.fill();
      px(x - 2, y - 22, 10, 2, C.white); px(x + 6, y - 20, 4, 4, C.white); px(x - 10, y - 12, 2, 2, C.white); px(x - 14, y - 4, 3, 1, C.white);
    }
    if (e.k === 'rock'){
      const x = Math.round(e.x), y = SURF + 4;
      ctx.fillStyle = '#5B554F'; ctx.beginPath(); ctx.moveTo(x - 9, y); ctx.lineTo(x - 6, y - 10); ctx.lineTo(x + 2, y - 12); ctx.lineTo(x + 8, y - 6); ctx.lineTo(x + 9, y); ctx.fill();
      px(x - 4, y - 9, 4, 2, '#8A837B'); px(x - 11, y - 1, 22, 2, '#F2F6F6');
    }
    if (e.k === 'gull'){
      const x = Math.round(e.x), y = Math.round(e.y), f = Math.sin(t * 14 + e.ph) > 0 ? -2 : 1;
      px(x - 6, y + f, 5, 1, C.white); px(x - 2, y, 4, 2, C.white); px(x + 2, y + f, 5, 1, C.white); px(x + 1, y + 1, 2, 1, C.yellow);
    }
  }
  function drawSurfer(){
    if (inv > 0 && Math.floor(t * 12) % 2) return;
    ctx.save(); ctx.translate(Math.round(P.x), Math.round(P.y)); ctx.rotate(P.tilt);
    // board
    px(-12, -3, 24, 3, C.white); px(-12, -2, 24, 1, C.lred); px(10, -4, 3, 2, C.white);
    // the LAD/W sun rides the board
    drawShape(RIDER, 0, -12, 17);
    ctx.restore();
    if (!P.air) for (let i = 0; i < 4; i++) px(P.x - 14 - i * 4 - (t * 40 % 4), SURF - 1 - (i % 2), 2, 1, C.white);
  }
  function frame(now){
    const dt = Math.min(.033, (now - last) / 1000 || 0); last = now;
    if (state === 'play') update(dt); else t += dt;
    ctx.save();
    if (shake > 0 && !CALM) ctx.translate(Math.round(rnd(-2, 2)), Math.round(rnd(-2, 2)));
    sky(); hills(.15); landmarks(); water();
    ent.forEach(drawEnt);
    if (state !== 'dial') drawSurfer();
    ctx.restore();
    hudL.textContent = `${ZONES[Math.max(0, zone)].name}`;
    hudR.textContent = `Hosts ${got.length}  ·  Boards ${'▮'.repeat(Math.max(0, lives))}`;
    raf = requestAnimationFrame(frame);
  }

  // ---------- messages ----------
  let toastT;
  let prizeT;
  function prizeToast(m){
    prizeEl.textContent = m; prizeEl.classList.add('on'); clearTimeout(prizeT);
    prizeT = setTimeout(() => prizeEl.classList.remove('on'), 2600); say(m);
  }
  function toast(m){ toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 900); say(m.replace('+ ', 'Got ')); }
  function showBox(html, buttons, focusFirst = true){
    box.innerHTML = html + `<div class="btns">${buttons.map((b, i) => `<button type="button" data-i="${i}">${b[0]}</button>`).join('')}</div>`;
    box.hidden = false;
    box.querySelectorAll('.btns button').forEach(btn => btn.addEventListener('click', () => { box.hidden = true; buttons[+btn.dataset.i][1](); }));
    const h = box.querySelector('h2'); if (h) h.id = 'surfMsg';
    if (focusFirst) box.querySelector('.btns button').focus({preventScroll: true});
    say(box.innerText.split('\n').filter(Boolean).slice(0, 3).join('. '));
  }
  function banner(){
    if (zone === 0) return;            // the first one is shown before you start
    const z = ZONES[zone];
    toast(z.name); say(z.name + '. ' + z.line);
  }
  function wipeout(k){
    splash(); shake = .35; lives--; state = 'msg';
    const why = {wave: 'A wave had other plans.', rock: 'That rock was there first.', gull: 'A gull claimed the airspace.'}[k];
    if (lives <= 0){
      showBox(`<h2>NO CARRIER</h2><p>${why}</p><p>Your connection to the World Wide Web was lost after ${got.length} host${got.length === 1 ? '' : 's'}.</p>`,
        [['Redial', () => startRun()], ['Log off', close]]);
      return;
    }
    showBox(`<h2>404: Wave not found</h2><p>${why} You have ${lives} board${lives === 1 ? '' : 's'} left.</p>`,
      [['Paddle back out', () => { inv = 1.6; P.y = SURF; P.vy = 0; P.air = false; ent = ent.filter(e => e.x < P.x - 30 || e.x > P.x + 90); state = 'play'; root.focus({preventScroll: true}); }]]);
  }
  function finish(){
    state = 'msg'; tone(523, 0, .15); tone(659, .15, .15); tone(784, .3, .3);
    const names = got.slice(-6), more = got.length - names.length;
    const prizes = won.map(p => p.prize);
    showBox(`<h2>You rode into the sunset</h2><p>${got.length} host${got.length === 1 ? '' : 's'} collected between Manhattan Beach and El Matador.</p>` +
      (got.length ? `<p style="font-size:.85em">${names.join(' · ')}${more > 0 ? ` · and ${more} more` : ''}</p>` : '') +
      (won.length ? `<p style="font-size:.85em"><b>Prizes:</b> ${prizes.join(' · ')}</p><p style="font-size:.75em">(Virtual prizes. Real partners.)</p>` : '') +
      `<p style="font-size:.85em">Thank you for surfing the World Wide Web.</p>`,
      [['Surf again', () => startRun()], ['Log off', close]]);
  }

  // ---------- flow: dial up → pick a surfer → surf ----------
  function dialUp(){
    state = 'dial'; reset(); zone = 0;
    dial.hidden = false;
    dial.innerHTML = `<div class="t">Connect To</div><div class="in"><div class="msg">Dialing LAD/W…</div><div class="bar"><i></i></div></div>`;
    const steps = ['Dialing LAD/W…', 'Verifying user name and password…', 'Logging on to the World Wide Web…', 'Connected at 28,800 bps.'];
    const msg = dial.querySelector('.msg'), bar = dial.querySelector('.bar i');
    say('Connecting to the World Wide Web.');
    modem();
    let i = 0;
    const tick = () => {
      if (state !== 'dial') return;
      msg.textContent = steps[i]; bar.style.width = ((i + 1) / steps.length * 100) + '%';
      if (++i < steps.length) dialT = setTimeout(tick, CALM ? 250 : 850);
      else dialT = setTimeout(() => { dial.hidden = true; startRun(true); }, CALM ? 250 : 700);
    };
    tick();
  }
  let dialT;
  function startRun(first){
    reset(); zone = 0; state = 'msg';
    const z = ZONES[0];
    showBox(`<h2>${z.name}</h2><p>${z.line}</p><p style="font-size:.85em">Tap the water (or press space) to jump. Collect hosts. Avoid waves, rocks and gulls.</p>`,
      [['Go', () => { state = 'play'; root.focus({preventScroll: true}); say('Surfing. Tap or press space to jump.'); }]]);
  }

  // ---------- open / close ----------
  function open(from){
    if (!root) build();
    opener = from || document.activeElement;
    root.hidden = false; document.documentElement.style.overflow = 'hidden';
    HOSTS.slice(0, 30).forEach(h => load(h.f)); load('s056.webp'); PRIZES.forEach(p => loadLogo(p.logo));
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
    root.focus({preventScroll: true});
    dialUp();
  }
  function close(){
    if (document.body.dataset.surf === 'window'){ window.close(); }
    state = 'off'; clearTimeout(dialT); cancelAnimationFrame(raf);
    box.hidden = true; dial.hidden = true; root.hidden = true; document.documentElement.style.overflow = '';
    opener?.focus?.({preventScroll: true});
  }
  window.LADWSurf = {open};
})();
