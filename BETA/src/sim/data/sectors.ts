import type { LocationId, ItemId } from '../state/GameState';
import type { ItemDef } from './ryokan/items';
import { LOCATIONS as RYOKAN_LOCATIONS, LOCATION_ORDER as RYOKAN_ORDER } from './ryokan/locations';
import { HOTSPOTS as RYOKAN_HOTSPOTS } from './ryokan/hotspots';
import { ITEMS as RYOKAN_ITEMS, RECIPES as RYOKAN_RECIPES } from './ryokan/items';
import { LOCATIONS as SHANGHAI_LOCATIONS, LOCATION_ORDER as SHANGHAI_ORDER } from './shanghai/locations';
import { HOTSPOTS as SHANGHAI_HOTSPOTS } from './shanghai/hotspots';
import { ITEMS as SHANGHAI_ITEMS, RECIPES as SHANGHAI_RECIPES } from './shanghai/items';
import { LOCATIONS as QUIET_LOCATIONS, LOCATION_ORDER as QUIET_ORDER } from './quiet/locations';
import { HOTSPOTS as QUIET_HOTSPOTS } from './quiet/hotspots';
import { ITEMS as QUIET_ITEMS, RECIPES as QUIET_RECIPES } from './quiet/items';

export const LOCATIONS = { ...RYOKAN_LOCATIONS, ...SHANGHAI_LOCATIONS, ...QUIET_LOCATIONS };
export const LOCATION_ORDER_BY_SECTOR: Record<'ryokan'|'shanghai'|'quiet', LocationId[]> = {
  ryokan: RYOKAN_ORDER,
  shanghai: SHANGHAI_ORDER,
  quiet: QUIET_ORDER,
};
export const ITEMS: Record<ItemId, ItemDef> = { ...RYOKAN_ITEMS, ...SHANGHAI_ITEMS, ...QUIET_ITEMS } as Record<ItemId, ItemDef>;
export const RECIPES = [...RYOKAN_RECIPES, ...SHANGHAI_RECIPES, ...QUIET_RECIPES];
export const HOTSPOTS = [...RYOKAN_HOTSPOTS, ...SHANGHAI_HOTSPOTS, ...QUIET_HOTSPOTS];

export function hotspotsFor(location: LocationId) {
  return HOTSPOTS.filter(hotspot => hotspot.location === location);
}

export function itemSvgMarkup(id: ItemId, size = 48): string {
  const item = ITEMS[id];
  if (!item) return '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">${item.svg}</svg>`;
}
