
import { BirdSpecies, CategoryL1, Product, BlogPost } from '../types';

// --- Image Generators ---
const genImage = (prompt: string) => `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=800&height=800&nologo=true`;
const genHero = (prompt: string) => `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1920&height=1080&nologo=true&seed=42`;

// --- Species Taxonomy ---
export const birdSpecies: BirdSpecies[] = [
  // Large
  { 
    id: 'macaw', 
    name: 'Macaw', 
    size: 'Large', 
    image: genImage('Majestic Scarlet Macaw close up portrait, sharp focus on eye, blurred rainforest background, national geographic style'),
    scientificName: 'Ara macao',
    lifespan: '50-80 years',
    personality: 'The gentle giants of the parrot world. Macaws are known for their playful, active, and affectionate nature. They require extensive social interaction and heavy-duty toys to exercise their powerful beaks.',
    habits: 'In the wild, Macaws flock in large groups and fly long distances daily. At home, they need spacious aviaries and constant enrichment to prevent boredom.',
    dietInfo: 'Requires a higher fat diet than other parrots. Include macadamia nuts, walnuts, and specific pellets designed for Macaws alongside fresh veggies.',
    noiseLevel: 'Very High',
    trainability: 'Moderate',
    gallery: [
       genImage('Scarlet Macaw flying in rainforest, photorealistic'),
       genImage('Blue and Gold Macaw eating a nut, close up'),
       genImage('Hyacinth Macaw playing with wood toy'),
       genImage('Group of Macaws perched on a clay lick')
    ]
  },
  { 
    id: 'cockatoo', 
    name: 'Cockatoo', 
    size: 'Large', 
    image: genImage('Umbrella Cockatoo raising crest, pure white feathers, studio lighting, high detail'),
    scientificName: 'Cacatua alba',
    lifespan: '40-70 years',
    personality: 'Often called "velcro birds," Cockatoos form incredibly deep bonds with their owners. They are emotional, cuddly, and require significant attention.',
    habits: 'Cockatoos are mechanically inclined and love to dismantle things. Puzzle toys and foraging activities are crucial to keep their busy minds occupied.',
    dietInfo: 'Prone to obesity. Limit sunflower seeds and fatty nuts. Focus on a high-quality pellet and vegetable diet.',
    noiseLevel: 'Very High',
    trainability: 'Expert',
    gallery: [
        genImage('Moluccan Cockatoo displaying crest'),
        genImage('Rose Breasted Cockatoo on ground'),
        genImage('Sulphur-crested Cockatoo hanging upside down'),
        genImage('Cockatoo cuddling with owner')
    ]
  },
  { 
    id: 'african-grey', 
    name: 'African Grey', 
    size: 'Large', 
    image: genImage('African Grey Parrot intellectual look, detailed grey feathers, photorealistic'),
    scientificName: 'Psittacus erithacus',
    lifespan: '40-60 years',
    personality: 'The intellectuals of the avian world. Greys are observant, cautious, and incredibly distinct in their speech capabilities.',
    habits: 'They prefer mental stimulation over physical rough-housing. Foraging wheels, complex puzzles, and learning tricks are their favorite pastimes.',
    dietInfo: 'High calcium requirement. Ensure diet is rich in calcium or provide supplements as recommended by a vet.',
    noiseLevel: 'Medium',
    trainability: 'Expert',
    gallery: [
        genImage('African Grey Parrot speaking'),
        genImage('African Grey playing with foraging toy'),
        genImage('Congo African Grey close up eye'),
        genImage('African Grey flock in wild')
    ]
  },
  { 
    id: 'amazon', 
    name: 'Amazon', 
    size: 'Large', 
    image: genImage('Yellow-naped Amazon parrot vivid green, natural sunlight'),
    scientificName: 'Amazona',
    lifespan: '40-70 years',
    personality: 'The life of the party! Amazon parrots are outgoing, boisterous, and often excellent singers. They can be prone to "overload" and hormonal aggression.',
    habits: 'They love to show off and be the center of attention. Regular showers and social interaction are a must.',
    dietInfo: 'Very prone to obesity and Vitamin A deficiency. Diet must be strictly controlled with minimal seeds and plenty of Beta-carotene rich veggies.',
    noiseLevel: 'High',
    trainability: 'Moderate',
    gallery: [
        genImage('Blue-fronted Amazon eating'),
        genImage('Yellow-naped Amazon singing'),
        genImage('Amazon parrot flying')
    ]
  },
  // Medium
  { 
    id: 'eclectus', 
    name: 'Eclectus', 
    size: 'Medium', 
    image: genImage('Male Eclectus Parrot vibrant emerald green feathers, macro photography'),
    scientificName: 'Eclectus roratus',
    lifespan: '30-50 years',
    personality: 'Serene and observant. They are sexually dimorphic (males green, females red/blue) and generally less touchy-feely than Cockatoos but deeply intelligent.',
    habits: 'They prefer a calm environment. Too much chaos can lead to stress behaviors like toe-tapping.',
    dietInfo: 'Unique digestive tract requires a diet of 80% soft foods (fruits/veggies) and minimal pellets/seeds. Avoid fortified foods as they can cause vitamin toxicity.',
    noiseLevel: 'Low',
    trainability: 'Moderate',
    gallery: [
        genImage('Female Eclectus red and blue feathers'),
        genImage('Male Eclectus green feathers'),
        genImage('Eclectus pair perched together')
    ]
  },
  { 
    id: 'conure', 
    name: 'Conure', 
    size: 'Medium', 
    image: genImage('Sun Conure sitting on a branch, sunset lighting, vibrant orange and yellow'),
    scientificName: 'Aratinga solstitialis',
    lifespan: '20-30 years',
    personality: 'Big personality in a small package. Conures are cuddly, playful, and often loud. They love being part of the family action.',
    habits: 'They love to hang upside down, bathe in water bowls, and burrow into snuggly places (beware of suffocation hazards).',
    dietInfo: 'High energy birds that need a balanced mix of pellets, grains, and fresh produce.',
    noiseLevel: 'High',
    trainability: 'Moderate',
    gallery: [
        genImage('Green Cheek Conure bathing'),
        genImage('Sun Conure flying'),
        genImage('Nanday Conure playing')
    ]
  },
  { 
      id: 'caique', 
      name: 'Caique', 
      size: 'Medium', 
      image: genImage('Playful Black headed Caique jumping, action shot, sharp focus'),
      scientificName: 'Pionites',
      lifespan: '20-40 years',
      personality: 'The clowns of the bird world. Caiques prefer hopping and rolling over flying. They are incredibly high energy and playful.',
      habits: 'They need a "playground" more than a perch. Provide foot toys and flat surfaces for them to wrestle on.',
      dietInfo: 'High metabolism requires a calorie-rich diet including fruits, veggies, and high-quality pellets.',
      noiseLevel: 'Medium', 
      trainability: 'Moderate',
      gallery: [
          genImage('White-bellied Caique surfing on towel'),
          genImage('Black-headed Caique hopping'),
          genImage('Caique wrestling with toy')
      ]
  },
  { 
      id: 'senegal', 
      name: 'Senegal', 
      size: 'Medium', 
      image: genImage('Senegal Parrot staring curiously, depth of field'), 
      scientificName: 'Poicephalus senegalus',
      lifespan: '20-30 years',
      personality: 'Quiet, calm, and loyal. Senegals often bond intensely to one person and can be jealous. They are great apartment birds.',
      habits: 'They enjoy chewing wood and are generally less destructive than other species.',
      dietInfo: 'Standard parrot diet with a focus on fresh vegetables to prevent Vitamin A deficiency.',
      noiseLevel: 'Low', 
      trainability: 'Moderate',
      gallery: [
          genImage('Senegal parrot eating peanut'),
          genImage('Senegal parrot fluffing feathers'),
          genImage('Senegal parrot looking at camera')
      ]
  },
  // Small
  { 
    id: 'cockatiel', 
    name: 'Cockatiel', 
    size: 'Small', 
    image: genImage('Grey Cockatiel with bright orange cheeks, soft morning light, cozy atmosphere'),
    scientificName: 'Nymphicus hollandicus',
    lifespan: '15-25 years',
    personality: 'Gentle, affectionate, and great whistlers (especially males). They are dusty birds, so air purifiers are recommended.',
    habits: 'They forage on the ground in the wild, so provide a wide cage bottom or foraging trays.',
    dietInfo: 'Can tolerate up to 50% high quality seed mix, but pellets and veggies should still form the base.',
    noiseLevel: 'Medium',
    trainability: 'Easy',
    gallery: [
        genImage('Cockatiel whistling'),
        genImage('Lutino Cockatiel'),
        genImage('Cockatiel eating millet')
    ]
  },
  { 
      id: 'budgie', 
      name: 'Budgie', 
      size: 'Small', 
      image: genImage('Blue Budgerigar close up, detailed feather texture, 8k'),
      scientificName: 'Melopsittacus undulatus',
      lifespan: '5-15 years',
      personality: 'Chatterboxes! Budgies are active, social, and can be excellent talkers. They are often underestimated due to their size.',
      habits: 'They fly miles in the wild. A flight cage is essential for their health.',
      dietInfo: 'Seed-only diets shorten their life. Convert to fine pellets and chop (finely minced veggies).',
      noiseLevel: 'Medium', 
      trainability: 'Easy',
      gallery: [
          genImage('Green Budgie flock'),
          genImage('English Budgie portrait'),
          genImage('Budgie playing with bell')
      ]
  },
  { 
      id: 'lovebird', 
      name: 'Lovebird', 
      size: 'Small', 
      image: genImage('Pair of Rosy-faced Lovebirds preening each other, romantic soft lighting'),
      scientificName: 'Agapornis',
      lifespan: '10-20 years',
      personality: 'Feisty and bold. Lovebirds think they are macaws. They can be territorial but are very affectionate with their chosen mate (human or bird).',
      habits: 'They love to shred paper to make nesting strips. Provide plenty of shreddable toys.',
      dietInfo: 'Standard small bird diet. Avoid high-fat seeds if they are not flighted.',
      noiseLevel: 'Medium', 
      trainability: 'Moderate',
      gallery: [
          genImage('Fischer Lovebird colorful'),
          genImage('Peach-faced Lovebird shredding paper'),
          genImage('Masked Lovebird')
      ]
  },
  { 
      id: 'parrotlet', 
      name: 'Parrotlet', 
      size: 'Small', 
      image: genImage('Pacific Parrotlet vivid blue mutation, macro shot, tiny bird'),
      scientificName: 'Forpus',
      lifespan: '15-20 years',
      personality: 'A big bird in a tiny body. Parrotlets are fearless, spunky, and can be nippy if not handled regularly. They are not noisy.',
      habits: 'They are cavity nesters and enjoy cozy huts (monitor for hormonal aggression).',
      dietInfo: 'High metabolism. They need food available constantly. Include pellets, seeds, and fresh food.',
      noiseLevel: 'Low', 
      trainability: 'Moderate',
      gallery: [
          genImage('Green Parrotlet female'),
          genImage('Blue Parrotlet male'),
          genImage('Parrotlet eating strawberry')
      ]
  },
];

