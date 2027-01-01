import { ImmersionScene } from './ImmersionScene';

/** Quiet Place uses the shared LIMBO engine and the QP-BRK sector data pack. */
export class QuietScene extends ImmersionScene {
  constructor() {
    super('quiet');
    document.body.classList.add('quiet-sector');
  }
}
