// Print tab, mech_M14_pi5 only since 2026-12-10 (before: mech_M12_kit only, 2026-12-08, owner: "출력도면 탭에 11도 있고 정작 3d 떠있는건 예전꺼고 이래서 헷갈려. 지금 부품기준으로
// 업데이트한 모델들만 남겨줘"). Two lists:
//   - the ten Cubicon Single Plus plates to print (03_Print/mech_M12_kit_20261208): per plate its .hfb (saved from Cubicreator4, the only
//     files the printer prints), the settings read back from inside that file (hfb_check.json), Cubicreator's own time / weight, what
//     changed, and the pieces laid out on the 240 x 190 bed exactly as in the file (one STL per piece, in its paint colour);
//   - the parts kept from the M11 prints (the STL that was printed; each is the same solid as M12's part).
// Data: assets/mech_M12_kit/print/{cubicon_plates/plates.json, hfb/hfb_check.json, print_table.json}. Earlier page: print_m12mixed_20261208.js.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';

const REV = document.querySelector('#printPage').dataset.revision || 'mech_M14_pi5', ROOT = `assets/${REV}/print`;
const BED = [240, 190];
// every part is printed in white PLA and painted afterwards; the colour is the one the CAD model gives the part (the 3D tab shows the same)
const HEX = { cream: 0xdcd2b4, dark: 0x4a5050, olive: 0x6f8452, black: 0x161616, unpainted: 0xf4f4f0 };
const KO_COL = { cream: '크림', dark: '다크 그레이', olive: '올리브', black: '검정', unpainted: '칠하지 않음 (흰 PLA)' };
const swatch = c => `<i class="sw" style="background:#${(HEX[c] ?? 0xcccccc).toString(16).padStart(6, '0')}"></i>`;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const el = $('#view'), status = $('#status');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setClearColor(0x16181c);
el.prepend(renderer.domElement);
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(32, 1, 1, 5000);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
scene.add(new THREE.HemisphereLight(0xffffff, 0x404650, 2.1));
const sun = new THREE.DirectionalLight(0xffffff, 3.0); sun.position.set(-120, 260, 160); scene.add(sun);
// the Cubicon bed: 240 x 190 mm plate with a 10 mm grid (three.js Y up; STL Z up -> Y)
const bed = new THREE.Group(); scene.add(bed);
const plateMesh = new THREE.Mesh(new THREE.BoxGeometry(BED[0], 2, BED[1]), new THREE.MeshStandardMaterial({ color: 0x23272e, roughness: 0.9 }));
plateMesh.position.set(BED[0] / 2, -1.05, -BED[1] / 2); bed.add(plateMesh);
const g = new THREE.GridHelper(240, 24, 0x4b5562, 0x2f353d); g.scale.set(1, 1, BED[1] / BED[0]); g.position.set(BED[0] / 2, 0.02, -BED[1] / 2); bed.add(g);
const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(BED[0], 0.01, BED[1])), new THREE.LineBasicMaterial({ color: 0xe8e8e8 }));
edge.position.set(BED[0] / 2, 0.05, -BED[1] / 2); bed.add(edge);

let group = null, ticket = 0, centre = new THREE.Vector3(120, 20, -95), span = 200;
const DIRS = { three_quarter: [0.55, 0.75, 0.9], top: [0, 1, 0.001], side: [1, 0.25, 0] };
function view(name) {
  camera.position.copy(centre).addScaledVector(new THREE.Vector3(...DIRS[name]).normalize(), Math.max(span, 90) * 1.9);
  controls.target.copy(centre); controls.update();
}
const loader = new STLLoader();
const hm = t => { const [h, m] = String(t).split(':').map(Number); return `${h}시간 ${m}분`; };

let PLATES = [], KEPT = [], CHECK = {}, ROWS = {};
const pieceRow = pc => ROWS[pc.part] || ROWS[pc.part.replace(/_[LR]$/, '')] || {};

function mark(key) {
  document.querySelectorAll('#plates button, #kept button').forEach(b => b.classList.toggle('on', b.dataset.p === key));
  if (history.replaceState) history.replaceState(null, '', '#' + key);
}
const link = (a, href) => { a.hidden = !href; if (href) { a.href = `${ROOT}/${href}`; a.download = href.split('/').pop(); } };

