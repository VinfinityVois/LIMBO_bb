import { ImmersionScene } from './ImmersionScene';

/**
 * Shanghai is not a second, reduced simulation implementation.
 * It is a sector profile running on the exact same LIMBO immersion engine as Ryokan:
 * HUD, inventory, inspection, crafting, health/sanity, threats, combat, audio,
 * world navigation, persistence, reports and responsive controls all come from
 * ImmersionScene + the Shanghai sector data pack.
 */
export class ShanghaiScene extends ImmersionScene {
  constructor() {
    super('shanghai');
    document.body.classList.add('shanghai-sector');
  }
}
