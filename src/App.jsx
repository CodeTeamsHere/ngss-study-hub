import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Atom, Leaf, Globe, Wrench, BookOpen, Brain, Target, Trophy, Flame, Zap, ChevronRight, ChevronLeft, Check, X, RotateCcw, Sparkles, FlaskConical, Microscope, Send, ArrowLeft, Lightbulb } from 'lucide-react';

// ===================================================================
// NGSS CURRICULUM DATA — K-12, all grades, all topics
// Source: Next Generation Science Standards (NGSS), nextgenscience.org
// ===================================================================

const GRADE_BANDS = {
  elementary: {
    label: 'Elementary',
    sub: 'Grades K–5',
    color: '#e8a87c',
    accent: '#c38d5b',
    bg: '#fdf4ec',
    grades: ['K', '1', '2', '3', '4', '5']
  },
  middle: {
    label: 'Middle School',
    sub: 'Grades 6–8',
    color: '#85b09a',
    accent: '#5a8c75',
    bg: '#edf5f0',
    grades: ['MS']
  },
  high: {
    label: 'High School',
    sub: 'Grades 9–12',
    color: '#6a8caf',
    accent: '#3f6791',
    bg: '#eaf1f8',
    grades: ['HS']
  }
};

const DOMAINS = {
  PS: { label: 'Physical Science', icon: Atom, color: '#c0392b', bg: '#fbeae7' },
  LS: { label: 'Life Science', icon: Leaf, color: '#3f8c3f', bg: '#e8f3e8' },
  ESS: { label: 'Earth & Space', icon: Globe, color: '#3f6791', bg: '#eaf1f8' },
  ETS: { label: 'Engineering', icon: Wrench, color: '#8b6f1f', bg: '#fff8e7' }
};

