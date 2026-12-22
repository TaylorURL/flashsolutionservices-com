/**
 * How each service is set out, so no two pages, and no two sections in a row, look the same.
 *
 * `bandLayouts` is for the page that lists them all: `side` is where the scene stands and `ground` is the floor under
 * the words. A `wide` scene fills the band behind the words. `focus` is the side of the scene kept in view.
 *
 * `pageLayouts` is for the page of one service. `opening` puts the scene to the left or right of the name, or under
 * it. `order` is the order of the middle sections, each with its heading in `titles`.
 *
 * `paints` and `walls` are the color and the covering behind a section. `signsAs` places the picture and the notes,
 * `jobsAs` is what holds the jobs, and `jobsGround` is the floor under it where that is not `ground`. `desk` is the
 * table seen from above, `paper` what the visitor's notes are written on. `flip` puts the answers on the left.
 */
export const bandLayouts = {
  walls: { side: 'right', focus: 'start', ground: 'wood' },
  doors: { side: 'left', focus: 'center', ground: 'wood' },
  mounting: { side: 'left', focus: 'center', wide: true },
  cabinets: { side: 'right', focus: 'center', ground: 'tile' },
  caulk: { side: 'left', focus: 'center', ground: 'tile' },
  assembly: { side: 'right', focus: 'center', wide: true },
  gutters: { side: 'left', focus: 'start', ground: 'grass' },
  fences: { side: 'left', focus: 'center', wide: true },
};

export const pageLayouts = {
  walls: {
    opening: 'right',
    focus: 'start',
    order: ['signs', 'jobs', 'tell'],
    paints: { signs: 'butter', jobs: 'clay', questions: 'sage' },
    signsAs: 'left',
    jobsAs: 'chest',
    ground: 'wood',
    desk: 'slate',
    paper: 'pad',
    titles: {
      signs: 'Signs a wall needs work',
      jobs: 'What we do to walls',
      tell: 'Tell us about the wall',
    },
  },
  doors: {
    opening: 'left',
    focus: 'center',
    order: ['jobs', 'signs', 'tell'],
    paints: { signs: 'sky', jobs: 'mint', questions: 'clay' },
    signsAs: 'row',
    jobsAs: 'keys',
    ground: 'wood',
    desk: 'oak',
    paper: 'envelope',
    flip: true,
    titles: {
      signs: 'Signs a door is off',
      jobs: 'What we do with doors',
      tell: 'Tell us about the door',
    },
  },
  mounting: {
    opening: 'under',
    focus: 'center',
    order: ['tell', 'jobs', 'signs'],
    paints: { signs: 'sage', jobs: 'sky', questions: 'butter' },
    signsAs: 'big',
    jobsAs: 'pegboard',
    ground: 'wood',
    desk: 'slate',
    paper: 'plan',
    titles: {
      signs: 'Signs it should go up',
      jobs: 'What we put up',
      tell: 'Tell us what goes where',
    },
  },
  cabinets: {
    opening: 'right',
    focus: 'center',
    order: ['jobs', 'tell', 'signs'],
    paints: { signs: 'mint', jobs: 'clay', questions: 'sky' },
    signsAs: 'right',
    jobsAs: 'cupboards',
    ground: 'tile',
    desk: 'tile',
    paper: 'card',
    flip: true,
    titles: {
      signs: 'Signs a cabinet needs a hand',
      jobs: 'What we fix on cabinets',
      tell: 'Tell us about the cabinets',
    },
  },
  caulk: {
    opening: 'under',
    focus: 'center',
    order: ['signs', 'tell', 'jobs'],
    paints: { signs: 'butter', jobs: 'mint', questions: 'clay' },
    walls: { jobs: 'tile' },
    signsAs: 'big',
    jobsAs: 'tubes',
    ground: 'tile',
    desk: 'tile',
    paper: 'envelope',
    titles: {
      signs: 'Signs a seam has failed',
      jobs: 'What we seal',
      tell: 'Tell us about the seams',
    },
  },
  assembly: {
    opening: 'left',
    focus: 'center',
    order: ['signs', 'tell', 'jobs'],
    paints: { signs: 'mint', jobs: 'butter', questions: 'sage' },
    signsAs: 'row',
    jobsAs: 'carton',
    ground: 'wood',
    desk: 'slate',
    paper: 'lid',
    flip: true,
    titles: {
      signs: 'Signs to hand it over',
      jobs: 'What we put together',
      tell: 'Tell us what is in the box',
    },
  },
  gutters: {
    opening: 'under',
    focus: 'center',
    order: ['jobs', 'tell', 'signs'],
    paints: { signs: 'mint', jobs: 'butter', questions: 'sky' },
    walls: { signs: 'siding', jobs: 'siding' },
    signsAs: 'left',
    jobsAs: 'gutter',
    ground: 'grass',
    jobsGround: 'lawn',
    desk: 'slate',
    paper: 'pad',
    titles: {
      signs: 'Signs you can see from the ground',
      jobs: 'What we fix outside',
      tell: 'Tell us about the house',
    },
  },
  fences: {
    opening: 'right',
    focus: 'center',
    order: ['signs', 'tell', 'jobs'],
    paints: { opening: 'sky', signs: 'butter', jobs: 'sky', questions: 'clay' },
    walls: { signs: 'planks' },
    signsAs: 'right',
    jobsAs: 'pickets',
    ground: 'grass',
    jobsGround: 'lawn',
    desk: 'grass',
    paper: 'board',
    flip: true,
    titles: {
      signs: 'Signs a fence is giving up',
      jobs: 'What we do to fences',
      tell: 'Tell us about the fence',
    },
  },
};

const HORIZONS = { doors: 500, assembly: 470 };

/** Where the wall meets the floor in a service's scene, for a `Ground` beside it. */
export const horizonOf = (slug) => HORIZONS[slug];

/** The classes that paint a section of a service's page and cover its wall. */
export const wallOf = ({ paints, walls }, section) =>
  `paint-${paints[section]} ${walls?.[section] ? `wall-${walls[section]}` : ''}`;