// --- Product Taxonomy ---
export const categories: CategoryL1[] = [
  {
    id: 'food',
    name: 'Parrot Food',
    slug: 'parrot-food',
    image: genImage('Organic parrot pellets and fresh vegetables arranged aesthetically in a ceramic bowl, bright kitchen lighting'),
    subcategories: [
      { id: 'pellets', name: 'Parrot Pellets', slug: 'pellets', seoTag: 'Organic & Vet-Recommended', subcategories: [] },
      { id: 'seeds', name: 'Parrot Seed Mixes', slug: 'seed-mixes', subcategories: [{ id: 'no-sunflower', name: 'No-Sunflower', slug: 'no-sunflower' }, { id: 'standard-mix', name: 'Standard Mix', slug: 'standard-mix' }, { id: 'sprouting-mix', name: 'Sprouting Mix', slug: 'sprouting-mix' }] },
      { id: 'treats', name: 'Parrot Treats', slug: 'treats', subcategories: [{ id: 'training-treats', name: 'Training Treats', slug: 'training-treats' }, { id: 'fruit-nut', name: 'Fruit & Nut', slug: 'fruit-nut' }] },
      { id: 'diets', name: 'Specialized Diets', slug: 'specialized-diets', subcategories: [{ id: 'hand-rearing', name: 'Hand-Rearing Formula', slug: 'hand-rearing' }, { id: 'cooked-mash', name: 'Cooked Mash', slug: 'cooked-mash' }] }
    ]
  },
  {
    id: 'toys',
    name: 'Parrot Toys',
    slug: 'parrot-toys',
    image: genImage('Variety of colorful natural wood and rope parrot toys hanging against a clean background'),
    subcategories: [
      { id: 'foraging', name: 'Foraging Toys', slug: 'foraging-toys', seoTag: 'Puzzle Feeders', subcategories: [] },
      { id: 'chew', name: 'Chew Toys', slug: 'chew-toys', subcategories: [{ id: 'wood', name: 'Wood', slug: 'wood' }, { id: 'acrylic-metal', name: 'Acrylic/Metal', slug: 'acrylic-metal' }] },
      { id: 'shreddable', name: 'Shreddable Toys', slug: 'shreddable-toys', subcategories: [{ id: 'paper-cardboard', name: 'Paper/Cardboard', slug: 'paper-cardboard' }, { id: 'seagrass', name: 'Seagrass', slug: 'seagrass' }] },
      { id: 'diy', name: 'DIY Toy Parts', slug: 'diy-parts', seoTag: 'Make Your Own Toys', subcategories: [{ id: 'wood-blocks', name: 'Wood Blocks', slug: 'wood-blocks' }, { id: 'rope', name: 'Rope', slug: 'rope' }] }
    ]
  },
  {
    id: 'cages',
    name: 'Cages & Housing',
    slug: 'cages-housing',
    image: genImage('Modern stainless steel parrot cage interior with perches, wide angle, bright room'),
    subcategories: [
      { id: 'large-cages', name: 'Large Cages', slug: 'large-cages', subcategories: [] },
      { id: 'medium-cages', name: 'Medium Cages', slug: 'medium-cages', subcategories: [] },
      { id: 'small-cages', name: 'Small Cages', slug: 'small-cages', subcategories: [] },
      { id: 'travel-cages', name: 'Travel Cages', slug: 'travel-cages', subcategories: [] },
      { id: 'aviaries', name: 'Aviaries', slug: 'aviaries', subcategories: [] },
      { id: 'accessories', name: 'Cage Accessories', slug: 'cage-accessories', subcategories: [{ id: 'covers', name: 'Covers', slug: 'covers' }, { id: 'feeders', name: 'Feeders', slug: 'feeders' }, { id: 'liners', name: 'Liners', slug: 'liners' }] }
    ]
  },
  {
    id: 'perches',
    name: 'Perches & Stands',
    slug: 'perches-stands',
    image: genImage('Java wood multi-branch parrot stand, natural texture, studio shot'),
    subcategories: [
      { id: 'natural-wood', name: 'Natural Wood', slug: 'natural-wood', subcategories: [] },
      { id: 'rope-perch', name: 'Rope Perches', slug: 'rope-perch', subcategories: [] },
      { id: 'grooming', name: 'Grooming Perches', slug: 'grooming', subcategories: [] },
      { id: 'shower', name: 'Shower Perches', slug: 'shower', subcategories: [] },
    ]
  },
  {
    id: 'health',
    name: 'Health & Wellness',
    slug: 'health-wellness',
    image: genImage('Parrot supplements and grooming tools flat lay, clean white background'),
    subcategories: [
      { id: 'vitamins', name: 'Vitamins (Calcium)', slug: 'vitamins', subcategories: [] },
      { id: 'cleaning', name: 'Cleaning', slug: 'cleaning', subcategories: [] },
      { id: 'first-aid', name: 'First Aid', slug: 'first-aid', subcategories: [] },
      { id: 'plucking', name: 'Plucking Solutions', slug: 'plucking', subcategories: [] },
    ]
  }
];