const CURRICULUM = [
  // ============ KINDERGARTEN ============
  {
    id: 'K-PS2',
    grade: 'K',
    band: 'elementary',
    domain: 'PS',
    title: 'Forces and Interactions: Pushes and Pulls',
    bigIdea: 'Pushes and pulls have different strengths and directions and can change an object\'s motion.',
    keyConcepts: [
      'A push or pull is a force that can move objects.',
      'Pushes and pulls can be stronger or weaker, and in different directions.',
      'When objects touch, they push on each other and can change motion.',
      'A bigger push or pull makes things speed up or slow down faster.'
    ],
    vocab: [
      { term: 'Force', def: 'A push or a pull that can change how something moves.' },
      { term: 'Motion', def: 'When something moves from one place to another.' },
      { term: 'Push', def: 'A force that moves an object away from you.' },
      { term: 'Pull', def: 'A force that moves an object toward you.' },
      { term: 'Collision', def: 'When two objects bump into each other.' }
    ],
    realWorld: 'A swing needs a push to start moving. The harder you push, the higher it goes!',
    experiment: 'Roll a ball into a stack of blocks. Try a gentle push, then a hard push. What happens?'
  },
  {
    id: 'K-LS1',
    grade: 'K',
    band: 'elementary',
    domain: 'LS',
    title: 'Animals, Plants, and Their Environment',
    bigIdea: 'Plants, animals, and humans need certain things to survive and depend on their environment.',
    keyConcepts: [
      'All animals need food to live and grow.',
      'Plants need water and light to live and grow.',
      'Plants and animals can change their environment to meet their needs.',
      'Living things live in places that have what they need.',
      'Humans can make choices that reduce their impact on Earth.'
    ],
    vocab: [
      { term: 'Environment', def: 'Everything around a living thing — the air, water, plants, and animals.' },
      { term: 'Habitat', def: 'The place where a plant or animal lives.' },
      { term: 'Survive', def: 'To stay alive.' },
      { term: 'Natural resource', def: 'Something from nature that we use, like water or trees.' }
    ],
    realWorld: 'A squirrel buries acorns in the ground — it changes the environment to store food for winter!',
    experiment: 'Grow two bean seeds — one with water, one without. Which one grows?'
  },
  {
    id: 'K-ESS2',
    grade: 'K',
    band: 'elementary',
    domain: 'ESS',
    title: 'Weather and Climate',
    bigIdea: 'Weather changes daily, but patterns can be observed over time, and the sun warms Earth.',
    keyConcepts: [
      'Sunlight warms Earth\'s surface.',
      'Weather is the combination of sun, wind, rain, snow, and temperature.',
      'People measure weather and notice patterns over time.',
      'Some severe weather is more common in certain places.',
      'Weather forecasts help us prepare for severe weather.'
    ],
    vocab: [
      { term: 'Weather', def: 'What it\'s like outside — sunny, rainy, cold, hot.' },
      { term: 'Temperature', def: 'How hot or cold something is.' },
      { term: 'Forecast', def: 'A guess about what the weather will be.' },
      { term: 'Severe weather', def: 'Dangerous weather like storms, tornadoes, or blizzards.' }
    ],
    realWorld: 'A beach umbrella keeps you cool by blocking the sun\'s warming rays!',
    experiment: 'Put one cup of water in the sun and one in the shade. Which gets warmer?'
  },

  // ============ FIRST GRADE ============
  {
    id: '1-PS4',
    grade: '1',
    band: 'elementary',
    domain: 'PS',
    title: 'Waves: Light and Sound',
    bigIdea: 'Vibrating materials make sound, and objects can be seen when light shines on them.',
    keyConcepts: [
      'Sound is made when matter vibrates.',
      'Vibrating matter can also make other things vibrate.',
      'Objects can only be seen when light shines on them.',
      'Some materials let light through, some block it, and mirrors reflect it.',
      'People use light and sound to send messages over distances.'
    ],
    vocab: [
      { term: 'Vibrate', def: 'To move back and forth very quickly.' },
      { term: 'Sound', def: 'Energy made by vibrating matter that we can hear.' },
      { term: 'Light', def: 'Energy that lets us see things.' },
      { term: 'Transparent', def: 'You can see through it, like a window.' },
      { term: 'Opaque', def: 'You cannot see through it, like a wall.' },
      { term: 'Reflect', def: 'When light bounces off something.' }
    ],
    realWorld: 'Drums make sound when you hit them — the drum skin vibrates!',
    experiment: 'Place a piece of paper near a speaker playing music. Feel the paper vibrate!'
  },
  {
    id: '1-LS1',
    grade: '1',
    band: 'elementary',
    domain: 'LS',
    title: 'Structure, Function, and Information Processing',
    bigIdea: 'Plants and animals have body parts that help them survive, grow, and meet their needs.',
    keyConcepts: [
      'All organisms have external parts that help them survive.',
      'Animals use body parts in different ways — to see, hear, move, eat.',
      'Plants have roots, stems, leaves, and flowers that help them grow.',
      'Parents and offspring engage in behaviors that help offspring survive.',
      'Young animals are like, but not exactly the same as, their parents.'
    ],
    vocab: [
      { term: 'Organism', def: 'A living thing.' },
      { term: 'Offspring', def: 'A baby plant or animal — like a child of a parent.' },
      { term: 'Inherit', def: 'To get traits from your parents.' },
      { term: 'Trait', def: 'A feature, like eye color or fur length.' }
    ],
    realWorld: 'Velcro was invented by mimicking how burrs stick to dog fur!',
    experiment: 'Look at family photos. Find traits that get passed from parents to kids.'
  },
  {
    id: '1-ESS1',
    grade: '1',
    band: 'elementary',
    domain: 'ESS',
    title: 'Space Systems: Patterns and Cycles',
    bigIdea: 'The sun, moon, and stars move in patterns we can predict.',
    keyConcepts: [
      'The sun, moon, and stars appear to rise, move, and set.',
      'Some stars are only visible at night.',
      'There are more daylight hours in summer than winter.',
      'These patterns can be observed and predicted.'
    ],
    vocab: [
      { term: 'Pattern', def: 'Something that happens in the same way over and over.' },
      { term: 'Predict', def: 'To guess what will happen based on patterns.' },
      { term: 'Season', def: 'A part of the year — spring, summer, fall, winter.' }
    ],
    realWorld: 'The sun always rises in the east and sets in the west — a pattern!',
    experiment: 'Track sunrise and sunset times for a week. Notice the pattern!'
  },

  // ============ SECOND GRADE ============
  {
    id: '2-PS1',
    grade: '2',
    band: 'elementary',
    domain: 'PS',
    title: 'Structure and Properties of Matter',
    bigIdea: 'Different materials have different properties suited for different purposes.',
    keyConcepts: [
      'Matter can be solid or liquid depending on temperature.',
      'Materials can be classified by color, texture, hardness, and flexibility.',
      'Different properties suit different purposes.',
      'Heating or cooling can cause changes — some reversible, some not.'
    ],
    vocab: [
      { term: 'Matter', def: 'Anything that has weight and takes up space.' },
      { term: 'Property', def: 'A feature like color, hardness, or texture.' },
      { term: 'Solid', def: 'Matter that keeps its shape, like ice.' },
      { term: 'Liquid', def: 'Matter that flows, like water.' },
      { term: 'Reversible', def: 'A change that can be undone, like melting ice.' }
    ],
    realWorld: 'Rubber is bouncy and flexible, so it\'s perfect for balls and tires!',
    experiment: 'Freeze water, then melt it. Cook an egg. Which change can be reversed?'
  },
  {
    id: '2-LS2',
    grade: '2',
    band: 'elementary',
    domain: 'LS',
    title: 'Interdependent Relationships in Ecosystems',
    bigIdea: 'Plants depend on animals and water/light to grow, and many living things live in each habitat.',
    keyConcepts: [
      'Plants need water and light to grow.',
      'Plants depend on animals for pollination and seed dispersal.',
      'Many different living things live in any one place.',
      'Different habitats have different kinds of plants and animals.'
    ],
    vocab: [
      { term: 'Pollination', def: 'When pollen moves from one flower to another so plants can make seeds.' },
      { term: 'Disperse', def: 'To spread out, like seeds being carried by wind or animals.' },
      { term: 'Biodiversity', def: 'The variety of life in one area.' },
      { term: 'Habitat', def: 'A place where plants and animals live.' }
    ],
    realWorld: 'Bees pollinate flowers, which is why we have apples, almonds, and most fruits!',
    experiment: 'Look at different habitats — a pond, a park, a yard. Count the kinds of life!'
  },
  {
    id: '2-ESS2',
    grade: '2',
    band: 'elementary',
    domain: 'ESS',
    title: 'Earth\'s Systems: Processes that Shape the Earth',
    bigIdea: 'Earth\'s surface changes through events that happen quickly and slowly, and water is found everywhere.',
    keyConcepts: [
      'Some Earth events happen fast (volcanoes), others slow (erosion).',
      'Wind and water can change the shape of the land.',
      'Maps show where land and water are located.',
      'Water exists as solid ice and liquid water on Earth.'
    ],
    vocab: [
      { term: 'Erosion', def: 'When wind or water slowly wears away rock or soil.' },
      { term: 'Volcano', def: 'A mountain that can erupt with hot melted rock.' },
      { term: 'Earthquake', def: 'When the ground shakes from movement underground.' },
      { term: 'Glacier', def: 'A huge sheet of ice that moves slowly.' }
    ],
    realWorld: 'The Grand Canyon was carved by the Colorado River over millions of years!',
    experiment: 'Pour water down a pile of sand. Watch erosion in action!'
  },

  // ============ THIRD GRADE ============
  {
    id: '3-PS2',
    grade: '3',
    band: 'elementary',
    domain: 'PS',
    title: 'Forces and Interactions',
    bigIdea: 'Balanced and unbalanced forces affect motion, and electric and magnetic forces act at a distance.',
    keyConcepts: [
      'Each force has strength and direction.',
      'Balanced forces cause no change in motion.',
      'Unbalanced forces change speed or direction.',
      'Patterns in motion can predict future motion.',
      'Electric and magnetic forces don\'t need contact.',
      'The orientation of magnets affects the direction of the force.'
    ],
    vocab: [
      { term: 'Balanced forces', def: 'Forces that cancel out — object stays still or keeps moving.' },
      { term: 'Unbalanced forces', def: 'Forces that don\'t cancel — object speeds up, slows down, or turns.' },
      { term: 'Gravity', def: 'A force that pulls things toward Earth.' },
      { term: 'Magnet', def: 'An object that pulls iron and some metals toward it.' },
      { term: 'Static electricity', def: 'A buildup of electric charge that can attract or repel.' }
    ],
    realWorld: 'A magnet on the fridge stays up because magnetic force is stronger than gravity!',
    experiment: 'Use magnets to push and pull paper clips through paper. The force passes right through!'
  },
  {
    id: '3-LS2',
    grade: '3',
    band: 'elementary',
    domain: 'LS',
    title: 'Interdependent Relationships in Ecosystems',
    bigIdea: 'Organisms form groups, traits help survival, and fossils tell us about ancient life.',
    keyConcepts: [
      'Some animals form groups to help each other survive.',
      'Fossils show what lived and where, long ago.',
      'Some organisms survive better in a habitat than others.',
      'When environments change, some organisms survive, move, or die.'
    ],
    vocab: [
      { term: 'Fossil', def: 'Preserved remains or traces of ancient life.' },
      { term: 'Adaptation', def: 'A trait that helps an organism survive.' },
      { term: 'Extinct', def: 'When all of a kind of organism is gone forever.' },
      { term: 'Species', def: 'A group of similar organisms that can have offspring together.' }
    ],
    realWorld: 'Wolves hunt in packs — by working as a group, they can take down larger prey!',
    experiment: 'Look up your state fossil. What does it tell us about your area millions of years ago?'
  },
  {
    id: '3-LS3',
    grade: '3',
    band: 'elementary',
    domain: 'LS',
    title: 'Inheritance and Variation of Traits: Life Cycles',
    bigIdea: 'All organisms have life cycles, traits are inherited but also influenced by environment.',
    keyConcepts: [
      'All organisms are born, grow, reproduce, and die.',
      'Many traits are inherited from parents.',
      'The environment also affects traits.',
      'Variation in traits can give survival advantages.'
    ],
    vocab: [
      { term: 'Life cycle', def: 'The stages an organism goes through during its life.' },
      { term: 'Reproduce', def: 'To make offspring (babies).' },
      { term: 'Variation', def: 'Differences between individuals of the same kind.' },
      { term: 'Inherited trait', def: 'A feature passed from parent to offspring.' }
    ],
    realWorld: 'A polar bear\'s white fur is inherited AND helps it hide in snow — that\'s an advantage!',
    experiment: 'Track a butterfly\'s life cycle: egg → caterpillar → chrysalis → butterfly!'
  },
  {
    id: '3-ESS2',
    grade: '3',
    band: 'elementary',
    domain: 'ESS',
    title: 'Weather and Climate',
    bigIdea: 'Weather varies by season and region, and design can reduce weather hazards.',
    keyConcepts: [
      'Scientists record weather patterns to make predictions.',
      'Climate is the typical weather for a region over many years.',
      'Natural hazards exist, but we can design ways to reduce their impact.'
    ],
    vocab: [
      { term: 'Climate', def: 'The usual weather in a place over many years.' },
      { term: 'Hazard', def: 'Something dangerous, like a flood or hurricane.' },
      { term: 'Precipitation', def: 'Water falling from the sky — rain, snow, sleet, hail.' }
    ],
    realWorld: 'Lightning rods on buildings safely send lightning into the ground!',
    experiment: 'Build a model house and test designs to keep it dry in a rainstorm.'
  },

  // ============ FOURTH GRADE ============
  {
    id: '4-PS3',
    grade: '4',
    band: 'elementary',
    domain: 'PS',
    title: 'Energy',
    bigIdea: 'Energy can be transferred between objects and converted between forms.',
    keyConcepts: [
      'Faster-moving objects have more energy.',
      'Energy transfers when objects collide.',
      'Energy can move by sound, light, heat, and electric currents.',
      'Energy in motion can be converted to other forms.'
    ],
    vocab: [
      { term: 'Energy', def: 'The ability to do work or cause change.' },
      { term: 'Kinetic energy', def: 'Energy of motion.' },
      { term: 'Transfer', def: 'To pass from one place or thing to another.' },
      { term: 'Convert', def: 'To change from one form to another.' }
    ],
    realWorld: 'A wind turbine converts wind\'s energy of motion into electricity!',
    experiment: 'Roll balls of different speeds into a tower of blocks. More speed = more crash!'
  },
  {
    id: '4-PS4',
    grade: '4',
    band: 'elementary',
    domain: 'PS',
    title: 'Waves: Waves and Information',
    bigIdea: 'Waves transfer energy and can be used to send information.',
    keyConcepts: [
      'Waves have amplitude (height) and wavelength.',
      'Waves can make objects move.',
      'Objects can be seen when light reflects off them into our eyes.',
      'Patterns can be used to encode and decode information.'
    ],
    vocab: [
      { term: 'Wave', def: 'A pattern of motion that carries energy.' },
      { term: 'Amplitude', def: 'How tall a wave is.' },
      { term: 'Wavelength', def: 'The distance between wave peaks.' },
      { term: 'Reflection', def: 'When a wave bounces off a surface.' }
    ],
    realWorld: 'Your phone uses radio waves to send texts and pictures through the air!',
    experiment: 'Make waves in a pan of water. Watch them grow taller as you tap harder.'
  },
  {
    id: '4-ESS1',
    grade: '4',
    band: 'elementary',
    domain: 'ESS',
    title: 'Earth\'s Systems: Processes that Shape the Earth',
    bigIdea: 'Earth\'s features and history are shaped by patterns we can identify.',
    keyConcepts: [
      'Rock layers and fossils tell Earth\'s history.',
      'Weathering, erosion, and deposition shape the land.',
      'Earth features like volcanoes and earthquakes follow patterns.',
      'Maps reveal patterns in mountains, oceans, and continents.'
    ],
    vocab: [
      { term: 'Weathering', def: 'When rocks break down into smaller pieces.' },
      { term: 'Deposition', def: 'When eroded material settles in a new place.' },
      { term: 'Sediment', def: 'Bits of rock, sand, and soil moved by water or wind.' },
      { term: 'Plate tectonics', def: 'The slow movement of giant pieces of Earth\'s crust.' }
    ],
    realWorld: 'Most earthquakes happen along the "Ring of Fire" around the Pacific Ocean!',
    experiment: 'Put a sugar cube under running water. Watch weathering in action!'
  },

  // ============ FIFTH GRADE ============
  {
    id: '5-PS1',
    grade: '5',
    band: 'elementary',
    domain: 'PS',
    title: 'Structure and Properties of Matter',
    bigIdea: 'Matter is made of tiny particles too small to see, and matter is conserved in changes.',
    keyConcepts: [
      'Matter is made of particles too small to see.',
      'Mass is conserved in physical and chemical changes.',
      'Mixing substances can sometimes create new substances.',
      'Materials can be identified by their properties.'
    ],
    vocab: [
      { term: 'Particle', def: 'A tiny piece of matter — too small to see.' },
      { term: 'Mass', def: 'The amount of matter in something.' },
      { term: 'Conservation of mass', def: 'Matter is not made or destroyed, just changed.' },
      { term: 'Chemical change', def: 'A change that makes a brand new substance.' },
      { term: 'Physical change', def: 'A change in shape or state, but same substance.' }
    ],
    realWorld: 'When you bake a cake, ingredients change chemically — you can\'t un-bake it!',
    experiment: 'Weigh ingredients before and after dissolving sugar in water. Same mass!'
  },
  {
    id: '5-LS1',
    grade: '5',
    band: 'elementary',
    domain: 'LS',
    title: 'Matter and Energy in Organisms and Ecosystems',
    bigIdea: 'Plants get materials for growth from air and water, and energy flows through food webs.',
    keyConcepts: [
      'Plants get most materials from air and water (NOT soil!).',
      'Food provides energy and materials for living things.',
      'Energy in food comes ultimately from the sun.',
      'Matter cycles between living and nonliving parts of an ecosystem.'
    ],
    vocab: [
      { term: 'Photosynthesis', def: 'How plants make food from sunlight, water, and air.' },
      { term: 'Food web', def: 'How energy moves from one organism to another in an ecosystem.' },
      { term: 'Producer', def: 'A living thing that makes its own food, like a plant.' },
      { term: 'Consumer', def: 'A living thing that eats other organisms.' },
      { term: 'Decomposer', def: 'An organism that breaks down dead stuff (like fungi).' }
    ],
    realWorld: 'A tree weighing 1,000 pounds got most of its mass from AIR — not soil!',
    experiment: 'Trace the energy in your lunch back to the sun. Every bite!'
  },
  {
    id: '5-ESS1',
    grade: '5',
    band: 'elementary',
    domain: 'ESS',
    title: 'Space Systems: Stars and the Solar System',
    bigIdea: 'The sun is a star, and Earth\'s relationship with the sun creates day, night, and seasons.',
    keyConcepts: [
      'The sun appears bigger because it\'s closer than other stars.',
      'Earth\'s rotation causes day and night.',
      'Earth\'s orbit and tilt cause seasons.',
      'Shadows change throughout the day in patterns.'
    ],
    vocab: [
      { term: 'Star', def: 'A huge ball of gas that gives off light and heat.' },
      { term: 'Rotation', def: 'When something spins on its axis.' },
      { term: 'Orbit', def: 'The path one object takes around another.' },
      { term: 'Axis', def: 'The imaginary line through Earth\'s poles.' }
    ],
    realWorld: 'The sun is 93 million miles away, but it\'s the closest star to us!',
    experiment: 'Tilt a globe near a flashlight (sun). Why is summer warmer than winter?'
  },

  // ============ MIDDLE SCHOOL — PHYSICAL SCIENCE ============
  {
    id: 'MS-PS1',
    grade: 'MS',
    band: 'middle',
    domain: 'PS',
    title: 'Structure and Properties of Matter',
    bigIdea: 'All matter is made of atoms and molecules; chemical reactions rearrange them.',
    keyConcepts: [
      'Atoms are the building blocks of matter.',
      'Substances are made of molecules — combinations of atoms.',
      'Matter exists as solid, liquid, gas (and plasma) based on particle motion.',
      'Properties of substances can be used to identify them.',
      'Temperature changes affect particle motion and state changes.',
      'In chemical reactions, atoms rearrange but total atoms are conserved.'
    ],
    vocab: [
      { term: 'Atom', def: 'The smallest unit of an element.' },
      { term: 'Molecule', def: 'Two or more atoms bonded together.' },
      { term: 'Element', def: 'A pure substance made of one type of atom.' },
      { term: 'Compound', def: 'A substance made of two or more elements chemically combined.' },
      { term: 'Chemical reaction', def: 'A process where atoms rearrange to form new substances.' },
      { term: 'Synthetic material', def: 'A material made by humans through chemical reactions.' }
    ],
    realWorld: 'Plastic is a synthetic material made through chemical reactions from oil!',
    experiment: 'Mix baking soda + vinegar. The fizz is CO₂ — atoms rearranged!'
  },
  {
    id: 'MS-PS2',
    grade: 'MS',
    band: 'middle',
    domain: 'PS',
    title: 'Forces and Interactions',
    bigIdea: 'Newton\'s laws describe motion, and forces act at a distance through fields.',
    keyConcepts: [
      'For every action, there\'s an equal and opposite reaction (Newton\'s 3rd Law).',
      'Force = mass × acceleration (Newton\'s 2nd Law).',
      'Greater mass requires greater force to change motion.',
      'Electric and magnetic forces act through fields — even in a vacuum.',
      'Gravitational forces are always attractive and depend on mass.'
    ],
    vocab: [
      { term: 'Newton (N)', def: 'The unit of force.' },
      { term: 'Inertia', def: 'An object\'s tendency to keep doing what it\'s doing.' },
      { term: 'Field', def: 'An area where a force can act on an object.' },
      { term: 'Gravitational force', def: 'A pull between any two objects with mass.' },
      { term: 'Electromagnetic force', def: 'Force from electric charges or magnets.' }
    ],
    realWorld: 'A rocket works by Newton\'s 3rd Law — pushing gas down pushes rocket up!',
    experiment: 'Blow up a balloon, let it go. Action: air rushes out. Reaction: balloon flies!'
  },
  {
    id: 'MS-PS3',
    grade: 'MS',
    band: 'middle',
    domain: 'PS',
    title: 'Energy',
    bigIdea: 'Energy can be transferred and transformed, and total energy is conserved.',
    keyConcepts: [
      'Kinetic energy depends on mass and speed (KE = ½mv²).',
      'Potential energy is stored energy from position or shape.',
      'Energy can be transferred by motion, sound, light, heat, or electricity.',
      'Thermal energy moves from hot to cold.',
      'Energy is conserved — never created or destroyed, just transformed.'
    ],
    vocab: [
      { term: 'Kinetic energy', def: 'Energy of motion.' },
      { term: 'Potential energy', def: 'Stored energy.' },
      { term: 'Thermal energy', def: 'Energy from movement of particles (heat).' },
      { term: 'Conduction', def: 'Heat transfer by direct contact.' },
      { term: 'Convection', def: 'Heat transfer through fluid motion.' },
      { term: 'Radiation', def: 'Heat transfer through waves (like sunlight).' }
    ],
    realWorld: 'A roller coaster trades potential energy (top of hill) for kinetic energy (bottom)!',
    experiment: 'Rub your hands together fast. Kinetic energy → thermal energy!'
  },
  {
    id: 'MS-PS4',
    grade: 'MS',
    band: 'middle',
    domain: 'PS',
    title: 'Waves and Electromagnetic Radiation',
    bigIdea: 'Waves transfer energy, and digital signals carry information reliably.',
    keyConcepts: [
      'A wave\'s amplitude relates to its energy.',
      'Waves can be reflected, absorbed, or transmitted.',
      'Light travels in straight lines and can be modeled as waves.',
      'Digital signals are more reliable for sending information than analog signals.'
    ],
    vocab: [
      { term: 'Frequency', def: 'How many waves pass per second (measured in hertz).' },
      { term: 'Electromagnetic spectrum', def: 'All types of light, from radio to gamma rays.' },
      { term: 'Analog signal', def: 'A continuous wave signal.' },
      { term: 'Digital signal', def: 'Information sent as 1s and 0s.' }
    ],
    realWorld: 'Streaming music uses digital signals — that\'s why it sounds clear, no static!',
    experiment: 'Whisper into a long string-and-cup phone. Sound waves travel through the string!'
  },

  // ============ MIDDLE SCHOOL — LIFE SCIENCE ============
  {
    id: 'MS-LS1',
    grade: 'MS',
    band: 'middle',
    domain: 'LS',
    title: 'Structure, Function, and Information Processing',
    bigIdea: 'All living things are made of cells, which have specific structures for functions.',
    keyConcepts: [
      'All organisms are made of one or more cells.',
      'Cells have specific parts (organelles) with specific functions.',
      'Multicellular organisms have organized tissues, organs, systems.',
      'Body systems work together to carry out life functions.',
      'Sensory information is processed by the brain.'
    ],
    vocab: [
      { term: 'Cell', def: 'The basic unit of life.' },
      { term: 'Nucleus', def: 'The cell\'s "brain" — controls activities, stores DNA.' },
      { term: 'Mitochondria', def: 'The cell\'s "powerhouse" — makes energy.' },
      { term: 'Chloroplast', def: 'Where photosynthesis happens (plant cells only).' },
      { term: 'Tissue', def: 'A group of similar cells working together.' },
      { term: 'Organ', def: 'A structure made of tissues that does a job.' }
    ],
    realWorld: 'Your body has about 37 TRILLION cells, all working together!',
    experiment: 'Look at cheek cells or onion skin under a microscope. See the nucleus!'
  },
  {
    id: 'MS-LS2',
    grade: 'MS',
    band: 'middle',
    domain: 'LS',
    title: 'Matter and Energy in Organisms and Ecosystems',
    bigIdea: 'Matter cycles and energy flows through ecosystems, with photosynthesis at the base.',
    keyConcepts: [
      'Photosynthesis turns CO₂ + H₂O + sunlight → glucose + O₂.',
      'Cellular respiration is the reverse, releasing energy.',
      'Food webs show energy flow from producers to consumers.',
      'Matter (like carbon and water) cycles through ecosystems.',
      'Only ~10% of energy passes to each level of the food web.'
    ],
    vocab: [
      { term: 'Photosynthesis', def: 'How plants make glucose from sunlight, water, and CO₂.' },
      { term: 'Cellular respiration', def: 'How cells release energy from glucose using O₂.' },
      { term: 'Producer', def: 'Organism that makes its own food (plants, algae).' },
      { term: 'Consumer', def: 'Organism that eats other organisms.' },
      { term: 'Decomposer', def: 'Breaks down dead matter, recycling nutrients.' },
      { term: 'Trophic level', def: 'A step in the food chain.' }
    ],
    realWorld: 'A 10-pound salmon required eating ~100 pounds of smaller fish — the 10% rule!',
    experiment: 'Place pondweed in water in sunlight. Watch O₂ bubbles form — photosynthesis!'
  },
  {
    id: 'MS-LS3',
    grade: 'MS',
    band: 'middle',
    domain: 'LS',
    title: 'Growth, Development, and Reproduction',
    bigIdea: 'Genes determine traits, and reproduction creates variation.',
    keyConcepts: [
      'Genetic information is in chromosomes, made of DNA.',
      'Genes determine many traits, but environment also affects them.',
      'Sexual reproduction creates variation through mixing parent DNA.',
      'Asexual reproduction makes genetically identical offspring.',
      'Mutations are changes in DNA that can be helpful, harmful, or neutral.'
    ],
    vocab: [
      { term: 'Gene', def: 'A section of DNA that codes for a trait.' },
      { term: 'DNA', def: 'The molecule that carries genetic instructions.' },
      { term: 'Chromosome', def: 'A coiled-up package of DNA.' },
      { term: 'Mutation', def: 'A change in DNA.' },
      { term: 'Sexual reproduction', def: 'Reproduction using two parents.' },
      { term: 'Asexual reproduction', def: 'Reproduction from one parent only.' }
    ],
    realWorld: 'Identical twins share 100% of DNA but can still look slightly different from environment!',
    experiment: 'Compare traits in your family. Trace where they came from!'
  },
  {
    id: 'MS-LS4',
    grade: 'MS',
    band: 'middle',
    domain: 'LS',
    title: 'Natural Selection and Adaptations',
    bigIdea: 'Species change over time through natural selection driven by environmental pressures.',
    keyConcepts: [
      'Fossils show how life has changed over time.',
      'Living things share common ancestors based on similar structures.',
      'Variation + environmental pressure → natural selection.',
      'Adaptations help organisms survive and reproduce.',
      'Humans can artificially select traits through breeding.'
    ],
    vocab: [
      { term: 'Evolution', def: 'Change in species over many generations.' },
      { term: 'Natural selection', def: 'Survival and reproduction of organisms best suited to environment.' },
      { term: 'Adaptation', def: 'A trait that helps an organism survive.' },
      { term: 'Common ancestor', def: 'A shared ancestor of two or more species.' },
      { term: 'Artificial selection', def: 'Humans breeding for desired traits.' }
    ],
    realWorld: 'All dog breeds — from Chihuahuas to Great Danes — descend from wolves through artificial selection!',
    experiment: 'Compare bone structures of a human arm, whale flipper, and bat wing. Notice the pattern!'
  },

  // ============ MIDDLE SCHOOL — EARTH SCIENCE ============
  {
    id: 'MS-ESS1',
    grade: 'MS',
    band: 'middle',
    domain: 'ESS',
    title: 'Space Systems',
    bigIdea: 'The solar system is part of a galaxy, and Earth-sun-moon motion explains many phenomena.',
    keyConcepts: [
      'The solar system has the sun, planets, moons, asteroids, comets.',
      'Earth\'s tilt + orbit cause seasons.',
      'Earth\'s rotation causes day/night.',
      'Moon phases are caused by relative positions of sun, Earth, moon.',
      'Gravity holds the solar system and galaxies together.'
    ],
    vocab: [
      { term: 'Solar system', def: 'The sun and everything orbiting it.' },
      { term: 'Galaxy', def: 'A huge collection of stars, gas, and dust.' },
      { term: 'Eclipse', def: 'When one object blocks light from another.' },
      { term: 'Tides', def: 'Rising and falling of ocean water due to gravity.' }
    ],
    realWorld: 'You weigh less on the moon because the moon\'s gravity is 1/6 of Earth\'s!',
    experiment: 'Use a flashlight and ball to model moon phases in a dark room.'
  },
  {
    id: 'MS-ESS2',
    grade: 'MS',
    band: 'middle',
    domain: 'ESS',
    title: 'Earth\'s Systems',
    bigIdea: 'Earth\'s four spheres interact, and processes like plate tectonics shape the planet.',
    keyConcepts: [
      'Earth has four spheres: geosphere, hydrosphere, atmosphere, biosphere.',
      'Energy from the sun and Earth\'s interior drives Earth processes.',
      'Plate tectonics explains earthquakes, volcanoes, and mountain building.',
      'The water cycle distributes water on Earth.',
      'Weather is driven by uneven heating and the water cycle.'
    ],
    vocab: [
      { term: 'Geosphere', def: 'Earth\'s rocky parts.' },
      { term: 'Hydrosphere', def: 'All of Earth\'s water.' },
      { term: 'Atmosphere', def: 'The layer of gases around Earth.' },
      { term: 'Biosphere', def: 'All living things on Earth.' },
      { term: 'Convergent boundary', def: 'Where plates push together.' },
      { term: 'Divergent boundary', def: 'Where plates pull apart.' }
    ],
    realWorld: 'The Himalayan mountains are still growing as India pushes into Asia — plate tectonics!',
    experiment: 'Float oil and water in a clear cup. Watch them separate by density!'
  },
  {
    id: 'MS-ESS3',
    grade: 'MS',
    band: 'middle',
    domain: 'ESS',
    title: 'Human Impacts',
    bigIdea: 'Humans depend on Earth\'s resources but also significantly impact Earth\'s systems.',
    keyConcepts: [
      'Earth\'s resources are distributed unevenly.',
      'Human activities affect Earth\'s climate and environment.',
      'Renewable resources can be replenished; nonrenewable cannot.',
      'Humans can take action to reduce environmental impacts.',
      'Rising CO₂ from burning fossil fuels is changing the climate.'
    ],
    vocab: [
      { term: 'Renewable resource', def: 'Can be replaced quickly (sun, wind).' },
      { term: 'Nonrenewable resource', def: 'Takes millions of years to form (oil, coal).' },
      { term: 'Fossil fuel', def: 'Fuel made from ancient organisms (coal, oil, gas).' },
      { term: 'Climate change', def: 'Long-term changes in Earth\'s climate.' },
      { term: 'Greenhouse effect', def: 'Trapping of heat by gases in the atmosphere.' }
    ],
    realWorld: 'Atmospheric CO₂ is the highest in 800,000+ years, caused mostly by humans burning fossil fuels.',
    experiment: 'Compare the temperature inside two jars (one with CO₂ from breathing) in sunlight.'
  },

  // ============ HIGH SCHOOL — PHYSICAL SCIENCE ============
  {
    id: 'HS-PS1',
    grade: 'HS',
    band: 'high',
    domain: 'PS',
    title: 'Structure and Properties of Matter',
    bigIdea: 'Properties of matter depend on atomic structure and bonding.',
    keyConcepts: [
      'Periodic table organizes elements by atomic structure.',
      'Bonding (ionic, covalent, metallic) determines properties.',
      'Nuclear processes (fission, fusion, decay) release massive energy.',
      'Chemical reactions involve breaking and forming bonds.',
      'Reaction rates depend on temperature, concentration, and surface area.',
      'Energy is conserved in chemical reactions (endothermic vs. exothermic).'
    ],
    vocab: [
      { term: 'Valence electron', def: 'Outer-shell electron that determines chemistry.' },
      { term: 'Ionic bond', def: 'Bond from transferring electrons (metal + nonmetal).' },
      { term: 'Covalent bond', def: 'Bond from sharing electrons (nonmetal + nonmetal).' },
      { term: 'Endothermic', def: 'A reaction that absorbs energy.' },
      { term: 'Exothermic', def: 'A reaction that releases energy.' },
      { term: 'Half-life', def: 'Time for half of a radioactive sample to decay.' }
    ],
    realWorld: 'The sun shines via nuclear fusion — hydrogen atoms fusing into helium!',
    experiment: 'Drop Mentos in Diet Coke. Surface area = explosive reaction rate!'
  },
  {
    id: 'HS-PS2',
    grade: 'HS',
    band: 'high',
    domain: 'PS',
    title: 'Forces and Interactions',
    bigIdea: 'Newton\'s laws and fields explain forces, momentum, and electrical interactions.',
    keyConcepts: [
      'F = ma applies to all motion.',
      'Momentum is conserved in collisions.',
      'Gravity follows the inverse square law (1/r²).',
      'Coulomb\'s law describes electric force between charges.',
      'Magnetic fields exert forces on moving charges.',
      'Electric and magnetic fields are aspects of the same electromagnetic field.'
    ],
    vocab: [
      { term: 'Momentum', def: 'Mass × velocity. (Symbol: p)' },
      { term: 'Inverse square law', def: 'Force decreases with the square of distance.' },
      { term: 'Coulomb\'s law', def: 'F = k(q₁q₂/r²) — force between charges.' },
      { term: 'Electromagnetic induction', def: 'Generating current by moving a magnet near a wire.' }
    ],
    realWorld: 'Electric cars use electromagnetic induction — the same principle behind every generator!',
    experiment: 'Hang two balloons rubbed on hair. They repel — like charges!'
  },
  {
    id: 'HS-PS3',
    grade: 'HS',
    band: 'high',
    domain: 'PS',
    title: 'Energy',
    bigIdea: 'Energy is conserved and transferred, and the universe trends toward greater entropy.',
    keyConcepts: [
      'Total energy in a closed system is constant (First Law of Thermodynamics).',
      'Entropy of an isolated system tends to increase (Second Law).',
      'Energy can be transferred by work, heat, and radiation.',
      'Energy density and conversion efficiency vary by source.',
      'Quantum-scale interactions can be modeled as energy and matter.'
    ],
    vocab: [
      { term: 'Thermodynamics', def: 'The study of heat and energy.' },
      { term: 'Entropy', def: 'A measure of disorder in a system.' },
      { term: 'Work', def: 'Force × distance (units: joules).' },
      { term: 'Efficiency', def: 'Useful energy output / total energy input.' }
    ],
    realWorld: 'No engine is 100% efficient — some energy always becomes heat (entropy!).',
    experiment: 'Drop a bouncy ball. It bounces lower each time — energy "lost" to heat and sound.'
  },
  {
    id: 'HS-PS4',
    grade: 'HS',
    band: 'high',
    domain: 'PS',
    title: 'Waves and Electromagnetic Radiation',
    bigIdea: 'Waves carry energy and information, and EM radiation behaves as both wave and particle.',
    keyConcepts: [
      'Wave equation: v = fλ (velocity = frequency × wavelength).',
      'The EM spectrum includes radio, microwave, IR, visible, UV, X-ray, gamma.',
      'Light has wave-particle duality (photons).',
      'Digital signals enable reliable information transmission.',
      'Different EM frequencies have different applications and effects.'
    ],
    vocab: [
      { term: 'Photon', def: 'A particle of light/electromagnetic energy.' },
      { term: 'Wave-particle duality', def: 'Light behaves as both wave and particle.' },
      { term: 'Doppler effect', def: 'Change in wave frequency from motion.' },
      { term: 'Resonance', def: 'When an object vibrates at its natural frequency.' }
    ],
    realWorld: 'Radio telescopes detect EM waves from galaxies billions of years old!',
    experiment: 'Pluck a guitar string. Shorter string = higher frequency = higher pitch.'
  },

  // ============ HIGH SCHOOL — LIFE SCIENCE ============
  {
    id: 'HS-LS1',
    grade: 'HS',
    band: 'high',
    domain: 'LS',
    title: 'Structure and Function',
    bigIdea: 'Molecular structures and processes maintain life, from cells to organisms.',
    keyConcepts: [
      'Cells perform specialized functions through organelles.',
      'DNA → mRNA → protein (central dogma of molecular biology).',
      'Proteins fold based on amino acid sequence and determine function.',
      'Feedback mechanisms maintain homeostasis.',
      'Multicellular organisms have hierarchical organization.'
    ],
    vocab: [
      { term: 'Transcription', def: 'Making mRNA from a DNA template.' },
      { term: 'Translation', def: 'Building a protein from mRNA at a ribosome.' },
      { term: 'Homeostasis', def: 'Maintaining stable internal conditions.' },
      { term: 'Negative feedback', def: 'A response that reverses a change to maintain balance.' },
      { term: 'Amino acid', def: 'Building block of proteins (20 different ones).' }
    ],
    realWorld: 'Your body sweats to cool down — negative feedback maintaining homeostasis!',
    experiment: 'Extract DNA from a strawberry using soap, salt, and rubbing alcohol.'
  },
  {
    id: 'HS-LS2',
    grade: 'HS',
    band: 'high',
    domain: 'LS',
    title: 'Matter and Energy in Ecosystems',
    bigIdea: 'Matter cycles and energy flows through ecosystems with measurable patterns.',
    keyConcepts: [
      'Photosynthesis: 6CO₂ + 6H₂O + sunlight → C₆H₁₂O₆ + 6O₂.',
      'Cellular respiration: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP.',
      'Carbon cycles between organisms, atmosphere, and geosphere.',
      'Ecosystem dynamics are influenced by carrying capacity.',
      'Biodiversity supports ecosystem resilience.'
    ],
    vocab: [
      { term: 'ATP', def: 'Adenosine triphosphate — the energy currency of cells.' },
      { term: 'Carrying capacity', def: 'Max population an ecosystem can sustain.' },
      { term: 'Biodiversity', def: 'Variety of life in an ecosystem.' },
      { term: 'Ecological succession', def: 'Change in ecosystem composition over time.' }
    ],
    realWorld: 'A single tree can absorb ~48 lbs of CO₂ per year through photosynthesis!',
    experiment: 'Set up a sealed terrarium. Watch the water cycle and carbon cycle in miniature!'
  },
  {
    id: 'HS-LS3',
    grade: 'HS',
    band: 'high',
    domain: 'LS',
    title: 'Inheritance and Variation of Traits',
    bigIdea: 'Genes are inherited and expressed, generating variation through multiple mechanisms.',
    keyConcepts: [
      'DNA in chromosomes codes for proteins via genes.',
      'Meiosis creates genetic variation through crossing-over and independent assortment.',
      'Mutations arise from copying errors or environmental damage.',
      'Traits can be dominant, recessive, codominant, or polygenic.',
      'Punnett squares predict inheritance patterns.'
    ],
    vocab: [
      { term: 'Meiosis', def: 'Cell division that produces gametes with half the DNA.' },
      { term: 'Allele', def: 'A variation of a gene (e.g., blue eyes vs. brown).' },
      { term: 'Genotype', def: 'The genetic makeup (e.g., Bb).' },
      { term: 'Phenotype', def: 'The physical expression (e.g., brown eyes).' },
      { term: 'Crossing-over', def: 'Exchange of DNA between chromosomes during meiosis.' }
    ],
    realWorld: 'You\'re genetically unique because of trillions of possible combinations from meiosis!',
    experiment: 'Use a Punnett square to predict your kids\' eye color based on you and your parents.'
  },
  {
    id: 'HS-LS4',
    grade: 'HS',
    band: 'high',
    domain: 'LS',
    title: 'Natural Selection and Evolution',
    bigIdea: 'Evolution by natural selection explains the unity and diversity of life.',
    keyConcepts: [
      'Common ancestry is supported by fossils, anatomy, embryos, and DNA.',
      'Natural selection requires: variation, heritability, differential survival.',
      'Genetic drift affects small populations.',
      'Speciation occurs when populations diverge enough to no longer interbreed.',
      'Adaptation is the result, not the goal, of evolution.'
    ],
    vocab: [
      { term: 'Speciation', def: 'Formation of new species.' },
      { term: 'Genetic drift', def: 'Random change in allele frequencies.' },
      { term: 'Fitness', def: 'Reproductive success in an environment.' },
      { term: 'Phylogeny', def: 'Evolutionary history and relationships.' },
      { term: 'Vestigial structure', def: 'A leftover from evolutionary history (like human appendix).' }
    ],
    realWorld: 'Antibiotic resistance is natural selection happening in real time — and a huge medical problem!',
    experiment: 'Simulate selection: spread beans on patterned fabric. Pick "prey" fast — survivors blend in!'
  },

  // ============ HIGH SCHOOL — EARTH/SPACE SCIENCE ============
  {
    id: 'HS-ESS1',
    grade: 'HS',
    band: 'high',
    domain: 'ESS',
    title: 'Space Systems',
    bigIdea: 'The universe and solar system formed and evolve through known physical processes.',
    keyConcepts: [
      'The universe began ~13.8 billion years ago (Big Bang).',
      'Stars form, fuse elements, and end as white dwarfs, neutron stars, or black holes.',
      'Heavy elements were created in stars and stellar explosions.',
      'The solar system formed ~4.6 billion years ago from a nebula.',
      'Kepler\'s and Newton\'s laws explain planetary motion.'
    ],
    vocab: [
      { term: 'Big Bang', def: 'The theory that the universe began from a hot, dense point.' },
      { term: 'Nucleosynthesis', def: 'Creation of elements in stars.' },
      { term: 'Redshift', def: 'Light from receding objects shifts to longer wavelengths.' },
      { term: 'Supernova', def: 'A massive stellar explosion that scatters heavy elements.' }
    ],
    realWorld: 'The calcium in your bones was made in a star that exploded billions of years ago. We are literally stardust.',
    experiment: 'Use a spectroscope to look at different light sources. See element fingerprints!'
  },
  {
    id: 'HS-ESS2',
    grade: 'HS',
    band: 'high',
    domain: 'ESS',
    title: 'Earth\'s Systems',
    bigIdea: 'Earth\'s systems interact through energy and matter cycles, shaping geology and climate.',
    keyConcepts: [
      'Plate tectonics is driven by Earth\'s internal heat.',
      'The carbon cycle moves carbon through atmosphere, oceans, life, rocks.',
      'The water cycle distributes water and energy.',
      'Feedback loops in Earth\'s systems can amplify or stabilize changes.',
      'Earth\'s history is recorded in rocks and ice cores.'
    ],
    vocab: [
      { term: 'Lithosphere', def: 'The rigid outer layer of Earth (crust + upper mantle).' },
      { term: 'Asthenosphere', def: 'The flowing layer beneath the lithosphere.' },
      { term: 'Albedo', def: 'How reflective a surface is.' },
      { term: 'Positive feedback', def: 'A change that amplifies itself (like melting ice exposing dark water).' }
    ],
    realWorld: 'Melting Arctic ice creates a positive feedback — less ice → more sunlight absorbed → more melting.',
    experiment: 'Compare temperatures of black and white surfaces in sunlight. See albedo effect!'
  },
  {
    id: 'HS-ESS3',
    grade: 'HS',
    band: 'high',
    domain: 'ESS',
    title: 'Earth and Human Sustainability',
    bigIdea: 'Human activity affects Earth, and sustainability requires understanding and stewardship.',
    keyConcepts: [
      'Human population growth strains Earth\'s resources.',
      'Climate change is driven primarily by human activities.',
      'Sustainable management balances current needs with future resources.',
      'Natural hazards have varying degrees of predictability.',
      'Computer models can predict future impacts of human activities.'
    ],
    vocab: [
      { term: 'Sustainability', def: 'Meeting current needs without harming future generations.' },
      { term: 'Carbon footprint', def: 'Total CO₂ emissions caused by an individual or activity.' },
      { term: 'Mitigation', def: 'Actions to reduce climate change.' },
      { term: 'Adaptation', def: 'Adjusting to climate change effects.' }
    ],
    realWorld: 'Switching to renewable energy could prevent ~2°C of warming by 2100.',
    experiment: 'Calculate your carbon footprint online. What changes could cut it in half?'
  },

  // ============ ENGINEERING DESIGN ============
  {
    id: 'K-2-ETS1',
    grade: 'K',
    band: 'elementary',
    domain: 'ETS',
    title: 'Engineering Design (K-2)',
    bigIdea: 'Engineers solve problems by defining them, designing solutions, and testing.',
    keyConcepts: [
      'A problem people want to solve can be approached through engineering.',
      'Asking questions and observing helps you understand a problem.',
      'Drawings and models help share design ideas.',
      'Comparing different designs helps you choose the best one.'
    ],
    vocab: [
      { term: 'Engineer', def: 'Someone who designs things to solve problems.' },
      { term: 'Design', def: 'A plan for solving a problem.' },
      { term: 'Prototype', def: 'A first model of a design.' }
    ],
    realWorld: 'Velcro, bandages, and even the umbrella were all designed by engineers!',
    experiment: 'Design a paper airplane that flies the farthest. Test 3 designs!'
  },
  {
    id: 'MS-ETS1',
    grade: 'MS',
    band: 'middle',
    domain: 'ETS',
    title: 'Engineering Design (MS)',
    bigIdea: 'Engineering problems are defined by criteria and constraints, with solutions optimized through testing.',
    keyConcepts: [
      'Criteria are what the solution must achieve.',
      'Constraints are limitations on the solution.',
      'Multiple solutions should be developed and tested.',
      'Iteration improves a solution through repeated testing.',
      'Combining the best parts of different designs leads to better solutions.'
    ],
    vocab: [
      { term: 'Criteria', def: 'Standards a design must meet.' },
      { term: 'Constraint', def: 'A limit on a design (cost, time, materials).' },
      { term: 'Iteration', def: 'Improving a design through testing and refining.' },
      { term: 'Trade-off', def: 'Sacrificing one quality to gain another.' }
    ],
    realWorld: 'Smartphones are the result of millions of design iterations — and trade-offs (battery vs. thinness).',
    experiment: 'Design a bridge from spaghetti. Test → improve → retest.'
  },
  {
    id: 'HS-ETS1',
    grade: 'HS',
    band: 'high',
    domain: 'ETS',
    title: 'Engineering Design (HS)',
    bigIdea: 'Solving real-world engineering problems requires breaking them into manageable pieces and using systems thinking.',
    keyConcepts: [
      'Complex problems are best solved by breaking them into smaller problems.',
      'Quantitative criteria help evaluate solutions.',
      'Computer models simulate and test solutions efficiently.',
      'Solutions must account for broader social and environmental impacts.',
      'Engineering involves trade-offs and prioritizing criteria.'
    ],
    vocab: [
      { term: 'Systems thinking', def: 'Looking at how parts of a problem work together.' },
      { term: 'Simulation', def: 'A computer model of a real-world process.' },
      { term: 'Life cycle assessment', def: 'Studying impacts from a product\'s creation to disposal.' }
    ],
    realWorld: 'Engineers used computer simulations to design the James Webb Space Telescope before building it!',
    experiment: 'Use a free physics simulator (like PhET) to test bridge designs virtually.'
  }
];

