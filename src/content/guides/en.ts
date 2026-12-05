import type { GuideCopy } from "@/content/guides/types";
import { withLinks } from "@/content/guides/linkSets";

const en = "en" as const;

export const enGuides: Record<string, GuideCopy> = {
  us: {
    metaTitle: "US Light Pollution Map – United States Night Lights",
    metaDescription:
      "Open the light pollution map on the United States. City corridors and rural land show different skies. State pages cover Texas, California, Colorado, and the other states linked on this page.",
    h1: "US light pollution map",
    eyebrow: "UNITED STATES",
    lede: [
      "This is the US light pollution map: the same world night-light layer, opened on the United States instead of the whole planet. A light pollution map USA, a map of the US at night, or a USA dark sky map search belongs here. The homepage stays the world light pollution map. State pages cover Texas, California, Colorado, and the other states linked on this page.",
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
          "Texas, California, Colorado, Florida, Utah, Oregon, Michigan, Arizona, Minnesota, Wisconsin, Ohio, Washington, Oklahoma, Virginia, New Mexico, Idaho, and Maine. Other states are still on this map; they do not have a separate page in this set.",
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
      { href: "/light-pollution-map/oklahoma", label: "Oklahoma light pollution map" },
      { href: "/light-pollution-map/virginia", label: "Virginia light pollution map" },
      { href: "/light-pollution-map/new-mexico", label: "New Mexico dark sky map" },
      { href: "/light-pollution-map/idaho", label: "Idaho dark sky map" },
      { href: "/light-pollution-map/maine", label: "Maine dark sky map" },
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
    related: withLinks(en, [
      { href: "/light-pollution-map/oklahoma", label: "Oklahoma light pollution map" },
      { href: "/light-pollution-map/new-mexico", label: "New Mexico dark sky map" },
    ]),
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
      { href: "/light-pollution-map/new-mexico", label: "New Mexico dark sky map" },
      { href: "/light-pollution-map/oklahoma", label: "Oklahoma light pollution map" },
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
    related: withLinks(en),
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
      { href: "/light-pollution-map/new-mexico", label: "New Mexico dark sky map" },
      { href: "/light-pollution-map/idaho", label: "Idaho dark sky map" },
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
      { href: "/light-pollution-map/idaho", label: "Idaho dark sky map" },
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
      { href: "/light-pollution-map/new-mexico", label: "New Mexico dark sky map" },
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
      { href: "/light-pollution-map/idaho", label: "Idaho dark sky map" },
    ]),
  },
  oklahoma: {
    metaTitle: "Oklahoma Light Pollution Map & Oklahoma Dark Sky Map",
    metaDescription:
      "Open an Oklahoma light pollution map for approximate Bortle class. Oklahoma City and Tulsa are the bright metros; Black Mesa is the panhandle pin.",
    h1: "Oklahoma light pollution map",
    eyebrow: "OKLAHOMA",
    lede: [
      "This is the Oklahoma light pollution map, and it is the Oklahoma dark sky map. Both names open the same annual satellite night-light layer on this state. Oklahoma City and Tulsa are the bright metros. The panhandle is the long western arm, and Black Mesa State Park is the only designated place in this snapshot whose pin falls in Oklahoma.",
      "Click a point for an approximate Bortle class and an SQM-style value. That pair is a simplified reading of the satellite layer. It is not a meter held at the trailhead, not a statewide average, and not a forecast for tonight.",
    ],
    sections: [
      {
        id: "metros",
        heading: "Oklahoma City, Tulsa, and the panhandle",
        paragraphs: [
          "Oklahoma City sits near the middle of the main body of the state. Tulsa is in the northeast. Norman, Lawton, and the other regional cities show up as smaller bright spots, and the interstate corridors that connect them keep light spread between the two metros. A statewide zoom is a screening picture of that pattern. It is not a sky-quality reading for a campground.",
          "West of the main body, the panhandle runs toward New Mexico, with Colorado along its north side and Texas along its south side. Towns are farther apart there than they are around Oklahoma City. Darker color on the layer means less modeled upward light in the annual composite. It does not assign one Bortle class to the whole strip, and a town in the panhandle is still a different click from an overlook on a mesa.",
          "A click in downtown Oklahoma City describes that pixel. It does not describe Black Mesa, and a click at Black Mesa does not describe Tulsa. The reason to open a state map is that those places share a name on a search and do not share a sky.",
        ],
      },
      {
        id: "black-mesa",
        heading: "Black Mesa is the only Oklahoma row",
        paragraphs: [
          "Black Mesa State Park is stored as a park, with designation year 2025. The coordinate we keep falls in the western panhandle. That is the full Oklahoma set in this snapshot. Camps, wildlife areas, and town lighting ordinances that are not in the copy are not added here to make the list look longer.",
          "The park name is the land unit. The category is the directory field. Neither one is a measured sky, and a designation is not a claim that the site is Bortle 1. Year 2025 is the year stored with the row, not the date of a brightness sample. Gates, fees, and whether a road is open belong to the land manager and the linked place page.",
          "Big Bend and the other Texas rows stay on the Texas page. The Front Range and the western Colorado parks stay on the Colorado page. The New Mexico pins, including Clayton Lake near the panhandle line, stay on the New Mexico page. A pin across a border is not an Oklahoma place.",
        ],
      },
      {
        id: "read",
        heading: "How to read the pin",
        paragraphs: [
          "Use the map on this page and click the point you will actually stand on. The class is a model of annual satellite night lights at that pixel. Clouds, the Moon, and a lamp a short walk away can all change the night you get. None of those are drawn into the color.",
          "The clear-night page is a historical monthly climate for a point you choose. It is not an Oklahoma weekend forecast. After you click, the location panel on the full map can show a short-range weather glance, and that glance is still not a promise.",
          "This page does not rank Oklahoma towns, publish a state-average SQM, or name a darkest county. If a designation was added after this snapshot was saved, it is missing until the copy is updated. A missing name is not proof that a place has no recognition. It means this page will not call it designated.",
        ],
      },
    ],
    faq: [
      {
        question: "Where should I click for an Oklahoma reading?",
        answer:
          "Click the overlook or town you mean. A class in Oklahoma City does not describe Black Mesa, and the Black Mesa row does not describe Tulsa.",
      },
      {
        question: "Is Black Mesa State Park a measured Bortle 1 site?",
        answer:
          "No. It is stored as a park with year 2025. The map will give an approximate class at the point you click. The designation is not that measurement.",
      },
      {
        question: "Does this page rank Oklahoma cities?",
        answer:
          "No. There is no city page and no fabricated town score. Oklahoma City and Tulsa are the bright metros on the layer. The map is the lookup.",
      },
      {
        question: "Is the whole panhandle dark?",
        answer:
          "The panhandle has fewer large cities than the Oklahoma City basin. That is not one class for every acre. Click the spot you will use.",
      },
      {
        question: "Can this tell me if tonight is clear in Oklahoma?",
        answer:
          "No. Clouds and the Moon are separate from this annual light layer. The clear-night page is climate history, not a forecast.",
      },
    ],
    related: withLinks(en, [
      { href: "/light-pollution-map/texas", label: "Texas light pollution map" },
      { href: "/light-pollution-map/colorado", label: "Colorado light pollution map" },
      { href: "/light-pollution-map/new-mexico", label: "New Mexico dark sky map" },
    ]),
  },
  virginia: {
    metaTitle: "Virginia Light Pollution Map & Virginia Dark Sky Map",
    metaDescription:
      "Open a Virginia light pollution map for approximate Bortle class. Northern Virginia is the bright metro; Natural Bridge sits farther west.",
    h1: "Virginia light pollution map",
    eyebrow: "VIRGINIA",
    lede: [
      "This Virginia light pollution map is the Virginia dark sky map. It opens the annual satellite night-light layer on Virginia. Northern Virginia, beside Washington, is the bright metro. Richmond and Hampton Roads are the other large bright areas. The six designated places in this snapshot are not six copies of that metro sky.",
      "A click returns an approximate Bortle class and an SQM-style value. Both come from the satellite model. Neither is a meter reading, a ranked list of Virginia towns, or a forecast for the night you plan to drive.",
    ],
    sections: [
      {
        id: "corridor",
        heading: "Northern Virginia and the other bright cities",
        paragraphs: [
          "The brightest part of a statewide view is northern Virginia: the suburbs facing Washington, plus the corridors that run through them. Richmond, on the fall line, and Hampton Roads, at the mouth of the Chesapeake, are the other large population centers. Smaller cities and interstate towns fill in between. A dark-sky search that starts in Arlington or Norfolk is a search for a destination, not a description of the city you are standing in.",
          "The western mountains and the southern piedmont are outside those basins. They are not automatically dark, and they are not automatically designated. Rural counties still have county seats, prisons, plants, and highway interchanges. The layer shows that mix. Only a click at the point you mean is a reading.",
          "This page does not publish a Virginia average SQM. An average would mix the Washington suburbs with a mountain overlook and describe neither. Use the map at the place you will stand.",
        ],
      },
      {
        id: "places",
        heading: "Six designated places in this snapshot",
        paragraphs: [
          "Observatory Park at Turner Farm is stored as an urban night sky place, year 2024. Its pin is in northern Virginia, inside the bright suburban side of the state, not in a remote mountain county. An urban night sky place is a lighting designation for a lit area. It is not a claim that the Washington suburbs have a wilderness sky.",
          "Sky Meadows State Park is a park, year 2021, farther west at the Blue Ridge and still in northern Virginia. Rappahannock County Park is a park, year 2019, in Rappahannock County. James River State Park is a park, year 2019, in the central piedmont, west of the Richmond side of the state. Natural Bridge State Park is a park, year 2021, in western Virginia. Staunton River State Park is a park, year 2015, in southern Virginia. Those five are park rows. They are not the same pixel as Turner Farm, and they are not the same pixel as one another.",
          "Only pins that fall inside Virginia are listed. A designated park whose coordinate falls outside the state is not given a Virginia row, even if a road trip would pass near it. We also do not add observatories, battlefields, or national forests that are absent from this snapshot. Shenandoah is a famous mountain park. It is not in this designated-place copy, so this page does not call it designated.",
        ],
      },
      {
        id: "read",
        heading: "How to read a Virginia pin",
        paragraphs: [
          "Open the map, then click the gate or overlook you will use. A park can be large. The entrance, a campground, and a ridge a few miles away are different pixels. The class is still a model of annual satellite night lights. It does not include tonight’s clouds or the Moon.",
          "A designation year is a directory field. Staunton River’s 2015 and Turner Farm’s 2024 are not measurement dates, and neither year means Bortle 1. Read the linked place page for the recognition itself. Read the land manager for hours and access. This site does not invent either.",
          "The clear-night page is historical climate, not a weekend forecast for the Blue Ridge or the Chesapeake. If you want a darker comparison outside this list, click the map. Do not treat the six names as a ranking.",
        ],
      },
    ],
    faq: [
      {
        question: "Why is Turner Farm not a remote dark site?",
        answer:
          "Its pin is in northern Virginia, and the snapshot stores it as an urban night sky place, year 2024. That is a lighting record inside a bright metro, not a wilderness class.",
      },
      {
        question: "Are the six places measured Bortle 1?",
        answer:
          "No. They are designations. The map estimates a class from annual satellite night lights at the point you click. A park label does not set that class.",
      },
      {
        question: "Is every western park on this list?",
        answer:
          "No. The list is the six coordinates that fall in Virginia in this snapshot. A famous park that is missing is not called designated here.",
      },
      {
        question: "Does this rank Virginia cities or counties?",
        answer:
          "No. Northern Virginia, Richmond, and Hampton Roads are the bright population centers. There is no darkest-county table and no state-average SQM.",
      },
      {
        question: "Can I use this for tonight’s sky in Virginia?",
        answer:
          "Use it to compare places. Clouds and the Moon are not this layer. The clear-night page is a monthly climate, not a forecast.",
      },
    ],
    related: withLinks(en),
  },
  "new-mexico": {
    metaTitle: "New Mexico Dark Sky Map & Light Pollution Map Guide",
    metaDescription:
      "Open a New Mexico dark sky map for approximate Bortle class. Albuquerque is the bright metro; designated pins run from the Gila to the northeast plains.",
    h1: "New Mexico dark sky map",
    eyebrow: "NEW MEXICO",
    lede: [
      "This New Mexico dark sky map is the light pollution map for the state. Albuquerque is the bright metro. Santa Fe and Las Cruces are smaller bright cities along the Rio Grande. Nine designated places are stored with pins inside New Mexico, which is a long list for one state and still not one sky.",
      "The color is annual satellite night lights. A click gives an approximate Bortle class and an SQM-style value. A designation is not a measured Bortle 1, and this page does not invent a state average or a town ranking.",
    ],
    sections: [
      {
        id: "rio-grande",
        heading: "Albuquerque and the Rio Grande cities",
        paragraphs: [
          "Most of the radiance a statewide view shows sits along the Rio Grande. Albuquerque is the large basin. Santa Fe is north of it, and Las Cruces is in the south. Farmington and the other regional cities are separate bright spots. The rest of New Mexico is much less densely lit on the same layer, which is why a pin in the Gila and a pin in Albuquerque cannot share a caption.",
          "Less light on the map is not a class we assign to a region. Oil fields, bases, highway towns, and a single bright plant can all break up an otherwise dark stretch. Zoom in and click the coordinate you will use. A zoomed-out green or black area is a hint, not a certificate.",
          "We do not publish an average SQM for New Mexico. Averaging Albuquerque with the northwestern desert would describe a place that does not exist. The rankings page is for countries, not for this state’s counties.",
        ],
      },
      {
        id: "nine",
        heading: "Nine designated places, not nine identical skies",
        paragraphs: [
          "Valle de Oro National Wildlife Refuge is stored as an urban night sky place, year 2019. Its pin is in the Albuquerque area, on the bright side of the state. Treat it as a lighting designation next to a metro, the way other urban rows are treated. It is not a remote sanctuary and it is not a stand-in for the other eight names.",
          "Valles Caldera National Preserve is a park, year 2021, in the Jemez Mountains west of Santa Fe. Salinas Pueblo Missions National Monument is a park, year 2016, in the central part of the state, east of the river and south of Albuquerque. El Morro National Monument is a park, year 2019, in western New Mexico. Chaco Culture National Historical Park is a park, year 2013, in the northwest. Cosmic Campground is a sanctuary, year 2016, in the southwest, in the Gila country. Those are five different regions. Click each pin.",
          "Three more rows sit on the northeastern plains, away from Albuquerque: Capulin Volcano National Monument, a park, year 2016; Clayton Lake State Park, a park, year 2010; and Fort Union National Monument, a park, year 2019. Clayton Lake’s year is the earliest New Mexico year in this copy. That is a fact about the snapshot, not a live audit and not a brightness ranking. Fort Union is east of the mountains. Capulin and Clayton Lake are farther northeast, toward the panhandle corner the Oklahoma page describes from the other side of the line.",
        ],
      },
      {
        id: "read",
        heading: "How to read a New Mexico pin",
        paragraphs: [
          "The category we show is the category stored on the row. Cosmic Campground is a sanctuary. Valle de Oro is urban. The monuments, the preserve, Chaco, and Clayton Lake are parks. We do not relabel a monument as a reserve, and we do not promote an urban row to a wilderness park because the name includes “national.”",
          "A park or monument is often larger than one pixel. Chaco, Valles Caldera, and the Gila campground are not interchangeable nights. Click the unit you will visit. The linked place page is the recognition record. The land manager is the source for roads and hours. This map does not know if a gate is open.",
          "Clouds, the Moon, and elevation are outside this layer. The clear-night page is a historical fraction of clear nights by month, not a forecast for the high desert this weekend. Nine names are a directory, not a top-nine list.",
        ],
      },
    ],
    faq: [
      {
        question: "Why are there so many New Mexico places?",
        answer:
          "Because nine coordinates in this snapshot fall inside the state. The count is the list. It is not a score, and it does not make Albuquerque dark.",
      },
      {
        question: "Is Valle de Oro a remote dark site?",
        answer:
          "No. It is stored as an urban night sky place, year 2019, and the pin is in the Albuquerque area. Read it as a lighting record beside a bright city.",
      },
      {
        question: "Are these places measured Bortle 1?",
        answer:
          "No. Designation is not a meter reading. Click the map for an approximate class from annual satellite night lights. We do not publish a measured SQM for any of the nine.",
      },
      {
        question: "Which row has the earliest year?",
        answer:
          "Clayton Lake State Park is stored as 2010. That is the designation year in this copy. Confirm it on the linked place page before you repeat it.",
      },
      {
        question: "Does this include a forecast or a city ranking?",
        answer:
          "No. There is no New Mexico town ranking and no tonight forecast. Santa Fe, Las Cruces, and Albuquerque are cities on the layer. The map is how you compare a point.",
      },
    ],
    related: withLinks(en, [
      { href: "/light-pollution-map/arizona", label: "Arizona dark sky map" },
      { href: "/light-pollution-map/colorado", label: "Colorado light pollution map" },
      { href: "/light-pollution-map/texas", label: "Texas light pollution map" },
      { href: "/light-pollution-map/utah", label: "Utah dark sky map" },
      { href: "/light-pollution-map/oklahoma", label: "Oklahoma light pollution map" },
    ]),
  },
  idaho: {
    metaTitle: "Idaho Dark Sky Map, Reserve & Light Pollution Map",
    metaDescription:
      "Open an Idaho dark sky map for approximate Bortle class. Boise is the bright metro; the Central Idaho reserve pin is in the central mountains.",
    h1: "Idaho dark sky map",
    eyebrow: "IDAHO",
    lede: [
      "This Idaho dark sky map is the light pollution map for Idaho, including the reserve row people mean by a Central Idaho search. Boise, in the Treasure Valley, is the bright metro. Four designated places in this snapshot have pins inside Idaho. One of them is stored as a reserve. The other three are not the same kind of row.",
      "The colors are annual satellite night lights. A click is an approximate Bortle class and an SQM-style value. A reserve pin is not a measured Bortle 1 for every acre inside a boundary, and this page does not publish a state average.",
    ],
    sections: [
      {
        id: "boise",
        heading: "Boise, the plain, and the central mountains",
        paragraphs: [
          "Boise and the Treasure Valley are the bright side of a statewide view. Idaho Falls, Pocatello, and Twin Falls are the other sizable cities along the Snake River Plain. Coeur d’Alene is the bright city of the northern panhandle. Those are population facts about where lights concentrate. They are not a ranking and not a set of SQM scores.",
          "The central mountains sit north of the Snake River Plain and south of the panhandle forests. Fewer large cities show up there on the satellite layer. That is a reason to click a trailhead instead of assuming the whole interior matches a Boise neighborhood. It is not a reason to label the mountains as one class.",
          "Craters of the Moon is on the plain, not in those central mountains. City of Rocks is in the south. Ketchum is a town. Only the Central Idaho row is the reserve pin in the central mountains. Putting all four names in one sentence would hide that split.",
        ],
      },
      {
        id: "reserve",
        heading: "What the Central Idaho reserve row is",
        paragraphs: [
          "Central Idaho is stored as a reserve, designation year 2017. The coordinate falls in the central mountains of Idaho. The linked place page is the Central Idaho dark sky reserve record. This page does not redraw the reserve boundary. A reserve can cover a large area, and one stored pin is one coordinate. Click the drainage or trailhead you will use, then read the place page for what the recognition actually covers.",
          "Ketchum, Idaho is a community, year 2017, in the Wood River Valley, south of that reserve pin. A community record is a lighting policy for a town. Ketchum has its own lights. The label does not mean the town matches a backcountry pixel inside the reserve, and it does not mean the reserve is a city ordinance.",
          "Craters of the Moon National Monument is a park, year 2017, on the Snake River Plain. City of Rocks National Reserve is stored as a park, year 2023, in southern Idaho near the Utah line. The word “Reserve” in that land-unit name is not our category field. The category we store is park, so we do not relabel City of Rocks as the same kind of row as Central Idaho. Lost Trail National Wildlife Refuge is not listed: its pin falls in Montana, not Idaho.",
        ],
      },
      {
        id: "read",
        heading: "How to read an Idaho pin",
        paragraphs: [
          "Open the map on this page and click the point, not the nearest city name. A Boise click describes Boise. A click on the reserve pin describes that pixel of the model. Neither click is tonight’s cloud cover, and neither one is a meter reading from a sky-quality device.",
          "Year 2017 on the reserve, on Ketchum, and on Craters of the Moon is the designation year stored for those rows. It is not an observation date and not a quality tier. We do not store silver or gold tiers. City of Rocks is 2023 in this copy. Confirm a year on the linked page before you quote it.",
          "The clear-night page is historical climate for a point you choose. It will not tell you whether the Sawtooth roads are open or whether this weekend is clear. Access stays with the land manager. This page also refuses a ranked “darkest place in Idaho” list. Four rows are the directory.",
        ],
      },
    ],
    faq: [
      {
        question: "Is the Central Idaho reserve inside Idaho?",
        answer:
          "Yes. The stored pin falls in Idaho, in the central mountains. The row is a reserve, year 2017. The place page is the record of the recognition. This map does not draw the boundary.",
      },
      {
        question: "Is City of Rocks the same kind of reserve?",
        answer:
          "The name says National Reserve. Our category field says park, year 2023. We keep that category. Central Idaho is the row stored as a reserve.",
      },
      {
        question: "Does a reserve pin mean Bortle 1?",
        answer:
          "No. Designation is not a measured class. Click the map for an approximate Bortle value from annual satellite night lights. We do not publish a measured SQM for the reserve.",
      },
      {
        question: "Why is Ketchum not a wilderness site?",
        answer:
          "It is stored as a community, year 2017. That is a town lighting record in the Wood River Valley. Read the place page, then click the map at the pin.",
      },
      {
        question: "Is Lost Trail an Idaho place?",
        answer:
          "No. Lost Trail National Wildlife Refuge’s pin falls in Montana, so it is not on this Idaho list.",
      },
      {
        question: "Will this tell me if the mountains are clear tonight?",
        answer:
          "No. The light layer is an annual composite. The clear-night page is monthly climate, not a forecast.",
      },
    ],
    related: withLinks(en, [
      { href: "/light-pollution-map/oregon", label: "Oregon light pollution map" },
      { href: "/light-pollution-map/washington", label: "Washington light pollution map" },
      { href: "/light-pollution-map/utah", label: "Utah dark sky map" },
    ]),
  },
  maine: {
    metaTitle: "Maine Dark Sky Map & Light Pollution Map Guide",
    metaDescription:
      "Open a Maine dark sky map for approximate Bortle class. Southern coastal Maine is brighter; Katahdin Woods and Waters sits inland to the north.",
    h1: "Maine dark sky map",
    eyebrow: "MAINE",
    lede: [
      "This Maine dark sky map is the light pollution map for Maine. Portland and the other southern coastal cities are the bright side. Both designated places in this snapshot sit inland, in the northern interior: Katahdin Woods and Waters National Monument and AMC Maine Woods. They are a reason to look at the north. They are not a measurement of the whole state.",
      "Click for an approximate Bortle class and an SQM-style value from annual satellite night lights. Check the place page and the land manager before you travel. This page is not a forecast, not a state-average SQM, and not a ranking of Maine towns.",
    ],
    sections: [
      {
        id: "coast",
        heading: "The southern coast and the northern interior",
        paragraphs: [
          "The people, and the lights, concentrate along the southern coast. Portland is the large metro. The other coastal and interstate cities south of Augusta sit in that same bright band. Bangor is a smaller city farther up the state, still well south of the two designated pins. A click in Portland describes Portland. It does not describe a lake north of Millinocket.",
          "The northern interior has fewer large cities, so the satellite layer is generally darker there than it is over Portland. Darker is not a designation, and it is not one Bortle class for every township. Paper towns, a mill, a highway, and a lake with a camp road can all differ. Click the shore or the trailhead you mean.",
          "Acadia is on the coast and is not in this designated-place snapshot, so this page does not call it designated. The same rule covers any other famous woods that are missing from the copy. Absence is a limit of the snapshot, not a claim that those places are bright, and not a claim that they have a recognition we simply forgot to mention.",
        ],
      },
      {
        id: "two",
        heading: "Two designated places, two categories",
        paragraphs: [
          "Katahdin Woods and Waters National Monument is stored as a sanctuary, year 2020. The pin falls in the northern interior, east of Katahdin and well north of the coastal metros. A sanctuary is the stored category. It is not a tier above a park, and it is not a measured Bortle 1. The monument is large. One coordinate is not every overlook. Click the unit you will visit.",
          "AMC Maine Woods is stored as a park, year 2021. Its pin is also in the northern interior, west of the monument pin, not on the coast and not in Portland. A park row and a sanctuary row are different directory fields. We do not merge them into one “Maine woods” class. The place page for each name is the recognition record. Hut rules, road seasons, and fees are not stored here.",
          "Two rows are the whole Maine set. We did not add coastal towns, islands, or state parks that are absent from the snapshot in order to pad a dark-sky map of Maine. If a designation arrived after this copy was saved, it is missing until the list is updated.",
        ],
      },
      {
        id: "travel",
        heading: "What to read before you travel",
        paragraphs: [
          "Use this map to see the light pattern, then use the linked place pages to see what the designations are. A sanctuary year of 2020 and a park year of 2021 are directory fields, not the dates of sky measurements. Neither name guarantees a view of the Milky Way. Clouds, the Moon, and the season still have to cooperate, and the Milky Way guide is where that difference is explained.",
          "The clear-night page is a historical monthly climate. It is the wrong tool for “will Saturday be clear in the North Maine Woods.” After you click a point, the full map’s location panel can show a short-range weather glance. That glance is still not a guarantee, and it is not part of the color layer.",
          "Do not carry a Portland class north, and do not carry a northern pin back to the coast. The drive is long because the skies are different. This page will not shorten that fact into a single Maine number.",
        ],
      },
    ],
    faq: [
      {
        question: "Which Maine places are listed?",
        answer:
          "Two: Katahdin Woods and Waters National Monument, a sanctuary, year 2020, and AMC Maine Woods, a park, year 2021. Both pins fall in the northern interior.",
      },
      {
        question: "Is either place a measured Bortle 1?",
        answer:
          "No. The categories are designations. Click the map for an approximate class from annual satellite night lights. We do not publish a measured SQM for either row.",
      },
      {
        question: "Is the southern coast the bright side?",
        answer:
          "Yes. Portland and the other southern coastal cities are where the lights concentrate. That does not make every inland township a dark-sky place.",
      },
      {
        question: "Why is Acadia not listed?",
        answer:
          "It is not in this designated-place snapshot. This page will not call it designated. The map can still be clicked on the coast.",
      },
      {
        question: "Does this forecast a clear night in Maine?",
        answer:
          "No. Read the light pattern here, and use a forecast before you travel. Our clear-night page is monthly climate only.",
      },
    ],
    related: withLinks(en),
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
          "Best dark sky parks in the United States are not ranked here. A long US list is not an ordering. Click the park and read the modeled light, then check access. National park in a name means the source used that name. We do not audit land status. A search for dark sky national parks is not a fifth category and not a ranking. A national park, a national monument, and a state park can all be stored as park. The words in the name are not a higher tier, and they are not a measured Bortle 1.",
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
      {
        question: "Is a dark sky national park its own category?",
        answer:
          "No. The categories in this snapshot are park, reserve, sanctuary, community, and urban night sky place. “National park” is text in a stored name, not a tier above a state park or a monument. Some national parks are in the list and many are not. Browse the directory or a state page, then open the place link. This site does not publish a ranked set of dark sky national parks.",
      },
    ],
    related: withLinks(en, [
      { href: "/light-pollution-map/texas", label: "Dark sky parks in Texas" },
      { href: "/light-pollution-map/colorado", label: "Dark sky parks in Colorado" },
      { href: "/light-pollution-map/florida", label: "Kissimmee Prairie and other Florida records" },
      { href: "/light-pollution-map/arizona", label: "Flagstaff and other Arizona records" },
      { href: "/light-pollution-map/oklahoma", label: "Black Mesa in Oklahoma" },
      { href: "/light-pollution-map/virginia", label: "Designated places in Virginia" },
      { href: "/light-pollution-map/new-mexico", label: "Designated places in New Mexico" },
      { href: "/light-pollution-map/idaho", label: "Central Idaho reserve and other Idaho places" },
      { href: "/light-pollution-map/maine", label: "Katahdin Woods and Waters and AMC Maine Woods" },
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
          "How to stop light pollution entirely is not a switch this map can throw. Solutions that work are municipal and household decisions. Our job is to show the satellite pattern and to keep the wording shorter than the claim.",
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
