/** Unified sim state — Рёкан Phase A */

export type LocationId =
  | 'gate'
  | 'garden'
  | 'engawa'
  | 'genkan'
  | 'hall'
  | 'storage'
  | 'sh_ruins'
  | 'sh_garden'
  | 'sh_fault'
  | 'sh_metro'
  | 'sh_channel'
  | 'qp_lake'
  | 'qp_grave'
  | 'qp_sanatorium'
  | 'qp_tower'
  | 'qp_village'
  | 'qp_hall'
  | 'qp_crypt';

export type ItemId =
  | 'paper_lantern_shard'
  | 'mirror_shard'
  | 'mirror_shard_before_fire'
  | 'mirror_shard_after_fire'
  | 'mirror_lens'
  | 'wet_key_half'
  | 'wet_key_other'
  | 'ryokan_key'
  | 'kokeshi_note'
  | 'silk_thread'
  | 'matchbox'
  | 'medicinal_herbs'
  | 'copper_bell'
  | 'herbal_poultice'
  | 'warding_charm'
  | 'ember_lantern'
  | 'black_seed'
  | 'stitched_mask'
  | 'sh_memory_shard'
  | 'sh_root_sample'
  | 'sh_signal_fragment'
  | 'sh_transit_key'
  | 'sh_witness_record'
  | 'sh_access_token'
  | 'sh_archive_core'
  | 'qp_water_sample'
  | 'qp_tomb_glyph'
  | 'qp_patient_tag'
  | 'qp_clock_gear'
  | 'qp_lantern_vial'
  | 'qp_medical_record'
  | 'qp_crypt_rubbing'
  | 'qp_midnight_key'
  | 'qp_memory_vial';

export interface DroppedItem { id: ItemId; location: LocationId; x: number; y: number; }

export interface GameState {
  location: LocationId;
  inventory: ItemId[];
  droppedItems: DroppedItem[];
  flags: Record<string, boolean>;
  visited: LocationId[];
  selected: ItemId | null;
  completed: boolean;
  ending: 'clear' | 'bind' | 'break' | null;
  defeated: boolean;
  muted: boolean;
  health: number;
  sanity: number;
  maskWorn: boolean;
  maskExposure: number;
  injuries: string[];
  /** Persistent notes and inner thoughts collected during this run. */
  memories: string[];
  /** Per-run random sound sequence; stable across reloads, regenerated on reset. */
  gutterPattern: Array<'short' | 'long'>;
  /** Exact archive run that produced this sector report. */
  campaignRunId: string | null;
}

const SAVE_KEY = 'limbo_sim_ryokan_v1';

function createGutterPattern(): Array<'short' | 'long'> {
  const key = 'limbo_gutter_last_pattern';
  let previous = '';
  try { previous = localStorage.getItem(key) || ''; } catch { /* storage may be unavailable */ }
  const make = () => {
    const length = 4 + Math.floor(Math.random() * 2);
    const pattern = Array.from({ length }, () => Math.random() < .5 ? 'short' as const : 'long' as const);
    if (pattern.every(beat => beat === pattern[0])) pattern[Math.floor(Math.random() * length)] = pattern[0] === 'short' ? 'long' : 'short';
    return pattern;
  };
  let pattern = make();
  for (let attempt = 0; attempt < 12 && pattern.join(',') === previous; attempt++) pattern = make();
  try { localStorage.setItem(key, pattern.join(',')); } catch { /* saved game still keeps its own pattern */ }
  return pattern;
}

export function defaultState(initialLocation: LocationId = 'gate'): GameState {
  return {
    location: initialLocation,
    inventory: [],
    droppedItems: [],
    flags: {},
    visited: [initialLocation],
    selected: null,
    completed: false,
    ending: null,
    defeated: false,
    muted: localStorage.getItem('limbo_sim_mute') === '1',
    health: 100,
    sanity: 100,
    maskWorn: false,
    maskExposure: 0,
    injuries: [],
    memories: [],
    gutterPattern: createGutterPattern(),
    campaignRunId: null,
  };
}

