const birdCatalogue = require('../content/birds.json');
const learningTopics = require('../content/topics.json');
const section = (id, title, paragraphs, bullets = [], table = null) => ({ id, title, paragraphs, bullets, table });
const card = (title, text, href, image = null, label = null) => ({ title, text, href, image, label });

// Content imagery is photo-only. Add a JPG, PNG, WEBP, JPEG or AVIF photo
// with the mapped filename under public/img; SVG illustrations are never displayed as content images.
const images = {
  canopy: { alt: "Scarlet macaw showing red, yellow and blue plumage" },
  kingfisher: { alt: "Common kingfisher with blue and orange plumage" },
  eagle: { alt: "Bald eagle in its natural habitat" },
  robin: { alt: "European robin with orange breast" },
  owl: { alt: "Eurasian eagle-owl perched in its habitat" },
  macaw: { alt: "Scarlet macaw showing brilliant red, blue and yellow plumage" },
  kingfisherAlt: { alt: "Kingfisher beside its waterside habitat" },
  africanGrey: { alt: "African grey parrots in a group" },
  kakapo: { alt: "Kākāpō, a flightless nocturnal parrot from New Zealand" },
  condor: { alt: "California condor with broad dark wings" },
  bustard: { alt: "Great Indian bustard in open dry grassland" },
  hornbill: { alt: "Great hornbill with prominent casque and bill" },
  snowyOwl: { alt: "Snowy owl in a pale Arctic landscape" },
  penguin: { alt: "Emperor penguins on Antarctic ice" },
  peregrineFalcon: { alt: "Peregrine falcon with pointed wings and a dark moustachial mark" },
  dodo: { alt: "Historical depiction of the extinct dodo from Mauritius" },
  passengerPigeon: { alt: "Historical depiction of the extinct passenger pigeon" },
  greatAuk: { alt: "Historical depiction of the extinct great auk" },
  arcticTern: { alt: "Arctic tern, a long-distance migratory seabird" },
  shoebill: { alt: "Shoebill standing in a freshwater marsh habitat" },
  barHeadedGoose: { alt: "Bar-headed goose, a high-altitude migratory waterbird" },
  woodpecker: { alt: "Woodpecker clinging to tree bark" },
  crownedCrane: { alt: "Grey crowned crane showing its golden crown" },
  placeholder: { alt: "A bird flying in open air" }
};

// Photo keys match the local raster-photo filenames in the 170-species catalogue.
const photoNames = {
  canopy: 'scarlet-macaw', kingfisher: 'common-kingfisher', eagle: 'bald-eagle',
  robin: 'european-robin', owl: 'eurasian-eagle-owl', macaw: 'scarlet-macaw',
  kingfisherAlt: 'belted-kingfisher', africanGrey: 'african-grey-parrot', kakapo: 'kakapo',
  condor: 'california-condor', bustard: 'great-indian-bustard', hornbill: 'great-hornbill',
  snowyOwl: 'snowy-owl', penguin: 'emperor-penguin', peregrineFalcon: 'peregrine-falcon',
  dodo: 'dodo', passengerPigeon: 'passenger-pigeon', greatAuk: 'great-auk',
  arcticTern: 'arctic-tern', shoebill: 'shoebill', barHeadedGoose: 'bar-headed-goose',
  woodpecker: 'great-spotted-woodpecker', crownedCrane: 'grey-crowned-crane', placeholder: 'bird-placeholder'
};
for (const [key, image] of Object.entries(images)) {
  image.photoName = photoNames[key] || 'bird-placeholder';
}

