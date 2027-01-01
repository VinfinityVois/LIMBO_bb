(()=>{'use strict';
const KEY='limbo_chapter_done_';
const ARCHIVE_KEY='limbo_campaign_archive_v1';
function renderCampaignArchive(){
 const panel=document.getElementById('campaignArchiveInline');
 if(!panel)return;
 try{
  const archive=JSON.parse(localStorage.getItem(ARCHIVE_KEY)||'null');
  if(!archive||archive.version!==1||!Number(archive.scoreCount)){
   panel.hidden=true;
   panel.replaceChildren();
   return;
  }
  const passTier=Math.max(1,Math.min(3,Number(archive.passTier)||1));
  const cardTier=Math.max(1,Math.min(6,Number(archive.bestCardTier)||1));
  const completed=Array.isArray(archive.completedSectors)?archive.completedSectors.length:0;
  panel.hidden=false;
  panel.innerHTML=
   '<div class="archive-art"><img src="/assets/game/items/b'+passTier+'.png" alt="Накопительный пропуск"><small>ПРОПУСК '+passTier+'/3</small></div>'+
   '<div class="archive-art"><img src="/assets/game/items/card'+cardTier+'.png" alt="Карточка персонажа"><small>КАРТОЧКА '+cardTier+'/6</small></div>'+
   '<div class="archive-data"><b>АРХИВ ЦЕФЕЯ</b><strong>'+completed+' СЕКТОР(А) · '+Number(archive.averageScore||0)+'/100</strong><span>Найдено '+Number(archive.totalCollected||0)+' · применено '+Number(archive.totalUsed||0)+' · подсказок '+Number(archive.totalClues||0)+' · следов '+Number(archive.totalSecrets||0)+'</span></div>';
 }catch(error){
  panel.hidden=true;
 }
}
function completeChapter(index){
 const n=Number(index);
 if(!Number.isInteger(n)||n<0||n>9)return false;
 try{localStorage.setItem(KEY+n,'1');window.dispatchEvent(new CustomEvent('limbo:chapter-complete',{detail:{chapter:n}}));return true;}catch(e){return false;}
}
window.LIMBO_CHAPTER_COMPLETE=completeChapter;
function syncScenes(){
 for(let id=1;id<=3;id++){
  let done=false;
  try{done=localStorage.getItem('limbo_scene_progress_done_'+id)==='1'||Number(localStorage.getItem('limbo_scene_progress')||0)>=id;}catch(e){}
  if(done)completeChapter(id);
 }
 renderCampaignArchive();
}
syncScenes();
window.addEventListener('limbo:progress',syncScenes);
window.addEventListener('storage',e=>{
 if(!e.key||e.key.indexOf('limbo_scene_progress')===0)syncScenes();
 if(!e.key||e.key===ARCHIVE_KEY)renderCampaignArchive();
});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)renderCampaignArchive();});
})();