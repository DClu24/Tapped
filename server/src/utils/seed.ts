import dotenv from 'dotenv';
import { connectDB } from '../config/database.js';
import { Beer } from '../models/Beer.js';
import { Tap, TapStatus } from '../models/Tap.js';
import { Event, EventType } from '../models/Event.js';
import { Admin } from '../models/Admin.js';

dotenv.config();

const beersData = [
  {
    name: 'Hoppy Trail IPA',
    brewery: 'Local Brew Co.',
    style: 'IPA',
    abv: 6.8,
    ibu: 65,
    description: 'A bold West Coast IPA with notes of grapefruit, pine, and tropical fruit. Dry-hopped with Cascade and Centennial hops for maximum aroma.',
    tags: ['hoppy', 'citrus', 'bitter', 'flagship'],
    ingredients: ['Cascade hops', 'Centennial hops', '2-row malt', 'Crystal malt'],
    seasonal: false,
  },
  {
    name: 'Amber Waves',
    brewery: 'Local Brew Co.',
    style: 'Amber Ale',
    abv: 5.2,
    ibu: 28,
    description: 'A smooth amber ale with balanced malt sweetness and a touch of caramel. Perfect for any occasion.',
    tags: ['smooth', 'caramel', 'easy-drinking'],
    ingredients: ['Munich malt', 'Crystal malt', 'Willamette hops'],
    seasonal: false,
  },
  {
    name: 'Porter House',
    brewery: 'Local Brew Co.',
    style: 'Porter',
    abv: 5.8,
    ibu: 35,
    description: 'Rich and roasty with hints of chocolate and coffee. A full-bodied porter that\'s never too heavy.',
    tags: ['dark', 'chocolate', 'coffee', 'roasted'],
    ingredients: ['Chocolate malt', 'Roasted barley', 'Fuggle hops'],
    seasonal: false,
  },
  {
    name: 'Summer Wheat',
    brewery: 'Local Brew Co.',
    style: 'Hefeweizen',
    abv: 4.8,
    ibu: 15,
    description: 'Light and refreshing wheat beer with banana and clove notes. Unfiltered for authentic Bavarian character.',
    tags: ['wheat', 'light', 'refreshing', 'citrus'],
    ingredients: ['Wheat malt', 'Pilsner malt', 'German hops'],
    seasonal: true,
  },
  {
    name: 'Midnight Stout',
    brewery: 'Local Brew Co.',
    style: 'Stout',
    abv: 7.2,
    ibu: 45,
    description: 'A velvety imperial stout with layers of dark chocolate, espresso, and vanilla. Aged on oak for subtle complexity.',
    tags: ['dark', 'rich', 'chocolate', 'coffee', 'imperial'],
    ingredients: ['Roasted barley', 'Chocolate malt', 'Flaked oats', 'Vanilla beans'],
    seasonal: false,
  },
  {
    name: 'Golden Hour Pilsner',
    brewery: 'Local Brew Co.',
    style: 'Pilsner',
    abv: 5.0,
    ibu: 38,
    description: 'Crisp and clean Czech-style pilsner with noble hop character and a dry, refreshing finish.',
    tags: ['crisp', 'clean', 'light', 'lager'],
    ingredients: ['Pilsner malt', 'Saaz hops'],
    seasonal: false,
  },
  {
    name: 'Hazy Daze',
    brewery: 'Local Brew Co.',
    style: 'Hazy IPA',
    abv: 7.0,
    ibu: 50,
    description: 'Juicy New England-style IPA bursting with tropical fruit flavors. Soft, pillowy mouthfeel with low bitterness.',
    tags: ['hazy', 'juicy', 'tropical', 'hoppy'],
    ingredients: ['Citra hops', 'Mosaic hops', 'Flaked oats', 'Wheat malt'],
    seasonal: false,
  },
  {
    name: 'Pumpkin Spice Everything',
    brewery: 'Local Brew Co.',
    style: 'Pumpkin Ale',
    abv: 6.0,
    ibu: 22,
    description: 'Autumn in a glass. Real pumpkin and fall spices create a warming, seasonal treat.',
    tags: ['seasonal', 'spiced', 'pumpkin', 'fall'],
    ingredients: ['Pumpkin puree', 'Cinnamon', 'Nutmeg', 'Allspice', 'Pale malt'],
    seasonal: true,
  },
  {
    name: 'Sour Cherry Berliner',
    brewery: 'Local Brew Co.',
    style: 'Berliner Weisse',
    abv: 4.2,
    ibu: 8,
    description: 'Tart and refreshing sour wheat beer with bright cherry flavor. Low ABV makes it dangerously drinkable.',
    tags: ['sour', 'tart', 'fruity', 'light'],
    ingredients: ['Wheat malt', 'Pilsner malt', 'Cherry puree', 'Lactobacillus'],
    seasonal: true,
  },
  {
    name: 'Double Trouble DIPA',
    brewery: 'Local Brew Co.',
    style: 'Double IPA',
    abv: 8.5,
    ibu: 85,
    description: 'Aggressive double IPA for the hop-heads. Resinous, dank, and dangerously smooth for the ABV.',
    tags: ['hoppy', 'strong', 'bitter', 'imperial'],
    ingredients: ['Simcoe hops', 'Columbus hops', 'Amarillo hops', 'Pale malt', 'Munich malt'],
    seasonal: false,
  },
];