const pages = {
  'bird-science': {
    slug: 'bird-science', title: 'Bird Science', shortTitle: 'Bird science', eyebrow: '01 / Biology & physiology', description: 'Explore avian anatomy, feathers, flight, breathing, senses, digestion and reproduction.', heroImage: images.kingfisher, layout: 'split', accent: 'teal', tags: ['Anatomy', 'Flight', 'Physiology'], readingMinutes: 12,
    intro: 'Birds combine specialised anatomy with high-performance physiology. Their bodies are not simply built for flight: they are also adapted for diving, running, climbing, soaring, swimming, thermoregulation and a remarkable range of feeding strategies.',
    stats: [{value:'Aves',label:'Class of living birds'},{value:'Keratin',label:'Main feather material'},{value:'4 chambers',label:'Bird heart structure'}],
    sections: [
      section('what-is-a-bird','What makes a bird a bird?',[
        'Birds belong to the class Aves, a lineage of feathered vertebrates within the theropod dinosaurs. Living birds are the surviving branch of a much older evolutionary radiation. Feathers, a beak, wings and specialised reproductive biology are characteristic features, but the exact expression of these traits varies enormously among species.',
        'Not every bird flies. Penguins use their wings as underwater propulsors, ostriches are built for running, and several island lineages evolved reduced flight or complete flightlessness. A useful definition therefore starts with evolutionary ancestry and shared anatomy rather than treating flight as a requirement.'
      ],['Feathers provide insulation, display surfaces and, in many species, aerodynamic control.','The bill is a keratin-covered structure shaped by diet and ecological history.','Birds are endothermic vertebrates with high metabolic demands.']),
      section('skeleton','The avian skeleton: strength without unnecessary mass',[
        'Many flying birds have a lightweight skeleton with fused elements that provide stability under repeated forces. Some bones are pneumatic, containing air spaces connected with the respiratory system, but pneumaticity is not universal and bird skeletons are not simply hollow shells.',
        'A prominent sternal keel anchors large flight muscles in many strong fliers. The pectoralis powers the downstroke, while the supracoracoideus helps elevate the wing. Ground-dwelling birds and specialised swimmers show different combinations of muscle, bone and joint structure.'
      ],['Skull and bill: feeding, defence and object manipulation.','Vertebral column: a flexible neck and a more stabilised trunk in many groups.','Leg and foot anatomy: adapted for perching, wading, running, swimming or grasping prey.']),
      section('feathers','Feathers, colour and moult',[
        'Feathers are complex epidermal structures made primarily of keratin. A typical feather has a central shaft with barbs and smaller barbules that lock together to create a coherent vane. Down feathers trap insulating air; contour feathers shape the body; flight feathers generate and control aerodynamic forces; and fine sensory feathers can help register feather movement.',
        'Colour has more than one source. Melanins produce many black, brown and grey tones; carotenoids contribute yellow, orange and red; and microscopic structures can scatter light to create blue, iridescent or metallic effects. Age, sex, season, diet and feather wear can all influence appearance.',
        'Moult replaces worn or damaged feathers. Since flight feathers are vital to locomotion, the timing and sequence of replacement must balance energy use, breeding, migration and predator avoidance.'
      ],['Camouflage can reduce detection.','Conspicuous plumage may aid mate choice or species recognition.','Colour alone is not a reliable way to identify a species; shape, behaviour, age and range also matter.']),
      section('flight','The physics of flight',[
        'Flight emerges from the interaction of lift, weight, thrust and drag. Their relative importance changes during take-off, level flight, gliding, soaring and landing. Wing shape influences performance, but it does not determine behaviour on its own: body mass, muscle power, feather condition, weather and the surrounding landscape matter as well.',
        'Long, narrow wings can help oceanic birds exploit wind gradients. Shorter, rounded wings may support rapid manoeuvres in vegetation. Falcons use powered flight and steep dives; hummingbirds control hovering through specialised wing movements; swifts are adapted to feeding in the air; and many large birds save energy by soaring in rising air.'
      ],['Lift acts approximately perpendicular to the relative airflow.','Thrust provides forward-driving force, especially during flapping flight.','Gliding trades altitude for forward travel; soaring uses rising air to offset descent.']),
      section('breathing','Respiration, circulation and metabolism',[
        'Birds have relatively rigid lungs supported by air sacs that act mainly as ventilatory bellows. In many species, airflow through the gas-exchange regions is largely unidirectional across both inhalation and exhalation, supporting efficient oxygen exchange for activity with high metabolic demands.',
        'A four-chambered heart separates oxygen-rich and oxygen-poor blood. Feathers, posture, blood-flow adjustments, panting and behavioural choices help regulate temperature. Small birds generally lose heat faster relative to body mass than larger birds, and some species use torpor to reduce energy expenditure during periods of scarcity or cold.'
      ],['Air sacs move air but are not the main sites of gas exchange.','Torpor is a controlled reduction in metabolic activity, not a universal bird behaviour.','High-altitude performance is especially developed in some species, not equally across all birds.']),
      section('senses','Senses and perception',[
        'Vision is highly developed in many birds, although acuity, colour sensitivity, field of view and low-light performance vary. Some species detect ultraviolet wavelengths that humans cannot see. Raptors may locate small prey at a distance, while nocturnal hunters possess adaptations that support activity in dim conditions.',
        'Hearing is essential for communication and prey detection. Owls use specialised facial structures to direct sound toward their ears. Smell is also important in multiple groups: some seabirds locate productive waters or nesting sites by odour, and certain vultures use olfactory cues when locating carrion. Magnetic sensitivity and its role in navigation remain active research topics.'
      ]),
      section('digestion','Feeding, digestion and the avian egg',[
        'Bills collect, capture, probe, crack, filter or manipulate food, while the rest of the digestive system processes it. Food usually passes through the oesophagus to glandular stomach tissue and then, in many species, to a muscular gizzard. Some birds temporarily store food in a crop; the roles of swallowed grit differ among diets and species.',
        'The egg provides a protected environment for embryonic development. Yolk supplies nutrients, albumen supplies water and proteins, and membranes and shell protect the embryo while allowing gas exchange. Most female birds have a single functional left ovary and oviduct, with exceptions among birds and variation in development. Incubation schedules, clutch size and chick development are life-history traits shaped by ecology.'
      ],['Altricial hatchlings are relatively undeveloped and require extensive care.','Precocial hatchlings are relatively mobile and developed; the distinction forms a continuum.','A bill shape suggests a feeding strategy, but it does not conclusively prove a bird’s diet.'])
    ],
    cards: [card('Evolution & origins','Trace feathers, fossils and the dinosaur connection.','/evolution',images.canopy),card('Migration science','Understand energy, navigation and seasonal movement.','/migration'),card('Field identification','Combine field marks, sounds, behaviour and habitat.','/field-guide')],
    callout: {title:'Read anatomy in context', text:'A single feature rarely tells the whole story. Relate anatomy to behaviour, ecology, evolutionary history and direct evidence before making broad claims.'},
    references: [{label:'Cornell Lab of Ornithology · All About Birds',url:'https://www.allaboutbirds.org/'},{label:'Smithsonian National Museum of Natural History · Birds',url:'https://naturalhistory.si.edu/research/vertebrate-zoology/birds'},{label:'BirdLife International',url:'https://www.birdlife.org/'}]
  },
  evolution: {
    slug: 'evolution', title: 'Evolution & Origins', shortTitle: 'Evolution', eyebrow: '02 / Deep time', description: 'Bird evolution from feathered theropods, fossil transitions, natural selection and convergent adaptations.', heroImage: images.canopy, layout:'editorial', accent:'violet', tags:['Dinosaurs','Fossils','Natural selection'], readingMinutes:10,
    intro:'The history of birds is a story of gradual change. Fossils, comparative anatomy and genetics show that living birds are deeply nested within theropod dinosaurs, and that feathers developed before modern powered flight was fully established.',
    sections:[
      section('dinosaur-link','Birds are living theropod dinosaurs',[
        'Birds did not appear through a sudden transformation from one modern-looking animal into another. Their origin was a branching evolutionary process involving many populations and transitional forms. Theropod fossils with feathers show that feathers evolved for purposes beyond powered flight, likely including insulation, display and camouflage.',
        'Traits associated with living birds—feather architecture, changes to the forelimb, shifts in the tail and pelvis, and changes in growth—accumulated in different combinations over long spans of time. The evidence is strongest when multiple independent lines of research agree.'
      ],['Evolution is a branching pattern, not a ladder of progress.','A shared trait can evolve before it takes on its best-known modern function.']),
      section('fossils','Fossils and transitional forms',[
        'Fossils preserve bones, impressions of feathers, footprints, eggs and other traces of ancient life. Archaeopteryx, from the Late Jurassic, combines bird-like feathers and forelimbs with traits retained from non-avian dinosaurs. It is a crucial early avialan, not a definitive single ancestor of all modern birds.',
        'Other feathered dinosaurs and early avialans display different tail lengths, teeth, wing forms and flight capabilities. This diversity cautions against a simplistic account in which every fossil represents a direct step toward a modern species.'
      ],['Fossils record organisms and environments that happened to be preserved.','Missing transitional fossils do not mean that evolutionary transitions did not occur.','Dating, anatomy and the placement of fossils on a phylogenetic tree are revised as evidence improves.']),
      section('modern-birds','The origin of modern bird diversity',[
        'Neornithes is the group containing living birds. Its early history intersects with the major ecological upheaval associated with the end-Cretaceous mass extinction about 66 million years ago. All non-avian dinosaurs disappeared, while the lineage leading to modern birds survived and later diversified.',
        'The timing and sequence of early diversification continue to be investigated using fossils, comparative anatomy and genomes. Geography, ecological opportunity, extinction, climate and natural selection all influenced the resulting diversity.'
      ]),
      section('mechanisms','Evolutionary mechanisms',[
        'Mutation introduces genetic variation. Natural selection changes the frequency of heritable traits when they affect reproductive success in particular environments. Genetic drift changes allele frequencies through chance, especially in small populations, while gene flow moves genetic variants among populations.',
        'Sexual selection can favour elaborate displays or competitive traits; speciation occurs as lineages become distinct, often through reproductive isolation; and extinction removes lineages from the tree of life. These processes interact. A bright feather pattern may be shaped by sexual signalling, camouflage, physiology and evolutionary history at the same time.'
      ],['Adaptation is relative to a specific environment and set of constraints.','A trait that is beneficial in one context may be costly in another.']),
      section('convergence','Convergent evolution',[
        'Unrelated lineages can independently evolve similar adaptations under similar ecological pressures. Streamlined bodies in aquatic birds, long probing bills in mud-feeding species and nectar-feeding structures in distant regions illustrate how function can converge even when evolutionary origins differ.',
        'Superficial resemblance is not enough to establish close relatedness. Researchers combine genetics, anatomy, development and fossil evidence to reconstruct relationships and distinguish inherited similarities from independently evolved ones.'
      ])
    ],cards:[card('Bird science','Explore skeletons, feathers, muscles and flight.','/bird-science'),card('Classification','Learn how taxonomists name and group species.','/classification'),card('Extraordinary birds','Investigate the trade-offs behind unusual adaptations.','/extraordinary-birds',images.owl)]
  },
  classification: {
    slug:'classification',title:'Classification & Taxonomy',shortTitle:'Classification',eyebrow:'03 / Naming life',description:'How bird species are named, grouped and compared, and why taxonomies change.',heroImage:images.owl,layout:'split',accent:'gold',tags:['Taxonomy','Scientific names','Species'],readingMinutes:8,
    intro:'Taxonomy gives researchers a shared framework for describing biodiversity. It connects common names with scientific names, places species in evolutionary context, and makes conservation records comparable across places and time.',
    sections:[
      section('hierarchy','The taxonomic hierarchy',[
        'A simplified classification moves from broad groups to increasingly specific ones: domain, kingdom, phylum, class, order, family, genus and species. For example, the peregrine falcon is an animal, a chordate, a bird, and a member of the falcon family; its scientific name is Falco peregrinus.',
        'Classification is a scientific hypothesis about relationships, not a permanent filing cabinet. Molecular analyses and new fossil evidence can lead to revised orders, families, genera or species boundaries. A reliable reference states which authority it follows and when the classification was last reviewed.'
      ],['Common names vary by language and region.','Scientific names use a capitalised genus and lowercase specific epithet, conventionally italicised.','A taxonomic change does not automatically indicate a biological population change.']),
      section('species-concepts','Species, subspecies and uncertainty',[
        'A species is an evolutionary lineage recognised under a species concept. Biological species concepts emphasise reproductive isolation, but they are difficult to apply uniformly to fossils, geographically isolated populations and organisms that hybridise. Different evidence can support different taxonomic treatments.',
        'A subspecies is generally a distinguishable population within a species that retains substantial shared identity with other populations. Population-level differences can be important for conservation, especially when an isolated group contains unique genetic diversity or faces a distinct set of threats.'
      ]),
      section('how-many','How many bird species are there?',[
        'There is no single count that remains correct indefinitely. New species are described, and existing species may be split or merged when evidence changes. Different taxonomic authorities can report different totals because they apply different species concepts and thresholds.',
        'A dependable species database should record accepted and former names, the chosen taxonomic authority, distribution, habitat, population trend, conservation category, references and a review date. Avoid presenting a species total without its authority and date.'
      ]),
      section('families','A field guide to major bird groups',[
        'Waterfowl include ducks, geese and swans; galliforms include pheasants and quail; penguins have wings adapted for underwater propulsion; albatrosses and petrels are oceanic specialists; and parrots are characterised by strong bills and specialised feet. Owls, raptors, pigeons, cuckoos, woodpeckers, swifts and hummingbirds each include diverse ecological strategies.',
        'Passerines—the perching birds—form the largest living bird radiation and include crows, thrushes, finches, warblers and sparrows. Classification should reflect evolutionary relationships rather than simple resemblance: two birds that look alike may belong to distant branches of the tree.'
      ],['Ratites and close relatives: ostriches, rheas, emus, cassowaries and kiwis.','Marine birds: albatrosses, petrels, gannets, gulls and terns.','Wetland birds: herons, ibises, storks, cranes and many ducks.','Aerial specialists: swifts and hummingbirds.'])
    ],cards:[card('Species encyclopedia','Explore concise profiles with common and scientific names.','/species-encyclopedia'),card('Glossary','Learn the vocabulary used by ornithologists.','/glossary'),card('Trusted resources','Compare scientific databases and conservation sources.','/resources')]
  },
  'world-atlas': {
    slug:'world-atlas',title:'Birds of the World',shortTitle:'World atlas',eyebrow:'04 / Biogeography',description:'A continent-by-continent guide to bird diversity, endemic species, migration and regional ecology.',heroImage:images.canopy,layout:'atlas',accent:'blue',tags:['Continents','Endemism','Biogeography'],readingMinutes:14,
    intro:'Birds occur from polar oceans to tropical forests, from high mountain ranges to city streets. Climate, landforms, vegetation, geological history and barriers to movement shape regional bird communities.',
    sections:[
      section('north-america','North America',[
        'North America contains Arctic tundra, boreal forest, temperate woodland, prairies, deserts, mountains, wetlands and extensive coasts. Seasonal movement links northern breeding habitat to southern wintering grounds. Representative species include the bald eagle, wild turkey, sandhill crane, common raven, northern cardinal, American robin and California condor.',
        'Important conservation questions include grassland-bird declines, wetland restoration, boreal forest management and the effects of introduced predators on island endemics, especially in Hawaii.'
      ]),
      section('south-america','South America',[
        'The Amazon Basin, Andes, Cerrado savannas, Atlantic Forest and Pantanal wetlands support striking differences in bird communities. Elevation can change temperature, oxygen, vegetation and prey availability over short geographic distances.',
        'Species such as the Andean condor, scarlet macaw, harpy eagle, toco toucan, rufous hornero, greater rhea and hoatzin illustrate varied body plans and ecological roles. Forest fragmentation and loss of natural grassland threaten many specialised communities.'
      ]),
      section('europe','Europe',[
        'Europe spans boreal forest, temperate woodland, agricultural mosaics, Mediterranean scrub, mountains, wetlands and coastlines. Some birds remain resident; others migrate between northern breeding areas and southern wintering grounds.',
        'The white stork, common kingfisher, Eurasian eagle-owl, European robin, common cuckoo, common swift and Eurasian magpie illustrate this diversity. Monitoring must consider changes in farmland management, wetlands, migration timing and urban conditions.'
      ]),
      section('africa','Africa',[
        'African bird communities occupy tropical forests, savannas, deserts, mountains, mangroves, freshwater wetlands and long coastlines. Seasonal rainfall strongly affects food availability and the movement of birds.',
        'The African grey parrot, secretarybird, shoebill, African fish eagle, lilac-breasted roller and ostrich show how varied the continent’s bird life is. The decline of several vulture populations has highlighted the risks from poisoning, while wetland loss and forest fragmentation create additional pressure.'
      ]),
      section('asia','Asia',[
        'Asia ranges from Arctic tundra and boreal forest to high mountains, deserts, steppe, tropical rainforests, mangroves and intensive agricultural landscapes. Monsoons and elevation shape seasonal food supplies.',
        'Representative species include the red-crowned crane, Indian peafowl, great hornbill, sarus crane, common myna and bar-headed goose. Research topics include Himalayan elevation gradients, the East Asian–Australasian Flyway, island endemism and protection of wetlands in densely populated landscapes.'
      ]),
      section('oceania','Australia, Oceania and the Southern Ocean',[
        'Long isolation has shaped the distinctive birds of Australia, New Zealand and Pacific islands. Emus, cassowaries, kookaburras, lyrebirds, kea and kākāpō demonstrate diverse terrestrial, vocal and feeding adaptations. Island flightlessness can evolve where the benefits of flight decline, but it may increase vulnerability to introduced predators.',
        'Antarctica and the Southern Ocean support penguins, petrels, skuas and albatrosses whose lives depend on marine productivity, sea ice, breeding sites and fisheries. Ocean warming, bycatch and plastic pollution can act across vast distances.'
      ])
    ],
    cards:[card('Habitats & ecosystems','Move from continents to the habitat conditions birds need.','/habitats',images.kingfisher),card('Migration & movement','Explore routes that connect different countries and habitats.','/migration'),card('Conservation','Follow the pressures on regional bird populations.','/conservation')]
  },
  habitats: {
    slug:'habitats',title:'Habitats & Ecosystems',shortTitle:'Habitats',eyebrow:'05 / Living landscapes',description:'How rainforests, grasslands, wetlands, deserts, mountains, oceans and cities shape bird life.',heroImage:images.kingfisher,layout:'cards',accent:'green',tags:['Habitat','Food webs','Adaptation'],readingMinutes:11,
    intro:'A bird’s habitat is more than a place on a map. It is the combination of food, shelter, nesting sites, microclimate, competitors, predators and the seasonal resources needed for survival.',
    sections:[
      section('forests','Forests: vertical worlds',[
        'Tropical rainforests contain multiple vegetation layers. Some birds glean insects from leaves, some capture prey in flight, and fruit-eating species move between trees and patches. Seed dispersal, insect predation and pollination in particular plant–bird systems help connect ecological processes.',
        'Temperate and boreal forests change seasonally. Dead trees, cavities and decomposing wood provide feeding and nesting resources. Removing every standing dead tree can reduce habitat for woodpeckers, cavity nesters and invertebrate-feeding birds. Fire is a natural process in many boreal landscapes, though its frequency and severity can shift under climate change and human influence.'
      ],['Protect habitat continuity where specialist species need large territories.','Retain a range of tree ages, dead wood and understory structure where safe and appropriate.']),
      section('grasslands','Grasslands and savannas',[
        'Grassland birds include ground nesters, seed eaters, insectivores and large terrestrial species. Rainfall, grazing, fire, soil and vegetation height determine whether sites provide food and cover. Tall dense grass helps some species but may reduce hunting efficiency for others.',
        'Agricultural conversion, frequent mowing, pesticide use, nest disturbance and excessive grazing can remove habitat or reduce breeding success. Conservation requires understanding local ecology rather than assuming that every form of open land offers the same resources.'
      ]),
      section('wetlands','Wetlands and freshwater',[
        'Marshes, floodplains, peatlands, shallow lakes and estuaries support birds that feed on fish, amphibians, aquatic invertebrates, plants and organisms in wet sediments. Waders exploit shallow water, diving birds pursue underwater prey, and ducks use several surface and submerged feeding methods.',
        'Water levels, salinity, vegetation and seasonal flooding change the species a wetland can support. Wetlands also store floodwater, cycle nutrients, sustain fisheries and store carbon. Drainage, pollution, dams, invasive species and altered water regimes can undermine these functions.'
      ]),
      section('deserts-mountains','Deserts and mountains',[
        'Desert birds face scarce water, intense heat, large daily temperature changes and unpredictable food. Some obtain much of their water from food; others use shaded microhabitats or avoid activity during the hottest hours. Rain can create brief pulses of vegetation, insects and breeding opportunities.',
        'Mountain habitats change rapidly with elevation. Temperature, oxygen, wind, vegetation and snow cover create steep ecological gradients. Climate warming can shift suitable habitat uphill, but the land available near mountaintops tends to shrink, placing range-restricted species at risk.'
      ]),
      section('ocean-city','Oceans, coastlines and cities',[
        'Many seabirds spend most of their lives at sea, returning to islands or cliffs to breed. Fisheries can provide discarded food but also cause bycatch, prey depletion and entanglement. Plastic, oil, disturbance and loss of breeding sites create additional risks.',
        'Cities create artificial structures, noise, lighting, fragmented green spaces and concentrated food. Some generalists adapt well; specialists may decline due to glass collisions, domestic predators or lost vegetation. Native planting, bird-visible glass, reduced night lighting and mature trees can make built areas safer.'
      ])
    ],
    cards:[card('Rainforest canopy','Understand fruit dispersal, structure and forest fragmentation.','/ecology',images.canopy),card('Wetlands','Learn why water regimes matter to birds and people.','/conservation',images.kingfisher),card('Migration corridors','Connect habitats used across a seasonal journey.','/migration')]
  },
  behaviour: {
    slug:'behaviour',title:'Behaviour & Intelligence',shortTitle:'Behaviour',eyebrow:'06 / Decisions and signals',description:'Bird feeding strategies, vocal communication, courtship, social groups, learning and problem solving.',heroImage:images.owl,layout:'split',accent:'plum',tags:['Cognition','Communication','Social life'],readingMinutes:9,
    intro:'Behaviour connects a bird’s internal biology to the environment. It helps determine how individuals find food, choose mates, avoid danger, learn from others and respond to changing conditions.',
    sections:[
      section('feeding','Feeding strategies',[
        'Birds use a wide range of methods: gleaning food from surfaces, hawking flying insects, probing soil or mud, filter feeding, scavenging, caching food, pursuit diving and kleptoparasitism. A species described as primarily insectivorous may also eat fruit or other foods as circumstances change.',
        'Bill shape provides clues about diet, but it is not conclusive on its own. Actual feeding observations, habitat, season and the availability of prey help explain how a bird uses the landscape.'
      ],['Gleaning: collecting food from leaves, bark or another surface.','Caching: storing food to use later.','Kleptoparasitism: obtaining food captured or collected by another animal.']),
      section('vocal','Songs, calls and communication',[
        'Bird communication includes songs, calls, visual displays, posture, touch and chemical cues in some settings. In many passerines, songs are involved in territory defence or mate attraction. Calls may maintain contact, coordinate group movement, alert others to danger or signal food.',
        'Most birds produce vocal sounds using the syrinx, an organ near the junction of the trachea and bronchi. Some species learn vocalisations from adults, creating local dialects; others produce more innate vocal patterns. The meaning of a sound depends on context, and one call should not be assigned a universal human translation.'
      ]),
      section('courtship','Courtship, mates and territory',[
        'Courtship may involve singing, plumage displays, aerial manoeuvres, dancing, gift-giving, nest building or coordinated movement. Sexual selection can favour conspicuous ornaments that require energy or increase visibility to predators.',
        'Mating systems vary. Some birds form long-term social pairs; others have seasonal partnerships, polygyny, polyandry or cooperative breeding. A social pair bond should not automatically be equated with genetic exclusivity. A territory is an area defended because it contains food, nest sites or other valuable resources.'
      ]),
      section('intelligence','Learning, memory and problem solving',[
        'Corvids and parrots have demonstrated flexible performance in some controlled experiments, including problem solving, memory, social learning and tool use. New Caledonian crows manufacture or modify tools for extracting prey; parrots can learn vocal patterns and associate sounds with objects or social contexts; pigeons can learn complex visual discrimination tasks.',
        'Evidence must be interpreted narrowly. An impressive result in one task does not establish that a species possesses every form of human-like reasoning. Researchers distinguish observable performance from claims about subjective experience, and consider alternative explanations such as training history, motivation and sensory abilities.'
      ]),
      section('flocks-sleep','Flocks, play and sleep',[
        'Flocking can improve vigilance and provide information about food, and in some settings it reduces an individual’s risk of predation. Groups can also increase competition or attract predators. Territoriality and flocking often change across seasons and life stages.',
        'Play and exploration occur in several bird groups, but their function can be difficult to establish. Sleep varies with ecology and danger; some birds can show unihemispheric slow-wave sleep, with one brain hemisphere more active than the other in particular situations. No single sleep strategy applies to all birds.'
      ])
    ],cards:[card('Bird sounds','Explore how sound production, learning and habitat interact.','/bird-sounds'),card('Life cycles','Understand courtship, nests, eggs and parental care.','/life-cycles'),card('Extraordinary adaptations','Separate measured abilities from popular superlatives.','/extraordinary-birds')]
  },
  migration: {
    slug:'migration',title:'Migration & Movement',shortTitle:'Migration',eyebrow:'07 / Across the map',description:'Bird migration, flyways, celestial and magnetic cues, stopover ecology and climate-driven timing shifts.',heroImage:images.eagle,layout:'editorial',accent:'blue',tags:['Flyways','Navigation','Seasonality'],readingMinutes:10,
    intro:'Migration allows birds to exploit seasonal changes in food, temperature and breeding conditions. It is an energetic and risky strategy that depends on a chain of places, not merely the destination at either end.',
    sections:[
      section('what-counts','Migration is one kind of movement',[
        'Migration is a regular, often seasonal movement between geographic areas. Dispersal from a birthplace, local movements to find food, nomadic travel after irregular rainfall and unusual vagrancy are different patterns. Some populations are partial migrants: some individuals migrate while others remain resident.',
        'Latitudinal migration often runs north–south; altitudinal migration moves between elevations; irruptive movements can occur when food or weather changes; and nomadic species track resources that are difficult to predict.'
      ]),
      section('why-migrate','Why undertake a costly journey?',[
        'Migration can allow birds to use rich seasonal food supplies and suitable breeding conditions. A short northern summer may produce a large insect pulse that helps adults raise offspring. But birds must accumulate energy, navigate unfamiliar terrain, avoid hazards and reach sites at the right time.',
        'The advantages depend on whether the benefits of moving exceed its survival and energy costs. Wind, distance, body size, predation, food supply and previous experience affect the strategy an individual can use.'
      ]),
      section('navigation','How birds find their way',[
        'Navigation can combine the Sun, star patterns, visual landmarks, odours, magnetic information and inherited directional tendencies. Different cues can be useful at different stages of a journey. Some birds learn celestial orientation, and familiar landscapes can help birds with experience.',
        'Magnetic sensing is an active research field; scientists continue to investigate the mechanisms and how they interact with other cues. Navigation is better understood as a flexible system than as a single internal compass that works identically in every species.'
      ],['Ringing and resighting show where marked individuals travel.','Satellite tracking, GPS tags and geolocators provide different levels of spatial and temporal detail.','Radar and acoustic monitoring reveal movement patterns that visual observations may miss.']),
      section('flyways','Flyways and stopover ecology',[
        'A flyway is a broad geographic system linking breeding areas, stopover sites and wintering grounds. Migrants often depend on a chain of wetlands, coasts, grasslands or other refuelling locations. Losing a single high-quality stopover can have an outsized effect on a population.',
        'Stopover quality depends on food abundance, shelter, predation risk, weather and competition. Birds can spend a substantial part of a migration period resting and refuelling rather than travelling continuously. Habitat protection must therefore span national borders and include intermediate sites.'
      ]),
      section('climate','Timing, weather and climate change',[
        'Day length is a predictable cue, while temperature, rainfall and food availability can provide additional information. If birds time migration partly using day length but insects or plants respond strongly to warming, breeding can become mismatched with peak food availability.',
        'Climate change can alter storms, wind patterns, drought, extreme heat, sea level and habitat suitability. Long-running records, tracking data and standardised surveys help distinguish genuine population change from changes in observer effort or detectability.'
      ])
    ],stats:[{value:'1 in 9',label:'Migratory bird species threatened, BirdLife 2026'},{value:'45%',label:'Migratory species reported declining, BirdLife 2026'},{value:'Many countries',label:'Often needed to protect one flyway'}],
    callout:{title:'A flyway is only as secure as its weakest links',text:'Protecting a breeding site cannot secure a migratory population if key wetlands, feeding grounds or safe passage corridors disappear elsewhere. For current global assessments, consult BirdLife International’s 2026 State of the World’s Birds.'},
    references:[{label:'BirdLife International — 2026 report',url:'https://datazone.birdlife.org/publications/state-of-the-worlds-birds-2026'}],
    cards:[card('World atlas','See how continents and regions shape bird communities.','/world-atlas'),card('Habitats','Explore the wetlands, forests and coasts used along flyways.','/habitats'),card('Climate science','Connect environmental trends with migration and breeding.','/climate-science')]
  },
  'life-cycles': {
    slug:'life-cycles',title:'Nests, Eggs & Life Cycles',shortTitle:'Life cycles',eyebrow:'08 / Reproduction',description:'Nest architecture, clutch size, incubation, hatchling development, parental care and survival.',heroImage:images.robin,layout:'split',accent:'rose',tags:['Nesting','Incubation','Young birds'],readingMinutes:8,
    intro:'Bird life histories reflect a balance between the energy required to reproduce, the risk of predation, seasonal food supply and the survival prospects of young birds.',
    sections:[
      section('nest-types','Nest architecture',[
        'Nests range from bare scrapes on the ground to woven cups, mud structures, tree cavities, burrows and floating platforms. Design is shaped by available materials, climate, body size, egg and chick requirements, predator pressure and local ecology.',
        'Some species build elaborate structures each season; others reuse cavities or existing nests. In some birds, nest construction contributes to courtship and mate assessment. A nest is not necessarily a permanent structure, nor do all birds build one in the familiar sense.'
      ]),
      section('eggs','Eggs, clutch size and incubation',[
        'The egg contains an embryo, yolk for nutrients, albumen for water and proteins, protective membranes and a shell that permits gas exchange. Shell thickness, porosity, pigmentation and shape vary between species. A clutch is the set of eggs produced during one breeding attempt.',
        'Clutch size reflects trade-offs: each egg requires nutrients and energy, and adults must supply enough food and protection after hatching. Incubation may be performed by one parent, both parents or, in some species, additional group members. The start of incubation can influence how synchronously chicks hatch.'
      ]),
      section('young','Altricial and precocial development',[
        'Altricial hatchlings are relatively undeveloped and usually depend extensively on parental care. Precocial hatchlings are more developed and may walk and feed with some independence soon after hatching. These are ends of a continuum rather than two perfect categories.',
        'After leaving the nest, young birds may remain dependent on adults while learning to forage, recognise predators, fly efficiently or navigate. Dispersal from the birthplace can reduce competition among relatives and help young birds locate habitat, but it can be risky in fragmented landscapes.'
      ]),
      section('parental-care','Parental care and breeding systems',[
        'Care can include incubation, brooding, feeding, nest sanitation, defence and behaviours that help young acquire essential skills. The division of labour differs greatly among species. Some rely on one parent, some on both, and cooperative breeders may receive help from older offspring or other group members.',
        'These strategies are linked to offspring development, food availability, nest predation, adult survival and the number of breeding opportunities. A species with few young and long parental care may recover slowly after a population decline.'
      ]),
      section('longevity','Lifespan and survival',[
        'Lifespan varies from short-lived small passerines to long-lived seabirds, parrots and other large species that can survive for decades. Annual survival, age at first breeding, clutch size and the number of attempts all influence population growth.',
        'Wild and captive longevity records should be distinguished because food, predation, disease, movement and human care differ. Population recovery depends on the complete life history, not simply an impressive maximum age.'
      ])
    ],cards:[card('Bird behaviour','Explore courtship, social organisation and learning.','/behaviour'),card('Field research','Record nests and breeding behaviour ethically.','/field-guide'),card('Conservation','See why slow-reproducing species may need long-term protection.','/conservation')]
  },
  ecology: {
    slug:'ecology',title:'Birds & Ecosystem Function',shortTitle:'Ecology',eyebrow:'09 / Ecological connections',description:'Seed dispersal, pollination, pest regulation, scavenging, ecosystem engineering and indicators.',heroImage:images.canopy,layout:'cards',accent:'green',tags:['Food webs','Ecosystem services','Indicators'],readingMinutes:9,
    intro:'Birds are connected to other organisms through feeding, movement, reproduction and habitat modification. Their ecological importance depends on what they do, where they do it and how those interactions change when populations decline.',
    sections:[
      section('seed-dispersal','Seed dispersal and forest regeneration',[
        'Fruit-eating birds can carry seeds away from parent plants. Seeds may pass through the digestive tract, be dropped during feeding or be moved from storage sites. The outcome depends on whether a seed remains viable, how far it travels, where it is deposited and whether a seedling can survive there.',
        'Large-fruited plants may rely especially strongly on birds capable of swallowing or transporting large seeds. When dispersers disappear, plant regeneration and forest composition can change, although the direction and magnitude depend on local ecological relationships.'
      ]),
      section('pollination','Pollination',[
        'Hummingbirds in the Americas and sunbirds in Africa and Asia transfer pollen while feeding on nectar in some plant–bird systems. Bird-pollinated flowers often have structures that bring the bird into contact with reproductive parts.',
        'A bird visiting a flower is not automatically an effective pollinator. Researchers consider pollen transfer, plant reproduction and the full interaction network rather than simply counting visits.'
      ]),
      section('insects','Insect regulation and agriculture',[
        'Insect-eating birds consume many invertebrates, especially when adults feed nestlings. In some contexts they contribute to biological pest control, but the impact depends on prey abundance, bird density, habitat and the insect’s behaviour.',
        'Birds can also eat crops or exploit livestock-associated resources. The same species may be beneficial in one context and costly in another. Evidence-based management starts by measuring the scale of the effect, not by assuming that a bird is always beneficial or harmful.'
      ]),
      section('scavengers','Scavengers and nutrient cycling',[
        'Vultures and other scavengers consume carrion, process dead animal material and influence nutrient movement. A decline in scavengers can change how long carcasses remain available and which organisms use them. The consequences vary by ecosystem and by the species that replace the lost function.',
        'Woodpeckers create cavities later used by other animals; burrowing seabirds move soil and organic matter; and nesting colonies can affect nutrient cycling through guano. These species are sometimes described as ecosystem engineers because their activities modify habitat.'
      ]),
      section('indicators','Birds as ecological indicators',[
        'Birds are widely observed and many have long-running monitoring programmes. Changes in abundance, species composition, breeding success or migration timing can reveal shifts in ecological conditions. But birds are not perfect indicators of every problem.',
        'A strong assessment combines bird observations with vegetation, soil, water quality, invertebrate data, direct pollutant measurements and habitat information. Good monitoring also records survey effort and detection limits so that apparent trends are not mistaken for true biological change.'
      ]),
      section('food-webs','Food webs and trophic roles',[
        'Birds may function as herbivores, seed eaters, insectivores, predators, scavengers or omnivores. Many species occupy several roles depending on season or opportunity. A crow, for example, may eat fruit, insects, eggs, carrion and human-associated food waste.',
        'Losing a bird can affect prey populations, competition, plant recruitment or the behaviour of other animals. The magnitude depends on ecological context rather than simply body size or visual prominence.'
      ])
    ],cards:[card('Habitats','Learn how environmental structure changes ecological roles.','/habitats'),card('Climate science','Understand long-term changes in bird communities.','/climate-science'),card('Conservation','Connect ecosystem function with recovery priorities.','/conservation')]
  },
  conservation: {
    slug:'conservation',title:'Conservation & Extinction Risk',shortTitle:'Conservation',eyebrow:'10 / Evidence into action',description:'Threatened birds, habitat loss, climate pressures, invasive species, collisions and conservation recovery.',heroImage:images.eagle,layout:'conservation',accent:'green',tags:['IUCN Red List','Threats','Recovery'],readingMinutes:12,
    intro:'Bird conservation pairs scientific assessment with habitat protection, threat reduction, restoration, monitoring and cross-border cooperation. Status labels describe extinction risk; they are not guarantees about what will happen next.',
    stats:[{value:'11.5%',label:'Bird species globally threatened in BirdLife’s 2025 update'},{value:'61%',label:'Bird species reported with declining populations in the same update'},{value:'45%',label:'Migratory bird species in decline in BirdLife’s 2026 report'}],
    sections:[
      section('red-list','How extinction risk is assessed',[
        'The IUCN Red List evaluates risk using evidence about population size, rate of decline, range, fragmentation and the probability of extinction. Categories include Least Concern, Near Threatened, Vulnerable, Endangered, Critically Endangered, Extinct in the Wild and Extinct. Data Deficient and Not Evaluated describe assessment limitations rather than safety.',
        'A species may be declining before it qualifies as threatened. A small-range endemic may face high risk even without a measured rapid decline. Always record the assessment year and the authority, and revisit categories when new evidence is published.'
      ],['Vulnerable, Endangered and Critically Endangered are threatened categories.','Extinct in the Wild means a species survives only in cultivation, captivity or outside its former natural range under the Red List definition.','Status can differ among global, national and regional assessments.']),
      section('habitat-loss','Habitat loss and fragmentation',[
        'Conversion to agriculture, infrastructure, mining and settlements removes habitat. Fragmentation splits connected environments into smaller patches, potentially reducing gene flow, food availability and nesting options while increasing edge effects and human disturbance.',
        'The result is species-specific: generalists may persist while specialists disappear from patches that still look green to a casual observer. Protecting high-quality habitat is usually more reliable than trying to recreate it after it has been lost.'
      ]),
      section('other-threats','Climate change, pollution and introduced species',[
        'Warming changes temperature, rainfall, extreme-weather risk, sea level and food availability. Timing mismatches can occur when breeding remains tied to one cue but prey or plants respond to another. Pollution includes pesticides, heavy metals, oil, plastic debris and persistent industrial chemicals; exposure is not by itself proof of a population-level effect.',
        'Introduced predators can devastate island birds that evolved without mammalian hunters. Domestic cats, collisions with glass and power lines, fishing bycatch, unsustainable hunting and illegal trade add further pressure. Threats often interact, leaving small populations with limited room to recover.'
      ]),
      section('recovery','Recovery works when evidence guides action',[
        'California condor recovery uses captive breeding, releases, monitoring and active management of poisoning and other risks. Kākāpō management includes closely monitored breeding and predator-free refuges. The Mauritius kestrel and whooping crane illustrate the roles of sustained intervention, coordinated breeding programmes and habitat protection.',
        'Recovery rarely means all danger has disappeared. Some populations remain small or depend on continued management. Strong programmes measure outcomes, publish methods, involve local communities and adapt when evidence changes.'
      ]),
      section('action','A practical conservation framework',[
        'Effective work typically protects remaining habitat, restores degraded sites where recovery is feasible, reduces avoidable mortality, maintains connectivity and monitors population trends. Research is needed where threats remain uncertain; community collaboration is essential when people manage or depend on the relevant land and water.',
        'For migratory birds, cooperation must cover breeding grounds, stopovers and wintering sites. A protected area at one end cannot compensate for the destruction of a critical wetland elsewhere along a flyway.'
      ],['Protect remaining high-quality habitat.','Reduce direct mortality from avoidable human activities.','Connect important sites and protect migratory corridors.','Measure whether interventions improve survival and breeding success.','Adapt management when new evidence emerges.'])
    ],
    callout:{title:'Current evidence, not timeless numbers',text:'BirdLife International’s 2025 global update assessed 11,185 bird species and reported 1,256 (11.5%) as globally threatened, with 61% of species showing declining populations. Its 2026 migratory-bird reporting found 45% of migratory species in decline and about one in nine threatened. These figures refer to different scopes and reporting years; check the original publications before reusing them.'},
    references:[{label:'BirdLife — State of the World’s Birds 2026',url:'https://datazone.birdlife.org/publications/state-of-the-worlds-birds-2026'},{label:'BirdLife — State of the World’s Birds 2025 annual update',url:'https://datazone.birdlife.org/articles/state-of-the-worlds-birds-2025-annual-update'},{label:'IUCN Red List — latest updates',url:'https://nrl.iucnredlist.org/support/whatsnew'}],
    cards:[card('Extinct birds','Study dodo, great auk, passenger pigeon and recent losses.','/extinct-birds'),card('Species encyclopedia','Find species profiles and conservation context.','/species-encyclopedia'),card('Field research','Learn how repeated observations support conservation.','/field-guide')]
  },
  'extinct-birds': {
    slug:'extinct-birds',title:'Extinct Birds & Lost Lineages',shortTitle:'Extinct birds',eyebrow:'11 / Lessons from loss',description:'Explore extinct bird species, documented causes of disappearance, and lessons for preventing future extinctions.',heroImage:images.owl,layout:'extinct',accent:'rust',tags:['Extinction','Islands','Human impacts'],readingMinutes:10,
    intro:'Extinction is irreversible: once a species is gone, conservation can no longer rebuild its original wild population. Historical losses show how hunting, introduced predators, habitat conversion and other pressures can interact with small ranges and slow reproduction.',
    sections:[
      section('what-extinct-means','What does “Extinct” mean?',[
        'Under the IUCN framework, Extinct means there is no reasonable doubt that the last individual has died after exhaustive surveys in known and expected habitat at appropriate times. It is a high-evidence conclusion, not simply an absence of recent sightings. Some species may spend years under intense survey before their status can be resolved.',
        'Extinct in the Wild is a different category: a species survives only in captivity, cultivation or outside the former natural range under the formal definition. Critically Endangered (Possibly Extinct) is sometimes used in conservation reporting for species that may already be gone but for which the evidence is not yet definitive.'
      ]),
      section('dodo','Dodo — Raphus cucullatus',[
        'The dodo was endemic to Mauritius in the Indian Ocean. Hunting by settlers, habitat changes and predation on nests by introduced animals such as pigs contributed to its disappearance. The species is assessed as Extinct by the IUCN, with the last known individuals reported from the 17th century.',
        'The dodo illustrates the particular vulnerability of island birds that evolved without the same suite of mammalian predators found on continents. Restricted range, ground nesting and rapid ecosystem change can combine to produce severe consequences.'
      ]),
      section('passenger-pigeon','Passenger pigeon — Ectopistes migratorius',[
        'The passenger pigeon once occurred in enormous flocks in North America, yet abundance did not guarantee security. Commercial hunting at industrial scale and extensive loss of forest habitat drove a dramatic collapse. The last known individual, Martha, died in captivity in 1914.',
        'Its extinction warns that very high historical abundance can conceal vulnerability when harvest, habitat destruction and social or reproductive ecology interact. Monitoring only the number of birds in a large flock can be misleading if the population is collapsing across its range.'
      ]),
      section('great-auk','Great auk — Pinguinus impennis',[
        'The great auk was a large, flightless seabird of the North Atlantic. It was hunted for meat, feathers, oil and eggs. As populations became scarce, intense collection pressure on the remaining breeding birds contributed to its extinction; the last widely recognised pair was killed in 1844 on Eldey, Iceland.',
        'The great auk was not closely related to penguins, despite the shared name historically applied to both. Its story shows how useful human naming can also create confusion, and how breeding colonies concentrate risk when animals are easy to reach.'
      ]),
      section('slender-billed-curlew','Slender-billed curlew — Numenius tenuirostris',[
        'The slender-billed curlew was a migratory shorebird whose last generally accepted record was in Morocco in February 1995. Following long-standing concern and extensive searches, BirdLife International reported in 2025 that the species had been declared globally extinct. This was described as the first confirmed global bird extinction in mainland Eurasia and Africa in recent centuries.',
        'Its disappearance is a reminder that migratory birds face threats across several countries and seasons. Habitat drainage at breeding grounds, loss of coastal wetlands on migration or wintering routes, and hunting have all been discussed as likely pressures; the precise contribution of each remains uncertain.'
      ]),
      section('lessons','What history teaches conservation',[
        'Extinction usually has a history rather than a single universal cause. Hunting and trade, invasive predators, habitat loss, pollution and changing climate can reinforce one another. Species with small ranges, island populations, low reproductive rates or specialised feeding needs may have limited ability to absorb additional pressure.',
        'Modern conservation can intervene earlier through monitoring, legal protection, habitat restoration, invasive-species management, captive breeding where appropriate and international cooperation. A change in status should be checked against original assessment records, because taxonomic revisions and new evidence can alter what is known.'
      ],['Treat “not seen recently” as a reason for structured survey, not instant proof of extinction.','Protect habitats before population sizes become critically small.','Record source, assessment year and confidence for claims about extinction.'])
    ],
    callout:{title:'Do not confuse “endangered” with “extinct”',text:'Endangered species still have living populations. Extinct is a formal conclusion based on extensive evidence. When a species is considered possibly extinct, that uncertainty should be stated plainly and not turned into a definitive claim.'},
    references:[{label:'IUCN / BirdLife — Dodo assessment',url:'https://doi.org/10.2305/IUCN.UK.2016-3.RLTS.T22690059A93259513.en'},{label:'British Trust for Ornithology — Great auk',url:'https://www.bto.org/learn/about-birds/birdfacts/great-auk'},{label:'BirdLife — Slender-billed curlew extinction report',url:'https://www.birdlife.org/news/2026/09/11/birds-are-running-out-of-places-to-land-45-of-migratory-bird-species-now-in-decline/'}],
    cards:[card('Conservation science','Explore prevention, threat reduction and recovery.','/conservation'),card('Species encyclopedia','Study living bird groups and profiles.','/species-encyclopedia'),card('Trusted resources','Visit authoritative assessment databases.','/resources')]
  },
  'human-world': {
    slug:'human-world',title:'Birds & Human Civilisation',shortTitle:'Birds & people',eyebrow:'12 / Shared histories',description:'Birds in culture, agriculture, domestication, scientific discovery, technology and citizen science.',heroImage:images.macaw,layout:'editorial',accent:'gold',tags:['Culture','Agriculture','Research'],readingMinutes:8,
    intro:'Birds have influenced symbolism, food systems, art, science and technology for thousands of years. Their relationships with people are diverse: the same species may offer ecological benefits in one setting and create conflict in another.',
    sections:[
      section('culture','Birds in stories and symbolism',[
        'Birds appear in mythology, literature, emblems, seasonal traditions and religious stories. Flight, migration, calls and varied plumage have inspired meanings connected with freedom, wisdom, danger, renewal or death. These meanings are culturally specific and should be placed within historical context rather than presented as universal.',
        'Bird images also carry practical knowledge: seasonal arrival can signal changes in weather, while local names often encode habitat or behaviour. Cultural respect and accurate biology can coexist when the source and scope of a tradition are acknowledged.'
      ]),
      section('agriculture','Birds in agriculture',[
        'Some birds consume crop pests; others feed on grain, fruit or livestock-associated resources. The relationship depends on species, season, density, crop and surrounding habitat. Effective management measures real damage and evaluates alternatives rather than assuming that all birds are helpful or harmful.',
        'Bird-friendly farming can retain hedgerows, wetlands and native vegetation, reduce unnecessary pesticide use and adjust mowing or harvest operations to reduce nest destruction where feasible.'
      ]),
      section('domestication','Domestication and poultry',[
        'Chickens, ducks, geese, turkeys and other domestic birds play major roles in food production and human economies. Chicken domestication involved red junglefowl ancestry, human movement, selective breeding and genetic exchange; modern breeds differ greatly in size, plumage, behaviour, growth and reproduction.',
        'Domestication also raises questions about animal welfare, genetic diversity, disease transmission, biosecurity and environmental impacts. Wild-bird ecology and commercial poultry systems are connected, but they are not interchangeable: management should consider the needs and risks of each.'
      ]),
      section('science-tech','Birds in science and technology',[
        'Long-term research on finches, migration and vocal learning has helped scientists investigate natural selection, adaptation, navigation, communication and cognition. Ringing, geolocators, GPS tracking, radar, acoustic monitoring and stable-isotope analysis contribute different kinds of evidence.',
        'Bird flight has inspired research into aerodynamics, gliding and energy-efficient movement, but aircraft do not simply reproduce bird wings. The two operate under different engineering constraints. The value of biomimicry lies in understanding the principles rather than copying an organism without context.'
      ]),
      section('citizen-science','Citizen science and shared responsibility',[
        'Public observations can fill gaps across broad regions and long periods. Good records include date, location, habitat, time spent observing and identification confidence. Uneven effort is a major limitation: popular sites are visited more often, and conspicuous birds are reported more frequently.',
        'Respectful birdwatching minimises disturbance. Keep distance from nests, avoid repeated playback of calls, follow protected-area restrictions and do not publicise exact locations of vulnerable species when doing so could increase risk.'
      ])
    ],cards:[card('Field guide','Build careful observation habits and recording methods.','/field-guide'),card('Ecology','Explore birds’ effects on food webs and plant communities.','/ecology'),card('Biosecurity and health','Learn about wildlife health and disease monitoring.','/climate-science')]
  },
  'field-guide': {
    slug:'field-guide',title:'Field Guide & Research Methods',shortTitle:'Field guide',eyebrow:'13 / Observe carefully',description:'Use shape, plumage, voice, habitat, season and ethical field methods to identify and document birds.',heroImage:images.robin,layout:'field-guide',accent:'teal',tags:['Identification','Observation','Citizen science'],readingMinutes:9,
    intro:'Accurate bird identification comes from combining clues. A strong field record states what was observed, where and when it happened, how certain the observer is, and which alternative identifications remain possible.',
    sections:[
      section('identification','The main identification clues',[
        'Start with overall size and shape: bill, leg length, wing shape, tail, posture and movement. Plumage details such as streaks, bars, spots, patches and contrasts help, but must be interpreted in light of age, sex, season and feather wear.',
        'Behaviour, voice, habitat, geography and season refine an identification. Habitat alone is not proof, and a striking colour can mislead when juveniles, hybrids or unusual individuals are involved. Compare multiple traits before settling on a name.'
      ],['Shape: how the bird is built and how it moves.','Plumage: field marks, contrasts, wear and seasonal differences.','Voice: song or call, when the sound can be associated with the individual.','Context: place, elevation, season and local distribution.']),
      section('field-records','Make a useful field record',[
        'Record the date and time, broad location, habitat, estimated size and body shape, visible field marks, behaviour, vocalisations, number of individuals and confidence. Include alternative possibilities rather than hiding uncertainty. Notes made in the field often retain details that a photograph does not capture.',
        'For repeat surveys, keep methods consistent: time of day, route, duration, distance, weather and observer effort. Consistency helps distinguish biological change from differences in how intensely a location was searched.'
      ]),
      section('ethics','Field observation ethics',[
        'Keep a respectful distance from nests, roosts and feeding aggregations. Avoid repeatedly playing recorded calls to attract territorial birds, and never handle eggs, chicks or wild birds without appropriate authorisation and training. Follow local laws and site access restrictions.',
        'Use caution when sharing locations of sensitive species. A public observation record can support conservation, but it can also expose a rare nest or roost to disturbance. When in doubt, follow the relevant platform’s privacy and sensitive-species guidance.'
      ]),
      section('monitoring','Ringing, acoustic surveys and tracking',[
        'Ringing or banding lets researchers infer movement, survival and dispersal from recaptures or resightings. It requires training, permits and careful handling; improper work can injure birds or undermine data quality. GPS tags, satellite transmitters and geolocators have different costs, resolutions and effects on the animals.',
        'Automated recorders capture vocalisations over long periods. They are valuable for elusive species but do not detect every bird: a present bird may be silent, and species differ in how readily their calls are recorded. Microphone placement, weather and background noise must be included in interpretation.'
      ]),
      section('citizen-science','Citizen science and evidence quality',[
        'Community observations can create very large datasets, but effort is not distributed evenly. Popular locations may receive more visits, and showy species may be reported more often. Researchers use standardised protocols and statistical methods to account for these biases.',
        'The most valuable record is not always the rarest sighting. A repeated, well-documented series of ordinary observations can show arrival dates, changes in abundance or habitat use. Protect birds first; collect data without disrupting the behaviour being measured.'
      ])
    ],
    cards:[card('Learning centre','Practise with quiz questions and mini field exercises.','/learning-centre'),card('Species encyclopedia','Compare profiles and characteristic features.','/species-encyclopedia'),card('Bird sounds','Use acoustic cues as one part of identification.','/bird-sounds')]
  },
  'extraordinary-birds': {
    slug:'extraordinary-birds',title:'Extraordinary Birds & Adaptations',shortTitle:'Extraordinary birds',eyebrow:'14 / The limits of biology',description:'Hummingbirds, ostriches, falcons, tool-using corvids, vocal mimics, brood parasites and oceanic specialists.',heroImage:images.macaw,layout:'cards',accent:'plum',tags:['Adaptation','Locomotion','Cognition'],readingMinutes:8,
    intro:'Birds include extreme specialists. The most useful question is not merely which bird is “the best”, but how a particular feature works, what evidence supports the claim and which trade-offs come with it.',
    sections:[
      section('speed','High-speed flight',[
        'The peregrine falcon is famous for its steep hunting stoop. During a dive, it can convert gravitational potential energy into kinetic energy, so a dive is not equivalent to sustained horizontal flight. Exact speed records depend on posture, wind, altitude and measurement method.',
        'Other birds excel at different forms of movement: swifts are specialised aerial foragers, while albatrosses travel enormous ocean distances by exploiting wind. “Fastest” should always specify the type of speed and the source of the record.'
      ]),
      section('small-large','The smallest and largest living birds',[
        'The bee hummingbird of Cuba is among the smallest living bird species. Tiny body size creates physiological demands because small animals lose heat rapidly relative to their mass. Hummingbirds balance intense energy needs with feeding, flight and rest; many can use torpor in particular conditions.',
        'The common ostrich is the largest living bird by height and mass. It cannot fly and relies on powerful legs for running and defence. Its body proportions show how evolutionary specialisation can favour terrestrial locomotion rather than flight.'
      ]),
      section('flightlessness','Flightlessness as an adaptation',[
        'Flightlessness evolved independently in several lineages, including ostriches, emus, cassowaries, kiwis, penguins and the kākāpō. Penguins use their wings underwater, while ostriches and emus are specialised runners. On islands without mammalian predators, losing flight may be viable, though it can become a vulnerability after new predators arrive.',
        'Flightlessness is not automatically an evolutionary failure. Fitness depends on local ecological conditions, energy trade-offs and the threats a population faces.'
      ]),
      section('voices','Vocal mimicry and brood parasitism',[
        'Lyrebirds, parrots and some songbirds can learn or reproduce complex sounds. Mimicry may contribute to courtship, social interaction, territory or other functions. Reproducing human speech does not automatically demonstrate comprehension of human language.',
        'Some cuckoos and other birds lay eggs in the nests of host species. This creates evolutionary conflict: parasites may evolve eggs resembling those of their hosts, while hosts may evolve ways to detect and reject foreign eggs. The process is an evolutionary arms race rather than a single fixed trick.'
      ]),
      section('tools-oceans','Tool use and ocean travel',[
        'Some New Caledonian crows manufacture or modify tools to extract prey from difficult places. Tool use raises questions about learning, motor control, innovation and ecological demands. Researchers distinguish functional tool use from object manipulation without a demonstrated practical role.',
        'Albatrosses and other pelagic birds reduce travel costs with specialised wings and flight strategies, yet face bycatch, plastic pollution, changing prey distributions, storms and breeding-site loss. Remarkable performance does not make a species immune to human-caused threats.'
      ])
    ],cards:[card('Bird science','Learn the physical principles behind flight and body design.','/bird-science'),card('Behaviour and intelligence','Explore what controlled studies can and cannot show.','/behaviour'),card('Conservation','Understand the pressures faced by specialised species.','/conservation')]
  },
  'climate-science': {
    slug:'climate-science',title:'Birds, Climate & Wildlife Health',shortTitle:'Climate & health',eyebrow:'15 / Environmental change',description:'Climate impacts, distribution shifts, phenology, weather extremes, avian disease and biosecurity.',heroImage:images.eagle,layout:'editorial',accent:'blue',tags:['Climate science','Disease ecology','Monitoring'],readingMinutes:9,
    intro:'Bird populations respond to changing temperatures, rainfall, seasonal timing, diseases and human-altered landscapes. Careful research separates direct observation from causal explanations and combines wildlife data with environmental measurements.',
    sections:[
      section('distribution','Distribution shifts and seasonal timing',[
        'When temperature and rainfall patterns shift, the geographic areas suitable for a species can shift too. Some birds expand into new regions; others lose suitable habitat. An increase in sightings at one site does not necessarily mean that the global population has increased.',
        'Birds often coordinate migration and breeding with daylight, weather and food availability. If insects or plants respond to warming differently than birds respond to their cues, a phenological mismatch can reduce reproductive success.'
      ]),
      section('extreme-weather','Heat, drought, storms and floods',[
        'Heatwaves can cause dehydration and heat stress, especially where shade and water are scarce. Flooding and sea-level rise can affect coastal nesting sites; storms can increase mortality during migration; drought can remove temporary wetlands and reduce food.',
        'The outcome varies by species and location. Long-term monitoring is needed to understand interactions with habitat destruction, pollution, hunting and disease rather than attributing every decline to a single cause.'
      ]),
      section('indicators','Birds as climate indicators',[
        'Long-running bird surveys can reveal changes in migration timing, breeding distributions, elevation or latitude, reproductive success and species composition. These observations are strongest when matched with weather records, vegetation data and ecological measurements.',
        'Survey effort and detectability matter. A species may appear to have moved when observers have changed location or methods, and trends in distribution do not always track population size. Good inference names alternative explanations and data limits.'
      ]),
      section('avian-influenza','Avian influenza and disease ecology',[
        'Avian influenza viruses circulate among birds, including wild waterbirds for some lineages. Certain strains can cause severe disease in domestic poultry and affect wild birds and some mammals. Disease patterns vary over time and geography, so the current advice of veterinary and wildlife authorities should be followed during outbreaks.',
        'Parasites, bacteria, viruses and fungi are part of wildlife ecology. Crowded colonies can facilitate some transmission, and migration may connect populations. Disease should not be attributed automatically to migration or wildlife contact alone; host condition, environment and pathogen biology all matter.'
      ]),
      section('biosecurity','Biosecurity and responsible response',[
        'Biosecurity can reduce pathogen spread through cleaning equipment, managing contact between wild birds and domestic poultry, following official outbreak guidance and avoiding unnecessary movement of animals or contaminated materials.',
        'Do not handle wild birds casually. An injured bird or an animal showing signs of disease should be referred to qualified wildlife rehabilitators or appropriate authorities, following local guidance. This page is educational and is not a diagnostic guide for individual animals.'
      ])
    ],
    cards:[card('Migration','Follow flyways and seasonal changes.','/migration'),card('Field research','Learn to document observations and their limitations.','/field-guide'),card('Conservation','Connect observed changes with targeted action.','/conservation')]
  },
  'bird-sounds': {
    slug:'bird-sounds',title:'Bird Sounds & Communication',shortTitle:'Bird sounds',eyebrow:'16 / Listening to wildlife',description:'Syrinx anatomy, song learning, dialects, calls, acoustic ecology and scientific monitoring.',heroImage:images.robin,layout:'split',accent:'violet',tags:['Syrinx','Song learning','Acoustics'],readingMinutes:7,
    intro:'A bird sound is both a biological signal and a product of the environment through which it travels. Studying vocalisation connects anatomy, learning, social behaviour, evolution and ecology.',
    sections:[
      section('syrinx','How birds produce sound',[
        'Most birds produce vocal sounds using the syrinx, located near the junction of the trachea and bronchi. Its structure differs from the mammalian larynx. Airflow, respiratory control and the nervous system work together to create calls and songs.',
        'In some species, the two sides of the syrinx can contribute independently, allowing complex or overlapping vocal patterns. Sound production depends on physical structures and inherited or learned motor patterns.'
      ]),
      section('song-learning','Song learning and development',[
        'Young birds in some groups memorise sounds from adults, practise vocal production and refine their songs through experience. Certain species learn mainly during a sensitive period, while others can change vocalisations later. These learning systems vary among lineages; not all birds are vocal learners in the same sense.',
        'Song can contribute to mate attraction, territory defence and individual recognition. Calls may coordinate movement or alert others, but function depends on the species and circumstances. Scientific interpretation avoids translating a sound into a single universal sentence.'
      ]),
      section('dialects','Dialects and regional variation',[
        'Local vocal patterns can develop through learning, geographic isolation, social transmission and environmental conditions. Dialects may help researchers understand population connectivity and dispersal, but similar songs do not necessarily indicate close genetic relationships.',
        'Acoustic evidence becomes more informative when combined with genetic, geographic and behavioural data. Recordings should include location, date, habitat and conditions, where those details can be shared without increasing risk to sensitive species.'
      ]),
      section('acoustic-ecology','Acoustic ecology and monitoring',[
        'Dense vegetation, open grassland, wind, water and city noise affect how sound travels. Some birds adjust song timing, frequency or amplitude in response to their acoustic environment, though responses differ across species and individuals.',
        'Automated recorders allow researchers to compare soundscapes across seasons and habitats. Limitations include silent individuals, uneven detectability, microphone placement, equipment noise and automated species-identification errors. Acoustic data are evidence, not infallible species counts.'
      ])
    ],cards:[card('Behaviour','Put vocal signals in social and ecological context.','/behaviour'),card('Field research','Learn protocols for recording and reporting observations.','/field-guide'),card('Learning centre','Test knowledge and complete a field activity.','/learning-centre')]
  },
  'species-encyclopedia': {
    slug:'species-encyclopedia',title:'Bird Species Encyclopedia',shortTitle:'Species encyclopedia',eyebrow:'17 / Species profiles',description:'A searchable starter library of representative bird species, adaptations and conservation context.',heroImage:images.macaw,layout:'encyclopedia',accent:'teal',tags:['Species profiles','Scientific names','Conservation'],readingMinutes:6,
    intro:'Species profiles are most useful when they combine common and scientific names with range, ecology, distinguishing features, behaviour, reproduction, population trend and dated conservation sources. The collection below is a starter library, not a complete checklist.',
    sections:[
      section('profile-method','How to read a species profile',[
        'Identity and classification establish the accepted name, scientific name, family and relevant synonyms. Physical descriptions should state the source of measurements and whether values are averages or ranges. Distribution should distinguish breeding areas, wintering areas, introduced populations and endemism.',
        'Ecology, behaviour and breeding notes should summarise evidence without overgeneralising from a single observation. Conservation status requires a source and assessment year, while legal protection varies among countries. Taxonomy and conservation categories should be reviewed periodically.'
      ]),
      section('caution','A note on conservation status',[
        'The status labels shown here are educational starting points and can change. Use the linked IUCN or BirdLife assessment for a current global category and read the assessment date and rationale. National law, regional status and global status may differ.',
        'Some species have uncertain population estimates or active taxonomic debate. An informative profile describes those limits rather than filling gaps with precise-looking numbers.'
      ])
    ],
    species:[
      {slug:'bald-eagle',name:'Bald eagle',scientific:'Haliaeetus leucocephalus',group:'Raptor',range:'North America',status:'Least Concern (global)',description:'A large fish-eating raptor associated with rivers, lakes and coastal habitats. Its history is a widely taught example of recovery supported by legal protection and action against major environmental threats.',image:images.eagle,source:'https://www.iucnredlist.org/'},
      {slug:'european-robin',name:'European robin',scientific:'Erithacus rubecula',group:'Songbird',range:'Europe and adjacent regions',status:'Least Concern (global)',description:'A small insectivorous songbird found in woodland, gardens and other vegetated landscapes. Its orange breast, upright posture and clear song make it familiar in much of Europe.',image:images.robin,source:'https://www.rspb.org.uk/birds-and-wildlife/robin'},
      {slug:'common-kingfisher',name:'Common kingfisher',scientific:'Alcedo atthis',group:'River bird',range:'Europe, Asia and North Africa',status:'Check current regional assessment',description:'A compact fish-eating bird whose long bill and vivid plumage suit observation along suitable rivers and lakes. Water quality, prey availability and nesting banks shape its local presence.',image:images.kingfisher,source:'https://birdlife.org/'},
      {slug:'african-grey-parrot',name:'African grey parrot',scientific:'Psittacus erithacus',group:'Parrot',range:'West and Central African forests',status:'Endangered (verify latest assessment)',description:'A forest-associated parrot known for vocal learning and complex social behaviour. Its conservation has been affected by capture for trade and habitat pressure.',image:images.africanGrey,source:'https://www.iucnredlist.org/'},
      {slug:'kakapo',name:'Kākāpō',scientific:'Strigops habroptilus',group:'Flightless parrot',range:'New Zealand conservation refuges',status:'Critically Endangered',description:'A nocturnal, flightless parrot managed through intensive conservation, predator-free refuges and closely monitored breeding. Its recovery still requires sustained work.',image:images.kakapo,source:'https://www.doc.govt.nz/our-work/kakapo-recovery/'},
      {slug:'california-condor',name:'California condor',scientific:'Gymnogyps californianus',group:'Scavenger',range:'Western North America',status:'Critically Endangered (IUCN)',description:'A large scavenger whose recovery has relied on captive breeding, releases, monitoring and management of threats such as lead poisoning.',image:images.condor,source:'https://www.allaboutbirds.org/cams/california-condor/'},
      {slug:'great-indian-bustard',name:'Great Indian bustard',scientific:'Ardeotis nigriceps',group:'Grassland bird',range:'India; formerly parts of the wider region',status:'Critically Endangered',description:'A large ground-dwelling bird of open dry grasslands and scrub. Remaining birds face severe pressures from habitat change and collision risk with overhead power infrastructure.',image:images.bustard,source:'https://datazone.birdlife.org/country/factsheet/India'},
      {slug:'great-hornbill',name:'Great hornbill',scientific:'Buceros bicornis',group:'Forest bird',range:'South and Southeast Asian forests',status:'Vulnerable (verify latest assessment)',description:'A large forest bird that consumes fruits and animal prey. Its movements can disperse seeds, while forest loss and hunting can affect populations.',image:images.hornbill,source:'https://www.iucnredlist.org/'},
      {slug:'snowy-owl',name:'Snowy owl',scientific:'Bubo scandiacus',group:'Owl',range:'Arctic regions; seasonal movements vary',status:'Vulnerable (check latest assessment)',description:'A pale Arctic owl whose movements are strongly affected by prey availability and environmental conditions. Distribution can vary markedly among years.',image:images.snowyOwl,source:'https://www.iucnredlist.org/'},
      {slug:'scarlet-macaw',name:'Scarlet macaw',scientific:'Ara macao',group:'Parrot',range:'Central and South American tropical regions',status:'Least Concern (global; local pressures vary)',description:'A conspicuously coloured parrot of tropical forest and woodland. Feeding on fruits and seeds links forest patches, but local populations can be affected by habitat change and capture.',image:images.macaw,source:'https://www.iucnredlist.org/'},
      {slug:'emperor-penguin',name:'Emperor penguin',scientific:'Aptenodytes forsteri',group:'Seabird',range:'Antarctic coast and sea-ice environments',status:'Near Threatened (review latest assessment)',description:'A penguin adapted to Antarctic marine life that breeds in severe winter conditions. Sea-ice stability and ocean food webs influence breeding and survival.',image:images.penguin,source:'https://www.iucnredlist.org/'},
      {slug:'peregrine-falcon',name:'Peregrine falcon',scientific:'Falco peregrinus',group:'Raptor',range:'Worldwide except extreme habitats; populations vary',status:'Least Concern (global)',description:'A widespread falcon famous for high-speed hunting dives. Exact maximum-speed claims should specify how they were measured and under what conditions.',image:images.peregrineFalcon,source:'https://www.iucnredlist.org/'}
    ],
    cards:[card('Bird science','Understand form, flight and physiology.','/bird-science'),card('Conservation','Read status categories with dated evidence.','/conservation'),card('World atlas','Explore regions and endemic bird communities.','/world-atlas')]
  },
  'learning-centre': {
    slug:'learning-centre',title:'Learning Centre',shortTitle:'Learning centre',eyebrow:'18 / Learn by doing',description:'Interactive bird science quiz, field exercises, glossary access and research activities.',heroImage:images.kingfisher,layout:'learning',accent:'gold',tags:['Quiz','Exercises','Study modules'],readingMinutes:6,
    intro:'Build from general familiarity to scientific reasoning. The learning centre focuses on observation, evidence, uncertainty and the ecological context behind biological patterns.',
    sections:[
      section('modules','Core learning modules',[
        'Use the site as a sequence of connected modules: anatomy and physiology; dinosaur origins and evolution; taxonomy; identification; food webs and ecosystem functions; migration and navigation; behavioural biology; conservation; and field research methods.',
        'For each topic, compare an introductory explanation with a trusted reference source or original study. Pay attention to how authors describe sample size, methods, alternative explanations and the limits of their findings.'
      ]),
      section('activity','Field activities',[
        'A local bird survey can record species, time, habitat, weather and observation effort for a defined period. Bill-shape comparisons can suggest feeding strategies, provided participants also look for exceptions and avoid inferring diet from shape alone.',
        'Other activities include comparing migration tracking data, surveying two habitats with the same method, analysing vocal recordings, evaluating a conservation case study and comparing a popular article with the original scientific paper.'
      ],['State the objective and the method before collecting data.','Record effort and uncertainty as well as the observation itself.','Explain what the data can show—and what they cannot show.'])
    ],
    quiz:[
      {q:'Which organ is primarily responsible for sound production in most birds?',options:['Larynx','Syrinx','Gizzard','Crop'],answer:1,explain:'The syrinx sits near the junction of the trachea and bronchi and is the principal sound-producing organ in most birds.'},
      {q:'What is a flyway?',options:['A type of wing feather','A nesting structure','A broad geographic system used by migratory birds','A taxonomic family'],answer:2,explain:'A flyway links breeding areas with stopovers and wintering grounds across a broad geographic system.'},
      {q:'Which statement about feathers is correct?',options:['Every feather remains living tissue along its full length','Feathers are made primarily of keratin','Only birds that fly have feathers','All feather colours come from pigments'],answer:1,explain:'Mature feathers are primarily keratin; structural effects as well as pigments can create their colours.'},
      {q:'What is brood parasitism?',options:['A bird storing food for winter','A bird raising offspring in a colony','A bird laying eggs in another bird’s nest','A bird replacing its feathers'],answer:2,explain:'In brood parasitism the host incubates eggs or raises young of another species.'},
      {q:'Why are stopover sites important during migration?',options:['They prevent all predation','They let birds rest and replenish energy','They eliminate the need for navigation','They are always breeding grounds'],answer:1,explain:'Stopovers provide opportunities to rest and replenish energy before the next leg of a journey.'}
    ],
    cards:[card('Glossary','Look up scientific terms without leaving the learning path.','/glossary'),card('Field guide','Turn a walk into a structured observation exercise.','/field-guide'),card('Trusted resources','Follow up with authoritative data and original research.','/resources')]
  },
  glossary: {
    slug:'glossary',title:'Ornithology Glossary',shortTitle:'Glossary',eyebrow:'19 / Reference desk',description:'A searchable reference for common ornithological terminology, from altricial to wing loading.',heroImage:images.robin,layout:'glossary',accent:'teal',tags:['Terminology','Definitions','Study'],readingMinutes:5,
    intro:'Scientific terms help people describe observations precisely. Definitions below are concise starting points; context and species-specific exceptions should be checked in specialist references.',
    terms:[
      ['Altricial','Describes hatchlings that are relatively undeveloped and depend extensively on parental care.'],['Avifauna','The bird species occurring in a particular region or ecosystem.'],['Brood','The young produced or cared for during a breeding attempt.'],['Brood parasitism','A reproductive strategy in which a bird lays eggs in another bird’s nest.'],['Clutch','A set of eggs laid during one breeding attempt.'],['Endemic','Native to and restricted to a particular geographic area.'],['Endothermy','The generation of body heat through internal metabolism.'],['Flyway','A broad geographic system used by migratory birds.'],['Fledgling','A young bird that has left the nest but may still depend on its parents.'],['Gleaning','Collecting food from a surface such as leaves or bark.'],['Habitat fragmentation','The division of continuous habitat into smaller, separated patches.'],['Kleptoparasitism','Obtaining food captured or collected by another animal.'],['Lek','A display area where individuals gather to compete for mates.'],['Moult','The periodic replacement of feathers.'],['Ornithology','The scientific study of birds.'],['Precocial','Describes relatively developed hatchlings that are often mobile soon after hatching.'],['Sexual dimorphism','Differences in appearance or other characteristics between males and females of a species.'],['Speciation','The evolutionary process through which distinct species arise.'],['Stopover','A location where migrating birds rest and replenish resources.'],['Taxonomy','The science of naming and classifying organisms.'],['Territoriality','Behaviour involving the defence of an area against other individuals.'],['Torpor','A temporary reduction in metabolic activity and often body temperature.'],['Vagrancy','The occurrence of a bird outside its usual distribution, often as an unusual visitor.'],['Wing loading','Body weight relative to wing area, relevant to aerodynamic performance.']
    ],cards:[card('Bird science','Use technical terms in their physiological context.','/bird-science'),card('Migration','See flyway and stopover in action.','/migration'),card('Learning centre','Test definitions in the knowledge quiz.','/learning-centre')]
  },
  resources: {
    slug:'resources',title:'Scientific Resources & References',shortTitle:'Resources',eyebrow:'20 / Trusted sources',description:'Authoritative starting points for taxonomy, conservation status, bird identification, migration and peer-reviewed research.',heroImage:images.eagle,layout:'resources',accent:'blue',tags:['IUCN','BirdLife','Cornell Lab'],readingMinutes:6,
    intro:'Use reliable resources to verify names, conservation categories, population figures and research claims. The list below prioritises organisations and databases that document methods, dates or assessment histories.',
    resourceItems:[
      {name:'IUCN Red List of Threatened Species',type:'Global conservation assessments',description:'Extinction-risk categories, assessment rationales, population trends and assessment histories. Always check the assessment date and whether the record is global or regional.',url:'https://www.iucnredlist.org/',mark:'IUCN'},
      {name:'BirdLife International DataZone',type:'Global bird conservation',description:'Threatened-bird assessments, country factsheets, Important Bird Areas and periodic reports on global bird trends.',url:'https://datazone.birdlife.org/',mark:'BIRD LIFE'},
      {name:'Cornell Lab of Ornithology · All About Birds',type:'Identification and research',description:'Bird identification, life histories, vocalisations, migration research and educational material.',url:'https://www.allaboutbirds.org/',mark:'CORNELL'},
      {name:'eBird',type:'Community science',description:'Observation checklists, occurrence patterns and distribution data. Interpretation should account for observer effort and species detectability.',url:'https://ebird.org/',mark:'eBird'},
      {name:'Avibase',type:'Taxonomy and checklists',description:'Taxonomic lists, synonyms and regional checklists useful when comparing classification systems.',url:'https://avibase.bsc-eoc.org/',mark:'AVIBASE'},
      {name:'Convention on Migratory Species',type:'International cooperation',description:'Agreements and cooperation related to migratory wildlife and cross-border conservation.',url:'https://www.cms.int/',mark:'CMS'},
      {name:'National Audubon Society',type:'North American conservation',description:'Bird conservation, habitat protection, science and education, especially in North America.',url:'https://www.audubon.org/',mark:'AUDUBON'},
      {name:'British Trust for Ornithology',type:'Monitoring and field methods',description:'Bird monitoring, ringing, population research and long-term data, especially in Britain and Ireland.',url:'https://www.bto.org/',mark:'BTO'},
      {name:'BirdLife — State of the World’s Birds 2026',type:'Current global synthesis',description:'A recent synthesis focused on migratory birds, flyways, extinction risk, pressures and conservation responses.',url:'https://datazone.birdlife.org/publications/state-of-the-worlds-birds-2026',mark:'2026 REPORT'}
    ],
    sections:[
      section('research-practice','How to evaluate a scientific claim',[
        'For a population estimate, maximum speed, migration distance or conservation category, locate the source that supports the exact claim. Check when the work was published, how measurements were obtained and whether the value is an observed result, model estimate or popular repetition.',
        'Peer-reviewed journals such as Ornithology, Ibis, Journal of Avian Biology, The Auk: Ornithological Advances and Biological Conservation publish original research. A review or institutional summary is useful, but the original paper is preferable when the claim depends on a specific experiment.'
      ]),
    ],
  }

  ,
  'birdwatching-notebook': {
    slug:'birdwatching-notebook', title:'Birdwatching Notebook', shortTitle:'Birding notebook', eyebrow:'FIELD TOOLS / PERSONAL OBSERVATIONS',
    description:'Record bird observations, keep field notes in your browser and export a CSV for your own records or later analysis.', heroImage:images.kingfisher, layout:'field-notebook', accent:'green', tags:['Field notes','Observation log','CSV export'], readingMinutes:6,
    intro:'A practical field notebook for repeatable bird observations. Record what you saw, where and when you saw it, how confident you are, and what you still need to verify. Entries stay in this browser until you export them.',
    sections:[
      section('record-good-data','Record observations that can be interpreted later',[
        'A useful observation is more than a species name. Add a date, approximate time, location at a level that is safe to share, habitat, behaviour and the number of individuals. Record the conditions that affect detectability, such as wind, rain, visibility and observation duration, in the notes field.',
        'Separate direct observation from interpretation. “Three birds called from the reedbed” is an observation; “three breeding pairs” is an inference that requires additional evidence. Keep uncertain identifications marked as uncertain instead of forcing a precise name.'
      ],['Use the most specific identification you can support, not the most specific identification you can imagine.','Record zero counts and survey effort when conducting a formal survey.','Avoid publishing nest locations or precise coordinates of sensitive species.']),
      section('repeatable-surveys','Make repeat surveys comparable',[
        'When comparing locations or dates, keep the survey method reasonably consistent. Use a similar duration, route, start time and observation radius, and record interruptions. A longer visit usually detects more species than a short one, so effort matters when interpreting differences.',
        'This notebook is a personal record tool, not a validated scientific database. It does not submit observations to eBird, iNaturalist or any other service. Review records before sharing or using them as evidence.'
      ]),
      section('local-storage','Privacy and export',[
        'Entries are saved in the browser’s local storage on this device. They are not uploaded to this website’s server. Clearing browser data, using private browsing or changing devices may remove or separate the records, so export a backup regularly.',
        'The CSV export is designed for a spreadsheet or later analysis. Review the file before sharing it, especially if notes include locations, personal details or sensitive wildlife observations.'
      ])
    ],
    cards:[card('Field identification','Use field marks, sound, behaviour, habitat and geography together.','/field-guide'),card('Citizen science','Learn how structured observations contribute to research.','/citizen-science'),card('Species encyclopedia','Check names and conservation context against sources.','/species-encyclopedia')],
    callout:{title:'Local by design',text:'Your notebook is stored in this browser only. Export a CSV backup if you want to keep records or move them to another device.'}
  },
  'species-comparison': {
    slug:'species-comparison', title:'Compare Bird Species', shortTitle:'Compare species', eyebrow:'SPECIES DESK / SIDE-BY-SIDE VIEW',
    description:'Compare two birds across taxonomy, broad range, group, conservation notes and ecological characteristics using the site’s starter species collection.', heroImage:images.peregrineFalcon, layout:'species-compare', accent:'teal', tags:['Comparison tool','Taxonomy','Conservation context'], readingMinutes:5,
    intro:'Select two species from the current starter collection and compare their basic profiles side by side. The comparison is a learning aid; range and conservation details must be checked against the linked source records.',
    sections:[
      section('compare-carefully','Compare like with like',[
        'Common names are convenient, but scientific names help distinguish species with similar names and clarify exactly which taxon is being discussed. Taxonomy is revised as new evidence emerges, so classifications should be tied to a named authority and review date.',
        'A comparison of conservation categories is only as current as the underlying assessment. Different species can be assessed in different years, and national legal status may differ from global risk categories.'
      ]),
      section('comparison-limits','What the comparison does not prove',[
        'Two species with similar appearance may not be close relatives, and two species in the same broad group may occupy very different ecological niches. Use multiple sources and traits rather than treating a single characteristic as a complete explanation.',
        'The starter collection is intentionally limited and is not a complete global checklist. Use the linked primary sources for current status, distribution maps and detailed taxonomic questions.'
      ])
    ],
    cards:[card('Species encyclopedia','Browse the full starter index and individual spotlights.','/species-encyclopedia'),card('Classification','Understand how species are named and grouped.','/classification'),card('Conservation','Read the methodology behind extinction-risk categories.','/conservation')],
    callout:{title:'Educational comparison, not a live database',text:'The displayed details come from this website’s curated starter collection. Check the source links for authoritative and up-to-date assessments.'}
  },
  'seasonal-calendar': {
    slug:'seasonal-calendar', title:'Seasonal Bird Calendar', shortTitle:'Seasonal calendar', eyebrow:'FIELD PLANNING / SEASONS & MOVEMENT',
    description:'Plan seasonal bird observations with a hemisphere-aware calendar, monthly field prompts and guidance on migration timing.', heroImage:images.arcticTern, layout:'seasonal-calendar', accent:'blue', tags:['Seasonality','Migration','Field planning'], readingMinutes:7,
    intro:'Bird activity changes with breeding cycles, rainfall, temperature, food and migration. Use this calendar to plan observations, then verify what is likely in your exact region using local checklists and recent observations.',
    calendarSeasons:[
      {season:'Spring',north:'March · April · May',south:'September · October · November',prompt:'Listen for returning migrants and territorial song; observe early nesting behaviour from a respectful distance.',focus:'Arrival, courtship and fresh vegetation'},
      {season:'Summer',north:'June · July · August',south:'December · January · February',prompt:'Watch fledgling behaviour, food delivery and habitat use. Avoid approaching nests or repeatedly playing calls.',focus:'Breeding, parental care and young birds'},
      {season:'Autumn',north:'September · October · November',south:'March · April · May',prompt:'Track departure, flock formation and changing waterbird numbers; note weather and observation effort.',focus:'Migration, dispersal and stopover sites'},
      {season:'Winter',north:'December · January · February',south:'June · July · August',prompt:'Survey resident species, winter visitors and feeding behaviour; record cold, heat, rainfall and resource availability.',focus:'Survival, resource use and winter visitors'}
    ],
    sections:[
      section('seasonality-is-local','Season is not a universal schedule',[
        'The same month can represent different seasons across hemispheres, elevations, rainfall regimes and coastlines. Tropical birds may respond more strongly to monsoon or dry-season cycles than to temperature, and some species are resident while others move irregularly with food availability.',
        'A calendar is therefore a planning guide, not a prediction that a particular species will appear. Confirm dates using regional bird records, local weather and a current field guide.'
      ]),
      section('migration-records','Record migration with evidence',[
        'Record date, location, numbers, direction of movement if observed, weather and time spent watching. A single sighting outside the usual period can be important, but first rule out identification error and consult regional records before calling it an unusual migration event.',
        'Stopover sites can be crucial even when birds spend only a short time there. Repeated observations can help identify seasonal use, but simple counts should be interpreted alongside changes in observer effort and visibility.'
      ])
    ],
    cards:[card('Migration & movement','Explore navigation, flyways, stopover ecology and seasonal movement.','/migration'),card('World flyways','Learn why international habitat networks matter.','/migration-flyways'),card('Birdwatching notebook','Record sightings with dates and effort notes.','/birdwatching-notebook')],
    callout:{title:'Set your hemisphere first',text:'Season labels reverse between the northern and southern hemispheres. Local rainfall, altitude and species ecology can still override this broad framework.'}
  },
  'bird-photography': {
    slug:'bird-photography', title:'Bird Photography & Ethics', shortTitle:'Bird photography', eyebrow:'FIELDCRAFT / IMAGES WITHOUT DISTURBANCE',
    description:'Practical bird photography guidance on observation distance, exposure, focus, light, ethical conduct and responsible photo publishing.', heroImage:images.eagle, layout:'editorial', accent:'violet', tags:['Photography','Field ethics','Composition'], readingMinutes:8,
    intro:'A compelling wildlife photograph begins with the bird’s welfare. Learn field techniques that improve photographs without disturbing nesting, feeding, roosting or migratory behaviour.',
    sections:[
      section('start-with-behaviour','Read behaviour before raising the camera',[
        'Watch for repeated alarm calls, abrupt changes in posture, distraction displays, freezing, repeated flushing or adults delaying a return to a nest. These signs can indicate that a photographer is too close. Increase distance or leave; a photograph is never worth causing sustained disturbance.',
        'Use a longer lens, natural cover and patience rather than chasing a bird. Do not bait, handle or corner wildlife for a better angle, and follow local rules for protected areas and sensitive species.'
      ]),
      section('focus-and-exposure','Focus, shutter speed and light',[
        'For moving birds, continuous autofocus and a suitable shutter speed can improve the chance of a sharp image. Use burst shooting sparingly and leave room around the subject so wings, tail and behaviour remain visible. Eye focus often matters more than excessive digital sharpening.',
        'Soft morning or late-afternoon light can reveal feather texture, but weather and habitat matter more than a universal “best” hour. In bright conditions, watch for clipped highlights on pale plumage; in woodland, use exposure compensation and stable support as needed.'
      ]),
      section('publish-responsibly','Publish responsibly',[
        'Keep original files and metadata when appropriate, record the species identification and identify uncertainty. Do not publish the precise location of rare nests or vulnerable roosts unless the relevant authority explicitly recommends doing so.',
        'Use captions that match what the photograph actually documents. Avoid editing plumage, habitat, behaviour or colour in ways that misrepresent a wild bird or the conditions in which it was observed.'
      ],['Use common and scientific names only when the identification is well supported.','Separate documentary photography from staged or captive settings.','Avoid revealing precise locations of vulnerable nests or roosts.'])
    ],
    references:[{label:'Audubon native plants and bird-friendly spaces',url:'https://www.audubon.org/plantsforbirds'}],
    cards:[card('Field guide','Make careful identifications from multiple clues.','/field-guide'),card('Birdwatching notebook','Keep dated observations and separate evidence from assumptions.','/birdwatching-notebook'),card('Citizen science','Turn careful sightings into useful, well-documented records.','/citizen-science')]
  },
  'backyard-birds': {
    slug:'backyard-birds', title:'Birds Around the Home', shortTitle:'Backyard birds', eyebrow:'LIVING WITH BIRDS / HABITAT AT HOME',
    description:'Create safer gardens and balconies for wild birds with native plants, clean water, collision prevention and responsible feeding.', heroImage:images.robin, layout:'editorial', accent:'green', tags:['Garden habitat','Window safety','Responsible feeding'], readingMinutes:8,
    intro:'A garden, balcony or shared green space can offer food, water, shelter and nesting opportunities. The most effective changes depend on local species, climate, native plants and the risks in the surrounding built environment.',
    sections:[
      section('plant-structure','Build habitat, not just decoration',[
        'Where ecologically appropriate, native plants can support local insects, fruits, seeds and shelter. A mix of heights and seasonal structure is often more useful than a uniform lawn, but choose species suited to your region and avoid invasive plants.',
        'Retain suitable mature trees and shrubs when safe to do so, and consider leaving some natural leaf litter or dead wood where it does not create a safety issue. Different bird species need different nesting and foraging structures.'
      ]),
      section('water-and-feeding','Water, feeders and hygiene',[
        'Fresh water can be useful during hot or dry periods. Use a shallow, stable container, refresh the water frequently and clean it safely. Do not let water sit stagnant for long periods, and position it where birds can see approaching predators.',
        'Feeding is not necessary for every species or location. If feeders are used, follow local wildlife-health guidance, clean them regularly, discard wet or mouldy food, and stop feeding when disease is suspected. Never use food to lure birds close to traffic, windows or pets.'
      ]),
      section('windows-and-pets','Reduce preventable hazards',[
        'Reflections and transparent glass can cause collisions. External patterns or tested bird-visible treatments are generally more useful than a single small decal. Reduce unnecessary outdoor lighting at night, particularly during migration periods, and check local building guidance.',
        'Keep cats from hunting wildlife, avoid pesticides where alternatives are practical, and keep dogs away from nests and roosts. If you find an injured bird, contact a qualified wildlife rehabilitator or local wildlife authority rather than attempting improvised treatment.'
      ],['Use local plant guidance instead of importing a generic species list.','Keep feeding stations and water containers clean.','Avoid nest boxes that become dangerously hot, wet or accessible to predators.'])
    ],
    references:[{label:'Audubon Plants for Birds',url:'https://www.audubon.org/plantsforbirds'},{label:'Cornell Lab of Ornithology',url:'https://www.birds.cornell.edu/home/'}],
    cards:[card('Urban ecology','Understand how birds use built environments.','/bird-friendly-cities'),card('Birdwatching notebook','Track garden visitors and seasonal patterns.','/birdwatching-notebook'),card('Conservation action plan','Choose practical steps and review progress.','/conservation-action')]
  },
  'citizen-science': {
    slug:'citizen-science', title:'Citizen Science & Community Birding', shortTitle:'Citizen science', eyebrow:'FIELD RESEARCH / OBSERVATIONS AT SCALE',
    description:'Learn how public bird observations can support research, which records are useful, and how to reduce identification and sampling bias.', heroImage:images.canopy, layout:'editorial', accent:'blue', tags:['eBird','Merlin Bird ID','Community research'], readingMinutes:9,
    intro:'Structured public observations give researchers access to far more places and dates than a small research team could cover alone. Their value depends on careful identification, consistent effort, metadata and transparent uncertainty.',
    sections:[
      section('choose-a-project','Choose the right project',[
        'eBird supports bird observations and checklists; Merlin Bird ID offers identification help; regional atlases and specialist schemes may target breeding, migration, ringing or rare species. Check a project’s objectives, data policy and reporting instructions before uploading records.',
        'This website’s Birdwatching Notebook is a local planning aid. It does not automatically transmit sightings to any external project. Enter observations separately into the service you choose and follow that project’s quality-control guidance.'
      ]),
      section('quality-and-effort','Record effort and confidence',[
        'Counts without effort information can be misleading. Duration, distance, start time, weather, observer experience and method help explain why one list contains more species than another. Complete checklists are often more informative than submitting only unusual sightings when a project requests full checklists.',
        'Use comments or uncertainty fields when you are unsure. Photos and recordings can help review an identification, but they should not be treated as infallible evidence. Automated sound and photo suggestions need human checking, especially for rare records.'
      ]),
      section('bias-and-privacy','Understand bias and protect sensitive sites',[
        'Popular parks are often visited more frequently than remote or difficult areas. Conspicuous species are easier to report than quiet or cryptic ones. Researchers may model effort and detectability, but observers can help by keeping records honest and metadata complete.',
        'Do not post precise nest coordinates, protected roosts or vulnerable species locations unless a trusted conservation authority has approved that disclosure. Follow local access rules and avoid disturbing birds to obtain a record.'
      ])
    ],
    references:[{label:'eBird',url:'https://ebird.org/'},{label:'Merlin Bird ID',url:'https://merlin.allaboutbirds.org/'},{label:'Cornell Lab education resources',url:'https://www.birds.cornell.edu/k12/resources-for-educators/'}],
    cards:[card('Field notebook','Organise your observations before sharing them.','/birdwatching-notebook'),card('Bird sounds','Learn how calls and recordings support identification.','/bird-sounds'),card('Resources desk','Find research databases and reference sources.','/resources')]
  },
  'migration-flyways': {
    slug:'migration-flyways', title:'Global Migration Flyways', shortTitle:'Migration flyways', eyebrow:'MOVEMENT ECOLOGY / CONNECTED CONTINENTS',
    description:'Explore major bird migration flyways, the habitats connecting breeding and wintering areas, and the conservation need for international cooperation.', heroImage:images.arcticTern, layout:'editorial', accent:'blue', tags:['Flyways','Stopover habitat','International conservation'], readingMinutes:9,
    intro:'A migratory bird depends on a chain of suitable places, not only on its breeding ground or wintering destination. Flyway thinking connects habitats, countries, pressures and conservation decisions along a bird’s annual movement.',
    sections:[
      section('what-is-a-flyway','What is a flyway?',[
        'A flyway is a broad geographic system used by migratory birds, including breeding areas, non-breeding areas and stopover locations where birds rest and refuel. The exact routes of individual species differ, but many species share regions and bottlenecks.',
        'BirdLife International describes major flyway systems including the Americas, African–Eurasian, Central Asian and East Asian–Australasian flyways, alongside additional systems for seabirds. Regional frameworks and scientific sources may divide routes differently, so the classification should be stated when used.'
      ]),
      section('stopover-networks','Why stopover sites matter',[
        'A wetland, mudflat, island or forest patch can be disproportionately important if birds rely on it at a particular stage of migration. Losing one refuelling site can increase travel costs or leave birds with fewer options during adverse weather.',
        'Habitat networks need to provide suitable food, shelter and space at the right season. A site that is valuable during one part of the year may be less important at another time, and conditions can shift as climate and land use change.'
      ]),
      section('shared-responsibility','Conservation must cross borders',[
        'Protecting only one portion of a migratory route cannot remove threats elsewhere. International coordination can align monitoring, habitat protection, hunting and bycatch responses, safe infrastructure design and funding across the range of a population.',
        'Use the linked flyway resources for current maps and initiatives. Avoid assuming that every bird in a region follows the same line or that a flyway map represents the precise route of an individual.'
      ])
    ],
    references:[{label:'BirdLife International — Global Flyways',url:'https://www.birdlife.org/globalflyways/'},{label:'BirdLife International — Migratory birds',url:'https://www.birdlife.org/migratory-birds/'},{label:'State of the World’s Birds flyways',url:'https://sowb.birdlife.org/'}],
    cards:[card('Migration & movement','Explore orientation, navigation and movement strategies.','/migration'),card('Seasonal calendar','Plan field visits with seasonal context.','/seasonal-calendar'),card('Conservation','Connect local threats to global responses.','/conservation')]
  },
  'conservation-action': {
    slug:'conservation-action', title:'Bird Conservation Action Plan', shortTitle:'Action plan', eyebrow:'CONSERVATION / FROM KNOWLEDGE TO PRACTICE',
    description:'Build a practical bird conservation checklist for your home, school, community or local green space.', heroImage:images.condor, layout:'action-planner', accent:'green', tags:['Habitat','Citizen science','Risk reduction'], readingMinutes:7,
    intro:'Effective action is specific to a place and a pressure. Use this checklist to choose realistic steps, record a baseline and review progress over time; it is a planning tool, not a substitute for local conservation expertise.',
    actionItems:[
      {id:'habitat',title:'Protect useful habitat',text:'Identify native vegetation, wetlands, mature trees or other habitat features that support local birds. Avoid unnecessary removal and seek local guidance before major changes.'},
      {id:'glass',title:'Reduce collision risks',text:'Assess reflective or transparent glass and look for tested bird-visible treatment options. Reduce unnecessary outdoor lighting during migration when possible.'},
      {id:'cats',title:'Manage domestic animals responsibly',text:'Prevent pets from disturbing nests, roosts or wildlife. Follow local guidance for cats and dogs around sensitive habitat.'},
      {id:'chemicals',title:'Reduce unnecessary chemical use',text:'Review pesticide use and seek lower-risk alternatives where practical. Avoid broad claims that one practice solves every pest or bird issue.'},
      {id:'observe',title:'Support evidence-based monitoring',text:'Join a structured local survey, keep complete observation records or contribute to a reputable citizen-science project.'},
      {id:'community',title:'Work with neighbours and land managers',text:'Coordinate changes, share reliable resources, and include the people who manage or depend on the habitat.'},
      {id:'measure',title:'Choose a measure of progress',text:'Track a realistic outcome such as habitat area, window treatments completed, repeated survey effort or a defined restoration milestone.'}
    ],
    sections:[
      section('act-on-the-pressure','Start with the local pressure',[
        'Habitat loss, collisions, invasive predators, pollution and disturbance do not affect every species in the same way. First identify the birds and habitat of concern, then determine which threats are documented in that area.',
        'Avoid interventions that are popular but unsupported in your region. A nest box, feeder or planting scheme helps only when design, placement, maintenance and target species match local ecology.'
      ]),
      section('review-and-adapt','Review and adapt',[
        'Set a date to review the actions you selected. Record what was completed, what changed, and what remains uncertain. If possible, compare conditions before and after the intervention while noting weather, season and observation effort.',
        'For threatened species, nest sites or habitat restoration, seek advice from the relevant wildlife authority, land manager or conservation organisation before taking action. Do not handle birds, eggs or chicks without required training and authorisation.'
      ])
    ],
    references:[{label:'BirdLife International',url:'https://www.birdlife.org/'},{label:'Audubon Plants for Birds',url:'https://www.audubon.org/plantsforbirds'},{label:'eBird citizen science',url:'https://ebird.org/'}],
    cards:[card('Birds around the home','Make garden, balcony and glass safer for wildlife.','/backyard-birds'),card('Citizen science','Use structured observations to support research.','/citizen-science'),card('Threats & recovery','Understand conservation evidence and limitations.','/conservation')]
  },
  'bird-friendly-cities': {
    slug:'bird-friendly-cities', title:'Birds in Cities & Built Environments', shortTitle:'Bird-friendly cities', eyebrow:'URBAN ECOLOGY / DESIGNING SAFER PLACES',
    description:'Explore urban bird ecology, green corridors, glass collisions, night lighting, noise, domestic predators and evidence-led city design.', heroImage:images.robin, layout:'editorial', accent:'teal', tags:['Urban ecology','Green corridors','Collision prevention'], readingMinutes:8,
    intro:'Cities are ecological mosaics: parks, street trees, waterways, roofs, gardens and buildings create opportunities for some species and barriers for others. Bird-friendly design starts by understanding both.',
    sections:[
      section('urban-niches','Different species use cities differently',[
        'Some adaptable birds exploit ornamental trees, building ledges, food waste or artificial water. Specialist species can decline when their habitat is replaced by lawns, sealed surfaces or isolated green spaces. Abundance of a few urban-tolerant species should not be confused with high biodiversity.',
        'Parks and gardens can be more useful when they offer a range of native plants and vegetation layers, provide connected routes between green areas, and retain safe nesting and roosting structures.'
      ]),
      section('built-hazards','Glass, lights, noise and predators',[
        'Reflective or transparent glass can make a route appear open or mirror nearby vegetation. Bird-visible treatments and building design can reduce some collision risks. Outdoor lighting can disorient nocturnally migrating birds, so shielding and reducing unnecessary illumination can be helpful.',
        'Noise can mask communication, and domestic predators can add mortality pressure. The scale of each issue differs by location and species; measures should be evaluated rather than assuming one citywide fix works everywhere.'
      ]),
      section('design-and-monitor','Design, measure and maintain',[
        'Urban biodiversity measures need long-term maintenance and monitoring. Tree planting should match local climate and mature size; water features need hygiene and safe edges; green roofs need suitable substrate, plants and ongoing management.',
        'Resident observations can help establish seasonal patterns, but they should record survey effort and avoid sharing sensitive nest locations. Consult local ecologists and planning guidance before changing a public habitat.'
      ])
    ],
    references:[{label:'Audubon Plants for Birds',url:'https://www.audubon.org/plantsforbirds'},{label:'BirdLife Global Flyways',url:'https://www.birdlife.org/globalflyways/'}],
    cards:[card('Backyard birds','Start with practical changes at home.','/backyard-birds'),card('Migration flyways','Understand how cities fit into larger movements.','/migration-flyways'),card('Conservation action plan','Turn observations into measurable steps.','/conservation-action')]
  },
  'acoustic-monitoring': {
    slug:'acoustic-monitoring', title:'Birdsong & Acoustic Monitoring', shortTitle:'Acoustic monitoring', eyebrow:'RESEARCH METHODS / LISTENING TO LANDSCAPES',
    description:'Learn how bird vocalisations support identification and monitoring, including recorder placement, sound interpretation and automated detection limits.', heroImage:images.owl, layout:'editorial', accent:'violet', tags:['Birdsong','Acoustics','Monitoring bias'], readingMinutes:8,
    intro:'Sound can reveal birds hidden by vegetation, active before sunrise or difficult to observe visually. Reliable acoustic evidence still depends on context, equipment, identification skill and careful interpretation.',
    sections:[
      section('songs-and-calls','Songs, calls and context',[
        'Songs often contribute to territorial and courtship behaviour, while calls can maintain contact, signal alarm, coordinate movements or communicate other information. These categories overlap and depend on species, context and season.',
        'A recording can support identification when distinctive features are audible, but background noise, distance, overlap and individual variation complicate interpretation. Compare multiple characteristics and consult a trusted sound reference instead of relying on one syllable.'
      ]),
      section('recording-methods','Collect usable recordings',[
        'Place a recorder securely and document location at a safe precision, date, time, duration, weather, microphone direction and equipment. Do not place devices where they disturb nests or expose sensitive species to people.',
        'Repeated sampling at comparable times and locations helps reveal trends. A quiet recording does not prove that birds were absent: individuals may not vocalise, the microphone may miss them, or the habitat may mask their calls.'
      ]),
      section('automated-detection','Interpret automated sound identification carefully',[
        'Automated tools produce candidates rather than certainty. Closely related species can sound similar, and recording quality can lead to false positives or missed detections. Human review is especially important for unusual records and conservation decisions.',
        'Use recordings responsibly and respect local rules, data policies and wildlife disturbance guidance. Repeated playback to attract a bird can stress territorial individuals and should not be used casually.'
      ])
    ],
    references:[{label:'Merlin Bird ID',url:'https://merlin.allaboutbirds.org/'},{label:'Cornell Lab of Ornithology',url:'https://www.birds.cornell.edu/home/'},{label:'eBird',url:'https://ebird.org/'}],
    cards:[card('Bird sounds','Read about vocal communication and sound-based identification.','/bird-sounds'),card('Citizen science','Use recordings as part of structured observations.','/citizen-science'),card('Field notebook','Record when and where a sound was heard.','/birdwatching-notebook')]
  }
};

