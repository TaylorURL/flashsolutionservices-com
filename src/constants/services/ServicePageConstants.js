/** The page that lists every service, set so neighbors do not look the same. `side` is where the scene stands,
 * `focus` the side of it kept in view, and a `wide` scene fills the band behind the words. */
export const bandLayouts = {
  walls: { side: 'right', focus: 'start' },
  doors: { side: 'left', focus: 'center' },
  mounting: { side: 'left', focus: 'center', wide: true },
  cabinets: { side: 'right', focus: 'center' },
  caulk: { side: 'left', focus: 'center' },
  assembly: { side: 'right', focus: 'center', wide: true },
  gutters: { side: 'left', focus: 'start' },
  fences: { side: 'left', focus: 'center', wide: true },
};

/** The page of one service. `opening` puts the scene left or right of the name, or under it, and `flip` puts the
 * picture of a sign on the right. */
export const pageLayouts = {
  walls: {
    opening: 'right',
    focus: 'start',
    order: ['signs', 'jobs', 'tell'],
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
    flip: true,
    titles: {
      signs: 'Signs a fence is giving up',
      jobs: 'What we do to fences',
      tell: 'Tell us about the fence',
    },
  },
};
