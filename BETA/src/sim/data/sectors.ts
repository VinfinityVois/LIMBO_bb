import type { LocationId, ItemId } from '../state/GameState';
import { LOCATIONS as RYOKAN_LOCATIONS, LOCATION_ORDER as RYOKAN_ORDER } from './ryokan/locations';
import { HOTSPOTS as RYOKAN_HOTSPOTS } from './ryokan/hotspots';
import { ITEMS as RYOKAN_ITEMS, RECIPES as RYOKAN_RECIPES } from './ryokan/items';
import { LOCATIONS as SHANGHAI_LOCATIONS, LOCATION_ORDER as SHANGHAI_ORDER } from './shanghai/locations';
import { HOTSPOTS as SHANGHAI_HOTSPOTS } from './shanghai/hotspots';
import { ITEMS as SHANGHAI_ITEMS, RECIPES as SHANGHAI_RECIPES } from './shanghai/items';

export const LOCATIONS = { ...RYOKAN_LOCATIONS, ...SHANGHAI_LOCATIONS };
export const LOCATION_ORDER_BY_SECTOR: Record<'ryokan'|'shanghai', LocationId[]> = {
  ryokan: RYOKAN_ORDER,
  shanghai: SHANGHAI_ORDER,
};
export const ITEMS = { ...RYOKAN_ITEMS, ...SHANGHAI_ITEMS } as Record<ItemId, (typeof RYOKAN_ITEMS)[keyof typeof RYOKAN_ITEMS] | (typeof SHANGHAI_ITEMS)[keyof typeof SHANGHAI_ITEMS]>;
export const RECIPES = [...RYOKAN_RECIPES, ...SHANGHAI_RECIPES];
export const HOTSPOTS = [...RYOKAN_HOTSPOTS, ...SHANGHAI_HOTSPOTS];

export function hotspotsFor(location: LocationId) {
  return HOTSPOTS.filter(hotspot => hotspot.location === location);
}

export function itemSvgMarkup(id: ItemId, size = 48): string {
  const item = ITEMS[id];
  if (!item) return '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">${item.svg}</svg>`;
}