// --- Mock Products ---
export const products: Product[] = [
  {
    id: 'p1',
    name: 'Organic High-Potency Pellets',
    price: 24.99,
    rating: 4.8,
    reviews: 128,
    image: genImage('Premium organic parrot pellets packaging mockup, natural colors'),
    categoryL1Id: 'food',
    categoryL2Id: 'pellets',
    recommendedFor: ['african-grey', 'macaw', 'amazon', 'conure'],
    tags: ['Organic', 'Vet-Recommended'],
    description: 'A complete, balanced formula for birds that require higher energy.',
    details: 'Our High-Potency Pellets are certified organic and formulated by top avian veterinarians. They contain no artificial colors, preservatives, or sweeteners. Ideal for molting birds, weaning chicks, or species with higher fat requirements like Macaws and Greys.',
    ingredients: 'Ground Yellow Corn, Ground Soybeans, Peanut Kernel, Sunflower Kernel, Flaxseed, Spirulina.',
    stock: true
  },
  {
    id: 'p2',
    name: 'Mega Puzzle Foraging Wheel',
    price: 39.99,
    rating: 4.9,
    reviews: 85,
    image: genImage('Clear acrylic foraging wheel toy for parrots filled with treats'),
    categoryL1Id: 'toys',
    categoryL2Id: 'foraging',
    recommendedFor: ['african-grey', 'macaw', 'cockatoo'],
    tags: ['Interactive', 'Durable'],
    description: 'Challenge your bird\'s intellect with this rotatable foraging wheel.',
    details: 'Parrots in the wild spend 70% of their day foraging. This heavy-duty polycarbonate wheel forces them to think to retrieve their reward. It features 5 separate chambers that can be filled with nuts, pellets, or wooden blocks.',
    ingredients: 'Polycarbonate plastic, Stainless steel hardware.',
    stock: true
  },
  {
    id: 'p3',
    name: 'Java Wood Tree Stand',
    price: 189.99,
    rating: 4.7,
    reviews: 42,
    image: genImage('Large Java wood floor stand for parrots, intricate branches'),
    categoryL1Id: 'perches',
    categoryL2Id: 'natural-wood',
    recommendedFor: ['african-grey', 'macaw', 'amazon'],
    tags: ['Natural', 'Sustainable'],
    description: 'A slice of the rainforest in your living room.',
    details: 'Harvested from non-productive coffee trees, Java wood is incredibly hard and durable. Each stand is unique, providing variable diameter gripping surfaces that promote foot health. Includes two feeding bowls and toy hooks.',
    ingredients: '100% Natural Coffee Wood, Kamper Wood Base.',
    stock: true
  },
  {
    id: 'p4',
    name: 'Heavy Duty Macaw Cage',
    price: 499.99,
    rating: 4.9,
    reviews: 15,
    image: genImage('Large black powder coated bird cage, front view'),
    categoryL1Id: 'cages',
    categoryL2Id: 'large-cages',
    recommendedFor: ['macaw', 'cockatoo'],
    tags: ['Spacious', 'Secure'],
    description: 'The ultimate fortress for large parrots.',
    details: 'Designed for the strongest beaks. Features bird-proof locks, 5mm bar thickness, and a playtop design. The powder coating is tested zinc and lead-free. Includes seed skirt and industrial casters.',
    ingredients: 'Wrought Iron, Non-toxic Powder Coat.',
    stock: true
  },
  {
    id: 'p5',
    name: 'Liquid Calcium Supplement',
    price: 14.99,
    rating: 4.6,
    reviews: 203,
    image: genImage('Amber glass bottle with dropper for bird calcium supplement'),
    categoryL1Id: 'health',
    categoryL2Id: 'vitamins',
    recommendedFor: ['african-grey', 'eclectus'],
    tags: ['Essential', 'Health'],
    description: 'Essential support for bone health and feather formation.',
    details: 'Magnesium and Vitamin D3 enriched liquid calcium. Absorbs rapidly into the bloodstream. Crucial for African Greys who are prone to hypocalcemia. Simply add to drinking water.',
    ingredients: 'Calcium Gluconate, Magnesium, Vitamin D3.',
    stock: true
  },
  {
    id: 'p6',
    name: 'Natural Pine Block Toy',
    price: 12.99,
    rating: 4.5,
    reviews: 67,
    image: genImage('Stack of natural pine wood blocks on a sisal rope bird toy'),
    categoryL1Id: 'toys',
    categoryL2Id: 'chew',
    categoryL3Id: 'wood',
    recommendedFor: ['macaw', 'amazon'],
    tags: ['Chewable', 'Natural'],
    description: 'Satisfy their natural urge to chew and destroy.',
    details: 'Untreated, kiln-dried pine blocks strung on natural sisal rope. No dyes or glues. Perfect for medium to large birds who love to turn wood into toothpicks.',
    ingredients: 'Pine Wood, Sisal Rope.',
    stock: true
  },
   {
    id: 'p7',
    name: 'Hand-Rearing Formula',
    price: 29.99,
    rating: 4.9,
    reviews: 300,
    image: genImage('Tub of hand rearing formula for baby birds, spoon next to it'),
    categoryL1Id: 'food',
    categoryL2Id: 'diets',
    categoryL3Id: 'hand-rearing',
    recommendedFor: ['macaw', 'cockatoo', 'african-grey', 'cockatiel'],
    tags: ['Baby Bird', 'Growth'],
    description: 'Precision nutrition for neonate chicks.',
    details: 'Contains probiotics and digestive enzymes to ensure healthy crop emptying. High fat and protein content mimics crop milk.',
    ingredients: 'Vegetable Oil, Corn Protein, Amino Acids.',
    stock: false
  },
  {
    id: 'p8',
    name: 'Travel Backpack Carrier',
    price: 89.99,
    rating: 4.7,
    reviews: 112,
    image: genImage('Ventilated bird travel backpack with bubble window, grey fabric'),
    categoryL1Id: 'cages',
    categoryL2Id: 'travel-cages',
    recommendedFor: ['conure', 'cockatiel', 'caique'],
    tags: ['Portable', 'Safe'],
    description: 'Take your flock on an adventure safely.',
    details: 'Features a stainless steel mesh for breathability and a clear bubble for viewing. Includes a removable perch and a cleanable tray.',
    ingredients: 'Oxford Fabric, Acrylic, Stainless Steel Mesh.',
    stock: true
  }
];