const navGroups = [
  {title:'Start here',items:[{slug:'home',label:'Home',href:'/'},{slug:'birds',label:`${birdCatalogue.length} Bird Catalogue`,href:'/birds'},{slug:'learning-library',label:'Learning Library',href:'/learning-library'},{slug:'world-atlas',label:'Birds of the world',href:'/world-atlas'},{slug:'species-encyclopedia',label:'Species encyclopedia',href:'/species-encyclopedia'},{slug:'classification',label:'Classification & taxonomy',href:'/classification'}]},
  {title:'Bird biology',items:[{slug:'bird-science',label:'Bird science',href:'/bird-science'},{slug:'evolution',label:'Evolution & origins',href:'/evolution'},{slug:'behaviour',label:'Behaviour & intelligence',href:'/behaviour'},{slug:'bird-sounds',label:'Bird sounds',href:'/bird-sounds'},{slug:'acoustic-monitoring',label:'Birdsong & acoustic monitoring',href:'/acoustic-monitoring'},{slug:'life-cycles',label:'Nests, eggs & life cycles',href:'/life-cycles'},{slug:'extraordinary-birds',label:'Extraordinary birds',href:'/extraordinary-birds'}]},
  {title:'World & ecology',items:[{slug:'habitats',label:'Habitats & ecosystems',href:'/habitats'},{slug:'migration',label:'Migration & movement',href:'/migration'},{slug:'migration-flyways',label:'Global migration flyways',href:'/migration-flyways'},{slug:'seasonal-calendar',label:'Seasonal bird calendar',href:'/seasonal-calendar'},{slug:'ecology',label:'Ecosystem function',href:'/ecology'},{slug:'climate-science',label:'Climate & wildlife health',href:'/climate-science'},{slug:'bird-friendly-cities',label:'Birds in cities',href:'/bird-friendly-cities'},{slug:'human-world',label:'Birds & people',href:'/human-world'}]},
  {title:'Protect birds',items:[{slug:'conservation',label:'Conservation',href:'/conservation'},{slug:'extinct-birds',label:'Extinct birds',href:'/extinct-birds'},{slug:'conservation-action',label:'Build an action plan',href:'/conservation-action'},{slug:'backyard-birds',label:'Birds around the home',href:'/backyard-birds'}]},
  {title:'Species spotlights',items:[{slug:'birds',label:`Browse all ${birdCatalogue.length} birds`,href:'/birds'},...pages['species-encyclopedia'].species.map(bird => ({slug:`species-${bird.slug}`,label:bird.name,href:`/species/${bird.slug}`}))]},
  {title:'Popular bird profiles',items:['bald-eagle','scarlet-macaw','kakapo','common-kingfisher','emperor-penguin','snowy-owl','great-hornbill','peregrine-falcon','indian-peafowl','sarus-crane','red-wattled-lapwing','blue-footed-booby','resplendent-quetzal','shoebill','great-indian-bustard','dodo','passenger-pigeon','arctic-tern'].map(slug => { const bird = birdCatalogue.find(item => item.slug === slug); return bird ? {slug:`bird-${bird.slug}`,label:bird.name,href:`/birds/${bird.slug}`} : null; }).filter(Boolean)},
  {title:'Field tools',items:[{slug:'field-guide',label:'Field guide & research',href:'/field-guide'},{slug:'birdwatching-notebook',label:'Birdwatching notebook',href:'/birdwatching-notebook'},{slug:'species-comparison',label:'Compare species',href:'/species-comparison'},{slug:'bird-photography',label:'Bird photography & ethics',href:'/bird-photography'},{slug:'citizen-science',label:'Citizen science',href:'/citizen-science'}]},
  {title:'Study & reference',items:[{slug:'learning-library',label:`Learning library (${learningTopics.length} lessons)`,href:'/learning-library'},{slug:'learning-centre',label:'Learning centre',href:'/learning-centre'},{slug:'glossary',label:'Ornithology glossary',href:'/glossary'},{slug:'resources',label:'Scientific resources',href:'/resources'}]}
];

