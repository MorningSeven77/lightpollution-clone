import type { GuideCopy } from "@/content/guides/types";
import { withLinks } from "@/content/guides/linkSets";

const en = "en" as const;

export const enGuides: Record<string, GuideCopy> = {
  us: {
    metaTitle: "US Light Pollution Map – United States Night Lights",
    metaDescription:
      "Open the light pollution map on the United States. City corridors and rural land show different skies. State pages cover Texas, California, Colorado, and nine other states.",
    h1: "US light pollution map",
    eyebrow: "UNITED STATES",
    lede: [
      "This is the US light pollution map: the same world night-light layer, opened on the United States instead of the whole planet. A light pollution map USA, a map of the US at night, or a USA dark sky map search belongs here. The homepage stays the world light pollution map.",
      "Dark colors mean less modeled upward light in the NOAA VIIRS annual composite. A click gives an approximate Bortle class and an SQM-style value. Neither number is a meter held up at that spot, and neither one is a forecast for tonight.",
    ],
    sections: [
      {
        id: "pattern",
        heading: "What the United States night map actually shows",
        paragraphs: [
          "The bright areas follow people. The Northeast corridor, the Great Lakes cities, Florida, the Houston–Dallas–Austin–San Antonio band in Texas, and the Pacific coast metros carry most of the radiance. The interior West and the northern plains look darker on the same layer because fewer lights are there, not because a park designation says so.",
          "A night map of the USA at national zoom is a screening picture. It will not tell you the sky over a trailhead. Zoom in, or open a state page, and click the point you mean to stand on. Alaska is easy to miss when the view is centered on the lower 48; the rankings table keeps it as its own row.",
        ],
      },
      {
        id: "average",
        heading: "Why a national average is a poor description of a visit",
        paragraphs: [
          "Most of the land area of the United States is not a downtown. An area-weighted average would be pulled toward rural land, so this page does not lead with one national figure. The rankings page and the About and Data page explain the simplified conversion from NOAA VIIRS night lights. That conversion is not a sky-quality meter reading.",
          "If you want a place to stand, use a state map or the dark sky parks directory. Those pages list DarkSky International places whose coordinates we have, with a link to each place page.",
        ],
      },
    ],
    faq: [
      {
        question: "Is this different from the world light pollution map?",
        answer:
          "Yes. The homepage is the global night light map. This page opens on the United States and links to state pages. Both use the same satellite layer.",
      },
      {
        question: "Does the US dark sky map show certified parks?",
        answer:
          "The colored layer is satellite radiance. Certified places are a separate dot layer from our snapshot. The directory page explains the categories and the gaps.",
      },
      {
        question: "Can I use this as a light map of the United States for a trip tomorrow?",
        answer:
          "Use it to compare places. Check clouds and the Moon in the location panel on the full map, and use the clear-sky page only as a historical monthly climate, not as tonight’s forecast.",
      },
      {
        question: "Which states have their own pages?",
        answer:
          "Texas, California, Colorado, Florida, Utah, Oregon, Michigan, Arizona, Minnesota, Wisconsin, Ohio, Washington, Pennsylvania, Illinois, Indiana, Georgia, and North Carolina. Other states are still on this map; they do not have a separate page in this set.",
      },
    ],
    related: withLinks(en, [
      { href: "/light-pollution-map/texas", label: "Texas light pollution map" },
      { href: "/light-pollution-map/california", label: "California light pollution map" },
      { href: "/light-pollution-map/colorado", label: "Colorado light pollution map" },
      { href: "/light-pollution-map/florida", label: "Florida light pollution map" },
      { href: "/light-pollution-map/utah", label: "Utah dark sky map" },
      { href: "/light-pollution-map/oregon", label: "Oregon light pollution map" },
      { href: "/light-pollution-map/michigan", label: "Michigan light pollution map" },
      { href: "/light-pollution-map/arizona", label: "Arizona dark sky map" },
      { href: "/light-pollution-map/minnesota", label: "Minnesota light pollution map" },
      { href: "/light-pollution-map/wisconsin", label: "Wisconsin light pollution map" },
      { href: "/light-pollution-map/ohio", label: "Ohio light pollution map" },
      { href: "/light-pollution-map/washington", label: "Washington light pollution map" },
      { href: "/light-pollution-map/pennsylvania", label: "Pennsylvania light pollution map" },
      { href: "/light-pollution-map/illinois", label: "Illinois light pollution map" },
      { href: "/light-pollution-map/indiana", label: "Indiana light pollution map" },
      { href: "/light-pollution-map/georgia", label: "Georgia light pollution map" },
      { href: "/light-pollution-map/north-carolina", label: "North Carolina light pollution map" },
    ]),
  },
  texas: {
    metaTitle: "Texas Light Pollution Map & Texas Dark Sky Map",
    metaDescription:
      "Open the Texas light pollution map. Houston, Dallas, Austin, and San Antonio form the bright band. Big Bend and Hill Country places are listed with links to their DarkSky pages.",
    h1: "Texas light pollution map",
    eyebrow: "TEXAS",
    lede: [
      "This Texas light pollution map is the night-light layer opened on Texas. Light pollution map Texas, Texas dark sky map, and dark sky map Texas are the same page. Dark sky Texas here means “where the satellite layer is darker,” not a legal designation.",
      "The Texas night sky you get in a city is not the sky at Big Bend. Click the point you will actually use.",
    ],
    sections: [
      {
        id: "corridor",
        heading: "The bright band, and the Austin, Texas night sky",
        paragraphs: [
          "Houston, Dallas–Fort Worth, Austin, and San Antonio are the bright cluster on this map. The Austin, Texas night sky over the city is a large-metro sky. Our snapshot also lists Hill Country communities — Bee Cave, Dripping Springs, Wimberley Valley, Blanco, Fredericksburg, Horseshoe Bay, Jonestown, and Liberty Hill — as Dark Sky Communities. That records a lighting policy. It does not record a sky-quality meter reading, and it does not make downtown Austin a dark site.",
          "Lakewood Village is in the snapshot too, on the north side of the Dallas area. Treat it the same way: open the place page, then click the map at the pin.",
        ],
      },
      {
        id: "west",
        heading: "West Texas and the plains listings",
        paragraphs: [
          "Farther west, the layer is generally darker. In this snapshot Big Bend National Park is a park with designation year 2012, alongside Big Bend Ranch State Park, Black Gap Wildlife Management Area, Devils River State Natural Area — Del Norte Unit, and the Greater Big Bend International Dark Sky Reserve. The reserve’s name says international; the coordinate we store falls in Texas. The place page is the boundary, not this sentence.",
          "Caprock Canyons State Park and Copper Breaks State Park are plains listings, not Big Bend. Enchanted Rock, South Llano River, Milton Reimers Ranch, UBarU, and Lyndon B. Johnson National Historical Park sit in the Hill Country, closer to the Austin lights than Big Bend is. Distance matters more than sharing a state.",
        ],
      },
    ],
    faq: [
      {
        question: "Where should I click for a Texas dark sky reading?",
        answer:
          "Click the trailhead or park pin, not the nearest city. A reading in Austin does not describe Big Bend, and a community designation does not describe the sky.",
      },
      {
        question: "Is Big Bend certified in this snapshot?",
        answer:
          "Big Bend National Park is stored as a park with year 2012, and the link goes to its DarkSky International place page. Confirm current status and access there and with the National Park Service. We do not publish a measured SQM for the park.",
      },
      {
        question: "Does this page rank Texas cities?",
        answer:
          "No. There is no city page and no fabricated city score. The map is the lookup.",
      },
      {
        question: "Can this tell me if tonight is clear in Texas?",
        answer:
          "No. The clear-sky page is a historical monthly climate. Short-range cloud and Moon information is in the location panel after you click a point, and it is still not a guarantee.",
      },
    ],
    related: withLinks(en),
  },
  california: {
    metaTitle: "California Light Pollution Map & Dark Sky Map",
    metaDescription:
      "Open the California light pollution map. Coastal cities from San Diego to the Bay Area are the bright side. Death Valley, Joshua Tree, and Anza-Borrego are listed with their DarkSky pages.",
    h1: "California light pollution map",
    eyebrow: "CALIFORNIA",
    lede: [
      "This California light pollution map opens on California. California dark sky map and dark sky map California mean this same view. The Pacific coast metros are the bright part of the state. The desert parks are a different click.",
    ],
    sections: [
      {
        id: "coast",
        heading: "Coastal metros versus inland deserts",
        paragraphs: [
          "Los Angeles, the Bay Area, San Diego, and the Central Valley cities account for most of the radiance a statewide view shows. A dark reading does not appear by panning across those basins. You have to leave them.",
          "In this snapshot the California park and community pins are Anza-Borrego Desert State Park (no designation year stored), Borrego Springs (community, 2009), Death Valley National Park (park, 2013), Joshua Tree National Park (park, 2017), and Julian (community, 2021). Great Basin National Park is not in this list; its coordinate falls in Nevada.",
        ],
      },
      {
        id: "use",
        heading: "How to read a pin",
        paragraphs: [
          "Borrego Springs and Julian are community designations next to desert parks. A community record is a lighting policy. Death Valley and Joshua Tree are stored as parks. Anza-Borrego has a park category and a null year in our copy, so this page does not invent one.",
          "Click the pin for an approximate class. Park rules, road closures, and fees are on the land manager’s site, not here. The state page does not claim a California average SQM.",
        ],
      },
    ],
    faq: [
      {
        question: "Why is the California dark sky map so bright along the coast?",
        answer:
          "Because the satellite is seeing the coastal cities. Darkness on this map is inland and in the deserts, and only a click at the actual point is a reading.",
      },
      {
        question: "Is every desert park listed?",
        answer:
          "Only places present in our DarkSky International snapshot. Absence is not proof that a park has no dark sky. It means we will not call it designated.",
      },
      {
        question: "Does Julian or Borrego Springs guarantee a dark sky?",
        answer:
          "No. They are community records. Use the map at the pin and the linked place page.",
      },
      {
        question: "Where is the world map?",
        answer:
          "The homepage is the world map. This page is only the California framing.",
      },
    ],
    related: withLinks(en, [
      { href: "/light-pollution-map/oregon", label: "Oregon light pollution map" },
      { href: "/light-pollution-map/arizona", label: "Arizona dark sky map" },
    ]),
  },
  colorado: {
    metaTitle: "Colorado Light Pollution Map & Colorado Night Sky",
    metaDescription:
      "Open the Colorado light pollution map for the state’s night sky. The Front Range, including Denver, is the bright corridor. Western parks and towns are listed with their DarkSky pages.",
    h1: "Colorado light pollution map",
    eyebrow: "COLORADO",
    lede: [
      "This page is the Colorado light pollution map, for a Colorado sky or night sky Colorado query that is really about outdoor lighting. Dark sky Colorado and Colorado dark sky map land here too. It is not a weather page and not a star chart.",
    ],
    sections: [
      {
        id: "front-range",
        heading: "The Front Range is the bright part of the Colorado sky",
        paragraphs: [
          "Denver, Boulder, and Colorado Springs sit on the Front Range, and that corridor is the bright spine of the state on this layer. A night sky in Colorado that you want for the Milky Way is usually not the sky over downtown Denver. People searching for stargazing around Denver should treat the city as the starting point and click a destination to the west or on the plains, then read that point.",
          "Towns in the snapshot can still be communities inside or near lit areas. Breckenridge and Old Snowmass are community records. A designation year is not a sky measurement.",
        ],
      },
      {
        id: "parks",
        heading: "Listings away from the Front Range",
        paragraphs: [
          "This snapshot includes Black Canyon of the Gunnison, Curecanti, Great Sand Dunes, Mesa Verde, Florissant Fossil Beds, Browns Canyon, Chimney Rock, Gunnison Gorge, and Dinosaur National Monument, plus communities such as Westcliffe and Silver Cliff, Crestone, Norwood, Nucla and Naturita, Ridgway, and Paonia. Dinosaur National Monument’s stored pin falls in Colorado; the monument itself also extends into Utah, so use the place page for which side you are visiting.",
          "Jackson Lake State Park is on the plains side of the Front Range, closer to the corridor than the western listings. Do not treat every Colorado pin as equally dark. Click each one.",
        ],
      },
    ],
    faq: [
      {
        question: "What does this say about the night sky in Colorado?",
        answer:
          "It shows modeled outdoor light, not a photograph of the Colorado sky. The Front Range is bright. Many of the stored park pins are in the mountains and the south.",
      },
      {
        question: "Is Denver a dark sky city in this dataset?",
        answer:
          "No. Denver is not a designated place in our snapshot. It is a bright metro on the satellite layer.",
      },
      {
        question: "Are Westcliffe and Silver Cliff the same as a wilderness park?",
        answer:
          "They are stored as a community, year 2015. That is a lighting-policy record. Read the place page before you plan a night there.",
      },
      {
        question: "Where do Colorado stargazing searches go?",
        answer:
          "The best-places page is the near-you search, including Colorado and Denver queries. This page is the state map those queries can open next.",
      },
    ],
    related: withLinks(en, [
      { href: "/light-pollution-map/utah", label: "Utah dark sky map" },
      { href: "/best-places-to-stargaze", label: "Stargazing spots, including Colorado and Denver" },
    ]),
  },
  florida: {
    metaTitle: "Florida Light Pollution Map & Dark Sky Florida",
    metaDescription:
      "Open the Florida light pollution map. Miami, Tampa, Orlando, and Jacksonville hold most of the lights. Kissimmee Prairie and Big Cypress are listed with their DarkSky pages.",
    h1: "Florida light pollution map",
    eyebrow: "FLORIDA",
    lede: [
      "This Florida light pollution map is the dark sky Florida view of the same satellite layer. The peninsula is bright because the cities run down both coasts and through the interior corridor. A dark sky in Florida, on this map, is a specific inland or preserve click, not a statewide condition.",
    ],
    sections: [
      {
        id: "peninsula",
        heading: "Where the peninsula is bright",
        paragraphs: [
          "Miami–Fort Lauderdale, Tampa Bay, Orlando, and Jacksonville are the large bright areas. Coastal barrier islands that look empty by day can still sit in a metro glow. Do not read a statewide zoom as “Florida is either dark or not.”",
        ],
      },
      {
        id: "kissimmee",
        heading: "Kissimmee Prairie and the other Florida records",
        paragraphs: [
          "Our snapshot has three Florida places. Kissimmee Prairie Preserve State Park is a park, year 2016. Big Cypress National Preserve is a park, year 2016. Groveland is a community, year 2023, and it sits near the Orlando side of the state, so a community label there is not a wilderness claim.",
          "Kissimmee Prairie is the place people mean by the preserve’s dark-sky name. We store the category and year and link to the DarkSky International page. We do not store gate hours, burn closures, or a measured SQM. Stephen C. Foster State Park is in Georgia in this coordinate test, so it is not listed as Florida.",
        ],
      },
    ],
    faq: [
      {
        question: "Is Florida a dark sky state?",
        answer:
          "The map says no for the big metros and says nothing automatic about a preserve. Open Kissimmee Prairie or Big Cypress and click.",
      },
      {
        question: "What is listed for dark sky Florida?",
        answer:
          "Kissimmee Prairie Preserve State Park, Big Cypress National Preserve, and the community of Groveland. That is the whole Florida set in this snapshot.",
      },
      {
        question: "Will the prairie be clear this weekend?",
        answer:
          "This page cannot say. Use a forecast before you travel. Our clear-sky page is only the historical fraction of clear nights by month.",
      },
      {
        question: "Why is the map so bright at a statewide zoom?",
        answer:
          "City light covers a large share of a small peninsula. Zoom in before you judge a point.",
      },
    ],
    related: withLinks(en, [
      { href: "/light-pollution-map/georgia", label: "Georgia light pollution map" },
    ]),
  },
  utah: {
    metaTitle: "Utah Dark Sky Map & Light Pollution Map",
    metaDescription:
      "Open the Utah dark sky map. The Wasatch Front is the bright band. Canyon parks, including Natural Bridges, are listed with their DarkSky pages.",
    h1: "Utah dark sky map",
    eyebrow: "UTAH",
    lede: [
      "This Utah dark sky map is also the Utah light pollution map. The two phrases are one tool. Northern Utah along the Wasatch Front is where the lights pile up. Southern and eastern canyon country is where most of the park pins in our snapshot sit.",
    ],
    sections: [
      {
        id: "wasatch",
        heading: "Wasatch Front versus the Colorado Plateau",
        paragraphs: [
          "Salt Lake City, the communities north and south of it, and Utah Valley are the bright band. Antelope Island, East Canyon, Jordanelle, Rockport, Steinaker, and Timpanogos Cave are stored in this snapshot and sit nearer that band than the southern parks do. Timpanogos Cave is stored as an urban night sky place, year 2020, not as a remote park. Snow Canyon is stored as urban, year 2025.",
          "A pin near a metro is a designation record. Click it before you assume the sky matches a canyon park.",
        ],
      },
      {
        id: "canyons",
        heading: "Canyon parks in the snapshot",
        paragraphs: [
          "Natural Bridges National Monument is a park with year 2007, the earliest park year stored for Utah in this copy. Arches, Bryce Canyon, Canyonlands, Capitol Reef, and Zion are parks with later years. So are Cedar Breaks, Dead Horse Point, Goblin Valley, Goosenecks, Hovenweep, Rainbow Bridge (sanctuary), and Fremont Indian State Park. Hovenweep’s pin falls in Utah; the monument is on the Colorado line, so check which unit you are visiting.",
          "Moab, Bluff, Springdale, Torrey, Helper, and Castle Valley are communities. Moab’s community year in this snapshot is 2024. The town sits beside canyon parks and beside its own lights. The label is not a sky measurement.",
        ],
      },
    ],
    faq: [
      {
        question: "What is the oldest Utah park year in this snapshot?",
        answer:
          "Natural Bridges National Monument is stored as 2007. That is a fact about our copy of the directory, not a live audit.",
      },
      {
        question: "Does a long list mean the whole state is dark?",
        answer:
          "No. The Wasatch Front is bright. The list is designations, and several of them are near cities.",
      },
      {
        question: "Is a null year an error?",
        answer:
          "Antelope Island has no year in this snapshot. We leave it blank instead of filling one in.",
      },
      {
        question: "Where do I check access?",
        answer:
          "On the linked DarkSky International page and the land manager. This map does not know if a road is open.",
      },
    ],
    related: withLinks(en, [
      { href: "/light-pollution-map/arizona", label: "Arizona dark sky map" },
      { href: "/light-pollution-map/colorado", label: "Colorado light pollution map" },
    ]),
  },
  oregon: {
    metaTitle: "Oregon Light Pollution Map & Dark Sky Oregon",
    metaDescription:
      "Open the Oregon light pollution map. The Willamette Valley is the bright corridor. The Oregon Outback and high-desert parks are listed with their DarkSky pages.",
    h1: "Oregon light pollution map",
    eyebrow: "OREGON",
    lede: [
      "This Oregon light pollution map is the dark sky Oregon page. Portland and the Willamette Valley hold the state’s brightest band. East of the Cascades the layer is generally darker, which is why the high-desert listings are not interchangeable with a Portland reading.",
    ],
    sections: [
      {
        id: "valley",
        heading: "Willamette Valley and the high desert",
        paragraphs: [
          "Portland, Salem, and Eugene define the bright valley on a statewide view. A dark sky Oregon search that starts in Portland needs a destination, not a zoom-out color.",
          "In this snapshot the places are Antelope (community, 2024), Cottonwood Canyon State Park (park, 2024), Oregon Caves National Monument and Preserve (park, 2024), the Oregon Outback (sanctuary, 2024), Prineville Reservoir State Park (park, 2021), and Sisters (community, 2025). Cottonwood Canyon’s coordinate falls in Oregon, not Washington.",
        ],
      },
      {
        id: "outback",
        heading: "What the Oregon Outback record is",
        paragraphs: [
          "The Oregon Outback is stored as a sanctuary, not as a park and not as a promise that every acre east of the Cascades is equally dark. Sisters is a community west of that sanctuary’s pin, closer to Bend’s region of the map. Click each pin separately.",
          "We do not publish a measured SQM for any of these, and we do not describe road conditions in the Outback.",
        ],
      },
    ],
    faq: [
      {
        question: "Is the Oregon dark sky map only the Outback?",
        answer:
          "The map is the whole state. The Outback is one sanctuary record. The valley is the bright part.",
      },
      {
        question: "Why are several years 2024?",
        answer:
          "That is the designation year stored for those rows. It is not an observation date.",
      },
      {
        question: "Does Sisters mean the town has a wilderness sky?",
        answer:
          "No. Sisters is a community record. Read the place page and click the map.",
      },
      {
        question: "Is there a Washington park in this Oregon list?",
        answer:
          "No. Washington’s own page explains that this snapshot has no pin inside that state.",
      },
    ],
    related: withLinks(en, [
      { href: "/light-pollution-map/washington", label: "Washington light pollution map" },
      { href: "/light-pollution-map/california", label: "California light pollution map" },
    ]),
  },
  michigan: {
    metaTitle: "Michigan Light Pollution Map & Michigan Dark Sky Map",
    metaDescription:
      "Open the Michigan light pollution map. Detroit and the southern Lower Peninsula are the bright area. Headlands, Keweenaw, Beaver Island, and Dr. T.K. Lawless County Park are listed with their DarkSky pages.",
    h1: "Michigan light pollution map",
    eyebrow: "MICHIGAN",
    lede: [
      "This Michigan light pollution map is the Michigan dark sky map for the same layer. The southern Lower Peninsula, especially around Detroit, is the bright region. The Upper Peninsula and the northwest tip of the Lower Peninsula are where you have to look for a darker click.",
    ],
    sections: [
      {
        id: "south",
        heading: "Southern cities are not the Upper Peninsula",
        paragraphs: [
          "Detroit, Ann Arbor, Lansing, Grand Rapids, and the southern interstate corridors dominate the radiance. A reading there does not describe the Keweenaw.",
          "Chicago-area places such as Palos Preserves fall in Illinois in the polygon test, so they are not Michigan listings even though they are nearby on a regional map.",
        ],
      },
      {
        id: "pins",
        heading: "The four Michigan records in this snapshot",
        paragraphs: [
          "Headlands is a park, year 2011, at the northwest tip of the Lower Peninsula. Dr. T.K. Lawless County Park is a park, year 2019, in the south. Keweenaw Dark Sky Park is a park, year 2022, on the Keweenaw Peninsula. Beaver Island State Wildlife Research Area is a sanctuary, year 2024.",
          "Four records are not a tour plan. Access rules differ, and Beaver Island is an island. This page does not describe ferries, seasons, or a measured sky.",
        ],
      },
    ],
    faq: [
      {
        question: "How many Michigan places are in the snapshot?",
        answer:
          "Four: Headlands, Dr. T.K. Lawless County Park, Keweenaw Dark Sky Park, and Beaver Island State Wildlife Research Area.",
      },
      {
        question: "Is Headlands the same kind of place as a community ordinance?",
        answer:
          "It is stored as a park. The southern metro towns are not in the Michigan list at all.",
      },
      {
        question: "Does this include Door County?",
        answer:
          "No. Newport State Park’s pin falls in Wisconsin. It is on the Wisconsin page.",
      },
      {
        question: "Can the map tell me if the Upper Peninsula is clear?",
        answer:
          "It can show modeled light. Clouds are a different dataset, and the clear-night page is climate history.",
      },
    ],
    related: withLinks(en, [
      { href: "/light-pollution-map/wisconsin", label: "Wisconsin light pollution map" },
      { href: "/light-pollution-map/ohio", label: "Ohio light pollution map" },
      { href: "/light-pollution-map/indiana", label: "Indiana light pollution map" },
    ]),
  },
  arizona: {
    metaTitle: "Arizona Dark Sky Map & Light Pollution Map",
    metaDescription:
      "Open the Arizona dark sky map. Phoenix and Tucson are the bright basins. Flagstaff and the canyon and desert parks are listed with their DarkSky pages.",
    h1: "Arizona dark sky map",
    eyebrow: "ARIZONA",
    lede: [
      "This Arizona dark sky map is the light pollution map for Arizona. Phoenix and Tucson are the bright basins. The Colorado Plateau and the southern deserts are different clicks. Flagstaff is in the snapshot as a community, not as a claim that the whole city matches a canyon park.",
    ],
    sections: [
      {
        id: "flagstaff",
        heading: "Flagstaff’s record, and what it is not",
        paragraphs: [
          "Flagstaff, Arizona is stored as a Dark Sky Community with designation year 2001, the earliest year on any Arizona row in this copy. Flagstaff Area National Monuments are a separate park row, year 2016. People search for Flagstaff as a dark sky city because of that community record. The record is a lighting designation. It is not an SQM we measured downtown, and it does not describe Phoenix.",
          "Sedona, Camp Verde, Cottonwood, Big Park / Village of Oak Creek, Fountain Hills, Bisbee, and Tubac are also communities. Fountain Hills and Apache Junction sit in the Phoenix basin. Apache Junction’s row is an urban night sky place, year 2026, for a municipal complex. That is a small site, not a dark region.",
        ],
      },
      {
        id: "parks",
        heading: "Park rows in the snapshot",
        paragraphs: [
          "Grand Canyon National Park (2016), Grand Canyon-Parashant (2014), Petrified Forest (2018), Chiricahua (2021), Organ Pipe Cactus (2026), Oracle State Park (2014), Kartchner Caverns (2017), Pipe Spring (2021), and Tumacácori (2018) are park rows. Saguaro National Park is stored as an urban night sky place, year 2023, not as a park category. We show the stored category instead of “correcting” it.",
          "Organ Pipe’s year is 2026 in this copy. Treat every year as a directory field, then confirm it on the linked page before you repeat it.",
        ],
      },
    ],
    faq: [
      {
        question: "Is Flagstaff listed as a dark sky city?",
        answer:
          "The snapshot lists Flagstaff as a Dark Sky Community, year 2001. “City” in a search usually means that community category. We do not add a ranking or a measured sky.",
      },
      {
        question: "Why is Saguaro not in the park category?",
        answer:
          "Because the snapshot says urban. The official place page is the place to resolve the wording.",
      },
      {
        question: "Does the Grand Canyon pin mean the whole park is one class?",
        answer:
          "No. A park is large. Click the overlook you will use. South Rim facilities and remote north-side points are not the same pixel.",
      },
      {
        question: "Are Phoenix listings dark sites?",
        answer:
          "Fountain Hills and Apache Junction are designations inside a bright basin. Read them as policy records.",
      },
    ],
    related: withLinks(en, [
      { href: "/light-pollution-map/utah", label: "Utah dark sky map" },
      { href: "/light-pollution-map/california", label: "California light pollution map" },
    ]),
  },
  minnesota: {
    metaTitle: "Minnesota Light Pollution Map",
    metaDescription:
      "Open the Minnesota light pollution map. The Twin Cities are the bright core. Boundary Waters and Voyageurs are listed with their DarkSky pages.",
    h1: "Minnesota light pollution map",
    eyebrow: "MINNESOTA",
    lede: [
      "This Minnesota light pollution map opens on Minnesota. The Twin Cities are the bright core; Duluth and the regional cities are smaller bright spots. The north is where the two designated records in this snapshot sit.",
    ],
    sections: [
      {
        id: "north",
        heading: "Two northern records, and one Canadian park that is not Minnesota",
        paragraphs: [
          "Boundary Waters Canoe Area Wilderness is stored as a sanctuary, year 2020. Voyageurs National Park is stored as a park, year 2020. Those are the Minnesota rows.",
          "Quetico Provincial Park is in the broader dataset, and its coordinate falls in Ontario. It is not a Minnesota listing. If you are crossing the border, that is a different park authority and a different page in the directory.",
        ],
      },
      {
        id: "cities",
        heading: "Do not carry a Twin Cities reading north",
        paragraphs: [
          "A click in Minneapolis or St. Paul describes that basin. It does not describe a lake in the Boundary Waters. The wilderness is also not “zero light” by virtue of a sanctuary label. Click the area you will camp, and remember that aurora, clouds, and the Moon are separate from this layer.",
        ],
      },
    ],
    faq: [
      {
        question: "How many Minnesota places are listed?",
        answer: "Two: Boundary Waters Canoe Area Wilderness and Voyageurs National Park.",
      },
      {
        question: "Is the Boundary Waters a measured Bortle 1 site on this page?",
        answer: "No. We do not publish a measured class for it. The map will give an approximate value at the point you click.",
      },
      {
        question: "Why mention Quetico?",
        answer: "Because it is easy to group with the Boundary Waters and it is not in Minnesota in this coordinate test.",
      },
      {
        question: "Does this page include a Minnesota average?",
        answer: "No. We did not compute a state average. The national table is area-weighted and is explained on the US page.",
      },
    ],
    related: withLinks(en, [
      { href: "/light-pollution-map/wisconsin", label: "Wisconsin light pollution map" },
    ]),
  },
  wisconsin: {
    metaTitle: "Wisconsin Light Pollution Map",
    metaDescription:
      "Open the Wisconsin light pollution map. Milwaukee and Madison are the bright metros. Newport State Park in Door County is listed with its DarkSky page.",
    h1: "Wisconsin light pollution map",
    eyebrow: "WISCONSIN",
    lede: [
      "This Wisconsin light pollution map opens on Wisconsin. The southeast, around Milwaukee, and the Madison area are the bright side. The north is darker on the satellite layer, but this snapshot contains only one designated place in the state.",
    ],
    sections: [
      {
        id: "newport",
        heading: "Newport State Park is the only in-state record",
        paragraphs: [
          "Newport State Park is stored as a park, year 2017. Its coordinate falls in Door County, Wisconsin. It is the only Wisconsin row. Headlands and Keweenaw are in Michigan. We do not borrow them to make this page look fuller.",
          "Door County is not Milwaukee. A night planned for Newport has to be read at Newport. The park’s access rules are on the land manager’s site and the linked place page.",
        ],
      },
      {
        id: "south",
        heading: "The southeast is a metro sky",
        paragraphs: [
          "Milwaukee, Racine, Kenosha, and Madison are ordinary bright cities on this layer. Rural counties between them and Door County are not automatically designated and are not automatically dark. Click the county you mean.",
        ],
      },
    ],
    faq: [
      {
        question: "Why is the Wisconsin list so short?",
        answer:
          "Because the snapshot has one Wisconsin coordinate. A short list is the honest list.",
      },
      {
        question: "Is Door County dark everywhere?",
        answer:
          "No. Newport is one park. The rest of the peninsula still needs a click, and town lights still count.",
      },
      {
        question: "Can I see the Milky Way there?",
        answer:
          "This page does not promise that. Darkness, clouds, and the Moon all have to cooperate. The Milky Way guide explains the difference.",
      },
      {
        question: "Where is the Michigan list?",
        answer: "On the Michigan light pollution map, which has its own four records.",
      },
    ],
    related: withLinks(en, [
      { href: "/light-pollution-map/michigan", label: "Michigan light pollution map" },
      { href: "/light-pollution-map/minnesota", label: "Minnesota light pollution map" },
      { href: "/light-pollution-map/illinois", label: "Illinois light pollution map" },
    ]),
  },
  ohio: {
    metaTitle: "Ohio Light Pollution Map",
    metaDescription:
      "Open the Ohio light pollution map. Cleveland, Columbus, and Cincinnati cover most of the state with light. Geauga Observatory Park and Fry Family Park are listed with their DarkSky pages.",
    h1: "Ohio light pollution map",
    eyebrow: "OHIO",
    lede: [
      "This Ohio light pollution map opens on a state with three large metros and a lot of towns between them. Cleveland, Columbus, and Cincinnati are the bright anchors. An Ohio dark-sky search is usually a search for a pocket, not for an empty state.",
    ],
    sections: [
      {
        id: "metros",
        heading: "Three metros and the land between them",
        paragraphs: [
          "The satellite layer over Ohio is mottled rather than split into one wild half and one urban half. Interstates and county seats keep radiance spread out. Southeastern Ohio is often the less bright part of a statewide view, and “less bright” is still a click, not a class we assign to a region.",
        ],
      },
      {
        id: "two",
        heading: "Two records, different categories",
        paragraphs: [
          "Geauga Observatory Park is stored as a park, year 2011, east of Cleveland. Fry Family Park is stored as an urban night sky place, year 2021. An urban night sky place can be a good lighting project inside a town. It is not a remote sky. We do not add other Ohio observatories that are absent from the snapshot.",
        ],
      },
    ],
    faq: [
      {
        question: "Is Ohio too bright to bother opening the map?",
        answer:
          "No. The differences between a downtown and a rural county still show. They are just smaller than the differences in Utah or west Texas.",
      },
      {
        question: "What places are listed?",
        answer: "Geauga Observatory Park and Fry Family Park. That is the full Ohio set in this copy.",
      },
      {
        question: "Will you add a city page for Cleveland or Columbus?",
        answer: "Not in this set. Search the city on the map and read the point.",
      },
      {
        question: "Is Geauga’s year a measurement?",
        answer: "No. 2011 is the designation year stored with the row.",
      },
    ],
    related: withLinks(en, [
      { href: "/light-pollution-map/michigan", label: "Michigan light pollution map" },
      { href: "/light-pollution-map/pennsylvania", label: "Pennsylvania light pollution map" },
      { href: "/light-pollution-map/indiana", label: "Indiana light pollution map" },
    ]),
  },
  washington: {
    metaTitle: "Washington Light Pollution Map",
    metaDescription:
      "Open the Washington light pollution map. The Puget Sound cities are the bright side. This list has no DarkSky International place whose pin falls inside the state.",
    h1: "Washington light pollution map",
    eyebrow: "WASHINGTON",
    lede: [
      "This Washington light pollution map opens on Washington state, not on Washington, D.C. Seattle, Tacoma, and the rest of Puget Sound are the bright side. The Olympic Peninsula and the country east of the Cascades look darker on the same layer. Darker is not a designation.",
    ],
    sections: [
      {
        id: "gap",
        heading: "No designated pin falls inside the state in this snapshot",
        paragraphs: [
          "We tested every place coordinate in our DarkSky International copy against state polygons. None land in Washington. Cottonwood Canyon State Park is in Oregon. We will not invent an Olympic or Mount Rainier designation to fill the gap.",
          "If a designation was added after this copy was saved, it will be missing here. Use the linked organization for anything newer, and use the map for the light pattern regardless.",
        ],
      },
      {
        id: "pattern",
        heading: "How to use the map anyway",
        paragraphs: [
          "Click the trailhead or shore you mean. A Seattle click describes Seattle. A click on the outer Olympic coast describes that pixel, still as a model, still without a promise about clouds. The Oregon page next door has the Outback and the other Oregon rows if you are comparing the Northwest.",
          "The Cascades affect weather more than they affect this satellite product. The clear-night climate page is the historical cloud tool. It is not a weekend forecast.",
        ],
      },
    ],
    faq: [
      {
        question: "Are there really no dark sky parks in Washington?",
        answer:
          "This snapshot has none whose coordinates fall in the state. That is not a claim about the future, and it is not a claim that rural Washington is bright.",
      },
      {
        question: "Why does the state still have a page?",
        answer:
          "Because the light pattern is real and the map can be centered correctly. An empty designation list is part of the page, not a reason to fake entries.",
      },
      {
        question: "Is this Washington, D.C.?",
        answer: "No. The view is the Pacific Northwest state.",
      },
      {
        question: "Where are the nearest listed places?",
        answer: "On the Oregon light pollution map. Do not treat them as Washington parks.",
      },
    ],
    related: withLinks(en, [
      { href: "/light-pollution-map/oregon", label: "Oregon light pollution map" },
    ]),
  },
  pennsylvania: {
    metaTitle: "Pennsylvania Light Pollution Map & Dark Sky Map",
    metaDescription:
      "Open a Pennsylvania light pollution map for approximate Bortle class, then browse designated dark-sky places stored for this state.",
    h1: "Pennsylvania light pollution map",
    eyebrow: "PENNSYLVANIA",
    lede: [
      "This Pennsylvania light pollution map is the annual satellite night-light layer opened on Pennsylvania. A light pollution map Pennsylvania search, a Pennsylvania dark sky map, a dark sky map Pennsylvania search, and a dark sky Pennsylvania map are the same page. Color tracks modeled upward light. It is not a legal dark-sky boundary, and it is not a sky measured with a meter.",
      "Philadelphia and Pittsburgh are the bright ends of the state. Cherry Springs State Park is the one designated place stored for Pennsylvania, in the north-central interior rather than in either metro. Click the point you will use for an approximate Bortle class and an SQM-like estimate. Neither number is a forecast for tonight.",
    ],
    sections: [
      {
        id: "pattern",
        heading: "Bright metros and the quieter interior",
        paragraphs: [
          "On a statewide view the bright areas follow the cities. The southeast is Philadelphia and its suburbs. The southwest is Pittsburgh. Harrisburg, the Lehigh Valley around Allentown and Bethlehem, and the Scranton and Wilkes-Barre area keep their own pools of light along the highways between those ends. Pennsylvania is a populated state. The layer is mottled, not a clean split between one wild half and one urban half.",
          "The north-central interior is the less bright part of that same view. Less bright is not a Bortle class assigned to a county, and it is not a promise that a ridge pullout matches a park pin. Small towns, highway services, and main streets still show up. A reading in Philadelphia or downtown Pittsburgh describes that basin. It does not travel to Cherry Springs, and it does not describe the ridges in between.",
          "This page does not publish a Pennsylvania average SQM and does not rank towns from darkest to brightest. Most of the land is not a downtown, so one state number would describe empty land more than a neighborhood or a campground. The country table on the rankings page is a different calculation, explained on the US page and on About and Data. Use the map for the point you mean.",
        ],
      },
      {
        id: "places",
        heading: "The designated place stored for this state",
        paragraphs: [
          "Cherry Springs State Park is stored as a Dark Sky Park with designation year 2008. It is the only Pennsylvania row whose coordinate falls inside the state in this copy. The pin is in north-central Pennsylvania, in Potter County, far from Philadelphia and Pittsburgh. The stored area is about 4.3 square kilometers. That is the park record, not the whole northern tier. The link on the row opens the DarkSky International place page.",
          "A dark sky park label is a designation. It does not record a measured Bortle class, and it does not mean the sky is Bortle 1. People look up Cherry Springs because of that park record. The record is in this snapshot. The sky you get still depends on where you stand, on clouds, and on the Moon. Clouds and the Moon are not this layer.",
          "No other Pennsylvania observatory, state park, or town is added to fill the list. If a designation was saved after this copy, it is missing here. Use the linked organization for anything newer. Absence is not proof that a forest has no dark sky. It means this page will not call that forest designated.",
        ],
      },
      {
        id: "reading",
        heading: "How to read a pin",
        paragraphs: [
          "The map on this page opens centered on Pennsylvania. Click the park pin, or click the overlook you will actually use. The panel shows an approximate Bortle class and an SQM-like value made from annual satellite night lights by the simplified logarithmic shortcut documented on the About and Data page. It is not a handheld sky quality meter pointed at the zenith, and it is not a full atmospheric model.",
          "Park rules, seasonal road closures, and fees live on the land manager site and on the linked place page. This page does not invent them. A designation in Ohio or New York does not describe a Pennsylvania point. Ohio has its own light pollution map if you are comparing the western border. Neighbors without a state page are still on the US map.",
          "The clear-night climate page is a historical monthly cloud record for a point you choose. It is not a weekend forecast and not a promise that the Milky Way will be up. Short-range cloud and Moon notes on the full map, after you click, are still not a guarantee.",
        ],
      },
    ],
    faq: [
      {
        question: "Is the Pennsylvania dark sky map a different page?",
        answer:
          "No. Pennsylvania dark sky map, dark sky map Pennsylvania, and the Pennsylvania light pollution map are this page. The color is satellite light. The dot is the designated place.",
      },
      {
        question: "Is Cherry Springs listed as Bortle 1?",
        answer:
          "No. The snapshot stores a Dark Sky Park with year 2008. It does not store a measured class. Click the pin for an approximate class, and treat that number as a model.",
      },
      {
        question: "Does a Philadelphia reading describe the north-central interior?",
        answer:
          "No. City basins and Cherry Springs are different clicks. Distance inside one state still matters.",
      },
      {
        question: "Is there a Pennsylvania average or a darkest-town ranking?",
        answer:
          "No. This page does not compute either one. The map is the lookup.",
      },
      {
        question: "Can this page say if tonight is clear at Cherry Springs?",
        answer:
          "No. Use a forecast before you travel. The clear-sky page is only the historical fraction of clear nights by month.",
      },
    ],
    related: withLinks(en, [
      { href: "/light-pollution-map/ohio", label: "Ohio light pollution map" },
    ]),
  },
  illinois: {
    metaTitle: "Illinois Light Pollution Map & Illinois Dark Sky Map",
    metaDescription:
      "Open an Illinois light pollution map for approximate Bortle class, then browse designated dark-sky places stored for this state.",
    h1: "Illinois light pollution map",
    eyebrow: "ILLINOIS",
    lede: [
      "This Illinois light pollution map is the annual satellite night-light layer opened on Illinois. An Illinois dark sky map, a dark sky map Illinois search, a dark sky Illinois map search, and a dark sky park Illinois map search land here too. There is no second URL for the park row. Color is modeled upward light from the annual composite, not a meter reading and not a certification boundary.",
      "Chicago and its collar counties are the bright mass in the northeast. Four designated places are stored for this state. Three of them sit in that Chicago region. One park row sits farther south. Click the point you mean. An approximate Bortle class at Homer Glen does not describe the rest of Illinois, and a community label does not mean the sky is dark.",
    ],
    sections: [
      {
        id: "pattern",
        heading: "Chicago, the other cities, and the rest of the state",
        paragraphs: [
          "A statewide view is dominated by the Chicago region: the city, the north suburbs, the western suburbs, and the south and southwest suburbs form one bright area. A second bright patch sits on the Illinois side of the St. Louis area. Rockford, Peoria, Bloomington, Springfield, Champaign-Urbana, and the cities of southern Illinois are smaller pools of light, not empty counties.",
          "Rural Illinois between those cities is often less bright than Chicago on the same layer. Less bright is a reason to click, not a class this page assigns to a county and not a ranking of towns. Southern Illinois is not automatically a dark-sky park because it is far from Chicago. Northern Illinois is not automatically bright at every pixel just because Chicago is in the state. The pixel you click is the reading.",
          "This page does not publish an Illinois average SQM. An average would be pulled around by the size of the Chicago region and by the amount of rural land, and it would still not tell you the sky at a preserve gate. The rankings page explains country-scale averages. They are not a substitute for a click in Illinois.",
        ],
      },
      {
        id: "places",
        heading: "Designated places stored for this state",
        paragraphs: [
          "Four rows fall inside Illinois. Homer Glen is a Dark Sky Community, year 2011, in the southwest suburbs. Hawthorn Woods is a Dark Sky Community, year 2020, in the north suburbs. Palos Preserves is an Urban Night Sky Place, year 2021, on the southwest side of the Chicago area. Middle Fork River Forest Preserve is a Dark Sky Park, year 2018, in east-central Illinois, well south of the collar counties and near the Indiana line.",
          "The two communities and the urban place are lighting-policy records inside or beside a major metro. An urban night sky place can be a serious lighting project and still sit under city skyglow. Do not read Palos, Homer Glen, or Hawthorn Woods as remote dark sites. Middle Fork is the park row, and it is a different part of the state. Its park category is still a designation, not a measured Bortle class and not Bortle 1.",
          "That is the whole Illinois set in this snapshot. We do not add other forest preserves, college observatories, or towns that are absent from the copy. A dark sky park Illinois map is this page, filtered by the one park row plus the three other records, not a separate product.",
        ],
      },
      {
        id: "reading",
        heading: "How to read a pin",
        paragraphs: [
          "Open the embedded map, then click the pin or the trailhead you will use. The class and the SQM-like value come from annual satellite night lights through the simplified shortcut on the About and Data page. They compare places. They do not replace a sky quality meter held overhead, and they do not include tonight's clouds or the Moon.",
          "Homer Glen and Middle Fork share a state and almost nothing else about the sky. Read each pin on its own. The stored areas are local: these are town and preserve records, not a designation draped over northern Illinois. Access rules and hours are on the land manager site and the linked place page.",
          "Wisconsin and Indiana have their own pages if you are crossing a border. A place listed there is not an Illinois place. The clear-night climate page is monthly history. It will not tell you whether Saturday is clear.",
        ],
      },
    ],
    faq: [
      {
        question: "Are the Chicago-area listings dark sites?",
        answer:
          "No. Homer Glen and Hawthorn Woods are community records. Palos Preserves is an urban night sky place. All three sit in the Chicago region. Read them as designations, then click the map.",
      },
      {
        question: "Where is the dark sky park in Illinois?",
        answer:
          "Middle Fork River Forest Preserve is the park row, year 2018, in east-central Illinois. It is listed on this page. There is no separate park map.",
      },
      {
        question: "How many Illinois places are in this snapshot?",
        answer:
          "Four: Homer Glen, Hawthorn Woods, Palos Preserves, and Middle Fork River Forest Preserve.",
      },
      {
        question: "Does this page rank Illinois cities by darkness?",
        answer:
          "No. There is no city score and no state average SQM. Click the point you mean.",
      },
      {
        question: "Will the map tell me if the sky is clear tonight?",
        answer:
          "No. The layer is an annual night-light composite. Weather is a different question, and this page does not forecast it.",
      },
    ],
    related: withLinks(en, [
      { href: "/light-pollution-map/wisconsin", label: "Wisconsin light pollution map" },
      { href: "/light-pollution-map/indiana", label: "Indiana light pollution map" },
    ]),
  },
  indiana: {
    metaTitle: "Indiana Light Pollution Map & Indiana Dark Sky Map",
    metaDescription:
      "Open an Indiana light pollution map for approximate Bortle class, then browse designated dark-sky places stored for this state.",
    h1: "Indiana light pollution map",
    eyebrow: "INDIANA",
    lede: [
      "This Indiana light pollution map is the annual satellite night-light layer opened on Indiana. An Indiana dark sky map and a dark sky map Indiana search are the same page. The color is modeled night light. A dark sky Indiana search that expects a ranked list of towns will not find one here.",
      "Indianapolis is the bright center. The northwest shore is bright for a different reason: it sits against the Chicago region. Beverly Shores is the only designated place stored for this state, and it is on that shore. Click it for an approximate Bortle class. The community label is not a measurement, and it is not Bortle 1.",
    ],
    sections: [
      {
        id: "pattern",
        heading: "Indianapolis, the northwest shore, and the rest",
        paragraphs: [
          "Indianapolis and its suburbs dominate the middle of a statewide view. The northwest, around Gary and Hammond and along Lake Michigan, is a second bright area because it is part of the larger Chicago shore, not because it is a separate small town. Fort Wayne, South Bend, Lafayette, Bloomington, and Evansville are smaller bright spots. Highways and county seats keep light spread between them.",
          "Southern and some rural parts of Indiana often look less bright than Indianapolis on the same layer. That is a pattern, not a scoreboard. This page does not name a darkest town and does not publish an Indiana average SQM. A less bright county still has a courthouse square and a highway. Click the place you will stand.",
          "An Indianapolis click describes Indianapolis. It does not describe the lake shore, and it does not describe a forest two hours south. Indiana is small enough that city light reaches a long way on a satellite product, and large enough that the corners are not the same pixel.",
        ],
      },
      {
        id: "places",
        heading: "The designated place stored for this state",
        paragraphs: [
          "Beverly Shores is stored as a Dark Sky Community, year 2014. The coordinate falls on the Lake Michigan shore in northwest Indiana. The stored area is about 15 square kilometers. It is a town record for a lighting policy. It is the only Indiana row in this snapshot.",
          "People sometimes expect the Indiana Dunes to appear as a dark sky park beside Beverly Shores. That park is not in this copy, so this page does not list it and does not borrow a designation for it. Beverly Shores remains a community next to a bright industrial shore. A community can care about lighting and still look bright from a satellite. Both facts can be true.",
          "We do not add other Indiana observatories or state parks to make the list look longer. If a designation is newer than this snapshot, it is missing until the copy is updated. The linked organization is the place to check. The map still shows night lights either way.",
        ],
      },
      {
        id: "reading",
        heading: "How to read a pin",
        paragraphs: [
          "Click Beverly Shores if that is the place you mean, and read the approximate Bortle class and SQM-like value as a model of annual satellite night lights. The shortcut is the one on the About and Data page. It is not a sky quality meter reading taken on the beach, and it does not turn the community designation into a darkness grade.",
          "The northwest shore is a poor place to assume darkness from a label. Chicago's light and the industrial cities are in the same view. If you want a different part of Indiana, click that part. Do not carry the Beverly Shores row across the state.",
          "Illinois, Ohio, and Michigan each have a state page if your trip crosses a border. Their pins are not Indiana pins. Access, local ordinances, and beach rules are on the town and land manager sites. This page does not restate them, and it does not forecast clouds.",
        ],
      },
    ],
    faq: [
      {
        question: "Why is the Indiana list only Beverly Shores?",
        answer:
          "Because that is the only coordinate in this snapshot that falls inside Indiana. A short list is the honest list.",
      },
      {
        question: "Is Beverly Shores a measured dark sky?",
        answer:
          "No. It is a Dark Sky Community, year 2014, which records a lighting policy. Click the pin for an approximate class. The class is a model.",
      },
      {
        question: "Is Indiana Dunes listed as a dark sky park?",
        answer:
          "Not in this copy. We do not add it to sit beside Beverly Shores. Use the map if you want the light pattern there anyway.",
      },
      {
        question: "Does Indianapolis count as the Indiana dark sky map?",
        answer:
          "The map includes Indianapolis, and Indianapolis is bright. The dark sky wording is the same page, not a second map that hides the cities.",
      },
      {
        question: "Is there a state average or a tonight forecast?",
        answer:
          "Neither. There is no Indiana average SQM here, and the annual layer is not a weather forecast.",
      },
    ],
    related: withLinks(en, [
      { href: "/light-pollution-map/illinois", label: "Illinois light pollution map" },
      { href: "/light-pollution-map/ohio", label: "Ohio light pollution map" },
      { href: "/light-pollution-map/michigan", label: "Michigan light pollution map" },
    ]),
  },
  georgia: {
    metaTitle: "Georgia Light Pollution Map & Georgia Dark Sky Map",
    metaDescription:
      "Open a Georgia light pollution map for approximate Bortle class, then browse designated dark-sky places stored for this state.",
    h1: "Georgia light pollution map",
    eyebrow: "GEORGIA",
    lede: [
      "This Georgia light pollution map is the annual satellite night-light layer opened on Georgia. A Georgia dark sky map and a dark sky map Georgia search are this same page. Atlanta is the bright core. Stephen C. Foster State Park is the one designated place stored for the state, and it is in the far southeast, not in the metro.",
      "Click the point you will use. An approximate Bortle class and an SQM-like estimate come from annual satellite night lights. They are not a meter reading, not a town ranking, and not a forecast for tonight. A park designation is not Bortle 1.",
    ],
    sections: [
      {
        id: "pattern",
        heading: "Atlanta and the rest of Georgia",
        paragraphs: [
          "The Atlanta region is the dominant bright area: the city and the suburbs spread across the north-central part of the state. Savannah on the coast, Augusta, Macon, Columbus, and Athens are smaller bright areas. Interstates keep light strung between them. A statewide view that looks dark in the south is still a screening picture. It is not a class for a county.",
          "Southeastern Georgia, including the Okefenokee country, is far from Atlanta on this layer. Far is not the same as empty, and it is not the same as designated. Towns, highways, and the coast have their own lights. A click in midtown Atlanta describes midtown Atlanta. It does not describe a swamp boardwalk, and a click on the boardwalk does not describe Savannah.",
          "This page does not publish a Georgia average SQM and does not rank cities or counties. The country rankings elsewhere on the site are area-weighted national figures. They are the wrong tool for a campsite. Use the map.",
        ],
      },
      {
        id: "places",
        heading: "The designated place stored for this state",
        paragraphs: [
          "Stephen C. Foster State Park is stored as a Dark Sky Park, year 2016. The coordinate falls in southeastern Georgia, in the Okefenokee, near the Florida line. The Florida page says the same thing: this park is not a Florida row. The stored area is about 0.32 square kilometers. That is a small park record. It is not a designation stretched across the whole swamp or the wildlife refuge around it.",
          "The category is park and the year is 2016. Neither field is a measured SQM, and neither one means Bortle 1. The link opens the DarkSky International place page. Gate hours, boat access, and fire rules are the park's to publish. We do not copy them here and we do not invent them.",
          "No other Georgia place is in this snapshot. We do not add Atlanta-area parks, north Georgia mountains, or coastal islands to look more complete. If you need a place that is not listed, the map still shows the light pattern. It will not call that place designated.",
        ],
      },
      {
        id: "reading",
        heading: "How to read a pin",
        paragraphs: [
          "Center the map on Georgia, then click Stephen C. Foster if that is the visit, or click the town you are actually sleeping in. The panel's Bortle class is a simplified bin of an SQM-like value. Both come from the annual night-light composite through the shortcut documented on About and Data. A physical sky quality meter would be looking at the sky overhead on one night. This map is not that instrument.",
          "Do not treat the Okefenokee as one pixel. The stored pin is the park record. Land a few kilometers away can differ, and the refuge is larger than 0.32 square kilometers. Click the spot you mean. The park label does not paint the swamp a single class.",
          "Florida is the neighboring page, and North Carolina is the page to the north. Their designated places stay on those pages. The clear-night climate tool is historical cloud cover by month. It is not a forecast for this weekend.",
        ],
      },
    ],
    faq: [
      {
        question: "Is Stephen C. Foster in Georgia or Florida?",
        answer:
          "In this coordinate test it falls in Georgia. It is listed here and not on the Florida page.",
      },
      {
        question: "Does the designation cover the whole Okefenokee?",
        answer:
          "No. The stored area is about 0.32 square kilometers, and the category is a park row for Stephen C. Foster State Park. We do not expand it to the surrounding refuge.",
      },
      {
        question: "Is the park a measured Bortle 1 site?",
        answer:
          "No. Year 2016 is the designation year in the snapshot. Click the pin for an approximate class, and keep the word approximate.",
      },
      {
        question: "Why is there only one Georgia place?",
        answer:
          "Because only one stored coordinate falls inside the state. Other landscapes can still be darker or brighter on the map without a designation.",
      },
      {
        question: "Does this page include a Georgia average or a city ranking?",
        answer:
          "No. Atlanta is described as the bright core because that is what the statewide pattern shows. It is not a ranked score, and there is no state average SQM.",
      },
    ],
    related: withLinks(en, [
      { href: "/light-pollution-map/florida", label: "Florida light pollution map" },
      { href: "/light-pollution-map/north-carolina", label: "North Carolina light pollution map" },
    ]),
  },
  "north-carolina": {
    metaTitle: "North Carolina Light Pollution Map & Dark Sky Map",
    metaDescription:
      "Open a North Carolina light pollution map for approximate Bortle class, then browse designated dark-sky places stored for this state.",
    h1: "North Carolina light pollution map",
    eyebrow: "NORTH CAROLINA",
    lede: [
      "This North Carolina light pollution map is the annual satellite night-light layer opened on North Carolina. A light pollution map North Carolina search and a dark sky map North Carolina search are the same page. The Piedmont cities are the bright side. The mountains and the Outer Banks are different clicks, and they are not the same as each other.",
      "Three designated places are stored for this state: two small park rows in the western mountains, and Cape Lookout National Seashore on the coast. A designation is not a measured Bortle class and not Bortle 1. Click the point for an approximate class and an SQM-like estimate from annual satellite night lights. This page does not forecast tonight.",
    ],
    sections: [
      {
        id: "pattern",
        heading: "The Piedmont crescent, the mountains, and the coast",
        paragraphs: [
          "Charlotte, the Raleigh and Durham area, Greensboro, and Winston-Salem form the bright crescent through the Piedmont, with the interstate corridor tying them together. That is the bright side of a statewide view. Wilmington and the beach towns are a separate bright edge on the coast. The layer does not go blank just because a point is east of Raleigh or west of Charlotte.",
          "The western mountains are often the less bright part of the same view, and Asheville is still a city inside those mountains. Less bright is not a Bortle class for the Blue Ridge, and it is not a ranking of counties. A cove, a ski town, and a trailhead can disagree. Click the one you will use.",
          "There is no North Carolina average SQM on this page and no darkest-town list. A state number would mix Charlotte with a mountain hollow and call the mix an answer. It is not. The map is the lookup. Country averages, if you need that different question, are explained on the rankings page.",
        ],
      },
      {
        id: "places",
        heading: "Designated places stored for this state",
        paragraphs: [
          "Mayland Earth to Sky Park and Bare Dark Sky Observatory is stored as a Dark Sky Park, year 2014. The pin is in the western mountains. The stored area is about 0.02 square kilometers, so this is a small site, not a designation of the surrounding range. Pisgah Astronomical Research Institute is a separate Dark Sky Park, year 2020, also in the western mountains and on a different pin farther south. Its stored area is about 0.81 square kilometers. Two park rows in one mountain region are still two places.",
          "Cape Lookout National Seashore is stored as a Dark Sky Park, year 2021, with a stored area of about 117 square kilometers. The pin sits on the Outer Banks. On the coastline used for this state test, that coordinate falls in the water, so the usual rule would have dropped it. It is kept because the seashore is in North Carolina and the miss is the shoreline, not a different state. It is not a mountain park and not a stand-in for the other two rows.",
          "No other North Carolina community, park, or observatory is added. The Blue Ridge Parkway, the national forests, and the rest of the coast are not given designations they do not have in this snapshot. You can still click them. The click is light, not a certificate.",
        ],
      },
      {
        id: "reading",
        heading: "How to read a pin",
        paragraphs: [
          "Use the map on this page and click the pin you mean. Mayland does not describe Pisgah, and neither mountain pin describes Cape Lookout. The approximate Bortle class and the SQM-like value are the simplified reading of annual satellite night lights documented on About and Data. They are not a sky quality meter at the observatory, and they are not a limiting magnitude.",
          "Cape Lookout is a seashore. Getting there is not the same as pulling off a mountain road. Ferry, season, and closure rules belong to the National Park Service and the linked place page. This site does not invent them. The mountain sites are small. A designation on a fraction of a square kilometer does not paint the county.",
          "Georgia is the neighboring state page to the south. Other neighbors do not have state pages in this set; they remain on the US map. The clear-night climate page is monthly history, not a coastal forecast and not a mountain forecast.",
        ],
      },
    ],
    faq: [
      {
        question: "Is the North Carolina dark sky map a separate URL?",
        answer:
          "No. Dark sky map North Carolina and the North Carolina light pollution map are this page.",
      },
      {
        question: "Why is Cape Lookout listed if the pin falls in the water?",
        answer:
          "The state test uses a coastline that puts this Outer Banks coordinate in the water. The seashore is in North Carolina, so the row is kept instead of dropped. The gap is the shoreline geometry.",
      },
      {
        question: "Do the two mountain parks mean the mountains are one dark region?",
        answer:
          "No. They are two small park records, years 2014 and 2020. Click each pin. Asheville and the towns between them are still on the map.",
      },
      {
        question: "Is any of these places measured as Bortle 1?",
        answer:
          "No. The snapshot stores park categories and designation years. It does not store a measured class. The map's class is an approximation.",
      },
      {
        question: "Is there a North Carolina average or a clear-tonight flag?",
        answer:
          "No average SQM is published here, and this page does not say whether tonight is clear. Check a forecast before you travel.",
      },
    ],
    related: withLinks(en, [
      { href: "/light-pollution-map/georgia", label: "Georgia light pollution map" },
    ]),
  },
  parks: {
    metaTitle: "Dark Sky Parks, Reserves, Sanctuaries & Communities",
    metaDescription:
      "Browse dark sky parks, reserves, sanctuaries, communities, and urban night sky places on a world map. Each name links to its DarkSky International page.",
    h1: "Dark sky parks",
    eyebrow: "DIRECTORY",
    lede: [
      "This is a directory of dark sky parks and the other place types in our snapshot of DarkSky International’s public list: parks, reserves, sanctuaries, communities, and urban night sky places. International dark sky parks and US dark sky parks are both in the list when their coordinates are in the copy.",
      "The map is the dark sky park map. Dots are the snapshot. Color under them is satellite light, not a certification layer.",
    ],
    sections: [
      {
        id: "categories",
        heading: "What the categories mean here",
        paragraphs: [
          "A dark sky park, a dark sky reserve, and a dark sky sanctuary are different rows in the source list. We keep the stored category. A dark sky community is a place with a lighting policy; it can sit in a bright metro. An urban night sky place is a smaller lit-area designation. “Dark sky preserve” and “night sky reserve” in ordinary speech are not extra categories in this dataset. If a row says reserve, it is a reserve. If it does not, we do not relabel it.",
          "A dark sky city search often means a community. Flagstaff is the clearest example in this copy: community, year 2001. Kissimmee Prairie Preserve State Park is the Florida park row, year 2016. Texas and Colorado park questions belong to those state pages as well as to this list.",
        ],
      },
      {
        id: "limits",
        heading: "What this directory refuses to invent",
        paragraphs: [
          "We do not store a silver tier, gold tier, or any other tier. A search for an international dark sky park silver tier has to be answered on the organization’s own page. We also do not have a row named International Dark Sky Discovery Center, so we do not describe one.",
          "“Near me” is not a pre-ranked radius. Use your location on the map, or search a town. The list below is alphabetical within the filter, not sorted by your house. IDA still appears in older writing; the place links we store are on darksky.org.",
          "Best dark sky parks in the United States are not ranked here. A long US list is not an ordering. Click the park and read the modeled light, then check access. National park in a name means the source used that name. We do not audit land status.",
        ],
      },
    ],
    faq: [
      {
        question: "What is a dark sky community?",
        answer:
          "In this snapshot it is a category for a town or district recognized for its lighting policy. It is not a measurement that the night sky there is pristine. Flagstaff’s row is the usual example people mean.",
      },
      {
        question: "Do you show silver-tier international dark sky parks?",
        answer:
          "No. Tiers are not a field in our copy. The place page we link may discuss them. We will not guess.",
      },
      {
        question: "How do I find a dark sky park near me?",
        answer:
          "Use your location or search on the map and look at the dots around that view. This page does not calculate a driving radius.",
      },
      {
        question: "Are all international dark sky places included?",
        answer:
          "Only the ones in this offline snapshot. Newer designations can be missing. The link on each row is the source for that row.",
      },
      {
        question: "Is a dark sky zone the same as a park?",
        answer:
          "We do not map a separate “zone” product. The dots are places. The color is radiance.",
      },
    ],
    related: withLinks(en, [
      { href: "/light-pollution-map/texas", label: "Dark sky parks in Texas" },
      { href: "/light-pollution-map/colorado", label: "Dark sky parks in Colorado" },
      { href: "/light-pollution-map/florida", label: "Kissimmee Prairie and other Florida records" },
      { href: "/light-pollution-map/arizona", label: "Flagstaff and other Arizona records" },
      { href: "/light-pollution-map/pennsylvania", label: "Cherry Springs in Pennsylvania" },
      { href: "/light-pollution-map/georgia", label: "Stephen C. Foster in Georgia" },
      { href: "/light-pollution-map/north-carolina", label: "North Carolina park records" },
    ]),
  },
  "milky-way": {
    metaTitle: "Where to See the Milky Way",
    metaDescription:
      "Learn when a darker sky, a low Moon, clear weather, and the season line up for the Milky Way, then open the light pollution map for a place.",
    h1: "Where to see the Milky Way",
    eyebrow: "GUIDE",
    lede: [
      "Where can you see the Milky Way? From a place where skyglow, moonlight, and clouds are all low enough, and at a time of year when the bright part of the galaxy is above your horizon. There is no single pin that works every night.",
      "This page is the explanation. The map is the lookup. A milky way visibility map, in the sense of a layer that promises the galaxy, is not something this site draws.",
    ],
    sections: [
      {
        id: "need",
        heading: "What has to be true at the same time",
        paragraphs: [
          "You need a dark enough sky, a low Moon, a clear enough night, and the galaxy actually up. Bortle classes 1–3 are the usual descriptions for a detailed Milky Way. This site’s class is an approximate conversion from satellite light, so treat “class 4” at a click as a planning hint. It is not a promise that you will see the galaxy that night.",
          "A best place to view the Milky Way near a city may only mean “less bad than downtown.” Suburban skies often show the brightest stars and still lose the dusty band. If you want the band, plan to move.",
        ],
      },
      {
        id: "season",
        heading: "Season, for mid-northern latitudes",
        paragraphs: [
          "From much of the United States and Europe, the bright center in Sagittarius is a summer-evening object. Winter evenings put a fainter stretch of the Milky Way overhead, through the Orion region. Spring and autumn sit between those. The diagram is a schematic for mid-northern latitudes, not a calendar for the Southern Hemisphere and not a promise for a cloudy week.",
          "The live star map on this site shows where the band is for a date, time, and place you choose. Use it for “is it up?” Use the light pollution map for “is this place bright?” Use a real forecast for clouds. Our clear-sky page only says which months have historically had more clear nights.",
        ],
      },
      {
        id: "photo",
        heading: "Photographs are a different problem",
        paragraphs: [
          "How to view the Milky Way by eye is mostly the list above. How to photo the Milky Way adds a camera, a tripod, and exposure. The location panel on the map includes a simplified exposure calculator. It is calibrated against one published example and labeled as an estimate. It will not tell you the only correct shutter speed, and this page will not invent one.",
          "A viewpoint is the place you clicked, plus a horizon that is not blocked by trees or a stadium. We do not keep a list of scenic pullouts.",
        ],
      },
    ],
    faq: [
      {
        question: "Where can you see the Milky Way near me?",
        answer:
          "Search your town on the map and look for darker land you can actually reach. Then check the Moon and the clouds. Near-me is a trip-planning question, not a coordinate we can assign in advance.",
      },
      {
        question: "Which states are a starting point in the US?",
        answer:
          "The state pages for Utah, Arizona, Texas, Oregon, and the others show the light pattern and the designated places we actually have. They still do not guarantee the galaxy.",
      },
      {
        question: "Is a dark sky park automatically a Milky Way viewpoint?",
        answer:
          "No. A designation is not a weather report, and some community designations are in bright areas.",
      },
      {
        question: "Do you show a milky way visibility map?",
        answer:
          "No dedicated layer. Darkness is the light pollution map. Position in the sky is the star map. Together they are still not a yes for tonight.",
      },
    ],
    related: withLinks(en),
    diagram: {
      kind: "season",
      title: "When the bright Milky Way is highest, mid-northern latitudes",
      caption:
        "Schematic only. Bar height suggests how favorable evening viewing of the bright galactic center tends to be. It is not a photograph and not a forecast.",
      labels: ["Winter", "Spring", "Summer", "Autumn"],
    },
    toolEntry: true,
  },
  "night-sky": {
    metaTitle: "What a Night Sky without Light Pollution Looks Like",
    metaDescription:
      "See how a darker night sky differs from a bright city sky, then compare places on the light pollution map.",
    h1: "Night sky without light pollution",
    eyebrow: "GUIDE",
    lede: [
      "A night sky without light pollution is the sky astronomers mean by a dark site: the Milky Way as structure, not a hint, and far more stars than a city shows. A sky without light pollution in the strict sense is rare. Satellite maps still see some light almost everywhere people have settled.",
      "This page says what that difference looks like in words. It does not display a fake before-and-after photo.",
    ],
    sections: [
      {
        id: "looks",
        heading: "What the sky looks like as light increases",
        paragraphs: [
          "Under a very dark sky, the Milky Way is obvious on a moonless night and the horizon is not glowing. A suburban night sky usually keeps the bright stars and planets and loses the faint band. A city sky keeps the Moon, the brightest stars, and a gray or orange background. Those are the Bortle scale’s visual steps, from class 1 toward class 9. Our map’s class is a simplified reading of satellite light, so it will not match a careful visual estimate every time.",
          "What would the night sky look like without light pollution from your town? Open the map, click a darker patch you can reach, and compare the approximate class with a click at home. That is a model comparison, not a picture of either sky.",
        ],
      },
      {
        id: "zero",
        heading: "“No light pollution” and “zero” are easy to overclaim",
        paragraphs: [
          "Places with no light pollution, areas with no light pollution, and a zero light pollution sky are phrases people use for the darkest parks. True zero is not what this dataset can certify. Even a dark park can see a distant dome of skyglow. “Little” and “the least” are comparative. Use the map to compare, and use a designated-place page only for the designation.",
          "Low light pollution near me is the same task as the stargazing search: start from where you are, then move. The darkest night sky on Earth is a different question, and this site does not rank it.",
        ],
      },
      {
        id: "ladder",
        heading: "The ladder is a legend, not a photo",
        paragraphs: [
          "The bars use the same kind of discrete colors as the Classic map style, from a dark class toward a bright one. They are not images of light pollution and not photos of a pristine sky. If you need the class definitions, the Bortle scale map keeps the written scale and the interactive map on one URL.",
        ],
      },
    ],
    faq: [
      {
        question: "What does the sky look like without light pollution?",
        answer:
          "On a moonless, clear night at a very dark site, the Milky Way is easy to see and the star field is dense. Most readers do not have that sky at home. The map shows how modeled brightness changes from place to place.",
      },
      {
        question: "Where are places with the least light pollution near me?",
        answer:
          "Use your location on the stargazing page or the map. We will not name a nearest town without that point.",
      },
      {
        question: "Is there a no light pollution map?",
        answer:
          "The light pollution map is the tool. Darker colors are less modeled radiance. There is no layer that marks certified zero.",
      },
      {
        question: "How is this different from the Bortle page?",
        answer:
          "The Bortle page is the class-by-class map. This page is the plain-language description of what those classes are trying to say about the view.",
      },
    ],
    related: withLinks(en),
    diagram: {
      kind: "ladder",
      title: "Schematic Bortle steps from darker to brighter",
      caption:
        "A legend, not a photograph of any sky. Numbers are Bortle classes 1 through 9. The map’s own class at a click is an approximation.",
      labels: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
    },
    toolEntry: true,
  },
  "what-is": {
    metaTitle: "What Is Light Pollution?",
    metaDescription:
      "Read what light pollution is, including skyglow, glare, and light that spills where it is not wanted, then open the map to compare places.",
    h1: "What is light pollution?",
    eyebrow: "GUIDE",
    lede: [
      "Light pollution is wasted artificial light at night. It brightens the sky, shines into places that did not ask for it, and makes the stars harder to see. Sky pollution and light contamination are the same topic when the search is about the night sky rather than about smoke or water.",
      "A polluted sky over a city is the everyday example. The night sky in the city is usually a bright background plus a handful of stars. That is the experience. The map is how this site compares places. It is not a photograph album.",
    ],
    sections: [
      {
        id: "types",
        heading: "The usual examples",
        paragraphs: [
          "Skyglow is light scattered in the air, the dome over a city. Glare is light so bright it cuts your ability to see. Light trespass is light that crosses onto a property or into a window. Clutter is a crowd of bright signs. Those are the examples of light pollution this page means. The drawing is a schematic, not a picture of a real street.",
          "We do not publish photos of light pollution, pictures, or a gallery. A satellite map is a measurement product, not a camera pointed at the horizon. If you came for images of light pollution, use the map for the pattern and treat any photo you see elsewhere as someone else’s copyrighted picture.",
        ],
      },
      {
        id: "measure",
        heading: "How light pollution is talked about, and what we actually compute",
        paragraphs: [
          "Astronomers sometimes describe a sky by limiting magnitude, the faintest star a person can see. This site does not convert its model into a limiting magnitude. It starts from NOAA VIIRS radiance and applies the simplified logarithmic shortcut documented on the About & Data page, then bins that into a Bortle class. Light pollution measured by limiting magnitude is a different observation. Do not quote our class as if it were one.",
          "The Bortle scale map is where the nine classes are written down. The homepage is the world map. A year written into a search still opens this tool. The annual layer is the composite described on the data page. We do not retitle it to match the year in the search.",
        ],
      },
      {
        id: "reduce",
        heading: "Reduction is local and specific",
        paragraphs: [
          "How to decrease light pollution, in the advice dark-sky programs repeat, means aiming light down, using less of it, and choosing warmer lamps where a white lamp is not required. Dark sky lighting and dark sky compliant fixtures are policy and product phrases. This website does not certify a lamp, a town ordinance, or a “compliant” label.",
          "How to stop light pollution entirely is not a switch this map can throw. A light pollution solution that holds up in practice is local: shield the lamp so the light falls on the ground, use less of it, and switch off what the task does not need. Light pollution reduction is the sum of those choices on a porch, a street, and a town rule. Reduce light pollution does not mean recoloring this map. Solutions that work are municipal and household decisions. Our job is to show the annual satellite pattern and to keep the wording shorter than the claim.",
          "The map can show where that pattern is already bright, so a street or a town can see the lights it is trying to change. It cannot install a shield, pass a lighting rule, or turn a city off. A lamp changed tonight will not recolor the composite. The layer changes only when a later annual satellite composite replaces it, and only a change large enough to appear in that composite will show. This site does not sell lamps and does not certify that a product is compliant.",
        ],
      },
    ],
    faq: [
      {
        question: "What is light pollution in one sentence?",
        answer:
          "Artificial light that brightens the night sky or spills beyond the task it was installed for.",
      },
      {
        question: "Is sky pollution the same as air pollution?",
        answer:
          "On this site, sky pollution means artificial light in the night sky. Smoke and haze also affect what you see, and they are not this map.",
      },
      {
        question: "Where are the pictures?",
        answer:
          "We do not host comparison photos. The schematic names the types. The map shows the satellite pattern.",
      },
      {
        question: "How do I see the scale?",
        answer:
          "Open the Bortle scale map. The class guide and the interactive map are the same URL.",
      },
      {
        question: "What counts as a light pollution solution?",
        answer:
          "Aim the light at the ground, use less of it, and turn it off when the task is done. Those are the practical steps. This site does not sell fixtures and does not certify a product or an ordinance.",
      },
      {
        question: "How do you stop light pollution?",
        answer:
          "Not from this map. Household and local lighting decisions are what reduce it. The map shows the pattern those lights already make in the annual satellite layer.",
      },
      {
        question: "Does reducing light pollution show up here?",
        answer:
          "Only if a later annual night-light composite records a change large enough to see. A shield installed tonight will not recolor the map.",
      },
    ],
    related: withLinks(en),
    diagram: {
      kind: "types",
      title: "Three kinds of wasted light",
      caption:
        "Schematic diagram of skyglow, glare, and light trespass. Not a photograph and not a before-and-after of any real place.",
      labels: ["Skyglow", "Glare", "Light trespass"],
    },
    toolEntry: true,
  },
};