export function loadState(saveKey = SAVE_KEY, initialLocation: LocationId = 'gate'): GameState {
  try {
    const raw = localStorage.getItem(saveKey);
    if (!raw) return defaultState(initialLocation);
    const p = JSON.parse(raw) as Partial<GameState>;
    const defaults = defaultState(initialLocation);
    const validGutterPattern = Array.isArray(p.gutterPattern) &&
      p.gutterPattern.length >= 4 && p.gutterPattern.length <= 5 &&
      p.gutterPattern.every(x => x === 'short' || x === 'long');
    const state: GameState = {
      ...defaults,
      ...p,
      inventory: Array.isArray(p.inventory) ? p.inventory : [],
      droppedItems: Array.isArray(p.droppedItems) ? p.droppedItems.filter((x): x is DroppedItem => !!x && typeof x.id === 'string' && typeof x.location === 'string' && typeof x.x === 'number' && typeof x.y === 'number') : [],
      flags: p.flags || {},
      visited: p.visited?.length ? p.visited : [initialLocation],
      selected: p.selected ?? null,
      ending: p.ending === 'clear' || p.ending === 'bind' || p.ending === 'break' ? p.ending : null,
      defeated: p.defeated === true,
      health: typeof p.health === 'number' ? Math.max(0, Math.min(100, p.health)) : 100,
      sanity: typeof p.sanity === 'number' ? Math.max(0, Math.min(100, p.sanity)) : 100,
      maskWorn: p.maskWorn === true,
      maskExposure: typeof p.maskExposure === 'number' ? Math.max(0, p.maskExposure) : 0,
      injuries: Array.isArray(p.injuries) ? p.injuries.filter((x): x is string => typeof x === 'string') : [],
      memories: Array.isArray(p.memories) ? p.memories.filter((x): x is string => typeof x === 'string').slice(-80) : [],
      muted: typeof p.muted === 'boolean' ? p.muted : localStorage.getItem('limbo_sim_mute') === '1',
      gutterPattern: validGutterPattern ? p.gutterPattern! : defaults.gutterPattern,
      campaignRunId: typeof p.campaignRunId === 'string' && p.campaignRunId ? p.campaignRunId : null,
    };
    try { localStorage.setItem('limbo_gutter_last_pattern', state.gutterPattern.join(',')); } catch { /* storage may be unavailable */ }
    return state;
  } catch {
    return defaultState(initialLocation);
  }
}

export function saveState(s: GameState, saveKey = SAVE_KEY): void {
  try {
    localStorage.setItem(saveKey, JSON.stringify({
      location: s.location,
      inventory: s.inventory,
      droppedItems: s.droppedItems,
      flags: s.flags,
      visited: s.visited,
      selected: s.selected,
      completed: s.completed,
      ending: s.ending,
      defeated: s.defeated,
      muted: s.muted,
      health: s.health,
      sanity: s.sanity,
      maskWorn: s.maskWorn,
      maskExposure: s.maskExposure,
      injuries: s.injuries,
      memories: s.memories,
      gutterPattern: s.gutterPattern,
      campaignRunId: s.campaignRunId,
    }));
  } catch { /* */ }
}

export function setMuted(s: GameState, v: boolean): void {
  s.muted = v;
  localStorage.setItem('limbo_sim_mute', v ? '1' : '0');
}

export function markSceneDone(): void {
  try {
    const KEY = 'limbo_scene_progress';
    const cur = parseInt(localStorage.getItem(KEY) || '0', 10);
    if (cur < 1) localStorage.setItem(KEY, '1');
    localStorage.setItem(`${KEY}_done_1`, '1');
  } catch { /* */ }
}

export function resetSim(saveKey = SAVE_KEY, initialLocation: LocationId = 'gate'): GameState {
  localStorage.removeItem(saveKey);
  return defaultState(initialLocation);
}
