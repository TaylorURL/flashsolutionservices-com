/**
 * The work the company takes on, in the order every page lists it. `fault` is what a visitor sees wrong at home.
 * No electrical, gas or plumbing job belongs here: that work can need a license.
 */
export const services = [
  {
    slug: 'walls',
    name: 'Drywall and paint',
    fault: 'Hole in the drywall',
    summary: 'Holes patched, sanded and painted so the wall is whole again.',
    jobs: [
      'Patch holes and dents',
      'Fix cracks and popped nails',
      'Touch up scuffed walls',
      'Paint a room or a ceiling',
      'Paint trim and doors',
    ],
  },
  {
    slug: 'doors',
    name: 'Doors and locks',
    fault: 'Door sticks',
    summary: 'Doors that swing freely, close all the way and lock.',
    jobs: [
      'Free a sticking door',
      'Tighten or replace hinges',
      'Change a knob, lever or deadbolt',
      'Hang an interior door',
      'Replace weatherstripping',
    ],
  },
  {
    slug: 'mounting',
    name: 'Mounting and hanging',
    fault: 'TV needs mounting',
    summary: 'Heavy things put up level and fastened to hold.',
    jobs: [
      'Mount a TV on the wall',
      'Put up shelves',
      'Hang mirrors and pictures',
      'Install curtain rods and blinds',
      'Anchor tall furniture',
    ],
  },
  {
    slug: 'cabinets',
    name: 'Cabinets and drawers',
    fault: 'Cabinet door hangs crooked',
    summary: 'Cabinet doors lined up and drawers that slide shut.',
    jobs: [
      'Straighten crooked doors',
      'Replace worn hinges',
      'Fix or swap drawer slides',
      'Change knobs and pulls',
      'Reattach loose fronts and trim',
    ],
  },
  {
    slug: 'caulk',
    name: 'Caulk and grout',
    fault: 'Tub needs new caulk',
    summary: 'Old, cracked seams cleaned out and sealed again.',
    jobs: [
      'Recaulk a tub or shower',
      'Seal around sinks and counters',
      'Repair cracked grout',
      'Caulk windows and trim',
    ],
  },
  {
    slug: 'assembly',
    name: 'Furniture assembly',
    fault: 'Bed still in the box',
    summary: 'Flat boxes turned into furniture you can use.',
    jobs: [
      'Beds and bunk beds',
      'Dressers and wardrobes',
      'Desks and office chairs',
      'Bookcases and storage units',
      'Patio furniture',
    ],
  },
  {
    slug: 'gutters',
    name: 'Gutters and siding',
    fault: 'Gutter came loose',
    summary: 'Gutters put back in line and siding fastened down.',
    jobs: [
      'Rehang a loose gutter',
      'Reattach a downspout',
      'Clear leaves from gutters',
      'Fasten or replace loose siding',
      'Patch and paint exterior trim',
    ],
  },
  {
    slug: 'fences',
    name: 'Fences and gates',
    fault: "Gate won't latch",
    summary: 'Gates that close and latch, and fences that stand straight.',
    jobs: [
      'Rehang a sagging gate',
      'Replace a latch or hinges',
      'Swap broken pickets',
      'Straighten a leaning post',
      'Stain or paint a fence',
    ],
  },
];
