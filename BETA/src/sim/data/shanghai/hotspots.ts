import type { LocationId, ItemId } from '../../state/GameState';
import type { HotspotDef } from '../ryokan/hotspots';

export const HOTSPOTS: HotspotDef[] = [
  {
    id: 'sh_archive_crate', location: 'sh_ruins', x: 28, y: 58, w: 12, h: 17,
    label: 'Архивный контейнер',
    examine: 'Под слоем бетона сохранился аварийный контейнер. Внутри — фрагмент памяти с последними пакетами до обрушения квартала.',
    item: 'sh_memory_shard', takenFlag: 'sh_took_memory_shard',
  },
  {
    id: 'sh_dead_terminal', location: 'sh_ruins', x: 66, y: 36, w: 9, h: 14,
    label: 'Погасший терминал',
    examine: 'Экран не включается, но в корпусе сохранилась сервисная заметка.',
    art: '/assets/game/items/letter.png', clueFlag: 'sh_clue_dead_terminal',
    clueText: 'Сигнал не исчез. Он ушёл ниже уровня улиц. Ищи биометрический ключ в зелёном куполе.',
  },
  {
    id: 'sh_root_node', location: 'sh_garden', x: 51, y: 49, w: 12, h: 16,
    label: 'Корневой узел',
    examine: 'Корни проросли сквозь серверную стойку. Между волокнами мигает органический идентификатор — отпечаток биосферы.',
    item: 'sh_root_sample', takenFlag: 'sh_took_root_sample',
  },
  {
    id: 'sh_greenhouse_note', location: 'sh_garden', x: 24, y: 75, w: 8, h: 12,
    label: 'Запись смотрителя',
    examine: 'Пластиковая карточка приросла к мху. Последняя запись сделана уже после эвакуации.',
    art: '/assets/game/items/letter.png', clueFlag: 'sh_clue_greenhouse',
    clueText: 'Кластер отвечает на биометрический отпечаток. Не подключай к нему повреждённый ключ, пока не стабилизируешь пакет сигнала.',
  },
  {
    id: 'sh_signal_core', location: 'sh_fault', x: 55, y: 48, w: 15, h: 18,
    label: 'Эпицентр разлома',
    examine: 'В воздухе зависла часть дорожного полотна. Внутри неё пульсирует обрывок телеметрии, удерживаемый нестабильным полем.',
    item: 'sh_signal_fragment', takenFlag: 'sh_took_signal_fragment',
  },
  {
    id: 'sh_transit_console', location: 'sh_metro', x: 43, y: 55, w: 12, h: 16,
    label: 'Терминал линии 08',
    examine: 'Служебная панель аварийного поезда просит ключ маршрута. В слоте застрял транспортный ключ.',
    item: 'sh_transit_key', takenFlag: 'sh_took_transit_key',
  },
  {
    id: 'sh_carriage_log', location: 'sh_metro', x: 72, y: 30, w: 8, h: 12,
    label: 'Чёрный ящик',
    examine: 'В памяти вагона осталась одна аудиозапись. Голос повторяет номер платформы, но каждый раз называет другой.',
    art: '/assets/game/items/letter.png', clueFlag: 'sh_clue_carriage',
    clueText: 'Маршрутный ключ и сигнал можно связать в один токен доступа. Последняя запись находится над линией метро.',
  },
  {
    id: 'sh_witness_camera', location: 'sh_channel', x: 72, y: 35, w: 11, h: 15,
    label: 'Камера перехода',
    examine: 'Камера смотрит не на мост, а прямо в темноту между зданиями. В буфере сохранилась запись последнего свидетеля.',
    item: 'sh_witness_record', takenFlag: 'sh_took_witness_record',
  },
  {
    id: 'sh_signal_archive', location: 'sh_channel', x: 50, y: 55, w: 16, h: 20,
    label: 'Архивный шлюз Цефея',
    examine: 'Центральный шлюз SH-CL8. Он принимает собранные данные и открывает канал передачи только после восстановления двух архивных пакетов.',
    complete: true, useWith: ['sh_access_token','sh_archive_core'],
    useFlag: 'sh_archive_uploaded',
    useSuccess: 'Оба пакета приняты. Цефей синхронизировал все пять локаций кластера 08.',
  },
];

export function hotspotsFor(loc: LocationId): HotspotDef[] {
  return HOTSPOTS.filter(h => h.location === loc);
}