export const heroImage = genHero('Cinematic ultra-realistic photography of a magnificent Blue-and-gold Macaw perched on a natural branch in a sunlit rainforest, extreme detail on feathers, soft bokeh background, 8k resolution, photorealistic, natural lighting, no text, no artifacts');

export const promoBanner = {
    title: "The Organic Difference",
    subtitle: "Why switching to cold-pressed, organic pellets adds years to their life.",
    image: genImage("Close up of organic brown bird pellets texture, natural lighting, high quality"),
};

// --- Blog Posts ---
export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: "Understanding Body Language",
    excerpt: "What does it mean when your parrot pins their eyes? A deep dive into communication.",
    content: `
      <p class="mb-4">Parrots are master communicators, but they don't just use their voices. Their bodies speak volumes if you know what to look for.</p>
      <h3 class="text-xl font-bold mb-2">Eye Pinning</h3>
      <p class="mb-4">When a parrot's pupils expand and contract rapidly, it's called "pinning" or "flashing." This indicates high excitement. It could mean they are very happy to see you, or they are about to bite. Context is key! Look at their feathers.</p>
      <h3 class="text-xl font-bold mb-2">The Crest (Cockatoos/Cockatiels)</h3>
      <p class="mb-4">A raised crest usually indicates curiosity or excitement. A flat crest can mean anger or fear. A crest that is just the tip raised often means they are relaxed.</p>
      <p>Understanding these subtle signs can prevent bites and build a stronger bond with your feathered friend.</p>
    `,
    image: genImage("Close up of Parrot eye pinning, detailed feathers, realistic style"),
    date: "Oct 12, 2023",
    author: "Dr. Sarah Feathers, Avian Vet",
    category: "Behavior"
  },
  {
    id: '2',
    title: "The Art of Chop",
    excerpt: "How to prepare a week's worth of fresh veggies that your picky eater will actually love.",
    content: `
      <p class="mb-4">"Chop" is a staple in the modern parrot diet. It's a finely chopped mix of raw vegetables, grains, and legumes.</p>
      <h3 class="text-xl font-bold mb-2">Why Chop?</h3>
      <p class="mb-4">Many parrots will pick out the "good stuff" (fruit/nuts) and leave the healthy greens. By chopping everything finely, the flavors meld, and they can't easily pick around the nutritious parts.</p>
      <h3 class="text-xl font-bold mb-2">The Base Recipe</h3>
      <ul class="list-disc pl-5 mb-4 space-y-2">
        <li>Leafy Greens (Kale, Chard)</li>
        <li>Orange Veggies (Carrots, Sweet Potato, Pumpkin)</li>
        <li>Peppers (Jalapeños, Bell Peppers - birds love spice!)</li>
        <li>Cooked Quinoa or Wild Rice</li>
      </ul>
      <p>Make a big batch, freeze it in daily portions, and thaw as needed!</p>
    `,
    image: genImage("Freshly chopped vegetables kale carrots peppers in a bowl for birds, food photography style"),
    date: "Sep 28, 2023",
    author: "Chef Polly",
    category: "Nutrition"
  },
  {
    id: '3',
    title: "Hormonal Behavior 101",
    excerpt: "Managing seasonal changes and reducing aggression in companion parrots.",
    content: `
      <p class="mb-4">Spring is in the air, and suddenly your sweet bird is screaming and biting. Welcome to hormone season.</p>
      <h3 class="text-xl font-bold mb-2">Triggers</h3>
      <p class="mb-4">Longer daylight hours, warm mushy foods, and access to "nesty" spots (dark corners, boxes) all trigger reproductive hormones.</p>
      <h3 class="text-xl font-bold mb-2">Management</h3>
      <p class="mb-4">Ensure they get 12-14 hours of darkness/sleep. Avoid petting them on the back or under the wings (that's courtship!). Remove shreddable toys if they are nesting in them.</p>
    `,
    image: genImage("Parrot posturing on a branch, behavioral study"),
    date: "Aug 15, 2023",
    author: "Avian Behaviorist Team",
    category: "Health"
  },
  {
    id: '4',
    title: "Safe Wood Guide",
    excerpt: "Which branches from your backyard are safe to use as perches?",
    content: `
      <p class="mb-4">Free perches are great, but some wood is toxic. Here is a quick guide.</p>
      <h3 class="text-xl font-bold mb-2">Safe Woods</h3>
      <p class="mb-4">Apple, Pear, Manzanita, Ribbonwood, Crape Myrtle, Dogwood, Elm.</p>
      <h3 class="text-xl font-bold mb-2">Toxic Woods</h3>
      <p class="mb-4">Oak (Tannins), Cherry (Cyanide in bark/leaves), Red Maple, Yew.</p>
      <p>Always scrub branches with bird-safe disinfectant and bake them low and slow in the oven to kill bugs before giving them to your bird.</p>
    `,
    image: genImage("Parrot sitting on a natural apple wood branch"),
    date: "July 20, 2023",
    author: "Pet Parrot World Staff",
    category: "Safety"
  }
];

// For the homepage, we still map careGuides to the blogPosts for compatibility or just use blogPosts directly
export const careGuides = blogPosts;
