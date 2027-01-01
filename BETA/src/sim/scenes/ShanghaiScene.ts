import { ParallaxRenderer } from '../systems/Parallax';
import { simAudio } from '../audio/SimAudio';

type ZoneId = 'ruins' | 'garden' | 'fault' | 'metro' | 'channel';
type EvidenceId = 'memory_shard' | 'root_sample' | 'signal_fragment' | 'transit_key' | 'witness_record';
type ShanghaiSave = { zone: ZoneId; evidence: EvidenceId[]; visited: ZoneId[]; completed: boolean; muted: boolean };

const SAVE_KEY = 'limbo_sim_shanghai_v1';
const ZONES: Record<ZoneId, { title: string; subtitle: string; image: string; ambient: string; description: string }> = {
  ruins: { title: 'ЗАТОПЛЕННЫЙ КВАРТАЛ', subtitle: 'SH-CL8 · НИЖНИЙ ГОРОД', image: '/img/gorod/b0.jpg', ambient: 'rain', description: 'Разрушенный жилой массив. Среди обломков сохранился фрагмент памяти.' },
  garden: { title: 'ЗЕЛЁНЫЙ КУПОЛ', subtitle: 'SH-CL8 · БИОСФЕРА', image: '/img/gorod/b1.png', ambient: 'rain', description: 'Заросший комплекс поглотил старый дата-узел. Здесь пульсирует корневой контур.' },
  fault: { title: 'РАЗЛОМ МАГИСТРАЛИ', subtitle: 'SH-CL8 · НУЛЕВАЯ УЛИЦА', image: '/img/gorod/b2.png', ambient: 'rain', description: 'Городская ось разорвана аномалией. В центре разлома виден сигнал.' },
  metro: { title: 'ЗАТЕРЯННАЯ ЛИНИЯ 08', subtitle: 'SH-CL8 · МЕТРО', image: '/img/gorod/b3.png', ambient: 'interior', description: 'Поезд застыл в провале станции. Служебный терминал хранит ключ маршрута.' },
  channel: { title: 'КАНАЛ СИГНАЛА', subtitle: 'SH-CL8 · ВЕРХНИЙ УРОВЕНЬ', image: '/img/gorod/b4.png', ambient: 'rain', description: 'Последний мост над пустотой. Здесь осталась запись свидетеля.' },
};
const ORDER: ZoneId[] = ['ruins', 'garden', 'fault', 'metro', 'channel'];
const EVIDENCE: Record<EvidenceId, { title: string; detail: string }> = {
  memory_shard: { title: 'Осколок памяти', detail: 'Повреждённая запись из жилого массива.' },
  root_sample: { title: 'Корневой отпечаток', detail: 'Биометрический ключ дата-узла.' },
  signal_fragment: { title: 'Фрагмент сигнала', detail: 'Пакет телеметрии из эпицентра разлома.' },
  transit_key: { title: 'Ключ линии SH-08', detail: 'Транспортный ключ из аварийного терминала.' },
  witness_record: { title: 'Запись свидетеля', detail: 'Последняя запись с верхнего перехода.' },
};

export class ShanghaiScene {
  private state: ShanghaiSave;
  private renderer: ParallaxRenderer;
  private stage: HTMLElement;
  private hotspots: HTMLElement;
  private exits: HTMLElement;
  private muted = false;
  private busy = false;

  constructor() {
    this.stage = document.getElementById('simStage')!;
    this.hotspots = document.getElementById('hotspotLayer')!;
    this.exits = document.getElementById('exitLayer')!;
    this.state = this.load();
    this.muted = this.state.muted;
    const canvas = document.getElementById('simCanvas') as HTMLCanvasElement;
    this.renderer = new ParallaxRenderer(canvas);
    simAudio.setLocked(true);
    document.body.classList.add('shanghai-sector');
  }

