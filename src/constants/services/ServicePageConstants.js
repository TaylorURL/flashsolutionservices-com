/**
 * How each service is set out, so no two pages in a row look the same.
 *
 * `bandLayouts` is for the page that lists them all: `side` is where the scene stands, `wide` lets it take most of
 * the band, and `ground` is the floor under the words.
 */
export const bandLayouts = {
  walls: { side: 'right', ground: 'wood' },
  doors: { side: 'left', ground: 'wood' },
  mounting: { side: 'left', wide: true, ground: 'wood' },
  cabinets: { side: 'right', ground: 'tile' },
  caulk: { side: 'left', ground: 'tile' },
  assembly: { side: 'right', wide: true, ground: 'wood' },
  gutters: { side: 'left', ground: 'grass' },
  fences: { side: 'left', wide: true, ground: 'grass' },
};
