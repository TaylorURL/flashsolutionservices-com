/**
 * The work the company takes on, in the order every page lists it. No electrical, gas or plumbing job belongs
 * here: that work can need a license.
 *
 * `fault` is what a visitor sees wrong at home. `paint` names the `paint-*` color of the room it is drawn in.
 * `signs` say when the work is due, `tell` is what to write in the request, and `related` holds two other slugs.
 * An answer under `questions` states what holds for any job of its kind, never a promise from the company.
 */
export const services = [
  {
    slug: 'walls',
    name: 'Drywall and paint',
    fault: 'Hole in the drywall',
    summary: 'Holes patched, sanded and painted so the wall is whole again.',
    paint: 'sage',
    jobs: [
      'Patch holes and dents',
      'Fix cracks and popped nails',
      'Touch up scuffed walls',
      'Paint a room or a ceiling',
      'Paint trim and doors',
    ],
    signs: [
      'A doorknob has gone through the wall.',
      'Cracks run from the corners of a door or window.',
      'Small round bumps show where nails are pushing out.',
      'Scuffs and old nail holes show when the sun hits the wall.',
    ],
    tell: [
      'How big the damage is: a coin, a hand or a dinner plate.',
      'Which wall or ceiling, and whether it is smooth or textured.',
      'Whether you have leftover paint, or know the color name.',
    ],
    questions: [
      {
        q: 'Will the patch show?',
        a: 'Patches show when the paint or the texture is a little off. If you have a can of the old paint, set it out. Where the old color has faded, painting the whole wall from corner to corner hides a patch best.',
      },
      {
        q: 'What if the wall has been wet?',
        a: 'Find out where the water came from first. A patch over a leak will stain and go soft again. Say in your request that the wall has been wet, and whether the leak is fixed.',
      },
      {
        q: 'Do I need to empty the room?',
        a: 'Take down what hangs on the wall and move the small things out. Big furniture can sit in the middle of the room under a cover.',
      },
    ],
    related: ['doors', 'caulk'],
  },
  {
    slug: 'doors',
    name: 'Doors and locks',
    fault: 'Door sticks',
    summary: 'Doors that swing freely, close all the way and lock.',
    paint: 'butter',
    jobs: [
      'Free a sticking door',
      'Tighten or replace hinges',
      'Change a knob, lever or deadbolt',
      'Hang an interior door',
      'Replace weatherstripping',
    ],
    signs: [
      'The door rubs at the top or drags on the floor.',
      'You have to lift it or lean on it to make it latch.',
      'The knob wobbles, or the key catches in the lock.',
      'Daylight or a draft comes in around the edge.',
    ],
    tell: [
      'Where the door rubs: the top, the side or the bottom.',
      'Whether it is an inside door or an outside one.',
      'For a new knob or lock, the brand and color of the old one.',
    ],
    questions: [
      {
        q: 'Why does my door stick only part of the year?',
        a: 'Wood swells when the air is damp and shrinks when it is dry. Write down where it rubs and in what weather, so no more is trimmed off than it needs.',
      },
      {
        q: 'Can I change a lock and keep the door?',
        a: 'Usually, yes. Most knobs and deadbolts are made for standard holes. Measure from the edge of the door to the center of the big hole: 2 3/8 and 2 3/4 inches are the two common sizes.',
      },
      {
        q: 'Does a draft mean I need a new door?',
        a: 'Often it does not. Fresh weatherstripping on the sides and a sweep along the bottom close many gaps.',
      },
    ],
    related: ['cabinets', 'walls'],
  },
  {
    slug: 'mounting',
    name: 'Mounting and hanging',
    fault: 'TV needs mounting',
    summary: 'Heavy things put up level and fastened to hold.',
    paint: 'clay',
    jobs: [
      'Mount a TV on the wall',
      'Put up shelves',
      'Hang mirrors and pictures',
      'Install curtain rods and blinds',
      'Anchor tall furniture',
    ],
    signs: [
      'The TV is still leaning against the wall.',
      'A shelf tilts, or its screws have pulled loose.',
      'The curtain rod sags or has come away at one end.',
      'A tall bookcase rocks when you bump it.',
    ],
    tell: [
      'The size of the TV, and whether you have the bracket.',
      'What the wall is, if you know: drywall, plaster, brick or tile.',
      'Where it goes. A bit of tape on the wall marks the spot.',
    ],
    questions: [
      {
        q: 'How high should the TV go?',
        a: 'A good place to start is the middle of the screen at eye level from your seat. Sit where you watch, and have someone mark the wall.',
      },
      {
        q: 'Can the TV cords go inside the wall?',
        a: 'Not the power cord. It is not made to run inside a wall, and a new outlet behind the TV is work for a licensed electrician. A cord cover on the face of the wall hides the cords without either one.',
      },
      {
        q: 'Will drywall hold something heavy?',
        a: 'Drywall on its own holds very little. Heavy things are screwed to the studs behind it, or hung on anchors rated for the weight. Write down what yours weighs, if you know.',
      },
    ],
    related: ['assembly', 'walls'],
  },
  {
    slug: 'cabinets',
    name: 'Cabinets and drawers',
    fault: 'Cabinet door hangs crooked',
    summary: 'Cabinet doors lined up and drawers that slide shut.',
    paint: 'butter',
    jobs: [
      'Straighten crooked doors',
      'Replace worn hinges',
      'Fix or swap drawer slides',
      'Change knobs and pulls',
      'Reattach loose fronts and trim',
    ],
    signs: [
      'One door hangs lower than the one beside it.',
      'A door swings open on its own.',
      'A drawer sticks halfway or drops at the front.',
      'A hinge screw turns and turns but never gets tight.',
    ],
    tell: [
      'How many doors and how many drawers need work.',
      'Whether the hinges show on the outside or hide inside.',
      'For new pulls, the distance between the two screw holes.',
    ],
    questions: [
      {
        q: 'Do crooked doors mean new cabinets?',
        a: 'Rarely. Most hidden hinges have screws that move the door up, down and sideways, and a stripped screw hole can be filled and drilled again.',
      },
      {
        q: 'Should I empty the cabinets first?',
        a: 'Empty the drawers and the cabinets that need work, and clear the counter under them.',
      },
      {
        q: 'How do I measure for new pulls?',
        a: 'Measure from the center of one screw hole to the center of the other. Pulls with the same spacing fit the holes you have.',
      },
    ],
    related: ['caulk', 'doors'],
  },
  {
    slug: 'caulk',
    name: 'Caulk and grout',
    fault: 'Tub needs new caulk',
    summary: 'Old, cracked seams cleaned out and sealed again.',
    paint: 'mint',
    jobs: [
      'Recaulk a tub or shower',
      'Seal around sinks and counters',
      'Repair cracked grout',
      'Caulk windows and trim',
    ],
    signs: [
      'The line around the tub has cracked or peeled away.',
      'Dark spots come back a few days after you scrub.',
      'Grout between the tiles is missing or crumbles.',
      'Water runs behind the sink or the counter.',
    ],
    tell: [
      'Which seams: tub, shower, sink, counter or window.',
      'About how many feet of seam there are.',
      'Whether any tile is loose, or the wall feels soft.',
    ],
    questions: [
      {
        q: 'How soon can I use the shower again?',
        a: 'New caulk has to cure first, and the tube says how long. Many bathroom kinds ask for a full day, so plan to use another shower if you have one.',
      },
      {
        q: 'Can new caulk go over the old line?',
        a: 'It does not hold well there. The old line comes out, the seam is cleaned and dried, and then the new line goes in.',
      },
      {
        q: 'Which one do I have, caulk or grout?',
        a: 'Grout is the hard filler between tiles. Caulk is the soft line where two surfaces meet, like the tub and the tile, because it can flex.',
      },
    ],
    related: ['cabinets', 'walls'],
  },
  {
    slug: 'assembly',
    name: 'Furniture assembly',
    fault: 'Bed still in the box',
    summary: 'Flat boxes turned into furniture you can use.',
    paint: 'clay',
    jobs: [
      'Beds and bunk beds',
      'Dressers and wardrobes',
      'Desks and office chairs',
      'Bookcases and storage units',
      'Patio furniture',
    ],
    signs: [
      'The boxes have been in the hall since they were delivered.',
      'The instructions show two people, and there is one of you.',
      'You got halfway and the holes do not line up.',
      'Something put together last year has started to wobble.',
    ],
    tell: [
      'The brand and the product name, or the number on the box.',
      'How many boxes there are, and which floor they go to.',
      'Whether an old piece has to be taken apart first.',
    ],
    questions: [
      {
        q: 'Should I open the boxes first?',
        a: 'Look over the outside for damage, and leave the parts in their bags. If a box is already open, keep the screws and the instructions together.',
      },
      {
        q: 'What if a part is missing?',
        a: 'Most instructions start with a numbered list of parts. Count against it ahead of time, and ask the store or the brand to send what is not there.',
      },
      {
        q: 'Where should it be put together?',
        a: 'In the room where it will stay. A finished wardrobe or bunk bed may not fit through the door. Clear a space about twice the size of the piece.',
      },
    ],
    related: ['mounting', 'cabinets'],
  },
  {
    slug: 'gutters',
    name: 'Gutters and siding',
    fault: 'Gutter came loose',
    summary: 'Gutters put back in line and siding fastened down.',
    paint: 'sky',
    jobs: [
      'Rehang a loose gutter',
      'Reattach a downspout',
      'Clear leaves from gutters',
      'Fasten or replace loose siding',
      'Patch and paint exterior trim',
    ],
    signs: [
      'The gutter dips or has pulled away from the roof edge.',
      'Rain pours over the front of the gutter.',
      'A downspout has come loose from the wall.',
      'A strip of siding rattles, hangs or is gone.',
    ],
    tell: [
      'How many stories up it is.',
      'Which side of the house, and about how long the loose part is.',
      'What the siding is, if you know: vinyl, wood or fiber cement.',
    ],
    questions: [
      {
        q: 'How can I tell the gutters are clogged?',
        a: 'Watch them in the rain from the ground. Water over the edge, or only a trickle from the downspout, usually means leaves.',
      },
      {
        q: 'Can one piece of siding be replaced?',
        a: 'Usually, if a matching piece can be found. A new piece can look brighter than siding that has faded in the sun. If there are spare pieces in the garage, mention them.',
      },
      {
        q: 'What should be out of the way?',
        a: 'Leave room for a ladder along that wall. Move cars, pots and patio chairs, and keep pets inside.',
      },
    ],
    related: ['fences', 'walls'],
  },
  {
    slug: 'fences',
    name: 'Fences and gates',
    fault: "Gate won't latch",
    summary: 'Gates that close and latch, and fences that stand straight.',
    paint: 'grass',
    jobs: [
      'Rehang a sagging gate',
      'Replace a latch or hinges',
      'Swap broken pickets',
      'Straighten a leaning post',
      'Stain or paint a fence',
    ],
    signs: [
      'The gate drags, or you lift it to shut it.',
      'The latch no longer meets its catch.',
      'A post moves when you push on it.',
      'Pickets are cracked, loose or missing.',
    ],
    tell: [
      'Whether the fence is wood, vinyl or metal.',
      'How many posts or pickets need work.',
      'Whether a dog has to stay in while the gate is off.',
    ],
    questions: [
      {
        q: 'Why does my gate sag?',
        a: 'All its weight hangs from one side, so the screws loosen, the frame goes out of square or the post starts to lean. Push on the post first. If it moves, new hinges alone will not fix the gate.',
      },
      {
        q: 'When can a fence be stained?',
        a: 'When the wood is dry and no rain is coming. New treated lumber often needs weeks to dry out. Sprinkle a little water on it: if the drops soak in, it is ready.',
      },
      {
        q: 'What if I share the fence with a neighbor?',
        a: 'Talk to them before the work starts. If you have a homeowners association, check its rules on height, style and color.',
      },
    ],
    related: ['gutters', 'doors'],
  },
];

export const servicePath = (slug) => `/services/${slug}`;

export const findService = (slug) => services.find((service) => service.slug === slug);
