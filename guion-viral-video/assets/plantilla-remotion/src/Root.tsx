import React from 'react';
import {Composition, Still} from 'remotion';
import datos from './guion.json';
import {RecorteVertical} from './formato';
import {Miniatura} from './Miniatura';
import {Video} from './Video';
import type {Guion} from './tipos';

const g = datos as Guion;
const Horizontal = () => <Video g={g} />;
const Vertical = () => <RecorteVertical><Video g={g} /></RecorteVertical>;
const Revision = () => <Video g={g} guias />;
const Mini = () => <Miniatura g={g} />;
const Portada = () => <RecorteVertical><Miniatura g={g} /></RecorteVertical>;

export const Root: React.FC = () => {
  const t = {fps: g.fps, durationInFrames: Math.round(g.duracion_s * g.fps)};
  return (
    <>
      <Composition id="Horizontal" component={Horizontal} width={1920} height={1080} {...t} />
      <Composition id="Vertical" component={Vertical} width={1080} height={1920} {...t} />
      <Composition id="Revision" component={Revision} width={1920} height={1080} {...t} />
      <Still id="Miniatura" component={Mini} width={1920} height={1080} />
      <Still id="PortadaVertical" component={Portada} width={1080} height={1920} />
    </>
  );
};
