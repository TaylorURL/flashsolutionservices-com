/**
 * How each service is set out, so no two pages in a row look the same.
 *
 * `bandLayouts` is for the page that lists them all: `side` is where the scene stands, `wide` lets it take most of
 * the band, and `ground` is the floor under the words.
 *
 * `pageLayouts` is for the page of one service. `opening` puts the scene to the left or right of the name, or under
 * it. `order` is the order of the middle sections, each with its heading in `titles`. `signsAs` and `jobsAs` choose
 * how those two are drawn, `accent` is the paint of the section with the jobs, and `cat` is how the cat sits. `wall` replaces the
 * service's own paint in the opening and behind the signs.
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

export const pageLayouts = {
  walls: {
    opening: 'right',
    order: ['signs', 'jobs', 'tell'],
    signsAs: 'scatter',
    jobsAs: 'chest',
    accent: 'butter',
    ground: 'wood',
    cat: 'loaf',
    titles: {
      signs: 'Signs a wall needs work',
      jobs: 'What we do to walls',
      tell: 'Tell us about the wall',
    },
  },
  doors: {
    opening: 'left',
    order: ['jobs', 'signs', 'tell'],
    signsAs: 'row',
    jobsAs: 'tags',
    accent: 'mint',
    ground: 'wood',
    cat: 'sit',
    titles: {
      signs: 'Signs a door is off',
      jobs: 'What we do with doors',
      tell: 'Tell us about the door',
    },
  },
  mounting: {
    opening: 'under',
    order: ['tell', 'jobs', 'signs'],
    signsAs: 'scatter',
    jobsAs: 'chest',
    accent: 'sky',
    ground: 'wood',
    cat: 'sleep',
    titles: {
      signs: 'Signs it should go up',
      jobs: 'What we put up',
      tell: 'Tell us what goes where',
    },
  },
  cabinets: {
    opening: 'right',
    order: ['jobs', 'tell', 'signs'],
    signsAs: 'row',
    jobsAs: 'chest',
    accent: 'mint',
    ground: 'tile',
    cat: 'loaf',
    titles: {
      signs: 'Signs a cabinet needs a hand',
      jobs: 'What we fix on cabinets',
      tell: 'Tell us about the cabinets',
    },
  },
  caulk: {
    opening: 'under',
    order: ['signs', 'tell', 'jobs'],
    signsAs: 'scatter',
    jobsAs: 'tags',
    accent: 'butter',
    ground: 'tile',
    cat: 'sit',
    titles: {
      signs: 'Signs a seam has failed',
      jobs: 'What we seal',
      tell: 'Tell us about the seams',
    },
  },
  assembly: {
    opening: 'left',
    order: ['signs', 'tell', 'jobs'],
    signsAs: 'row',
    jobsAs: 'chest',
    accent: 'sage',
    ground: 'wood',
    cat: 'sleep',
    titles: {
      signs: 'Signs to hand it over',
      jobs: 'What we put together',
      tell: 'Tell us what is in the box',
    },
  },
  gutters: {
    opening: 'under',
    order: ['jobs', 'signs', 'tell'],
    signsAs: 'row',
    jobsAs: 'tags',
    accent: 'clay',
    ground: 'grass',
    cat: 'loaf',
    titles: {
      signs: 'Signs you can see from the ground',
      jobs: 'What we fix outside',
      tell: 'Tell us about the house',
    },
  },
  fences: {
    opening: 'right',
    order: ['signs', 'tell', 'jobs'],
    signsAs: 'scatter',
    jobsAs: 'tags',
    wall: 'sky',
    accent: 'sky',
    ground: 'grass',
    cat: 'sit',
    titles: {
      signs: 'Signs a fence is giving up',
      jobs: 'What we do to fences',
      tell: 'Tell us about the fence',
    },
  },
};