// ===================================================================
// QUIZ QUESTIONS — proportional to curriculum, all grade bands
// ===================================================================
const QUIZ_BANK = {
  elementary: [
    { q: 'What happens when you push an object harder?', a: ['It moves slower', 'It moves faster or farther', 'Nothing changes', 'It disappears'], c: 1, exp: 'A bigger push gives more force, making the object speed up or go farther.' },
    { q: 'What do plants need to live and grow?', a: ['Only soil', 'Water and light', 'Just water', 'Only sunlight'], c: 1, exp: 'Plants need both water and light. They also need air and nutrients!' },
    { q: 'A pattern in nature is something that...', a: ['Never happens', 'Happens once', 'Repeats over and over', 'Is impossible'], c: 2, exp: 'Patterns repeat — like the sun rising each morning!' },
    { q: 'Sound is made when matter...', a: ['Sits still', 'Disappears', 'Vibrates', 'Gets cold'], c: 2, exp: 'Vibrating matter creates sound waves we can hear.' },
    { q: 'Which is a reversible change?', a: ['Burning paper', 'Melting ice', 'Cooking an egg', 'Baking bread'], c: 1, exp: 'Melted ice can be refrozen — that\'s reversible!' },
    { q: 'Which force pulls things toward Earth?', a: ['Magnetism', 'Electricity', 'Gravity', 'Friction'], c: 2, exp: 'Gravity is the pulling force from Earth\'s mass.' },
    { q: 'A fossil tells us about...', a: ['The future', 'Living things from long ago', 'Today\'s weather', 'Made-up animals'], c: 1, exp: 'Fossils are preserved evidence of ancient life.' },
    { q: 'Most of a tree\'s mass comes from...', a: ['Soil', 'Air (CO₂)', 'Rocks', 'Other trees'], c: 1, exp: 'Surprising but true! Plants pull carbon from air via photosynthesis.' },
    { q: 'Why do we have seasons?', a: ['Earth gets closer to sun', 'Earth\'s axis is tilted', 'Sun changes brightness', 'Moon blocks sun'], c: 1, exp: 'Earth\'s 23.5° tilt causes different parts to get more or less sunlight throughout the year.' },
    { q: 'Energy can move by...', a: ['Sound only', 'Light only', 'Heat only', 'Sound, light, AND heat'], c: 3, exp: 'Energy moves in many ways — including all of these!' }
  ],
  middle: [
    { q: 'All matter is made of...', a: ['Cells', 'Atoms and molecules', 'Pure energy', 'Magnetism'], c: 1, exp: 'Atoms (and molecules made from them) are the building blocks of everything.' },
    { q: 'Newton\'s 3rd Law states that for every action there is...', a: ['No reaction', 'A weaker reaction', 'An equal and opposite reaction', 'A delayed reaction'], c: 2, exp: 'Forces always come in pairs — equal and opposite!' },
    { q: 'The "powerhouse" of the cell is the...', a: ['Nucleus', 'Mitochondria', 'Cell membrane', 'Chloroplast'], c: 1, exp: 'Mitochondria produce ATP, the energy currency of cells.' },
    { q: 'Photosynthesis produces...', a: ['CO₂ and water', 'Glucose and oxygen', 'Nitrogen and CO₂', 'Salt and water'], c: 1, exp: 'Plants use sunlight, water, and CO₂ to make glucose (food) and release O₂.' },
    { q: 'In a food web, only about __ % of energy passes to the next level.', a: ['1%', '10%', '50%', '99%'], c: 1, exp: 'Most energy is lost as heat — that\'s why food chains rarely go beyond 4-5 levels.' },
    { q: 'Genetic information is carried by...', a: ['Proteins', 'DNA', 'Lipids', 'Sugars'], c: 1, exp: 'DNA holds the instructions for life, written in genes.' },
    { q: 'Earth\'s plates move due to...', a: ['Wind', 'Heat from Earth\'s interior', 'Gravity from the moon', 'Cosmic rays'], c: 1, exp: 'Convection currents from Earth\'s hot interior drive plate movement.' },
    { q: 'A signal is more reliable when sent as...', a: ['An analog wave', 'A digital code (1s and 0s)', 'A whisper', 'A drawing'], c: 1, exp: 'Digital signals resist noise and degradation better than analog.' },
    { q: 'Natural selection requires variation, heritability, and...', a: ['Magic', 'Differential survival', 'Equal survival', 'Time travel'], c: 1, exp: 'Some organisms survive and reproduce better than others — that\'s natural selection.' },
    { q: 'Rising atmospheric CO₂ is mostly caused by...', a: ['Volcanoes', 'Trees', 'Burning fossil fuels', 'Ocean currents'], c: 2, exp: 'Burning coal, oil, and gas releases ancient carbon stored over millions of years.' },
    { q: 'Energy is conserved means it...', a: ['Disappears over time', 'Changes form but total stays constant', 'Can be created', 'Only exists in motion'], c: 1, exp: 'The 1st Law of Thermodynamics — energy is never created or destroyed.' },
    { q: 'A wave\'s amplitude relates to its...', a: ['Speed', 'Color', 'Energy', 'Direction'], c: 2, exp: 'Bigger amplitude = more energy carried by the wave.' }
  ],
  high: [
    { q: 'The central dogma of molecular biology is...', a: ['Protein → DNA → mRNA', 'DNA → mRNA → Protein', 'mRNA → DNA → Protein', 'DNA → Protein → mRNA'], c: 1, exp: 'DNA is transcribed to mRNA, which is translated to protein.' },
    { q: 'Stars create heavy elements through...', a: ['Photosynthesis', 'Nuclear fusion', 'Chemical reactions', 'Erosion'], c: 1, exp: 'Fusion in stars (and supernovae) created nearly every atom heavier than helium.' },
    { q: 'Entropy in an isolated system tends to...', a: ['Decrease', 'Stay constant', 'Increase', 'Oscillate'], c: 2, exp: '2nd Law of Thermodynamics — disorder increases over time.' },
    { q: 'Coulomb\'s law: force between charges depends on distance as...', a: ['1/r', '1/r²', 'r', 'r²'], c: 1, exp: 'Inverse square law — same form as gravity!' },
    { q: 'Meiosis creates variation through...', a: ['Mitosis only', 'Crossing-over and independent assortment', 'Cloning', 'DNA copying errors only'], c: 1, exp: 'Meiosis shuffles parental DNA in two key ways.' },
    { q: 'In Punnett square notation, Bb represents...', a: ['Two dominant alleles', 'Two recessive alleles', 'A heterozygous genotype', 'A phenotype'], c: 2, exp: 'Bb means one dominant (B) and one recessive (b) allele.' },
    { q: 'The Big Bang theory says the universe is about...', a: ['6,000 years old', '13.8 billion years old', '1 million years old', '100 trillion years old'], c: 1, exp: 'Evidence from cosmic microwave background and redshift supports this age.' },
    { q: 'A positive feedback loop in climate is...', a: ['Self-canceling', 'Self-amplifying', 'Always good', 'Reversible'], c: 1, exp: 'Like melting ice exposing dark water, which absorbs more heat, melting more ice.' },
    { q: 'Light exhibits wave-particle duality — meaning it behaves as...', a: ['Only waves', 'Only particles', 'Both waves and particles', 'Neither'], c: 2, exp: 'Quantum mechanics shows photons act as both waves and particles.' },
    { q: 'Speciation happens when populations...', a: ['Mix freely', 'Diverge enough to no longer interbreed', 'Get smaller', 'Move together'], c: 1, exp: 'Reproductive isolation is the key to forming new species.' },
    { q: 'ATP is best described as...', a: ['Building block of DNA', 'Energy currency of cells', 'A type of protein', 'A digestive enzyme'], c: 1, exp: 'ATP stores and transfers energy in cellular processes.' },
    { q: 'Engineering design typically involves...', a: ['One perfect solution', 'No constraints', 'Iteration and trade-offs', 'Avoiding testing'], c: 2, exp: 'Real engineering means refining through tests and balancing competing demands.' }
  ]
};

