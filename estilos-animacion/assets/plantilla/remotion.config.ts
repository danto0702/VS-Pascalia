import {Config} from '@remotion/cli/config';
import {existsSync} from 'node:fs';

Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setOverwriteOutput(true);
Config.setConcurrency('100%');
// 3D sin tarjeta gráfica (nube): swangle. Con GPU, REMOTION_GL=angle es mucho más rápido.
Config.setChromiumOpenGlRenderer((process.env.REMOTION_GL ?? 'swangle') as 'swangle' | 'angle');

// En la nube de Claude Code ya hay un Chromium; en otros equipos Remotion descarga el suyo.
const local = process.env.REMOTION_BROWSER ?? '/opt/pw-browsers/chromium_headless_shell';
if (existsSync(local)) {
  Config.setBrowserExecutable(local);
}