const home = {
  slug:'home',title:'The World of Birds',shortTitle:'Home',eyebrow:'A living encyclopedia of avian life',description:'Explore bird evolution, behaviour, habitats, global diversity and conservation in an immersive educational bird encyclopedia.',heroImage:images.canopy,layout:'home',accent:'green',tags:['Science','Nature','Conservation'],readingMinutes:4,
  intro:'Discover the science of birds — from the engineering of flight and the colours of feathers to global migrations, remarkable intelligence and the conservation of species at risk.',
  homeLead:'Birds inhabit almost every major terrestrial environment and many aquatic ecosystems. Their diversity reflects millions of years of evolution, during which different lineages developed specialised ways to move, feed, communicate and survive.',
  stats:[{value:'Aves',label:'Living birds belong to this class'},{value:'Every continent',label:'From polar coasts to tropical forests'},{value:'Millions of years',label:'Of evolutionary change'}],
  featured:[card('Bird science','Explore anatomy, feather colour, senses, breathing and the physics of flight.','/bird-science',images.kingfisher,'START WITH BIOLOGY'),card('Birds of the world','Travel through regional bird communities, endemism and major flyways.','/world-atlas',images.canopy,'EXPLORE THE ATLAS'),card('Conservation & extinction','Understand the pressures facing birds and the evidence behind recovery.','/conservation',images.eagle,'WHY IT MATTERS'),card('Behaviour & intelligence','Learn about vocal learning, feeding strategies and problem solving.','/behaviour',images.owl,'DISCOVER BEHAVIOUR'),card('Field guide','Build practical identification and respectful observation skills.','/field-guide',images.robin,'GET OUTSIDE'),card('Species encyclopedia','Search a starter collection of notable birds and scientific names.','/species-encyclopedia',images.macaw,'MEET THE SPECIES'),card('Global bird catalogue',`Browse all ${birdCatalogue.length} bird profiles with filters for group and region.`,'/birds',images.kingfisher,`${birdCatalogue.length} SPECIES`),card('Learning library',`Follow ${learningTopics.length} structured lessons in biology, ecology, behaviour and conservation.`,'/learning-library',images.canopy,`${learningTopics.length} STUDY MODULES`)],
  homeSections:[
    {title:'Birds are more than flight',text:'Their wings, bills, feet and feathers tell stories about ecological trade-offs. Penguins swim; ostriches run; vultures specialise in scavenging; and tiny hummingbirds manage extraordinary energy demands.'},
    {title:'One connected planet',text:'Migration links continents through seasonal routes. A bird may depend on breeding grounds, a chain of stopover wetlands and distant winter habitat, making international conservation essential.'},
    {title:'Knowledge can support recovery',text:'Reliable taxonomy, dated conservation status, ethical field observations and long-term monitoring help turn curiosity into useful evidence. Readers can deepen each topic through the scientific resources collection.'}
  ],
  cards:[card('Recently highlighted: migratory birds','BirdLife International’s 2026 global synthesis reports growing concern across flyways, while documenting conservation gains and practical response options.','/migration',images.eagle,'LATEST READING'),card('Extinction is a record we cannot reverse','The dodo, passenger pigeon and great auk show why historical abundance, island life or a concentrated breeding colony cannot guarantee long-term security.','/extinct-birds',images.owl,'HISTORY & CONSERVATION')]
};

