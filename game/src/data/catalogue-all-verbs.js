import { VERBS_FIRE } from './verbs-fire.js';
import { VERBS_HELP } from './verbs-help.js';
import { VERBS_MOVE } from './verbs-move.js';
import { VERBS_MIND } from './verbs-mind.js';
import { VERBS_BUILD } from './verbs-build.js';
import { VERBS_STORY } from './verbs-story.js';
export const VERBS = [...VERBS_FIRE, ...VERBS_HELP, ...VERBS_MOVE, ...VERBS_MIND, ...VERBS_BUILD, ...VERBS_STORY];
export const verbByName = (name) => VERBS.find((v) => v.verb === name);
