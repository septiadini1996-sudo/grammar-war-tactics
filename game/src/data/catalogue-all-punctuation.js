import { PUNCTUATION_ONE } from './punctuation-one.js';
import { PUNCTUATION_TWO } from './punctuation-two.js';
import { PUNCTUATION_THREE } from './punctuation-three.js';
export const PUNCTUATION = [...PUNCTUATION_ONE, ...PUNCTUATION_TWO, ...PUNCTUATION_THREE];
export const punctuationByMark = (mark) => PUNCTUATION.find((p) => p.mark === mark) || PUNCTUATION[0];