const species = pages['species-encyclopedia'].species;
const glossary = pages.glossary.terms;
const allPages = [home,...Object.values(pages)];

// Editorial image placements use a unique photo from the 170-photo catalogue so
// reused source descriptors (for example, the old Scarlet macaw descriptor) do not
// repeat across unrelated feature boxes. Species spotlight cards are assigned first
// and keep their own bird's image. Individual /birds/:slug profile pages still use the
// exact catalogue photo for that species.
const birdsByImage = new Map(birdCatalogue.map((bird) => [bird.image, bird]));
const usedEditorialPhotos = new Set();
let photoCursor = 0;
function nextUnusedBird() {
  for (let tries = 0; tries < birdCatalogue.length; tries += 1) {
    const candidate = birdCatalogue[photoCursor % birdCatalogue.length];
    photoCursor += 1;
    if (candidate && !usedEditorialPhotos.has(candidate.image)) return candidate;
  }
  return birdCatalogue[0];
}
function uniqueEditorialImage(source, context, preferredImage = null) {
  if (!source) return source;
  let bird = birdsByImage.get(preferredImage || source.photoName);
  if (!bird || usedEditorialPhotos.has(bird.image)) bird = nextUnusedBird();
  usedEditorialPhotos.add(bird.image);
  return {
    ...source,
    photoName: bird.image,
    alt: `${bird.name} (${bird.scientific}) in its natural habitat.`
  };
}

