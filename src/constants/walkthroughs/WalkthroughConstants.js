/**
 * The walk around the house, area by area. A ticked check goes into the visitor's request as it is written here,
 * so each one names its own place. `service` is the slug of the service that fixes it.
 *
 * `scene` is the service whose picture the area shows, or 'garage' for the garage's own. `side` stands the picture
 * to the left or right of the checks, or above them, and `focus` is the side of it kept in view.
 */
export const areas = [
  {
    slug: 'front-door',
    name: 'Front Door',
    scene: 'doors',
    side: 'left',
    checks: [
      { text: 'Front door sticks or rubs on the frame', service: 'doors' },
      { text: 'Front door lock is stiff or the key catches', service: 'doors' },
      { text: 'Front door handle is loose', service: 'doors' },
      { text: 'Daylight shows around the front door', service: 'doors' },
      { text: 'Paint is peeling on the front door or its trim', service: 'walls' },
      { text: 'Caulk around the front door frame has cracked', service: 'caulk' },
    ],
  },
  {
    slug: 'kitchen',
    name: 'Kitchen',
    scene: 'cabinets',
    side: 'right',
    checks: [
      { text: 'Kitchen cabinet door hangs crooked', service: 'cabinets' },
      { text: 'Kitchen cabinet door will not stay shut', service: 'cabinets' },
      { text: 'Kitchen drawer sticks or drops', service: 'cabinets' },
      { text: 'Kitchen knob or pull is loose or missing', service: 'cabinets' },
      { text: 'Gap between the kitchen counter and the wall', service: 'caulk' },
      { text: 'Kitchen wall is dented or scuffed', service: 'walls' },
    ],
  },
  {
    slug: 'bathroom',
    name: 'Bathroom',
    scene: 'caulk',
    side: 'above',
    checks: [
      { text: 'Caulk around the tub or shower is cracked or dark', service: 'caulk' },
      { text: 'Grout is missing between bathroom tiles', service: 'caulk' },
      { text: 'Gap around the bathroom sink', service: 'caulk' },
      { text: 'Towel bar is loose in the bathroom wall', service: 'mounting' },
      { text: 'Bathroom door will not latch', service: 'doors' },
      { text: 'Paint is peeling on the bathroom ceiling', service: 'walls' },
    ],
  },
  {
    slug: 'living-room',
    name: 'Living Room',
    scene: 'walls',
    focus: 'start',
    side: 'left',
    checks: [
      { text: 'Hole or dent in the living room wall', service: 'walls' },
      { text: 'Crack in the living room wall or ceiling', service: 'walls' },
      { text: 'TV needs to go up on the living room wall', service: 'mounting' },
      { text: 'Living room shelf tilts or sags', service: 'mounting' },
      { text: 'Curtain rod is loose in the living room', service: 'mounting' },
      { text: 'Tall bookcase is not fastened to the wall', service: 'mounting' },
    ],
  },
  {
    slug: 'bedrooms',
    name: 'Bedrooms',
    scene: 'assembly',
    side: 'right',
    checks: [
      { text: 'Bedroom door rubs or will not latch', service: 'doors' },
      { text: 'Bed or dresser is still in the box', service: 'assembly' },
      { text: 'Bedroom dresser drawer sticks', service: 'cabinets' },
      { text: 'Nails are popping out of a bedroom wall', service: 'walls' },
      { text: 'Bedroom mirror or pictures need hanging', service: 'mounting' },
      { text: 'Bedroom blinds are broken or missing', service: 'mounting' },
    ],
  },
  {
    slug: 'garage',
    name: 'Garage',
    scene: 'garage',
    side: 'left',
    checks: [
      { text: 'Garage needs shelves on the wall', service: 'mounting' },
      { text: 'Garage storage unit is still in the box', service: 'assembly' },
      { text: 'Hole in the garage wall', service: 'walls' },
      { text: 'Door from the garage to the house sticks', service: 'doors' },
      { text: 'Weatherstripping on the garage side door is torn', service: 'doors' },
    ],
  },
  {
    slug: 'yard',
    name: 'Yard',
    scene: 'fences',
    side: 'above',
    checks: [
      { text: 'Gate drags or will not latch', service: 'fences' },
      { text: 'Fence post leans', service: 'fences' },
      { text: 'Fence pickets are broken or missing', service: 'fences' },
      { text: 'Fence stain or paint has worn off', service: 'fences' },
      { text: 'Gutter sags or has come loose', service: 'gutters' },
      { text: 'Gutters are full of leaves', service: 'gutters' },
      { text: 'Siding is loose or missing', service: 'gutters' },
    ],
  },
];