// load the given STLs (file, colour) onto the bed: centred on the bed when `centreOnBed` (a single kept part), else as placed in the plate file
async function show(files, centreOnBed) {
  const my = ++ticket;
  status.hidden = false; status.textContent = '불러오는 중…';
  const meshes = await Promise.all(files.map(async ({ file, colour }) => {
    const geo = await loader.loadAsync(`${ROOT}/${file}`);
    geo.rotateX(-Math.PI / 2); geo.computeVertexNormals();
    const nat = colour === 'unpainted';
    return new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: HEX[colour] ?? 0xcccccc, roughness: 0.6, transparent: nat, opacity: nat ? 0.85 : 1 }));
  }));
  if (my !== ticket) return;
  if (group) { scene.remove(group); group.traverse(o => o.geometry && o.geometry.dispose()); }
  group = new THREE.Group(); meshes.forEach(m => group.add(m)); scene.add(group);
  if (centreOnBed) {
    const b0 = new THREE.Box3().setFromObject(group), c0 = b0.getCenter(new THREE.Vector3());
    group.position.set(BED[0] / 2 - c0.x, -b0.min.y, -BED[1] / 2 - c0.z);
  }
  const bb = new THREE.Box3().setFromObject(group);
  centre = bb.getCenter(new THREE.Vector3()); centre.y = Math.max(centre.y, 10);
  span = Math.max(bb.getSize(new THREE.Vector3()).length(), 120);
  view('three_quarter'); status.hidden = true;
}

function showPlate(p) {
  mark(p.plate);
  const ck = CHECK[p.plate] || {}, ce = p.cubicreator_estimate || {}, e = (p.cubicreator_basic || {}).expert_ko || {};
  $('#pname').textContent = `${p.plate} · ${p.nameKo || ''}`;
  $('#why').innerHTML = p.why ? `<b>이 판</b>${esc(p.why)}` : '';
  $('#facts').innerHTML = [
    ['Cubicreator 예상', ce.time_hm ? `${hm(ce.time_hm)} · ${ce.filament_g} g PLA` : '–'],
    ['조각', `${p.pieces.length}개`],
    ['레이어 · 벽 · 채움', `${e['레이어 높이']} mm · ${e['벽 라인 갯수']}줄 · ${e['내부 채우기 밀도 (0~100)']} %`],
    ['지지대 · 바닥 보조물', `${e['지지대 생성'] === '켬' ? '<em class="need">켬</em>' : '끔'} · ${e['바닥보조물'] || ''}`],
    ['장비 · 재료', 'Cubicon Single Plus (3DP-310F) · PLA 210 / 65 °C'],
    ['파일 확인', ck.result === 'PASS' ? '<b class="ok">PASS</b> — 파일 안의 설정 = 위 값, 끝까지 저장됨, 이 판만 들어 있음' : (ck.result || '–')],
    ['칠할 색', p.colours.map(c => swatch(c) + KO_COL[c]).join(' · ')]].map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('');
  link($('#hfb'), p.hfb); $('#hfb').textContent = `${p.hfb.split('/').pop()} 받기${ck.bytes ? ` (${(ck.bytes / 1e6).toFixed(1)} MB)` : ''}`;
  link($('#platestl'), p.stl); link($('#plate3mf'), p['3mf']);
  $('#platestl').textContent = '이 판 STL';
  const seen = new Set(), rows = [];
  for (const pc of (p.piece_files || [])) {
    const r = pieceRow(pc);
    if (seen.has(r.part)) continue; seen.add(r.part);
    const n = p.pieces.filter(x => x === pc.part || x.startsWith(pc.part + '_')).length;
    rows.push(`<li><b>${swatch(r.colour)}${esc(r.nameKo || pc.part)}${n > 1 ? ` × ${n}` : ''}</b></li>`);
  }
  $('#piecesHd').hidden = false; $('#pieces').innerHTML = rows.join('');
  show((p.piece_files || []).map(pc => ({ file: pc.file, colour: pieceRow(pc).colour })), false)
    .catch(err => { status.hidden = false; status.textContent = '불러오기 실패: ' + err.message; });
}

function showKept(r) {
  mark('kept-' + r.part);
  $('#pname').textContent = `이미 출력함 · ${r.nameKo}`;
  $('#why').textContent = REV === 'mech_M17_dualcam' ? 'M16과 형상이 같은 부품입니다. 보유한 출력물을 재사용하세요.' : '이전 버전과 형상이 같은 부품입니다.';
  $('#facts').innerHTML = [
    ['수량', `${r.qty}개`],
    ['베드 위 크기', `${r.on_bed_mm.join(' × ')} mm`],
    ['칠할 색', swatch(r.colour) + KO_COL[r.colour]]].map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('');
  link($('#hfb'), null); link($('#plate3mf'), null); link($('#platestl'), r.file);
  $('#platestl').textContent = '다시 뽑을 때 STL';
  $('#piecesHd').hidden = true; $('#pieces').innerHTML = '';
  show([{ file: r.file, colour: r.colour }], true).catch(err => { status.hidden = false; status.textContent = '불러오기 실패: ' + err.message; });
}

function resize() {
  const w = el.clientWidth, h = el.clientHeight;
  renderer.setSize(w, h, false); renderer.domElement.style.width = w + 'px'; renderer.domElement.style.height = h + 'px';
  camera.aspect = w / Math.max(1, h); camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(el); resize();
(function tick() { controls.update(); renderer.render(scene, camera); requestAnimationFrame(tick); })();
document.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => view(b.dataset.view)));