// Preserve species/image accuracy in the encyclopedia's explicitly named spotlight cards.
const speciesSpotlights = pages['species-encyclopedia']?.species || [];
for (const item of speciesSpotlights) {
  const catalogueBird = birdCatalogue.find((bird) => bird.slug === item.slug);
  if (item.image) item.image = uniqueEditorialImage(item.image, `${item.name} species spotlight`, catalogueBird?.image);
}

function assignCollection(owner, key, context) {
  if (!Array.isArray(owner[key])) return;
  owner[key] = owner[key].map((item, index) => {
    if (!item || !item.image) return item;
    return { ...item, image: uniqueEditorialImage(item.image, `${item.title || item.name || context} feature ${index + 1}`) };
  });
}
function assignPageImages(page, isHome = false) {
  if (page.heroImage) page.heroImage = uniqueEditorialImage(page.heroImage, `${page.title} hero`);
  assignCollection(page, 'featured', `${page.title} featured`);
  assignCollection(page, 'cards', `${page.title} related`);
  // Species records are already individually assigned above; do not replace their
  // named bird image with an unrelated decorative photograph.
  if (isHome) assignCollection(page, 'homeHighlights', 'homepage highlight');
}
assignPageImages(home, true);
for (const page of Object.values(pages)) assignPageImages(page);

module.exports = { pages, home, navGroups, images, species, glossary, allPages };
