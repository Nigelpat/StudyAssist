import {readFileSync,writeFileSync} from 'node:fs';
const read = name => readFileSync(new URL('../'+name,import.meta.url),'utf8');
const css=read('src/styles.css');
const engine=read('src/engine.js').replace(/^export /gm,'');
const app=read('src/app.js').replace(/^import .*\n/,'');
const html=read('index.html').replace('<link rel="stylesheet" href="src/styles.css">',()=>`<style>${css}</style>`).replace('<script type="module" src="src/app.js"></script>',()=>`<script>\n${engine}\n${app}\n</script>`);
writeFileSync(new URL('../StudyAssist.html',import.meta.url),html);
