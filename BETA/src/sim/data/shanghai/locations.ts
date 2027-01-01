import type { LocationId } from '../../state/GameState';
import type { LocationDef } from '../ryokan/locations';

export const LOCATIONS: Record<Extract<LocationId, 'sh_ruins'|'sh_garden'|'sh_fault'|'sh_metro'|'sh_channel'>, LocationDef> = {
  sh_ruins: {
    id: 'sh_ruins', title: 'ЗАТОПЛЕННЫЙ КВАРТАЛ', subtitle: 'SH-CL8 · НИЖНИЙ ГОРОД',
    image: '/img/gorod/b0.jpg', ambient: 'rain', filter: 'saturate(.82) contrast(1.08) brightness(.88)',
    exits: [{ to: 'sh_garden', label: 'Зелёный купол →', x: 78, y: 70 }],
  },
  sh_garden: {
    id: 'sh_garden', title: 'ЗЕЛЁНЫЙ КУПОЛ', subtitle: 'SH-CL8 · БИОСФЕРА',
    image: '/img/gorod/b1.png', ambient: 'rain_soft', filter: 'saturate(.9) contrast(1.06) brightness(.92)',
    exits: [
      { to: 'sh_ruins', label: '← Затопленный квартал', x: 12, y: 68 },
      { to: 'sh_fault', label: 'Разлом магистрали →', x: 82, y: 55 },
    ],
  },
  sh_fault: {
    id: 'sh_fault', title: 'РАЗЛОМ МАГИСТРАЛИ', subtitle: 'SH-CL8 · НУЛЕВАЯ УЛИЦА',
    image: '/img/gorod/b2.png', ambient: 'rain', filter: 'saturate(.95) contrast(1.1) brightness(.88)',
    exits: [
      { to: 'sh_garden', label: '← Зелёный купол', x: 14, y: 62 },
      { to: 'sh_metro', label: 'Линия 08 →', x: 80, y: 48 },
    ],
  },
  sh_metro: {
    id: 'sh_metro', title: 'ЗАТЕРЯННАЯ ЛИНИЯ 08', subtitle: 'SH-CL8 · МЕТРО',
    image: '/img/gorod/b3.png', ambient: 'interior', filter: 'saturate(.78) contrast(1.1) brightness(.84)',
    exits: [
      { to: 'sh_fault', label: '← Разлом магистрали', x: 15, y: 58 },
      { to: 'sh_channel', label: 'Канал сигнала →', x: 78, y: 50 },
    ],
  },
  sh_channel: {
    id: 'sh_channel', title: 'КАНАЛ СИГНАЛА', subtitle: 'SH-CL8 · ВЕРХНИЙ УРОВЕНЬ',
    image: '/img/gorod/b4.png', ambient: 'rain', filter: 'saturate(1.02) contrast(1.1) brightness(.86)',
    exits: [{ to: 'sh_metro', label: '← Линия 08', x: 18, y: 58 }],
  },
};

export const LOCATION_ORDER: LocationId[] = ['sh_ruins','sh_garden','sh_fault','sh_metro','sh_channel'];
