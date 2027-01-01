import { ImmersionScene } from './scenes/ImmersionScene';
import { ShanghaiScene } from './scenes/ShanghaiScene';
import { QuietScene } from './scenes/QuietScene';
import { resetSim } from './state/GameState';

function boot() {
  const root = document.getElementById('simStage');
  if (!root) {
    console.error('[SIM] #simStage not found');
    return;
  }
  const params = new URLSearchParams(window.location.search);
  const sceneId = params.get('scene')?.toLowerCase();
  // Replaying a completed node starts a fresh sector run without touching campaign medals or other saves.
  if (params.get('replay') === '1') {
    const replayProfiles = {
      ryokan: { saveKey: 'limbo_sim_ryokan_v1', initialLocation: 'gate' as const },
      shanghai: { saveKey: 'limbo_sim_shanghai_full_v1', initialLocation: 'sh_ruins' as const },
      quiet: { saveKey: 'limbo_sim_quiet_v1', initialLocation: 'qp_lake' as const },
    };
    const profile = replayProfiles[sceneId as keyof typeof replayProfiles];
    if (profile) resetSim(profile.saveKey, profile.initialLocation);
  }
  const scene = sceneId === 'shanghai' ? new ShanghaiScene() : sceneId === 'quiet' ? new QuietScene() : new ImmersionScene();
  void scene.start().catch((e) => {
    console.error('[SIM]', e);
    const err = document.getElementById('stageError');
    if (err) {
      err.hidden = false;
      err.textContent = 'Ошибка: ' + String(e);
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
