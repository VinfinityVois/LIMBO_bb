import type { LocationId } from '../../state/GameState';
import type { LocationDef } from '../ryokan/locations';

export const LOCATIONS: Record<Extract<LocationId,'qp_lake'|'qp_grave'|'qp_sanatorium'|'qp_tower'|'qp_village'|'qp_hall'|'qp_crypt'>,LocationDef> = {
  qp_lake: {
    id:'qp_lake', title:'ОЗЕРО У СТАРОЙ КАРТЫ', subtitle:'QP-BRK · ВОДНАЯ ЛИНИЯ',
    image:'/img/tixiy/t0.jpg', ambient:'rain', filter:'saturate(.72) contrast(1.12) brightness(.78)',
    exits:[{to:'qp_grave',label:'Кладбище →',x:77,y:67},{to:'qp_sanatorium',label:'Санаторий →',x:22,y:62}],
  },
  qp_grave: {
    id:'qp_grave', title:'КЛАДБИЩЕ У ВОДЫ', subtitle:'QP-BRK · ПАМЯТНЫЕ ПЛИТЫ',
    image:'/img/tixiy/t1.png', ambient:'rain', filter:'saturate(.68) contrast(1.12) brightness(.8)',
    exits:[{to:'qp_lake',label:'← Озеро',x:16,y:70},{to:'qp_sanatorium',label:'Санаторий →',x:78,y:60}],
  },
  qp_sanatorium: {
    id:'qp_sanatorium', title:'САНАТОРИЙ НА СКАЛЕ', subtitle:'QP-BRK · КОРПУС',
    image:'/img/tixiy/t2.png', ambient:'interior', filter:'saturate(.74) contrast(1.12) brightness(.82)',
    exits:[{to:'qp_grave',label:'← Кладбище',x:14,y:68},{to:'qp_tower',label:'Башня →',x:82,y:54},{to:'qp_hall',label:'Палаты →',x:56,y:82}],
  },
  qp_tower: {
    id:'qp_tower', title:'БАШНЯ ЗАСТЫВШИХ ЧАСОВ', subtitle:'QP-BRK · ЦИФЕРБЛАТ 00:00',
    image:'/img/tixiy/t3.png', ambient:'wind', filter:'saturate(.78) contrast(1.1) brightness(.84)',
    exits:[{to:'qp_sanatorium',label:'← Санаторий',x:16,y:69},{to:'qp_village',label:'Посёлок →',x:82,y:61}],
  },
  qp_village: {
    id:'qp_village', title:'ПОСЁЛОК БЕЗ ГОЛОСОВ', subtitle:'QP-BRK · СОЛОМЕННЫЕ КРЫШИ',
    image:'/img/tixiy/t4.png', ambient:'wind', filter:'saturate(.82) contrast(1.1) brightness(.84)',
    exits:[{to:'qp_tower',label:'← Башня',x:16,y:65},{to:'qp_lake',label:'Озеро →',x:82,y:68},{to:'qp_crypt',label:'Склепы →',x:56,y:85}],
  },
  qp_hall: {
    id:'qp_hall', title:'ПУСТАЯ ПАЛАТА', subtitle:'QP-BRK · ВНУТРЕННИЙ КОРПУС',
    image:'/img/tixiy/t5.png', ambient:'interior', filter:'saturate(.62) contrast(1.15) brightness(.78)',
    exits:[{to:'qp_sanatorium',label:'← Корпус санатория',x:18,y:75},{to:'qp_crypt',label:'Склепы →',x:80,y:70}],
  },
  qp_crypt: {
    id:'qp_crypt', title:'ТЕРРАСЫ И СКЛЕПЫ', subtitle:'QP-BRK · НИЖНИЕ УРОВНИ',
    image:'/img/tixiy/t6.png', ambient:'wind', filter:'saturate(.62) contrast(1.16) brightness(.74)',
    exits:[{to:'qp_village',label:'← Посёлок',x:16,y:66},{to:'qp_hall',label:'Палаты →',x:80,y:68}],
  },
};

export const LOCATION_ORDER: LocationId[] = ['qp_lake','qp_grave','qp_sanatorium','qp_tower','qp_village','qp_hall','qp_crypt'];
