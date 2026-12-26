import {Circle, Txt, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, easeOutBack, waitFor} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const c = createRef<Circle>();
  const t = createRef<Txt>();
  view.add(<Circle ref={c} y={-180} size={0} fill={'#2F6BFF'} />);
  view.add(<Txt ref={t} y={-180} text={'Motion Canvas'} fontSize={56} fontWeight={800} fill={'#fff'} opacity={0} />);
  yield* all(c().size(420, 0.8, easeOutBack), t().opacity(1, 0.8));
  yield* c().fill('#E0325B', 0.6);
  yield* waitFor(0.6);
});
