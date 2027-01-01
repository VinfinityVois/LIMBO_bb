import type { ItemId } from '../../state/GameState';
import type { ItemDef } from '../ryokan/items';

export const ITEMS: Record<Extract<ItemId,'sh_memory_shard'|'sh_root_sample'|'sh_signal_fragment'|'sh_transit_key'|'sh_witness_record'|'sh_access_token'|'sh_archive_core'>, ItemDef> = {
  sh_memory_shard: {
    id:'sh_memory_shard', name:'Осколок памяти', short:'ПАМЯТЬ',
    examine:'Кристаллизованный пакет аварийного архива. Внутри — фрагменты маршрутов эвакуации и идентификатор субъекта D-63.',
    color:'#9ad7e7',
    svg:`<path d="M32 6 L53 22 L44 55 L18 50 L10 23 Z" fill="#70c7dd" fill-opacity=".18" stroke="#a8eff8" stroke-width="2"/><path d="M18 22 L44 42 M32 8 L30 50 M50 23 L14 43" stroke="#c8faff" stroke-width="1.5"/><circle cx="32" cy="31" r="5" fill="#42d9eb"/>`,
  },
  sh_root_sample: {
    id:'sh_root_sample', name:'Корневой отпечаток', short:'БИОКОД',
    examine:'Биометрический ключ биосферы. Корневая сеть запомнила структуру ладони и теперь реагирует на пульс.',
    color:'#8bc27a',
    svg:`<path d="M32 55 Q25 35 13 17 Q30 17 32 41 Q35 14 52 13 Q51 34 34 49" fill="#568e5b" stroke="#a6d88c" stroke-width="2"/><path d="M32 55 L32 10 M31 36 L20 27 M33 29 L44 21" stroke="#c9f0ad" stroke-width="2"/>`,
  },
  sh_signal_fragment: {
    id:'sh_signal_fragment', name:'Фрагмент сигнала', short:'СИГНАЛ',
    examine:'Сжатый пакет телеметрии из эпицентра разлома. Поток повреждён, но содержит подпись кластера SH-CL8.',
    color:'#4adbed',
    svg:`<path d="M6 32 H15 L22 16 L30 48 L38 9 L45 40 L51 25 H58" fill="none" stroke="#50e5f3" stroke-width="3"/><circle cx="38" cy="9" r="4" fill="#d2fbff"/><path d="M8 53 H56" stroke="#237f92" stroke-width="2"/>`,
  },
  sh_transit_key: {
    id:'sh_transit_key', name:'Транспортный ключ SH-08', short:'КЛЮЧ 08',
    examine:'Сервисный ключ аварийной линии метро. Его кодировка совпадает с повреждённым фрагментом сигнала.',
    color:'#d5b274',
    svg:`<circle cx="18" cy="29" r="10" fill="none" stroke="#d5b274" stroke-width="3"/><circle cx="18" cy="29" r="4" fill="none" stroke="#f1d9a8" stroke-width="2"/><path d="M28 29 H55 V23 H48 V35 H41 V29" fill="none" stroke="#d5b274" stroke-width="3"/>`,
  },
  sh_witness_record: {
    id:'sh_witness_record', name:'Запись свидетеля', short:'ЗАПИСЬ',
    examine:'Последний кадр наблюдения. На записи человек стоит за стеклом, хотя камера установлена снаружи. Время кадра опережает системные часы.',
    color:'#bf9bdf',
    svg:`<rect x="11" y="10" width="42" height="44" rx="3" fill="none" stroke="#bf9bdf" stroke-width="2"/><path d="M17 19 H47 M17 27 H39 M17 45 H47" stroke="#bf9bdf" stroke-width="2"/><circle cx="32" cy="36" r="5" fill="#a16cc8"/>`,
  },
  sh_access_token: {
    id:'sh_access_token', name:'Токен доступа SH-CL8', short:'ТОКЕН',
    examine:'Транспортный ключ синхронизирован с телеметрией разлома. Теперь он может открыть центральный архивный шлюз.',
    color:'#58e4ed',
    svg:`<path d="M32 5 L54 19 V45 L32 59 L10 45 V19 Z" fill="#31bfd1" fill-opacity=".16" stroke="#5feaf3" stroke-width="2"/><path d="M21 32 H43 M32 21 V43" stroke="#c5fbff" stroke-width="2.5"/><circle cx="32" cy="32" r="12" fill="none" stroke="#5feaf3" stroke-width="1.5"/>`,
  },
  sh_archive_core: {
    id:'sh_archive_core', name:'Сводный архив', short:'АРХИВ',
    examine:'Память сектора объединена с биометрией биосферы. Пакет содержит пять координат и может быть передан Цефею.',
    color:'#8bd7c5',
    svg:`<rect x="10" y="10" width="44" height="44" rx="4" fill="#4aab9a" fill-opacity=".12" stroke="#8bd7c5" stroke-width="2"/><path d="M18 22 H46 M18 30 H42 M18 38 H46 M18 46 H35" stroke="#8bd7c5" stroke-width="2"/><circle cx="45" cy="46" r="4" fill="#8bd7c5"/>`,
  },
};

export const RECIPES = [
  { a:'sh_signal_fragment' as ItemId, b:'sh_transit_key' as ItemId, result:'sh_access_token' as ItemId,
    message:'Телеметрия синхронизирована с транспортным ключом. Получен токен доступа SH-CL8.' },
  { a:'sh_memory_shard' as ItemId, b:'sh_root_sample' as ItemId, result:'sh_archive_core' as ItemId,
    message:'Биометрический отпечаток восстановил повреждённый архив. Получен сводный пакет данных.' },
];

export function itemSvgMarkup(id: ItemId, size = 48): string {
  const item = ITEMS[id as keyof typeof ITEMS];
  if (!item) return '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">${item.svg}</svg>`;
}
