// Vietnamese dictionary (English source text → Vietnamese), merged from per-area files.
// Data first, UI last: on a shared key the hand-written UI wording wins.
import boards1 from './vi-boards-1.js';
import boards2 from './vi-boards-2.js';
import boards3 from './vi-boards-3.js';
import missions from './vi-missions-modules.js';
import page from './vi-page.js';
import app from './vi-app.js';
import lab from './vi-lab.js';
import assembly from './vi-assembly.js';

export default { ...boards1, ...boards2, ...boards3, ...missions, ...page, ...app, ...lab, ...assembly };