// ===================================================================
// MAIN APP
// ===================================================================
export default function NGSSApp() {
  const [view, setView] = useState('home'); // home, band, topic, flashcards, quiz, chat, progress
  const [selectedBand, setSelectedBand] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [progress, setProgress] = useState({ xp: 0, streak: 0, studied: [], quizScores: {}, lastStudy: null });

  // Load progress from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('ngss_progress');
      if (saved) setProgress(JSON.parse(saved));
    } catch (e) { /* no saved progress yet */ }
  }, []);

  // Save progress
  const saveProgress = (newProgress) => {
    setProgress(newProgress);
    try {
      localStorage.setItem('ngss_progress', JSON.stringify(newProgress));
    } catch (e) { /* storage may not be available */ }
  };

  const addXP = (amt) => {
    const today = new Date().toDateString();
    const newStreak = progress.lastStudy === today
      ? progress.streak
      : (progress.lastStudy === new Date(Date.now() - 86400000).toDateString() ? progress.streak + 1 : 1);
    saveProgress({ ...progress, xp: progress.xp + amt, streak: newStreak, lastStudy: today });
  };

  const markStudied = (id) => {
    if (!progress.studied.includes(id)) {
      const newStudied = [...progress.studied, id];
      saveProgress({ ...progress, studied: newStudied, xp: progress.xp + 10, lastStudy: new Date().toDateString() });
    }
  };

  const recordQuizScore = (band, score, total) => {
    const pct = Math.round((score / total) * 100);
    const newScores = { ...progress.quizScores, [band]: Math.max(progress.quizScores[band] || 0, pct) };
    const today = new Date().toDateString();
    const newStreak = progress.lastStudy === today
      ? progress.streak
      : (progress.lastStudy === new Date(Date.now() - 86400000).toDateString() ? progress.streak + 1 : 1);
    saveProgress({ ...progress, quizScores: newScores, xp: progress.xp + score * 5, streak: newStreak, lastStudy: today });
  };

  return (
    <div style={{
      fontFamily: "'Lora', 'Georgia', serif",
      minHeight: '100vh',
      background: '#f7f4ee',
      color: '#2d2a24'
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700;9..144,900&family=Lora:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap');
        * { box-sizing: border-box; }
        .display { font-family: 'Fraunces', 'Georgia', serif; font-variation-settings: "opsz" 144; letter-spacing: -0.02em; }
        .mono { font-family: 'JetBrains Mono', monospace; }
        .body { font-family: 'Lora', 'Georgia', serif; }
        button { font-family: inherit; border: none; cursor: pointer; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
        .fadeUp { animation: fadeUp 0.5s ease-out both; }
        .hover-lift { transition: all 0.2s ease; }
        .hover-lift:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(0,0,0,0.08); }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: #ede8de; }
        ::-webkit-scrollbar-thumb { background: #b8a890; border-radius: 4px; }
      `}</style>

      {view === 'home' && <Home setView={setView} setSelectedBand={setSelectedBand} progress={progress} />}
      {view === 'band' && <BandView band={selectedBand} setView={setView} setSelectedTopic={setSelectedTopic} progress={progress} />}
      {view === 'topic' && <TopicView topic={selectedTopic} setView={setView} markStudied={markStudied} progress={progress} />}
      {view === 'flashcards' && <FlashcardsView band={selectedBand} setView={setView} addXP={addXP} />}
      {view === 'quiz' && <QuizView band={selectedBand} setView={setView} recordScore={recordQuizScore} />}
      {view === 'chat' && <ChatView setView={setView} />}
      {view === 'progress' && <ProgressView progress={progress} setView={setView} />}
    </div>
  );
}

// ===================================================================
// HOME PAGE
// ===================================================================
function Home({ setView, setSelectedBand, progress }) {
  const studiedCount = progress.studied.length;
  const totalCount = CURRICULUM.length;
  const studiedPct = Math.round((studiedCount / totalCount) * 100);

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '32px 24px' }}>
      {/* Hero header */}
      <div className="fadeUp" style={{ marginBottom: '48px' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          padding: '6px 14px',
          background: '#2d2a24',
          color: '#f7f4ee',
          borderRadius: '100px',
          fontSize: '11px',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          marginBottom: '20px',
          fontFamily: "'JetBrains Mono', monospace"
        }}>
          <Microscope size={14} /> K–12 NGSS Study Hub
        </div>
        <h1 className="display" style={{
          fontSize: 'clamp(48px, 8vw, 96px)',
          fontWeight: 900,
          lineHeight: 0.95,
          margin: '0 0 16px 0',
          letterSpacing: '-0.04em'
        }}>
          The Natural<br />
          <span style={{ fontStyle: 'italic', fontWeight: 400 }}>Sciences,</span> illuminated.
        </h1>
        <p style={{
          fontSize: '19px',
          lineHeight: 1.6,
          maxWidth: '640px',
          color: '#5a5446',
          margin: 0
        }}>
          Every Next Generation Science Standard, organized for clarity. Built for curious minds — Kindergarten through 12th grade. Learn at your pace, test what you know, and ask anything.
        </p>
      </div>

      {/* Stats strip */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        gap: '16px',
        marginBottom: '48px'
      }}>
        <StatCard icon={Flame} label="Day Streak" value={progress.streak} accent="#c0392b" />
        <StatCard icon={Sparkles} label="Total XP" value={progress.xp} accent="#8b6f1f" />
        <StatCard icon={BookOpen} label="Topics Studied" value={`${studiedCount}/${totalCount}`} accent="#3f8c3f" />
        <StatCard icon={Trophy} label="Completion" value={`${studiedPct}%`} accent="#3f6791" />
      </div>

      {/* Grade band selector */}
      <h2 className="display" style={{ fontSize: '32px', fontWeight: 700, margin: '0 0 8px 0', letterSpacing: '-0.02em' }}>
        Choose your grade band
      </h2>
      <p style={{ color: '#5a5446', marginBottom: '24px', fontSize: '15px' }}>
        Each band groups grades into developmentally appropriate science topics.
      </p>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '20px',
        marginBottom: '48px'
      }}>
        {Object.entries(GRADE_BANDS).map(([key, band], i) => {
          const topicCount = CURRICULUM.filter(t => t.band === key).length;
          return (
            <div
              key={key}
              onClick={() => { setSelectedBand(key); setView('band'); }}
              className="fadeUp hover-lift"
              style={{
                animationDelay: `${i * 0.1}s`,
                background: band.bg,
                border: `2px solid ${band.color}`,
                borderRadius: '20px',
                padding: '32px',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div style={{
                position: 'absolute',
                top: '-30px',
                right: '-30px',
                width: '120px',
                height: '120px',
                background: band.color,
                opacity: 0.1,
                borderRadius: '50%'
              }} />
              <div className="mono" style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: band.accent, marginBottom: '12px' }}>
                {band.sub}
              </div>
              <h3 className="display" style={{ fontSize: '36px', fontWeight: 700, margin: '0 0 12px 0', color: band.accent, letterSpacing: '-0.02em' }}>
                {band.label}
              </h3>
              <p style={{ color: '#5a5446', margin: '0 0 20px 0', lineHeight: 1.5, fontSize: '15px' }}>
                {topicCount} topics across Physical, Life, Earth & Space, and Engineering sciences.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: band.accent, fontWeight: 600, fontSize: '14px' }}>
                Explore <ArrowRight band={band} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Action tiles */}
      <h2 className="display" style={{ fontSize: '32px', fontWeight: 700, margin: '0 0 24px 0', letterSpacing: '-0.02em' }}>
        Study Tools
      </h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '16px'
      }}>
        <ToolTile icon={Brain} label="Ask AI Tutor" desc="Get help with any science question" color="#7e3aa3" onClick={() => setView('chat')} />
        <ToolTile icon={Trophy} label="Progress" desc="Track your achievements" color="#3f6791" onClick={() => setView('progress')} />
      </div>

      <Footer />
    </div>
  );
}

function ArrowRight({ band }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={band.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function StatCard({ icon: Icon, label, value, accent }) {
  return (
    <div style={{
      background: '#fff',
      border: '1px solid #e6dfd0',
      borderRadius: '14px',
      padding: '18px 20px',
      display: 'flex',
      alignItems: 'center',
      gap: '14px'
    }}>
      <div style={{ background: accent + '20', padding: '10px', borderRadius: '10px', color: accent }}>
        <Icon size={20} />
      </div>
      <div>
        <div className="mono" style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#8a8275' }}>{label}</div>
        <div className="display" style={{ fontSize: '24px', fontWeight: 700, color: '#2d2a24', lineHeight: 1 }}>{value}</div>
      </div>
    </div>
  );
}

function ToolTile({ icon: Icon, label, desc, color, onClick }) {
  return (
    <div onClick={onClick} className="hover-lift" style={{
      background: '#fff',
      border: '1px solid #e6dfd0',
      borderRadius: '16px',
      padding: '22px',
      cursor: 'pointer'
    }}>
      <div style={{ background: color, color: '#fff', width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
        <Icon size={22} />
      </div>
      <div style={{ fontWeight: 700, fontSize: '17px', marginBottom: '4px', color: '#2d2a24' }}>{label}</div>
      <div style={{ fontSize: '13px', color: '#8a8275', lineHeight: 1.4 }}>{desc}</div>
    </div>
  );
}

function Footer() {
  return (
    <div style={{ marginTop: '64px', paddingTop: '32px', borderTop: '1px solid #e6dfd0', textAlign: 'center', color: '#8a8275', fontSize: '13px' }}>
      <div className="mono" style={{ letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '8px' }}>
        — Built for curious minds —
      </div>
      <div>Aligned to NGSS · nextgenscience.org · Free for everyone</div>
    </div>
  );
}

// ===================================================================
// GRADE BAND VIEW
// ===================================================================
function BandView({ band, setView, setSelectedTopic, progress }) {
  const bandData = GRADE_BANDS[band];
  const topics = CURRICULUM.filter(t => t.band === band);
  const [filterDomain, setFilterDomain] = useState('all');
  const [filterGrade, setFilterGrade] = useState('all');

  const filtered = topics.filter(t =>
    (filterDomain === 'all' || t.domain === filterDomain) &&
    (filterGrade === 'all' || t.grade === filterGrade)
  );

  const grades = [...new Set(topics.map(t => t.grade))];

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '32px 24px' }}>
      {/* Header */}
      <button
        onClick={() => setView('home')}
        style={{
          background: 'transparent',
          color: '#5a5446',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '14px',
          marginBottom: '24px',
          padding: '6px 12px',
          borderRadius: '8px'
        }}
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div className="fadeUp" style={{
        background: bandData.bg,
        border: `2px solid ${bandData.color}`,
        borderRadius: '20px',
        padding: '32px',
        marginBottom: '32px'
      }}>
        <div className="mono" style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: bandData.accent, marginBottom: '8px' }}>
          {bandData.sub}
        </div>
        <h1 className="display" style={{ fontSize: '48px', fontWeight: 700, margin: '0 0 12px 0', letterSpacing: '-0.02em', color: bandData.accent }}>
          {bandData.label}
        </h1>
        <p style={{ fontSize: '16px', color: '#5a5446', margin: 0, lineHeight: 1.6 }}>
          {topics.length} science topics organized by NGSS standards. Click any topic to dive in.
        </p>
      </div>

      {/* Quick actions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px', marginBottom: '32px' }}>
        <ActionBtn icon={Zap} label="Flashcards" desc="Drill vocab" onClick={() => setView('flashcards')} color={bandData.accent} />
        <ActionBtn icon={Target} label="Practice Quiz" desc="Test yourself" onClick={() => setView('quiz')} color={bandData.accent} />
      </div>

      {/* Filters */}
      <div style={{ marginBottom: '24px' }}>
        <div className="mono" style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8a8275', marginBottom: '8px' }}>Filter by domain</div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
          <FilterPill label="All" active={filterDomain === 'all'} onClick={() => setFilterDomain('all')} />
          {Object.entries(DOMAINS).map(([k, d]) => (
            <FilterPill key={k} label={d.label} active={filterDomain === k} onClick={() => setFilterDomain(k)} icon={d.icon} color={d.color} />
          ))}
        </div>

        {grades.length > 1 && (
          <>
            <div className="mono" style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8a8275', marginBottom: '8px' }}>Filter by grade</div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <FilterPill label="All Grades" active={filterGrade === 'all'} onClick={() => setFilterGrade('all')} />
              {grades.map(g => (
                <FilterPill key={g} label={`Grade ${g}`} active={filterGrade === g} onClick={() => setFilterGrade(g)} />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Topic grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
        {filtered.map((topic, i) => {
          const domain = DOMAINS[topic.domain];
          const Icon = domain.icon;
          const studied = progress.studied.includes(topic.id);
          return (
            <div
              key={topic.id}
              onClick={() => { setSelectedTopic(topic); setView('topic'); }}
              className="fadeUp hover-lift"
              style={{
                animationDelay: `${i * 0.04}s`,
                background: '#fff',
                border: `1px solid ${studied ? domain.color : '#e6dfd0'}`,
                borderRadius: '16px',
                padding: '22px',
                cursor: 'pointer',
                position: 'relative'
              }}
            >
              {studied && (
                <div style={{ position: 'absolute', top: '14px', right: '14px', background: domain.color, color: '#fff', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Check size={14} strokeWidth={3} />
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <div style={{ background: domain.bg, color: domain.color, padding: '7px', borderRadius: '8px' }}>
                  <Icon size={16} />
                </div>
                <div className="mono" style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: domain.color, fontWeight: 600 }}>
                  {topic.id} · Grade {topic.grade}
                </div>
              </div>
              <h3 className="display" style={{ fontSize: '20px', fontWeight: 700, margin: '0 0 8px 0', lineHeight: 1.2, letterSpacing: '-0.01em' }}>
                {topic.title}
              </h3>
              <p style={{ fontSize: '13px', color: '#5a5446', margin: 0, lineHeight: 1.5 }}>
                {topic.bigIdea}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ActionBtn({ icon: Icon, label, desc, onClick, color }) {
  return (
    <button onClick={onClick} className="hover-lift" style={{
      background: '#fff',
      border: '1px solid #e6dfd0',
      borderRadius: '14px',
      padding: '16px',
      textAlign: 'left',
      display: 'flex',
      alignItems: 'center',
      gap: '14px'
    }}>
      <div style={{ background: color, color: '#fff', padding: '10px', borderRadius: '10px' }}>
        <Icon size={20} />
      </div>
      <div>
        <div style={{ fontWeight: 700, fontSize: '15px', color: '#2d2a24' }}>{label}</div>
        <div style={{ fontSize: '12px', color: '#8a8275' }}>{desc}</div>
      </div>
    </button>
  );
}

function FilterPill({ label, active, onClick, icon: Icon, color }) {
  return (
    <button onClick={onClick} style={{
      background: active ? '#2d2a24' : '#fff',
      color: active ? '#f7f4ee' : '#5a5446',
      border: `1px solid ${active ? '#2d2a24' : '#e6dfd0'}`,
      padding: '8px 14px',
      borderRadius: '100px',
      fontSize: '13px',
      fontWeight: 500,
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px'
    }}>
      {Icon && <Icon size={13} />} {label}
    </button>
  );
}

// ===================================================================
// TOPIC DETAIL VIEW
// ===================================================================
function TopicView({ topic, setView, markStudied, progress }) {
  const [tab, setTab] = useState('overview');
  const domain = DOMAINS[topic.domain];
  const Icon = domain.icon;
  const studied = progress.studied.includes(topic.id);

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 24px' }}>
      <button onClick={() => setView('band')} style={{ background: 'transparent', color: '#5a5446', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', marginBottom: '20px', padding: '6px 12px', borderRadius: '8px' }}>
        <ArrowLeft size={16} /> Back to topics
      </button>

      {/* Header */}
      <div className="fadeUp" style={{ background: '#fff', border: '1px solid #e6dfd0', borderRadius: '20px', padding: '32px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px', flexWrap: 'wrap' }}>
          <div style={{ background: domain.bg, color: domain.color, padding: '8px', borderRadius: '10px' }}>
            <Icon size={18} />
          </div>
          <div className="mono" style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: domain.color, fontWeight: 600 }}>
            {topic.id} · {domain.label} · Grade {topic.grade}
          </div>
        </div>
        <h1 className="display" style={{ fontSize: 'clamp(28px, 5vw, 44px)', fontWeight: 700, margin: '0 0 16px 0', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
          {topic.title}
        </h1>
        <p style={{ fontSize: '18px', color: '#5a5446', margin: 0, lineHeight: 1.5, fontStyle: 'italic' }}>
          {topic.bigIdea}
        </p>

        {!studied && (
          <button
            onClick={() => markStudied(topic.id)}
            style={{
              marginTop: '20px',
              background: domain.color,
              color: '#fff',
              padding: '10px 18px',
              borderRadius: '10px',
              fontSize: '14px',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <Check size={16} /> Mark as Studied (+10 XP)
          </button>
        )}
        {studied && (
          <div style={{ marginTop: '20px', color: domain.color, fontSize: '14px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <Check size={16} /> Marked as studied
          </div>
        )}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '20px', flexWrap: 'wrap', borderBottom: '1px solid #e6dfd0', paddingBottom: '4px' }}>
        {[
          { id: 'overview', label: 'Key Concepts', icon: Lightbulb },
          { id: 'vocab', label: 'Vocabulary', icon: BookOpen },
          { id: 'real', label: 'Real-World', icon: Globe },
          { id: 'lab', label: 'Try This', icon: FlaskConical }
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              background: tab === t.id ? domain.color : 'transparent',
              color: tab === t.id ? '#fff' : '#5a5446',
              padding: '10px 16px',
              borderRadius: '10px 10px 0 0',
              fontSize: '14px',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <t.icon size={14} /> {t.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="fadeUp" style={{ background: '#fff', border: '1px solid #e6dfd0', borderRadius: '20px', padding: '32px' }}>
        {tab === 'overview' && (
          <div>
            <h2 className="display" style={{ fontSize: '22px', fontWeight: 700, margin: '0 0 16px 0', letterSpacing: '-0.01em' }}>
              Key concepts to understand
            </h2>
            {topic.keyConcepts.map((c, i) => (
              <div key={i} style={{ display: 'flex', gap: '14px', marginBottom: '12px', padding: '14px', background: domain.bg, borderRadius: '12px' }}>
                <div style={{ background: domain.color, color: '#fff', width: '28px', height: '28px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: 700, flexShrink: 0, fontFamily: "'JetBrains Mono', monospace" }}>
                  {i + 1}
                </div>
                <div style={{ fontSize: '15px', lineHeight: 1.6, color: '#2d2a24' }}>{c}</div>
              </div>
            ))}
          </div>
        )}

        {tab === 'vocab' && (
          <div>
            <h2 className="display" style={{ fontSize: '22px', fontWeight: 700, margin: '0 0 16px 0', letterSpacing: '-0.01em' }}>
              Vocabulary
            </h2>
            <div style={{ display: 'grid', gap: '12px' }}>
              {topic.vocab.map((v, i) => (
                <div key={i} style={{ padding: '16px', background: '#faf7f0', borderRadius: '12px', borderLeft: `4px solid ${domain.color}` }}>
                  <div className="display" style={{ fontWeight: 700, fontSize: '17px', color: domain.color, marginBottom: '4px' }}>
                    {v.term}
                  </div>
                  <div style={{ fontSize: '14px', lineHeight: 1.5, color: '#3a3a32' }}>{v.def}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'real' && (
          <div>
            <h2 className="display" style={{ fontSize: '22px', fontWeight: 700, margin: '0 0 16px 0', letterSpacing: '-0.01em' }}>
              How it shows up in the real world
            </h2>
            <div style={{
              padding: '24px',
              background: `linear-gradient(135deg, ${domain.bg}, #fff)`,
              borderRadius: '16px',
              borderLeft: `6px solid ${domain.color}`,
              fontSize: '18px',
              lineHeight: 1.6,
              fontStyle: 'italic',
              color: '#2d2a24'
            }}>
              "{topic.realWorld}"
            </div>
          </div>
        )}

        {tab === 'lab' && (
          <div>
            <h2 className="display" style={{ fontSize: '22px', fontWeight: 700, margin: '0 0 8px 0', letterSpacing: '-0.01em' }}>
              Hands-on experiment
            </h2>
            <p style={{ color: '#5a5446', marginBottom: '20px', fontSize: '14px' }}>Try this at home or in class to see the concept in action.</p>
            <div style={{
              padding: '24px',
              background: '#fff8e7',
              borderRadius: '16px',
              border: '2px dashed #d4b86a'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <FlaskConical size={22} color="#8b6f1f" />
                <div className="mono" style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8b6f1f', fontWeight: 700 }}>
                  Lab Activity
                </div>
              </div>
              <div style={{ fontSize: '17px', lineHeight: 1.6, color: '#5a4a1a' }}>
                {topic.experiment}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ===================================================================
// FLASHCARDS
// ===================================================================
function FlashcardsView({ band, setView, addXP }) {
  const bandData = GRADE_BANDS[band];
  const allVocab = useMemo(() => {
    const v = [];
    CURRICULUM.filter(t => t.band === band).forEach(t => {
      t.vocab.forEach(item => v.push({ ...item, topic: t.title }));
    });
    return v.sort(() => Math.random() - 0.5);
  }, [band]);

  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [knownIds, setKnownIds] = useState(new Set());

  const current = allVocab[idx];
  const isLast = idx >= allVocab.length - 1;

  const handleKnown = () => {
    setKnownIds(prev => new Set([...prev, idx]));
    addXP(2);
    next();
  };

  const next = () => {
    if (!isLast) {
      setIdx(i => i + 1);
      setFlipped(false);
    }
  };

  const prev = () => {
    if (idx > 0) {
      setIdx(i => i - 1);
      setFlipped(false);
    }
  };

  const reset = () => {
    setIdx(0);
    setFlipped(false);
    setKnownIds(new Set());
  };

  if (!current) return null;

  return (
    <div style={{ maxWidth: '760px', margin: '0 auto', padding: '32px 24px' }}>
      <button onClick={() => setView('band')} style={{ background: 'transparent', color: '#5a5446', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', marginBottom: '20px', padding: '6px 12px', borderRadius: '8px' }}>
        <ArrowLeft size={16} /> Back
      </button>

      <div style={{ marginBottom: '24px' }}>
        <div className="mono" style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: bandData.accent, marginBottom: '6px' }}>
          {bandData.label} · Vocabulary Cards
        </div>
        <h1 className="display" style={{ fontSize: '36px', fontWeight: 700, margin: '0 0 12px 0', letterSpacing: '-0.02em' }}>
          Flashcards
        </h1>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div className="mono" style={{ fontSize: '13px', color: '#8a8275' }}>
            Card {idx + 1} of {allVocab.length} · {knownIds.size} known
          </div>
          <button onClick={reset} style={{ background: 'transparent', color: '#5a5446', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
            <RotateCcw size={14} /> Reset
          </button>
        </div>
        {/* Progress bar */}
        <div style={{ background: '#e6dfd0', height: '6px', borderRadius: '3px', marginTop: '12px', overflow: 'hidden' }}>
          <div style={{
            background: bandData.accent,
            height: '100%',
            width: `${((idx + 1) / allVocab.length) * 100}%`,
            transition: 'width 0.3s'
          }} />
        </div>
      </div>

      {/* Card */}
      <div
        onClick={() => setFlipped(f => !f)}
        className="fadeUp"
        key={idx}
        style={{
          background: flipped ? bandData.accent : '#fff',
          color: flipped ? '#fff' : '#2d2a24',
          border: `2px solid ${bandData.accent}`,
          borderRadius: '24px',
          padding: '48px 32px',
          minHeight: '320px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          cursor: 'pointer',
          textAlign: 'center',
          transition: 'all 0.3s ease',
          marginBottom: '24px',
          position: 'relative'
        }}
      >
        <div className="mono" style={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: flipped ? '#fff' : bandData.accent, marginBottom: '12px', opacity: 0.7 }}>
          {flipped ? 'Definition' : 'Term'} · Tap to flip
        </div>
        <div className="display" style={{
          fontSize: flipped ? '20px' : '36px',
          fontWeight: flipped ? 500 : 700,
          letterSpacing: '-0.01em',
          lineHeight: 1.3,
          maxWidth: '600px'
        }}>
          {flipped ? current.def : current.term}
        </div>
        <div className="mono" style={{ position: 'absolute', bottom: '20px', fontSize: '11px', color: flipped ? '#fff' : '#8a8275', opacity: 0.7 }}>
          from "{current.topic}"
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
        <button onClick={prev} disabled={idx === 0} style={{
          background: idx === 0 ? '#e6dfd0' : '#fff',
          color: idx === 0 ? '#b8a890' : '#2d2a24',
          border: '1px solid #e6dfd0',
          padding: '14px',
          borderRadius: '12px',
          fontSize: '14px',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px',
          cursor: idx === 0 ? 'not-allowed' : 'pointer'
        }}>
          <ChevronLeft size={16} /> Prev
        </button>
        <button onClick={handleKnown} style={{
          background: '#3f8c3f',
          color: '#fff',
          padding: '14px',
          borderRadius: '12px',
          fontSize: '14px',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px'
        }}>
          <Check size={16} /> Got it
        </button>
        <button onClick={next} disabled={isLast} style={{
          background: isLast ? '#e6dfd0' : bandData.accent,
          color: isLast ? '#b8a890' : '#fff',
          padding: '14px',
          borderRadius: '12px',
          fontSize: '14px',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px',
          cursor: isLast ? 'not-allowed' : 'pointer'
        }}>
          Next <ChevronRight size={16} />
        </button>
      </div>

      {isLast && (
        <div className="fadeUp" style={{
          marginTop: '20px',
          background: '#e8f3e8',
          border: '2px solid #3f8c3f',
          borderRadius: '16px',
          padding: '24px',
          textAlign: 'center'
        }}>
          <Trophy size={32} color="#3f8c3f" style={{ marginBottom: '8px' }} />
          <div className="display" style={{ fontSize: '22px', fontWeight: 700, color: '#1a4a1a', marginBottom: '4px' }}>
            Deck complete!
          </div>
          <div style={{ fontSize: '14px', color: '#3f8c3f' }}>
            You marked {knownIds.size} of {allVocab.length} cards as known. Earned {knownIds.size * 2} XP!
          </div>
        </div>
      )}
    </div>
  );
}

// ===================================================================
// QUIZ
// ===================================================================
function QuizView({ band, setView, recordScore }) {
  const bandData = GRADE_BANDS[band];
  const questions = useMemo(() => [...QUIZ_BANK[band]].sort(() => Math.random() - 0.5), [band]);

  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = questions[idx];

  const submit = () => {
    setSubmitted(true);
    if (selected === q.c) setScore(s => s + 1);
  };

  const next = () => {
    if (idx + 1 >= questions.length) {
      setDone(true);
      recordScore(band, score, questions.length);
    } else {
      setIdx(i => i + 1);
      setSelected(null);
      setSubmitted(false);
    }
  };

  const reset = () => {
    setIdx(0);
    setSelected(null);
    setSubmitted(false);
    setScore(0);
    setDone(false);
  };

  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    const message = pct >= 90 ? 'Outstanding! 🌟' : pct >= 75 ? 'Excellent work!' : pct >= 60 ? 'Solid effort!' : 'Keep practicing!';
    return (
      <div style={{ maxWidth: '600px', margin: '0 auto', padding: '64px 24px' }}>
        <div className="fadeUp" style={{ textAlign: 'center', background: '#fff', border: '2px solid ' + bandData.accent, borderRadius: '24px', padding: '48px 32px' }}>
          <Trophy size={64} color={bandData.accent} style={{ marginBottom: '16px' }} />
          <h1 className="display" style={{ fontSize: '40px', fontWeight: 700, margin: '0 0 8px 0', letterSpacing: '-0.02em' }}>
            {message}
          </h1>
          <div className="display" style={{ fontSize: '72px', fontWeight: 900, color: bandData.accent, lineHeight: 1, margin: '24px 0', letterSpacing: '-0.04em' }}>
            {pct}%
          </div>
          <div style={{ fontSize: '17px', color: '#5a5446', marginBottom: '32px' }}>
            You got <strong>{score} of {questions.length}</strong> correct.<br/>
            Earned <strong>{score * 5} XP</strong>!
          </div>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={reset} style={{
              background: bandData.accent,
              color: '#fff',
              padding: '12px 22px',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <RotateCcw size={16} /> Try Again
            </button>
            <button onClick={() => setView('band')} style={{
              background: '#fff',
              color: '#2d2a24',
              border: '1px solid #e6dfd0',
              padding: '12px 22px',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: 600
            }}>
              Back to Topics
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '32px 24px' }}>
      <button onClick={() => setView('band')} style={{ background: 'transparent', color: '#5a5446', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', marginBottom: '20px', padding: '6px 12px', borderRadius: '8px' }}>
        <ArrowLeft size={16} /> Exit quiz
      </button>

      <div style={{ marginBottom: '24px' }}>
        <div className="mono" style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: bandData.accent, marginBottom: '8px' }}>
          {bandData.label} Quiz · Question {idx + 1} of {questions.length}
        </div>
        <div style={{ background: '#e6dfd0', height: '6px', borderRadius: '3px', overflow: 'hidden' }}>
          <div style={{
            background: bandData.accent,
            height: '100%',
            width: `${((idx + 1) / questions.length) * 100}%`,
            transition: 'width 0.4s'
          }} />
        </div>
      </div>

      <div className="fadeUp" key={idx} style={{ background: '#fff', border: '1px solid #e6dfd0', borderRadius: '20px', padding: '32px' }}>
        <h2 className="display" style={{ fontSize: '24px', fontWeight: 700, margin: '0 0 24px 0', letterSpacing: '-0.01em', lineHeight: 1.3 }}>
          {q.q}
        </h2>

        <div style={{ display: 'grid', gap: '10px', marginBottom: '20px' }}>
          {q.a.map((opt, i) => {
            let bg = '#faf7f0';
            let border = '#e6dfd0';
            let color = '#2d2a24';
            if (submitted) {
              if (i === q.c) { bg = '#e8f3e8'; border = '#3f8c3f'; color = '#1a4a1a'; }
              else if (i === selected) { bg = '#fbeae7'; border = '#c0392b'; color = '#7a1d10'; }
            } else if (selected === i) {
              bg = bandData.bg;
              border = bandData.accent;
            }
            return (
              <button
                key={i}
                onClick={() => !submitted && setSelected(i)}
                disabled={submitted}
                style={{
                  background: bg,
                  border: `2px solid ${border}`,
                  color,
                  padding: '16px 18px',
                  borderRadius: '12px',
                  fontSize: '15px',
                  textAlign: 'left',
                  cursor: submitted ? 'default' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontFamily: "'Lora', serif",
                  lineHeight: 1.5
                }}
              >
                <span><strong style={{ marginRight: '10px' }}>{['A','B','C','D'][i]}.</strong> {opt}</span>
                {submitted && i === q.c && <Check size={18} color="#3f8c3f" />}
                {submitted && i === selected && i !== q.c && <X size={18} color="#c0392b" />}
              </button>
            );
          })}
        </div>

        {submitted && (
          <div className="fadeUp" style={{
            padding: '16px',
            background: selected === q.c ? '#e8f3e8' : '#fff8e7',
            border: `1px solid ${selected === q.c ? '#3f8c3f' : '#d4b86a'}`,
            borderRadius: '12px',
            marginBottom: '20px'
          }}>
            <div className="mono" style={{ fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 700, color: selected === q.c ? '#1a4a1a' : '#8b6f1f', marginBottom: '8px' }}>
              {selected === q.c ? '✓ Correct!' : '✕ Not quite'}
            </div>
            <div style={{ fontSize: '14px', lineHeight: 1.6, color: '#3a3a32' }}>
              {q.exp}
            </div>
          </div>
        )}

        {!submitted ? (
          <button onClick={submit} disabled={selected === null} style={{
            width: '100%',
            background: selected === null ? '#d4d0c4' : bandData.accent,
            color: selected === null ? '#9a9a8e' : '#fff',
            padding: '14px',
            borderRadius: '12px',
            fontSize: '15px',
            fontWeight: 600,
            cursor: selected === null ? 'not-allowed' : 'pointer'
          }}>
            Submit Answer
          </button>
        ) : (
          <button onClick={next} style={{
            width: '100%',
            background: '#2d2a24',
            color: '#fff',
            padding: '14px',
            borderRadius: '12px',
            fontSize: '15px',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px'
          }}>
            {idx + 1 >= questions.length ? 'See Results' : 'Next Question'} <ChevronRight size={18} />
          </button>
        )}
      </div>
    </div>
  );
}

// ===================================================================
// AI CHAT TUTOR
// On claude.ai: uses window.claude.complete (free, no API keys)
// Standalone web: uses smart curriculum-matched fallback (also free)
// ===================================================================
function ChatView({ setView }) {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi! I'm your Science Tutor 🔬\n\nI can explain NGSS topics, answer questions about science, and help you study. Try asking about something you're curious about — like photosynthesis, gravity, or the water cycle!" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [hasApi, setHasApi] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    // Check if the in-app Claude completion API is available (only inside claude.ai artifacts)
    if (typeof window !== 'undefined' && window.claude && typeof window.claude.complete === 'function') {
      setHasApi(true);
    }
  }, []);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, loading]);

  // Smart curriculum-matched fallback for standalone deployment
  const buildFallbackReply = (userMsg) => {
    const lower = userMsg.toLowerCase();
    const words = lower.split(/\W+/).filter(w => w.length > 3);

    // Score every topic by how many query words match its content
    const scored = CURRICULUM.map(t => {
      const text = [
        t.title,
        t.bigIdea,
        ...t.keyConcepts,
        ...t.vocab.map(v => v.term + ' ' + v.def),
        t.realWorld,
        t.experiment
      ].join(' ').toLowerCase();
      let score = 0;
      words.forEach(w => {
        if (text.includes(w)) score += 1;
        if (t.title.toLowerCase().includes(w)) score += 3;
        if (t.vocab.some(v => v.term.toLowerCase() === w)) score += 5;
      });
      return { topic: t, score };
    }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);

    // Greetings / general
    if (/^(hi|hello|hey|sup|yo)\b/.test(lower)) {
      return "Hi there! 👋 I'm here to help you with science. What would you like to learn about? You can ask about topics like cells, gravity, weather, energy, ecosystems, or anything else!";
    }
    if (lower.includes('thank')) {
      return "You're welcome! Keep that curiosity going — that's how every great scientist started. What else can I help you with? 🔬";
    }
    if (lower.includes('what can you do') || lower.includes('help me')) {
      return "I can help you understand any NGSS science topic from Kindergarten through 12th grade! Try asking:\n\n• \"What is photosynthesis?\"\n• \"Explain Newton's laws\"\n• \"How do volcanoes work?\"\n• \"What's the difference between weather and climate?\"\n\nOr browse topics from the main page!";
    }

    if (scored.length === 0) {
      return "That's a great question! I couldn't find a direct match in the NGSS curriculum, but try rephrasing or asking about a specific science topic. You can also browse all topics from the home page — there's a lot to explore across Physical, Life, Earth, and Engineering sciences!";
    }

    const best = scored[0].topic;
    const matchedVocab = best.vocab.find(v => words.some(w => v.term.toLowerCase().includes(w) || w.includes(v.term.toLowerCase())));

    let reply = `Great question! Let me explain.\n\n**${best.title}** (Grade ${best.grade})\n\n${best.bigIdea}\n\n`;

    if (matchedVocab) {
      reply += `Key term — **${matchedVocab.term}**: ${matchedVocab.def}\n\n`;
    }

    reply += `🔑 Key concept: ${best.keyConcepts[0]}\n\n`;
    reply += `🌍 Real-world: ${best.realWorld}\n\n`;
    reply += `🧪 Try this: ${best.experiment}`;

    if (scored.length > 1) {
      reply += `\n\nRelated topics you might like: ${scored.slice(1, 3).map(s => s.topic.title).join(', ')}`;
    }

    return reply;
  };

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput('');
    const newMessages = [...messages, { role: 'user', content: userMsg }];
    setMessages(newMessages);
    setLoading(true);

    if (hasApi) {
      try {
        const conversationContext = newMessages.slice(-6).map(m => `${m.role === 'user' ? 'Student' : 'Tutor'}: ${m.content}`).join('\n\n');
        const prompt = `You are a friendly, encouraging K-12 science tutor helping a student understand NGSS (Next Generation Science Standards) science concepts. Adapt your explanations to be age-appropriate. Use simple language for younger grades, more detail for older. Use analogies, examples, and ask occasional follow-up questions. Keep responses focused and conversational (2-4 short paragraphs max). Use emojis sparingly to add warmth.

Conversation so far:
${conversationContext}

Respond as the Tutor now:`;
        const response = await window.claude.complete(prompt);
        setMessages([...newMessages, { role: 'assistant', content: response.trim() }]);
      } catch (err) {
        // If API call fails, fall back to curriculum matching
        const reply = buildFallbackReply(userMsg);
        setMessages([...newMessages, { role: 'assistant', content: reply }]);
      }
      setLoading(false);
    } else {
      // Standalone deployment — use curriculum-matched fallback
      const reply = buildFallbackReply(userMsg);
      setTimeout(() => {
        setMessages([...newMessages, { role: 'assistant', content: reply }]);
        setLoading(false);
      }, 500 + Math.random() * 400); // Brief delay feels more natural
    }
  };

  const quickQuestions = [
    "Explain photosynthesis simply",
    "What are Newton's laws?",
    "How do earthquakes happen?",
    "What's the difference between weather and climate?"
  ];

  return (
    <div style={{ maxWidth: '780px', margin: '0 auto', padding: '32px 24px', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <button onClick={() => setView('home')} style={{ background: 'transparent', color: '#5a5446', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', marginBottom: '20px', padding: '6px 12px', borderRadius: '8px', alignSelf: 'flex-start' }}>
        <ArrowLeft size={16} /> Back
      </button>

      <div style={{ marginBottom: '20px' }}>
        <div className="mono" style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#7e3aa3', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Brain size={14} /> AI Science Tutor
        </div>
        <h1 className="display" style={{ fontSize: '36px', fontWeight: 700, margin: '0 0 8px 0', letterSpacing: '-0.02em' }}>
          Ask me anything
        </h1>
        <p style={{ fontSize: '14px', color: '#8a8275', margin: 0 }}>
          {hasApi ? 'Free AI tutor — explains concepts at your level' : 'Offline mode — quick answers from the curriculum'}
        </p>
      </div>

      {/* Messages */}
      <div ref={scrollRef} style={{
        flex: 1,
        background: '#fff',
        border: '1px solid #e6dfd0',
        borderRadius: '20px',
        padding: '20px',
        marginBottom: '16px',
        minHeight: '400px',
        maxHeight: '550px',
        overflowY: 'auto'
      }}>
        {messages.map((m, i) => (
          <div key={i} className="fadeUp" style={{
            marginBottom: '14px',
            display: 'flex',
            justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start'
          }}>
            <div style={{
              maxWidth: '85%',
              background: m.role === 'user' ? '#2d2a24' : '#faf7f0',
              color: m.role === 'user' ? '#f7f4ee' : '#2d2a24',
              padding: '14px 18px',
              borderRadius: m.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
              fontSize: '15px',
              lineHeight: 1.55,
              whiteSpace: 'pre-wrap',
              border: m.role === 'assistant' ? '1px solid #e6dfd0' : 'none'
            }}>
              {m.role === 'assistant' && (
                <div className="mono" style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#7e3aa3', marginBottom: '8px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Sparkles size={11} /> Tutor
                </div>
              )}
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <div style={{
              background: '#faf7f0',
              border: '1px solid #e6dfd0',
              padding: '14px 18px',
              borderRadius: '16px 16px 16px 4px',
              fontSize: '14px',
              color: '#8a8275',
              display: 'flex',
              gap: '6px'
            }}>
              <span style={{ animation: 'pulse 1.4s ease-in-out infinite' }}>●</span>
              <span style={{ animation: 'pulse 1.4s ease-in-out 0.2s infinite' }}>●</span>
              <span style={{ animation: 'pulse 1.4s ease-in-out 0.4s infinite' }}>●</span>
            </div>
          </div>
        )}
      </div>

      {/* Quick suggestions */}
      {messages.length === 1 && (
        <div style={{ marginBottom: '12px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {quickQuestions.map(q => (
            <button key={q} onClick={() => setInput(q)} style={{
              background: '#fff',
              border: '1px solid #e6dfd0',
              color: '#5a5446',
              padding: '8px 12px',
              borderRadius: '100px',
              fontSize: '12px',
              fontWeight: 500
            }}>
              {q}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div style={{ display: 'flex', gap: '8px' }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
          placeholder="Ask a science question..."
          disabled={loading}
          style={{
            flex: 1,
            padding: '14px 18px',
            border: '1px solid #e6dfd0',
            borderRadius: '14px',
            fontSize: '15px',
            outline: 'none',
            background: '#fff',
            fontFamily: "'Lora', serif"
          }}
        />
        <button onClick={send} disabled={!input.trim() || loading} style={{
          background: !input.trim() || loading ? '#d4d0c4' : '#7e3aa3',
          color: '#fff',
          padding: '14px 18px',
          borderRadius: '14px',
          cursor: !input.trim() || loading ? 'not-allowed' : 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '14px',
          fontWeight: 600
        }}>
          <Send size={16} />
        </button>
      </div>

      {!hasApi && (
        <div style={{ marginTop: '12px', fontSize: '12px', color: '#8a8275', textAlign: 'center' }}>
          Powered by the built-in NGSS curriculum — completely free, no accounts needed.
        </div>
      )}
    </div>
  );
}

// ===================================================================
// PROGRESS VIEW
// ===================================================================
function ProgressView({ progress, setView }) {
  const totalTopics = CURRICULUM.length;
  const studiedCount = progress.studied.length;
  const pctComplete = Math.round((studiedCount / totalTopics) * 100);

  const byBand = {
    elementary: CURRICULUM.filter(t => t.band === 'elementary' && progress.studied.includes(t.id)).length,
    middle: CURRICULUM.filter(t => t.band === 'middle' && progress.studied.includes(t.id)).length,
    high: CURRICULUM.filter(t => t.band === 'high' && progress.studied.includes(t.id)).length
  };
  const totalByBand = {
    elementary: CURRICULUM.filter(t => t.band === 'elementary').length,
    middle: CURRICULUM.filter(t => t.band === 'middle').length,
    high: CURRICULUM.filter(t => t.band === 'high').length
  };

  const badges = [
    { id: 'first', name: 'First Steps', desc: 'Studied 1 topic', unlocked: studiedCount >= 1, icon: '🌱' },
    { id: 'curious', name: 'Curious Mind', desc: 'Studied 5 topics', unlocked: studiedCount >= 5, icon: '🔬' },
    { id: 'scientist', name: 'Junior Scientist', desc: 'Studied 10 topics', unlocked: studiedCount >= 10, icon: '🧪' },
    { id: 'expert', name: 'Science Expert', desc: 'Studied 20 topics', unlocked: studiedCount >= 20, icon: '🎓' },
    { id: 'streak3', name: '3-Day Streak', desc: 'Study 3 days in a row', unlocked: progress.streak >= 3, icon: '🔥' },
    { id: 'streak7', name: 'Week Warrior', desc: 'Study 7 days in a row', unlocked: progress.streak >= 7, icon: '⚡' },
    { id: 'xp100', name: 'XP Collector', desc: 'Earn 100 XP', unlocked: progress.xp >= 100, icon: '✨' },
    { id: 'xp500', name: 'XP Master', desc: 'Earn 500 XP', unlocked: progress.xp >= 500, icon: '🏆' }
  ];

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 24px' }}>
      <button onClick={() => setView('home')} style={{ background: 'transparent', color: '#5a5446', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', marginBottom: '20px', padding: '6px 12px', borderRadius: '8px' }}>
        <ArrowLeft size={16} /> Back
      </button>

      <div style={{ marginBottom: '32px' }}>
        <div className="mono" style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3f6791', marginBottom: '8px' }}>
          Your Journey
        </div>
        <h1 className="display" style={{ fontSize: '48px', fontWeight: 700, margin: '0 0 8px 0', letterSpacing: '-0.02em' }}>
          Progress
        </h1>
      </div>

      {/* Overview */}
      <div style={{
        background: '#fff',
        border: '1px solid #e6dfd0',
        borderRadius: '20px',
        padding: '32px',
        marginBottom: '24px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
          <h2 className="display" style={{ fontSize: '20px', fontWeight: 700, margin: 0, letterSpacing: '-0.01em' }}>
            Overall Completion
          </h2>
          <div className="display" style={{ fontSize: '32px', fontWeight: 900, color: '#3f6791' }}>
            {pctComplete}%
          </div>
        </div>
        <div style={{ background: '#e6dfd0', height: '12px', borderRadius: '6px', overflow: 'hidden', marginBottom: '8px' }}>
          <div style={{
            background: 'linear-gradient(90deg, #3f6791, #6a8caf)',
            height: '100%',
            width: `${pctComplete}%`,
            transition: 'width 0.6s'
          }} />
        </div>
        <div style={{ fontSize: '14px', color: '#8a8275' }}>
          {studiedCount} of {totalTopics} topics studied
        </div>
      </div>

      {/* Per-band progress */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        {Object.entries(GRADE_BANDS).map(([k, b]) => {
          const pct = totalByBand[k] > 0 ? Math.round((byBand[k] / totalByBand[k]) * 100) : 0;
          return (
            <div key={k} style={{
              background: b.bg,
              border: `1px solid ${b.color}`,
              borderRadius: '14px',
              padding: '18px'
            }}>
              <div className="mono" style={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: b.accent, marginBottom: '8px' }}>
                {b.label}
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '8px' }}>
                <div className="display" style={{ fontSize: '32px', fontWeight: 700, color: b.accent }}>
                  {pct}%
                </div>
                <div style={{ fontSize: '13px', color: '#5a5446' }}>
                  ({byBand[k]}/{totalByBand[k]})
                </div>
              </div>
              <div style={{ background: '#fff', height: '6px', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ background: b.accent, height: '100%', width: `${pct}%`, transition: 'width 0.6s' }} />
              </div>
              {progress.quizScores[k] !== undefined && (
                <div style={{ marginTop: '10px', fontSize: '12px', color: '#5a5446' }}>
                  Best quiz: <strong>{progress.quizScores[k]}%</strong>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Badges */}
      <h2 className="display" style={{ fontSize: '24px', fontWeight: 700, margin: '0 0 16px 0', letterSpacing: '-0.01em' }}>
        Achievements ({badges.filter(b => b.unlocked).length}/{badges.length})
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '12px' }}>
        {badges.map(b => (
          <div key={b.id} style={{
            background: b.unlocked ? '#fff' : '#f0ebe0',
            border: `1px solid ${b.unlocked ? '#3f8c3f' : '#d4d0c4'}`,
            borderRadius: '14px',
            padding: '16px',
            textAlign: 'center',
            opacity: b.unlocked ? 1 : 0.5
          }}>
            <div style={{ fontSize: '36px', marginBottom: '6px' }}>{b.icon}</div>
            <div className="display" style={{ fontSize: '14px', fontWeight: 700, marginBottom: '2px', color: '#2d2a24' }}>
              {b.name}
            </div>
            <div style={{ fontSize: '11px', color: '#8a8275' }}>
              {b.desc}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