(async () => {
  const [P, C, T] = await Promise.all([
    fetch(`${ROOT}/cubicon_plates/plates.json`, { cache: 'no-cache' }).then(r => r.json()),
    fetch(`${ROOT}/hfb/hfb_check.json`, { cache: 'no-cache' }).then(r => r.ok ? r.json() : { plates: [] }),
    fetch(`${ROOT}/print_table.json`, { cache: 'no-cache' }).then(r => r.json())]);
  PLATES = P.plates; (C.plates || []).forEach(x => { CHECK[x.plate] = x; });
  T.parts.filter(r => !r.kept).forEach(r => { ROWS[r.part] = r; });
  KEPT = T.parts.filter(r => r.kept);
  const tot = P.cubicreator_total || {}, npass = PLATES.filter(p => (CHECK[p.plate] || {}).result === 'PASS').length;
  const nKept = KEPT.reduce((n, r) => n + r.qty, 0);
  $('#summary').innerHTML = `출력할 판 <b>${PLATES.length}개</b> · 조각 <b>${PLATES.reduce((n, p) => n + p.pieces.length, 0)}개</b> · `
    + `Cubicreator 예상 합계 <b>${tot.time_hm ? hm(tot.time_hm) : '–'} · ${tot.filament_g != null ? Math.round(tot.filament_g) : '–'} g</b> PLA<br>`
    + `.hfb 파일 확인 <b>${npass} / ${PLATES.length} PASS</b> (설정값 · 저장 완결 · 판 하나만)` + (nKept ? ` · 이미 출력한 부품 <b>${nKept}개</b>(${KEPT.length}종)는 그대로` : ' · 로봇의 출력 부품 전부');
  const ul = $('#plates');
  for (const p of PLATES) {
    const ce = p.cubicreator_estimate || {}, ck = CHECK[p.plate] || {};
    const li = document.createElement('li'), b = document.createElement('button');
    b.type = 'button'; b.dataset.p = p.plate;
    b.innerHTML = `<span class="nm">${p.colours.map(c => swatch(c)).join('')}<b>${p.plate.split('_')[0]}</b> ${esc(p.nameKo || p.plate)}`
      + `${p.plate.startsWith('P0k') ? ' <u class="tg first">가장 먼저</u>' : ''}</span>`
      + `<span class="mt">${ce.time_hm ? hm(ce.time_hm) + ' · ' + Math.round(ce.filament_g) + ' g' : ''}${ck.result === 'PASS' ? ' ✓' : ''}</span>`;
    b.onclick = () => showPlate(p);
    const a = document.createElement('a'); a.className = 'btn dl'; a.href = `${ROOT}/${p.hfb}`; a.download = p.hfb.split('/').pop();
    a.textContent = '.hfb'; a.title = `${p.hfb.split('/').pop()} 받기`;
    li.append(b, a); ul.append(li);
  }
  const kl = $('#kept');
  for (const r of KEPT) {
    const li = document.createElement('li'), b = document.createElement('button');
    b.type = 'button'; b.dataset.p = 'kept-' + r.part;
    b.innerHTML = `<span class="nm">${swatch(r.colour)}${esc(r.nameKo)}${r.qty > 1 ? ` × ${r.qty}` : ''}</span><span class="mt">이미 출력</span>`;
    b.onclick = () => showKept(r);
    li.append(b); kl.append(li);
  }
  // paint list: every part of the robot that is printed, by colour
  const byCol = {};
  for (const r of T.parts) (byCol[r.colour] = byCol[r.colour] || []).push(r.nameKo);
  $('#paint').innerHTML = Object.keys(KO_COL).filter(c => byCol[c]).map(c => `<li>${swatch(c)}<b>${KO_COL[c]}</b>: ${[...new Set(byCol[c])].map(esc).join(', ')}</li>`).join('');
  $('#zip').href = `${ROOT}/${REV}_stl_all.zip`; $('#zip').download = `${REV}_stl_all.zip`;
  $('#tablejson').href = `${ROOT}/cubicon_plates/plates.json`;
  const pl = $('#plist');
  for (const r of T.parts) {
    const li = document.createElement('li');
    li.innerHTML = `${swatch(r.colour)}<a href="${ROOT}/${r.file}" download>${esc(r.nameKo || r.part)}${r.qty > 1 ? ` × ${r.qty}` : ''}</a> <small>${r.on_bed_mm.join(' × ')} mm${r.kept ? ' · 이미 출력' : ''}</small>`;
    pl.append(li);
  }
  const want = decodeURIComponent((location.hash || '').slice(1));
  const k = want.startsWith('kept-') && KEPT.find(r => 'kept-' + r.part === want);
  if (k) showKept(k); else showPlate(PLATES.find(p => p.plate === want) || PLATES[0]);
})().catch(e => { status.hidden = false; status.textContent = '불러오기 실패: ' + e.message; console.error(e); });