  private load(): ShanghaiSave {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ShanghaiSave>;
        if (parsed.zone && ORDER.includes(parsed.zone) && Array.isArray(parsed.evidence) && Array.isArray(parsed.visited)) {
          return { zone: parsed.zone, evidence: parsed.evidence.filter(x => x in EVIDENCE), visited: parsed.visited.filter(x => ORDER.includes(x)), completed: !!parsed.completed, muted: !!parsed.muted };
        }
      }
    } catch { /* start a clean sector if the save is unreadable */ }
    return { zone: 'ruins', evidence: [], visited: ['ruins'], completed: false, muted: false };
  }

  private save() { this.state.muted = this.muted; localStorage.setItem(SAVE_KEY, JSON.stringify(this.state)); }

  async start() {
    this.bindControls();
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.renderer.start();
    this.setChrome();
    if (this.state.completed) { this.showComplete(); return; }
    await this.enter(this.state.zone, false);
    const overlay = document.getElementById('diveOverlay');
    if (overlay) {
      const title = overlay.querySelector<HTMLElement>('.dive-title');
      if (title) title.textContent = 'ПОГРУЖЕНИЕ · SH-CL8';
      const log = document.getElementById('diveLog');
      if (log) log.innerHTML = '<div class="dive-line dim">&gt; ЦЕФЕЙ · HANDSHAKE</div><div class="dive-line cyan">&gt; КЛАСТЕР 08 · ШАНХАЙ</div><div class="dive-line hi">&gt; КАНАЛ ОТКРЫТ</div>';
      overlay.classList.add('active');
      window.setTimeout(() => overlay.classList.add('out'), 950);
      window.setTimeout(() => overlay.classList.remove('active', 'out'), 1650);
    }
    simAudio.setLocked(false);
    simAudio.startAmbient(this.muted, ZONES[this.state.zone].ambient);
    this.notify('Кластер 08 · связь нестабильна');
  }

  private resize() { this.renderer.resize(this.stage.clientWidth, this.stage.clientHeight); }

  private setChrome() {
    const label = document.getElementById('zoneLabel'); if (label) label.textContent = ZONES[this.state.zone].title;
    const sub = document.getElementById('zoneSub'); if (sub) sub.textContent = ZONES[this.state.zone].subtitle;
    const combatLabel = document.getElementById('combatLocationLabel'); if (combatLabel) combatLabel.textContent = 'ШАНХАЙ';
    const combatSub = document.getElementById('combatLocationSub'); if (combatSub) combatSub.textContent = 'SH-CL8 · СЕКТОР';
    const sound = document.getElementById('soundCaption'); if (sound) sound.textContent = 'Дождь · городской шум';
    const player = document.querySelector<HTMLElement>('.hud-player strong'); if (player) player.textContent = 'D-63';
    const avatar = document.querySelector<HTMLElement>('.hud-avatar'); if (avatar) avatar.textContent = 'D';
    const hp = document.getElementById('hpText'); if (hp) hp.textContent = '100';
    const san = document.getElementById('sanText'); if (san) san.textContent = '100';
    this.renderInventory();
    this.renderMap();
  }

  private bindControls() {
    document.getElementById('btnExit')?.addEventListener('click', () => { location.href = 'scenes.html'; });
    const mute = document.getElementById('btnMute');
    if (mute) { mute.textContent = this.muted ? 'SFX OFF' : 'SFX ON'; mute.addEventListener('click', () => { this.muted = !this.muted; mute.textContent = this.muted ? 'SFX OFF' : 'SFX ON'; this.save(); }); }
    document.getElementById('btnReset')?.addEventListener('click', () => {
      if (!window.confirm('Сбросить прохождение сектора Шанхай?')) return;
      localStorage.removeItem(SAVE_KEY); this.state = this.load(); void this.enter('ruins', true);
    });
    document.getElementById('btnCall')?.addEventListener('click', () => { simAudio.unlock(); simAudio.call(this.muted); this.notify('Эхо тонет в шуме города.'); });
    document.getElementById('btnExamine')?.addEventListener('click', () => this.notify(this.state.evidence.map(id => EVIDENCE[id].title + ': ' + EVIDENCE[id].detail).join(' · ') || 'Нет собранных данных.'));
    this.stage.addEventListener('mousemove', e => {
      const r = this.stage.getBoundingClientRect();
      this.renderer.setMouse((e.clientX-r.left)/r.width*2-1, (e.clientY-r.top)/r.height*2-1);
    });
  }

  private async enter(zone: ZoneId, animate = true) {
    this.state.zone = zone;
    if (!this.state.visited.includes(zone)) this.state.visited.push(zone);
    this.save();
    const data = ZONES[zone];
    const ok = await this.renderer.loadImage(data.image, zone === 'metro' ? 'saturate(.75) contrast(1.08)' : 'saturate(1.08) contrast(1.05)');
    this.renderer.setWeather(zone !== 'metro');
    simAudio.stopAmbient();
    if (animate) simAudio.whoosh(this.muted);
    this.setChrome();
    const label = document.getElementById('zoneLabel'); if (label) label.textContent = data.title;
    const sub = document.getElementById('zoneSub'); if (sub) sub.textContent = data.subtitle;
    const err = document.getElementById('stageError'); if (err) { err.hidden = ok; if (!ok) err.textContent = 'Нет кадра · ' + data.image; }
    this.renderHotspots();
    this.renderExits();
    this.renderMap();
    simAudio.startAmbient(this.muted, data.ambient);
    this.notify(data.description);
  }

  private renderHotspots() {
    this.hotspots.innerHTML = '';
    const zone = this.state.zone;
    const configs: Array<{ id: EvidenceId; label: string; x: number; y: number; description: string }> = {
      ruins: [{ id: 'memory_shard', label: 'Архивный носитель', x: 31, y: 66, description: 'Под плитой найден уцелевший фрагмент памяти.' }],
      garden: [{ id: 'root_sample', label: 'Корневой узел', x: 53, y: 48, description: 'Биометрический контур принял отпечаток.' }],
      fault: [{ id: 'signal_fragment', label: 'Эпицентр разлома', x: 57, y: 52, description: 'Аномалия раскрыла пакет телеметрии.' }],
      metro: [{ id: 'transit_key', label: 'Терминал линии 08', x: 48, y: 57, description: 'Из аварийного терминала извлечён ключ.' }],
      channel: [{ id: 'witness_record', label: 'Камера перехода', x: 73, y: 38, description: 'Локальный буфер сохранил запись свидетеля.' }],
    }[zone];
    for (const item of configs) {
      if (this.state.evidence.includes(item.id)) continue;
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'hotspot loot'; button.style.left = item.x + '%'; button.style.top = item.y + '%';
      button.innerHTML = '<span class="hotspot-pulse"></span><b>' + item.label + '</b>';
      button.addEventListener('click', () => {
        simAudio.unlock(); simAudio.take(this.muted);
        this.state.evidence.push(item.id); this.save(); this.renderHotspots(); this.renderInventory(); this.renderMap();
        this.notify(item.description + ' · Получено: ' + EVIDENCE[item.id].title);
        if (this.state.evidence.length === 5) this.notify('Все пять фрагментов собраны. Передай данные Цефею.');
      });
      this.hotspots.appendChild(button);
    }
    const note = document.createElement('div');
    note.className = 'shanghai-objective';
    note.textContent = 'ДАННЫЕ КЛАСТЕРА · ' + this.state.evidence.length + ' / 5';
    this.hotspots.appendChild(note);
  }

  private renderExits() {
    this.exits.innerHTML = '';
    ORDER.filter(zone => zone !== this.state.zone).forEach(zone => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'exit-btn open';
      button.style.left = (ORDER.indexOf(zone) % 2 === 0 ? 18 + ORDER.indexOf(zone) * 13 : 72 - ORDER.indexOf(zone) * 7) + '%';
      button.style.top = '82%';
      button.textContent = '→ ' + ZONES[zone].title;
      button.addEventListener('click', () => { simAudio.unlock(); void this.enter(zone); });
      this.exits.appendChild(button);
    });
    if (this.state.evidence.length === 5) {
      const exit = document.createElement('button');
      exit.type = 'button'; exit.className = 'exit-btn open shanghai-finish'; exit.style.left = '50%'; exit.style.top = '91%';
      exit.textContent = '◈ ПЕРЕДАТЬ ДАННЫЕ ЦЕФЕЮ';
      exit.addEventListener('click', () => this.complete());
      this.exits.appendChild(exit);
    }
  }

  private renderInventory() {
    const host = document.getElementById('invSlots'); if (!host) return;
    host.innerHTML = '';
    for (let i=0;i<12;i++) {
      const id = this.state.evidence[i];
      const slot = document.createElement('button');
      slot.type = 'button'; slot.className = 'inv-slot' + (id ? ' filled' : ' empty');
      slot.innerHTML = id ? '<span class="inv-slot-name">' + EVIDENCE[id].title + '</span>' : '<span>' + (i+1) + '</span>';
      if (id) slot.title = EVIDENCE[id].detail;
      host.appendChild(slot);
    }
    const count = document.getElementById('invCount'); if (count) count.textContent = this.state.evidence.length + '/12';
    const selected = document.getElementById('selectedCopy'); if (selected) selected.innerHTML = '<strong>' + (this.state.evidence.length ? 'ДАННЫЕ КЛАСТЕРА' : 'НЕТ ДАННЫХ') + '</strong><small>' + this.state.evidence.length + ' из 5 фрагментов получено</small>';
    const art = document.getElementById('selectedArt'); if (art) art.textContent = this.state.evidence.length ? '◈' : '—';
    const use = document.getElementById('btnUseItem') as HTMLButtonElement | null; if (use) use.disabled = true;
    const examine = document.getElementById('btnExamine') as HTMLButtonElement | null; if (examine) examine.disabled = this.state.evidence.length === 0;
  }

  private renderMap() {
    const mm = document.getElementById('miniMap'); if (!mm) return;
    mm.innerHTML = '<div class="mm-title">КАРТА · SH-CL8</div><div class="mm-graph">' + ORDER.map((zone, i) =>
      (i ? '<div class="mm-edge ' + (this.state.visited.includes(zone) ? 'on' : '') + '"></div>' : '') +
      '<button type="button" class="mm-n ' + (this.state.visited.includes(zone) ? 'vis' : '') + (this.state.zone === zone ? ' cur' : '') + '">' + (this.state.visited.includes(zone) ? ZONES[zone].title : '· · ·') + '</button>'
    ).join('') + '</div>';
  }

  private notify(message: string) {
    const host = document.getElementById('notifyHost'); if (!host) return;
    const el = document.createElement('div'); el.className = 'sim-notify'; el.textContent = message;
    host.appendChild(el); window.setTimeout(() => el.remove(), 4200);
  }

  private complete() {
    this.state.completed = true; this.save();
    localStorage.setItem('limbo_scene_progress', String(Math.max(2, Number(localStorage.getItem('limbo_scene_progress') || 0))));
    localStorage.setItem('limbo_scene_progress_done_2', '1');
    localStorage.setItem('limbo_pass_SH03', '1');
    simAudio.complete(this.muted);
    this.showComplete();
  }

  private showComplete() {
    document.body.classList.add('sector-finished');
    const panel = document.createElement('section'); panel.className = 'shanghai-complete';
    panel.innerHTML = '<div class="shanghai-complete-card"><span>ЦЕФЕЙ · ОТЧЁТ SH-CL8</span><h1>СЕКТОР ЗАКРЫТ</h1><p>Пять фрагментов данных переданы в архив. Все пять секторов кластера 08 синхронизированы.</p><div class="shanghai-result">ДАННЫЕ · ' + this.state.evidence.length + ' / 5</div><button type="button" id="shanghaiReturn">ВЕРНУТЬСЯ К КАРТЕ</button></div>';
    document.body.appendChild(panel);
    document.getElementById('shanghaiReturn')?.addEventListener('click', () => { location.href = 'scenes.html'; });
  }
}
