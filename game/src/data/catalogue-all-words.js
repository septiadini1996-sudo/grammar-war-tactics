import { WORDS_HEROES_ONE } from './words-heroes-one.js';
import { WORDS_HEROES_TWO } from './words-heroes-two.js';
import { WORDS_FOES_ONE } from './words-foes-one.js';
import { WORDS_FOES_TWO } from './words-foes-two.js';
import { WORDS_NATURE } from './words-nature.js';
import { WORDS_PEOPLE } from './words-people.js';
import { WORDS_TOOLS } from './words-tools.js';
import { WORDS_PLACES } from './words-places.js';
import { WORDS_ANIMALS } from './words-animals.js';
import { WORDS_SKY } from './words-sky.js';
import { WORDS_HOME } from './words-home.js';
import { WORDS_JOURNEY } from './words-journey.js';
export const WORDS = [
  ...WORDS_HEROES_ONE, ...WORDS_HEROES_TWO, ...WORDS_FOES_ONE, ...WORDS_FOES_TWO,
  ...WORDS_NATURE, ...WORDS_PEOPLE, ...WORDS_TOOLS, ...WORDS_PLACES,
  ...WORDS_ANIMALS, ...WORDS_SKY, ...WORDS_HOME, ...WORDS_JOURNEY,
];
export const wordByName = (name) => WORDS.find((w) => w.word === name);