const eventsData = [
  {
    title: 'Tuesday Trivia Night',
    type: EventType.TRIVIA,
    description: 'Test your knowledge! Free to play, prizes for top 3 teams. Topics range from pop culture to craft beer history.',
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
    startTime: '19:00',
    endTime: '21:30',
    featured: true,
    details: {
      prizeInfo: 'Gift cards and brewery swag',
      requiresRegistration: false,
    },
  },
  {
    title: 'Live Music: The Hop Notes',
    type: EventType.LIVE_MUSIC,
    description: 'Local acoustic duo performing folk and indie covers. Enjoy great beer and live tunes on the patio.',
    date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
    startTime: '18:00',
    endTime: '21:00',
    featured: true,
    details: {
      artist: 'The Hop Notes',
    },
  },
  {
    title: 'Taco Truck Tuesday',
    type: EventType.FOOD_TRUCK,
    description: 'Street tacos meet craft beer! El Camino food truck will be serving authentic Mexican street food.',
    date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 2 weeks from now
    startTime: '17:00',
    endTime: '22:00',
    featured: false,
    details: {
      foodTruck: 'El Camino Tacos',
    },
  },
  {
    title: 'Barrel-Aged Beer Release',
    type: EventType.SPECIAL_RELEASE,
    description: 'Limited release of our bourbon barrel-aged imperial stout. Only 3 barrels brewed - don\'t miss it!',
    date: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000), // 3 weeks from now
    startTime: '12:00',
    endTime: '23:00',
    featured: true,
    details: {
      requiresRegistration: false,
    },
  },
  {
    title: 'Community Cleanup + Brewery Tour',
    type: EventType.COMMUNITY,
    description: 'Help us clean up the local park, then enjoy a free brewery tour and complimentary pint. Giving back never tasted so good!',
    date: new Date(Date.now() + 28 * 24 * 60 * 60 * 1000), // 4 weeks from now
    startTime: '09:00',
    endTime: '13:00',
    featured: false,
    details: {
      requiresRegistration: true,
      registrationUrl: 'https://example.com/register',
    },
  },
];

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seed...');

    await connectDB();

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await Beer.deleteMany({});
    await Tap.deleteMany({});
    await Event.deleteMany({});
    await Admin.deleteMany({});

    // Seed beers
    console.log('🍺 Seeding beers...');
    const beers = await Beer.insertMany(beersData);
    console.log(`✅ Created ${beers.length} beers`);

    // Seed taps (20 taps, assign first 8 beers)
    console.log('🚰 Seeding taps...');
    const tapsData = [];
    for (let i = 1; i <= 20; i++) {
      const tapData: any = {
        tapNumber: i,
        status: i <= 8 ? TapStatus.ON : i <= 10 ? TapStatus.COMING_SOON : TapStatus.KICKED,
      };

      if (i <= 8) {
        tapData.beer = beers[i - 1]._id;
        tapData.installedAt = new Date(Date.now() - Math.random() * 14 * 24 * 60 * 60 * 1000);
      }

      tapsData.push(tapData);
    }
    const taps = await Tap.insertMany(tapsData);
    console.log(`✅ Created ${taps.length} taps`);

    // Seed events
    console.log('📅 Seeding events...');
    const events = await Event.insertMany(eventsData);
    console.log(`✅ Created ${events.length} events`);

    // Seed admin user
    console.log('👤 Creating admin user...');
    const admin = new Admin({
      username: process.env.ADMIN_USERNAME || 'admin',
      password: process.env.ADMIN_PASSWORD || 'admin123',
      role: 'admin',
    });
    await admin.save();
    console.log(`✅ Created admin user: ${admin.username}`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📝 Login credentials:');
    console.log(`   Username: ${admin.username}`);
    console.log(`   Password: ${process.env.ADMIN_PASSWORD || 'admin123'}`);
    console.log('\n🍻 Sample data:');
    console.log(`   ${beers.length} beers`);
    console.log(`   ${taps.length} taps (${tapsData.filter(t => t.status === 'ON').length} active)`);
    console.log(`   ${events.length} events`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }
}

seedDatabase();
