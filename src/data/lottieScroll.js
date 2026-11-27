// Minimal, valid Lottie JSON animation for a gentle golden scroll-indicator pulse
export const SCROLL_INDICATOR_LOTTIE = {
  v: '5.7.4',
  fr: 30,
  ip: 0,
  op: 60,
  w: 40,
  h: 64,
  nm: 'ScrollArrow',
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'Dot',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [100] },
            { t: 15, s: [100], e: [100] },
            { t: 45, s: [100], e: [0] },
            { t: 60, s: [0] },
          ],
        },
        p: {
          a: 1,
          k: [
            { t: 0, s: [20, 14, 0], e: [20, 42, 0] },
            { t: 45, s: [20, 42, 0], e: [20, 42, 0] },
            { t: 60, s: [20, 14, 0] },
          ],
        },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      ao: 0,
      shapes: [
        {
          ty: 'el',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [6, 6] },
          nm: 'Circle',
        },
        {
          ty: 'fl',
          c: { a: 0, k: [0.9059, 0.7137, 0.2902, 1] },
          o: { a: 0, k: 100 },
          nm: 'GoldFill',
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'Outline',
      sr: 1,
      ks: {
        o: { a: 0, k: 60 },
        p: { a: 0, k: [20, 28, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      ao: 0,
      shapes: [
        {
          ty: 'rc',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [22, 42] },
          r: { a: 0, k: 11 },
          nm: 'Capsule',
        },
        {
          ty: 'st',
          c: { a: 0, k: [0.9804, 0.9804, 0.9686, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 1.5 },
          nm: 'WhiteStroke',
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
    },
  ],
}
