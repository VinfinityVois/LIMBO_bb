import type { LocationId } from '../../state/GameState';
import type { HotspotDef } from '../ryokan/hotspots';

export const HOTSPOTS: HotspotDef[] = [
  {
    id:'qp_waterline',location:'qp_lake',x:55,y:62,w:13,h:15,label:'Поверхность озера',
    examine:'Вода неподвижна, хотя ветер трогает камыш. Под поверхностью виден силуэт, которого нет на карте.',
    item:'qp_water_sample',takenFlag:'qp_took_water_sample',
  },
  {
    id:'qp_lake_marker',location:'qp_lake',x:27,y:36,w:9,h:14,label:'Стертая отметка',
    examine:'На камне сохранился знак, похожий на половину часов. Вода постепенно стирает его.',
    art:'/assets/game/items/letter.png',clueFlag:'qp_clue_lake_marker',
    clueText:'Силуэт появляется только тогда, когда часы башни показывают 00:00. На воде нет отражения.',
  },
  {
    id:'qp_tombstone',location:'qp_grave',x:42,y:47,w:13,h:18,label:'Плита у воды',
    examine:'На плите вырезан чужой глиф. Камень холоднее окружающего тумана. Отпечаток можно перенести на бумагу.',
    item:'qp_tomb_glyph',takenFlag:'qp_took_tomb_glyph',
  },
  {
    id:'qp_grave_note',location:'qp_grave',x:72,y:31,w:8,h:13,label:'Записка смотрителя',
    examine:'Мокрая записка прижата к основанию креста.',
    art:'/assets/game/items/letter.png',clueFlag:'qp_clue_grave_note',
    clueText:'«Не считай могилы. Одна из них открывается только в тот час, которого больше нет».',
  },
  {
    id:'qp_patient_register',location:'qp_sanatorium',x:30,y:46,w:12,h:17,label:'Регистратура',
    examine:'В журнале пациенты записаны по времени поступления. У одной строки дата заканчивается на 00:00.',
    item:'qp_patient_tag',takenFlag:'qp_took_patient_tag',
  },
  {
    id:'qp_sanatorium_file',location:'qp_sanatorium',x:72,y:36,w:9,h:14,label:'Дело без имени',
    examine:'Имя на обложке стёрто. Внутри — схема башни и отметка на нижнем уровне корпуса.',
    art:'/assets/game/items/letter.png',clueFlag:'qp_clue_patient_file',
    clueText:'«Пациент покинул палату до поступления. Время на часах не менялось: 00:00».',
  },
  {
    id:'qp_clock_face',location:'qp_tower',x:48,y:36,w:15,h:20,label:'Механизм часов',
    examine:'Стрелки намертво застыли на полуночи. Внутри механизма не хватает зубчатого колеса.',
    item:'qp_clock_gear',takenFlag:'qp_took_clock_gear',
  },
  {
    id:'qp_tower_inscription',location:'qp_tower',x:22,y:66,w:9,h:12,label:'Надпись на башне',
    examine:'Под циферблатом выцарапаны слова: «Когда вода станет зеркалом, не смотри вниз».',
    art:'/assets/game/items/letter.png',clueFlag:'qp_clue_tower_inscription',
    clueText:'Часы остановились не из-за поломки. Они удерживают момент, который повторяется.',
  },
  {
    id:'qp_village_lantern',location:'qp_village',x:68,y:48,w:11,h:17,label:'Фонарь у дома',
    examine:'Внутри фонаря горит холодное пламя. Свет не отбрасывает тени, но проявляет следы на земле.',
    item:'qp_lantern_vial',takenFlag:'qp_took_lantern_vial',
  },
  {
    id:'qp_village_well',location:'qp_village',x:27,y:61,w:10,h:14,label:'Колодец',
    examine:'На каменном ободе семь царапин. Последняя уходит под землю, будто кто-то тянулся наружу.',
    art:'/assets/game/items/letter.png',clueFlag:'qp_clue_village_well',
    clueText:'«В посёлке никто не говорит. Но в каждом доме кто-то отвечает на вопрос, который ещё не задан».',
  },
  {
    id:'qp_patient_bed',location:'qp_hall',x:51,y:53,w:13,h:17,label:'Пустая койка',
    examine:'Бирка на кровати совпадает с регистрационной меткой. Под матрасом сохранилась история последней ночи.',
    item:'qp_medical_record',takenFlag:'qp_took_medical_record',
  },
  {
    id:'qp_hall_mirror',location:'qp_hall',x:74,y:30,w:9,h:13,label:'Зеркало палаты',
    examine:'В зеркале кровать занята. На настоящей койке никого нет.',
    art:'/assets/game/items/letter.png',clueFlag:'qp_clue_hall_mirror',
    clueText:'В отражении пациент лежит с открытыми глазами. На стекле изнутри выведено: «Не буди его».',
  },
  {
    id:'qp_crypt_rubbing',location:'qp_crypt',x:38,y:56,w:12,h:18,label:'Надгробная ниша',
    examine:'На внутренней стороне ниши отпечатан знак, совпадающий с глифом на плите у воды.',
    item:'qp_crypt_rubbing',takenFlag:'qp_took_crypt_rubbing',
  },
  {
    id:'qp_crypt_archive',location:'qp_crypt',x:70,y:42,w:13,h:19,label:'Архивный саркофаг',
    examine:'Саркофаг принимает два связанных объекта: ключ полуночи и сосуд памяти. Только вместе они закрывают испорченный эксперимент QP-BRK.',
    complete:true,useWith:['qp_midnight_key','qp_memory_vial'],useFlag:'qp_archive_uploaded',
    useSuccess:'Оба объекта приняты. Цефей синхронизировал архив QP-BRK.',
  },
];

export function hotspotsFor(location: LocationId): HotspotDef[] {
  return HOTSPOTS.filter(hotspot => hotspot.location === location);
}
