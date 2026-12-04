// Product catalogue shown on /products. Edit text, photos and specs here.
// A product without `img` shows a "Photo coming soon" panel.
// `imgNote` labels a picture that is not a real photo of the product.
// `gallery` adds clickable thumbnails of the designs / profiles under the main photo.
const IMG = '/assets/images';
const SHOT = `${IMG}/products/catalogue`;
// shots([['file-name', 'Label'], ...]) -> gallery entries
const shots = (list) => list.map(([file, label]) => ({ src: `${SHOT}/${file}.jpg`, label }));

export const CATALOGUE = [
  {
    id: 'paving',
    label: 'Paving Solutions',
    groups: [
      {
        title: 'Paver Blocks',
        note: 'Heavy duty and medium duty paver blocks.',
        products: [
          {
            name: 'Heavy-Duty Paver Blocks',
            gallery: shots([
              ['heavy-uni', 'Uni'],
              ['heavy-brick', 'Brick'],
              ['heavy-brick-shot-blast', 'Shot Blast Brick'],
              ['heavy-cobble-shot-blast', 'Shot Blast Cobble'],
            ]),
            badge: 'Heavy Duty',
            img: `${IMG}/projects/container-yard-expansive-1.jpeg`,
            spec: 'Thickness: 80 mm, 100 mm, 120 mm',
            applications: [
              'Airports and airport pavements',
              'Container yards and logistics parks',
              'Petroleum depots, petrol pumps and fuel stations',
              'Truck parking areas and transport terminals',
              'Ports and cargo-handling areas',
              'Loading and unloading zones',
              'Heavy-traffic and industrial roads',
              'Mining and infrastructure projects',
              'Factory floors and industrial premises',
            ],
            features: [
              'Designed for demanding vehicular traffic',
              'Higher thickness options for heavy-duty requirements',
              'High abrasion resistance, with M-50 and M-55 grade options',
              'Suitable for industrial and infrastructure developments',
              'Precision steel mould manufacturing',
              'Durable and wear resistant with appropriate design and installation',
              'ISI Certified (IS 15658, CM/L - 7900132116)',
            ],
          },
          {
            name: 'Medium-Duty Paver Blocks',
            gallery: shots([
              ['medium-uni', 'Uni'],
              ['medium-milano', 'Milano'],
              ['medium-6x6', '6x6'],
              ['medium-8x8-4x4', '8x8 – 4x4'],
              ['medium-10x5', '10x5'],
              ['medium-arrow', 'Arrow'],
              ['medium-arrow-stripe', 'Arrow Stripe'],
              ['medium-cobble-stone', 'Cobble Stone'],
              ['medium-combi', 'Combi'],
              ['medium-fanscape', 'Fanscape'],
              ['medium-jumbo-colorado', 'Jumbo Colorado'],
              ['medium-riverstone', 'Riverstone'],
            ]),
            badge: 'Medium Duty',
            img: `${IMG}/gallery/residential-complex-lanes.jpeg`,
            spec: 'Thickness: 60 mm',
            applications: [
              'Parking zones',
              'Public institutions',
              'Religious institutions',
              'Commercial complexes and shopping centres',
              'Residential township roads',
              'Hotel and resort access roads',
              'Gardens and parks',
              'Residential driveways',
            ],
            features: [
              'Suitable for everyday paving applications',
              'Practical for residential and commercial developments',
              'Durable paved surfaces',
              'Multiple design, colour and pattern possibilities',
            ],
          },
        ],
      },
      {
        title: 'Paver Tiles – Light Duty',
        note: 'Primarily for decorative, pedestrian and landscape applications.',
        products: [
          {
            name: 'Decorative Paver Tiles',
            gallery: shots([
              ['decorative-1', 'Design 1'],
              ['decorative-2', 'Design 2'],
              ['decorative-3', 'Design 3'],
              ['decorative-4', 'Design 4'],
            ]),
            badge: 'Light Duty',
            img: `${IMG}/gallery/fan-pattern-pavers.jpeg`,
            applications: [
              'Parks and recreational spaces',
              'Swimming pool surroundings',
              'Resorts',
              'Pedestrian pathways and foyers',
              'Campus landscaping',
              'Outdoor seating areas',
              'Residential bungalows and villas',
              'Courtyards and landscaped spaces',
            ],
            features: [
              'Aesthetic and decorative paving',
              'Variety of patterns and finishes',
              'Suitable for outdoor landscaping',
              'Enhances the visual appeal of pedestrian spaces',
            ],
          },
          {
            name: 'Tactile Tiles',
            gallery: shots([
              ['tactile-1', 'Pattern 1'],
              ['tactile-2', 'Pattern 2'],
              ['tactile-3', 'Pattern 3'],
              ['tactile-4', 'Pattern 4'],
            ]),
            badge: 'Accessibility',
            img: `${SHOT}/tactile-1.jpg`,
            applications: [
              'Accessibility infrastructure for visually impaired people',
              'Railway and metro stations',
              'Public footpaths',
              'Road crossings and pedestrian intersections',
              'Smart city projects',
              'Schools, colleges and universities',
              'Accessible urban infrastructure',
            ],
            features: [
              'Tactile surface patterns for navigation',
              'Supports inclusive and accessible infrastructure',
              'Designed for pedestrian guidance and warning',
              'Supplied to 31+ Indian Railway Stations',
              'Chequered tiles also made in custom sizes (supplied to L&T, Dholera Smart City)',
            ],
          },
        ],
      },
      {
        title: 'Eco-Friendly Pavers',
        note: 'Permeable, natural and low-carbon paving.',
        products: [
          {
            name: 'Grass / Permeable Pavers',
            gallery: shots([
              ['grass-grating', 'Grass Grating'],
              ['grass-x-paver', 'X Grass Paver'],
            ]),
            badge: 'Eco-Friendly',
            eco: true,
            img: `${IMG}/products/grass-pavers-hero.jpeg`,
            applications: [
              'Eco-friendly developments',
              'Sustainable landscape projects',
              'Green parking areas',
              'Driveways',
              'Landscaped courtyards',
            ],
            features: [
              'Allows vegetation to grow through designated openings',
              'Supports water infiltration through the permeable paving system',
              'Integrates greenery into paved spaces',
              'Suitable for sustainable landscape design',
            ],
          },
          {
            name: 'Red Clay Pavers',
            badge: 'Eco-Friendly',
            eco: true,
            img: `${IMG}/projects/matheran-red-clay-overlook.jpeg`,
            applications: [
              'Farmhouses',
              'Cafeterias',
              'Courtyards',
              'Landscape pathways',
              'Resorts and hospitality projects',
            ],
            features: [
              'Natural earthy appearance',
              'Warm, rustic aesthetic',
              'Suitable for landscape and architectural applications',
              'Cement-free; supplied for the Matheran hill station',
            ],
          },
          {
            name: 'Green Pavers (Uncarbon Pavers)',
            badge: 'Zero Cement Made',
            eco: true,
            img: `${IMG}/projects/matheran-red-clay-pathway.jpeg`,
            description: 'Low-carbon pavers developed to eliminate traditional Portland cement, reducing the embodied carbon footprint of paving projects.',
            features: [
              'Startup India recognized innovation',
              'Known officially as “Uncarbon Pavers”',
              'Substantially lowers embodied CO2',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'edging',
    label: 'Edging Solutions',
    groups: [
      {
        title: 'Edging Solutions',
        note: 'Kerb stones, drain covers and water channels.',
        products: [
          {
            name: 'Kerb Stones',
            gallery: shots([
              ['kerb-splayed-edge', 'Splayed Edge'],
              ['kerb-bullnose', 'Bullnose'],
              ['kerb-half-batter', 'Half Batter'],
              ['kerb-flush', 'Flush'],
            ]),
            badge: 'Edging',
            img: `${SHOT}/kerb-splayed-edge.jpg`,
            applications: [
              'Road dividers and road edges',
              'Footpath boundaries',
              'Parking area demarcation',
              'Landscape edging',
              'Traffic islands',
              'Residential and commercial developments',
            ],
            features: ['High compressive strength and vehicle impact tolerance', 'Drainage, bullnose and chamfered profiles'],
          },
          {
            name: 'Drain Covers',
            img: `${SHOT}/drain-cover.svg`,
            imgNote: 'Illustration',
            badge: 'Drainage',
            applications: [
              'Stormwater drainage systems',
              'Roadside drains',
              'Footpaths',
              'Parking areas',
              'Industrial premises',
              'Commercial and residential developments',
            ],
          },
          {
            name: 'Water / Drain Channels',
            img: `${SHOT}/channel-dished.jpg`,
            gallery: shots([
              ['channel-dished', 'Dished Channel'],
              ['channel-l-kerb', 'L-Kerb Drain'],
            ]),
            badge: 'Drainage',
            applications: [
              'Roadside water drainage',
              'Parking lots',
              'Industrial premises',
              'Landscaped areas',
              'Commercial developments',
              'Stormwater management systems',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'terrazzo',
    label: 'Cement, Terrazzo & Mosaic Tiles',
    groups: [
      {
        title: 'Cement, Terrazzo & Mosaic Tiles',
        note: 'Navyug started in 1964 making cement, terrazzo and mosaic tiles.',
        products: [
          {
            name: 'Cement Tiles',
            badge: 'Tiles',
            img: `${SHOT}/cement-1.jpg`,
            gallery: shots([
              ['cement-1', 'Ochre'],
              ['cement-2', 'Peach'],
              ['cement-3', 'Beige'],
            ]),
          },
          {
            name: 'Terrazzo Tiles',
            badge: 'Tiles',
            img: `${SHOT}/terrazzo-1.jpg`,
            gallery: shots([
              ['terrazzo-1', 'Yellow'],
              ['terrazzo-2', 'Brown'],
              ['terrazzo-3', 'Grey'],
              ['terrazzo-4', 'Cream'],
            ]),
          },
          {
            name: 'Mosaic Tiles',
            badge: 'Tiles',
            img: `${SHOT}/mosaic-1.jpg`,
            gallery: shots([
              ['mosaic-1', 'Floral Pattern'],
              ['mosaic-2', 'Star Pattern'],
            ]),
          },
        ],
      },
    ],
  },
  {
    id: 'other',
    label: 'Other Precast Products',
    groups: [
      {
        title: 'Other Precast Products',
        products: [
          {
            name: 'RE Blocks (Reinforced Earth)',
            badge: 'Precast Cement',
            img: `${IMG}/retaining-wall/re-blocks-conveyor.jpeg`,
            description: 'Interlocking facing blocks for highway bridge approaches, flyovers and elevated grade separators.',
            features: ['NHAI compliant retaining wall systems', 'Integrated geogrid anchor loop geometry', 'Supplied for 8 bridges in Jalore (3–8 km lengths)'],
          },
          {
            name: 'Pre-Cast Blocks',
            badge: 'Precast Cement',
            img: `${IMG}/manufacturing/solid-block-press.jpeg`,
            description: 'Factory-controlled precast modular units with uniform concrete density for fast construction cycles.',
            features: ['Rigid dimensional consistency and square edges', 'Rapid erection for boundary and partition walls'],
          },
          {
            name: "Construction Solid Blocks",
            badge: "Precast Cement",
            img: "/assets/images/manufacturing/columbia-machine.jpeg",
            description: "Precision-pressed solid masonry units produced on heavy industrial Columbia machine lines for boundary walls and load-bearing structures.",
            features: ["Zero hollow voids, superior load bearing capacity","Thermal resistance & low mortar consumption"],
          },
          {
            name: "Flag Stones & Cobble Stones",
            badge: "Precast Cement",
            img: "/assets/images/gallery/circular-garden-cobbles.jpeg",
            description: "Architectural surface pavers tailored for heritage pathways, public plazas, cultural centers, religious Jain Tirths, and luxury driveway landscapes.",
            features: ["Radial fan and rectilinear paving formats","Multi-color natural stone textures"],
          },
          {
            name: "Fly Ash Bricks",
            badge: "Circular Economy",
            eco: true,
            img: "/assets/images/manufacturing/stacked-pallets-yard.jpeg",
            description: "Manufactured using high-grade industrial fly ash, eliminating agricultural topsoil excavation while providing superior thermal insulation and uniform density.",
            features: ["Zero topsoil consumption","High compressive strength & sharp edges"],
          },
          {
            name: "Fly Ash Blocks",
            badge: "Circular Economy",
            eco: true,
            img: "/assets/images/manufacturing/curb-stone-curing.jpeg",
            description: "Engineered fly ash concrete blocks offering dimensional precision, reduced mortar consumption, and enhanced fire resistance for commercial structures.",
            features: ["Precision dimensions reduce plastering costs"],
          },
          {
            name: "Cool Roof Tiles",
            badge: "Thermal Efficiency",
            eco: true,
            img: "/assets/images/about/paver-pattern-2.jpeg",
            description: "High solar-reflective tiles designed for building rooftops to combat urban heat island effects and significantly lower indoor building temperatures.",
            features: ["High Solar Reflective Index (SRI)","Reduces HVAC cooling energy expenses"],
          },
        ],
      },
    ],
  },
];

export const CATALOGUE_DETAILS = [
  'Product name and category',
  'Available thicknesses',
  'Dimensions (length × width × thickness)',
  'Available colours',
  'Surface finishes and textures',
  'Product and installation photographs',
  'Technical specifications',
  'Quality certifications and test reports',
];

export const BLOCK_SPECS = [
  'Concrete grade (M-grade)',
  '28-day compressive strength',
  'Water absorption',
  'Abrasion resistance',
  'Dimensional tolerances',
  'Single-layer or double-layer construction',
  'Surface finish and colour options',
];

export const STRENGTHS = [
  'Precision steel mould manufacturing',
  'Consistency in product dimensions',
  'Quality-controlled production',
  'Range of thicknesses and designs',
  'Testing and quality assurance',
];
