require('dotenv').config();
const mongoose = require('mongoose');
const Outfit = require('../models/Outfit');

const outfits = [
  {
    title: 'Parisian Chic',
    styleTag: 'Casual',
    isTrending: true,
    imageUrl: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&q=85',
    tags: ['french', 'minimal', 'everyday'],
    items: [
      { name: 'Striped Marinière Top', category: 'Tops', brand: 'Sandro', price: '$89' },
      { name: 'High-Waist Tailored Trousers', category: 'Bottoms', brand: 'Zara', price: '$69' },
      { name: 'Beige Trench Coat', category: 'Outerwear', brand: 'Mango', price: '$129' },
      { name: 'Leather Loafers', category: 'Shoes', brand: 'Massimo Dutti', price: '$99' },
      { name: 'Structured Mini Bag', category: 'Bags', brand: 'H&M', price: '$49' },
    ],
  },
  {
    title: 'Summer Boho Dream',
    styleTag: 'Bohemian',
    isTrending: true,
    imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=85',
    tags: ['boho', 'summer', 'festival'],
    items: [
      { name: 'Flowy Floral Maxi Dress', category: 'Dresses', brand: 'Free People', price: '$118' },
      { name: 'Tan Suede Sandals', category: 'Shoes', brand: 'Steve Madden', price: '$79' },
      { name: 'Wide-Brim Straw Hat', category: 'Accessories', brand: 'Lack of Color', price: '$69' },
      { name: 'Woven Tote Bag', category: 'Bags', brand: 'Kayu', price: '$95' },
      { name: 'Layered Gold Necklaces', category: 'Accessories', brand: 'Mejuri', price: '$48' },
    ],
  },
  {
    title: 'Power Office Look',
    styleTag: 'Formal',
    isTrending: true,
    imageUrl: 'https://images.unsplash.com/photo-1580651315530-69c8e0026377?w=600&q=85',
    tags: ['office', 'professional', 'business'],
    items: [
      { name: 'Tailored Blazer', category: 'Outerwear', brand: 'Theory', price: '$295' },
      { name: 'Silk Blouse', category: 'Tops', brand: 'Equipment', price: '$178' },
      { name: 'Straight-Leg Trousers', category: 'Bottoms', brand: 'Banana Republic', price: '$98' },
      { name: 'Block Heel Pumps', category: 'Shoes', brand: 'Sam Edelman', price: '$110' },
      { name: 'Structured Tote', category: 'Bags', brand: 'Tory Burch', price: '$248' },
    ],
  },
  {
    title: 'Urban Streetwear',
    styleTag: 'Streetwear',
    isTrending: true,
    imageUrl: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=85',
    tags: ['street', 'urban', 'hype'],
    items: [
      { name: 'Oversized Graphic Hoodie', category: 'Tops', brand: 'Champion', price: '$65' },
      { name: 'Relaxed Cargo Pants', category: 'Bottoms', brand: 'Carhartt', price: '$89' },
      { name: 'Classic White Sneakers', category: 'Shoes', brand: 'Nike Air Force 1', price: '$110' },
      { name: 'Baseball Cap', category: 'Accessories', brand: 'New Era', price: '$35' },
      { name: 'Mini Shoulder Bag', category: 'Bags', brand: 'Herschel', price: '$55' },
    ],
  },
  {
    title: 'Date Night Glam',
    styleTag: 'Evening',
    isTrending: true,
    imageUrl: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=85',
    tags: ['date', 'romantic', 'evening'],
    items: [
      { name: 'Slip Satin Mini Dress', category: 'Dresses', brand: 'Réalisation Par', price: '$195' },
      { name: 'Strappy Heeled Sandals', category: 'Shoes', brand: 'Tony Bianco', price: '$145' },
      { name: 'Velvet Mini Clutch', category: 'Bags', brand: 'Cult Gaia', price: '$88' },
      { name: 'Delicate Drop Earrings', category: 'Accessories', brand: 'Mejuri', price: '$78' },
      { name: 'Silk Hair Ribbon', category: 'Accessories', brand: 'Jennifer Behr', price: '$45' },
    ],
  },
  {
    title: 'Minimal Editorial',
    styleTag: 'Minimal',
    isTrending: false,
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=85',
    tags: ['minimal', 'editorial', 'clean'],
    items: [
      { name: 'Cream Ribbed Turtleneck', category: 'Tops', brand: 'COS', price: '$59' },
      { name: 'Tailored Straight Trousers', category: 'Bottoms', brand: 'Toteme', price: '$245' },
      { name: 'Square-Toe Mules', category: 'Shoes', brand: 'Mango', price: '$89' },
      { name: 'Minimalist Leather Belt', category: 'Accessories', brand: 'Cuyana', price: '$85' },
      { name: 'Structured Box Bag', category: 'Bags', brand: 'By Far', price: '$380' },
    ],
  },
  {
    title: 'Coastal Summer',
    styleTag: 'Resort',
    isTrending: true,
    imageUrl: 'https://images.unsplash.com/photo-1485462537746-965f33f4f4d4?w=600&q=85',
    tags: ['beach', 'resort', 'vacation'],
    items: [
      { name: 'Linen Co-ord Set', category: 'Tops', brand: 'Faithfull the Brand', price: '$198' },
      { name: 'Slide Sandals', category: 'Shoes', brand: 'Ancient Greek Sandals', price: '$145' },
      { name: 'Raffia Sun Hat', category: 'Accessories', brand: 'Sensi Studio', price: '$120' },
      { name: 'Straw Market Basket', category: 'Bags', brand: 'Kayu', price: '$75' },
      { name: 'Gold Coin Bracelet', category: 'Accessories', brand: 'Alighieri', price: '$110' },
    ],
  },
  {
    title: 'Athleisure Luxe',
    styleTag: 'Athleisure',
    isTrending: false,
    imageUrl: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=85',
    tags: ['gym', 'active', 'sport'],
    items: [
      { name: 'High-Neck Sports Bra', category: 'Tops', brand: 'Alo Yoga', price: '$78' },
      { name: 'Flare Leggings', category: 'Bottoms', brand: 'Lululemon', price: '$128' },
      { name: 'Cropped Zip-Up Hoodie', category: 'Outerwear', brand: 'Vuori', price: '$89' },
      { name: 'Chunky Sneakers', category: 'Shoes', brand: 'New Balance 550', price: '$130' },
      { name: 'Mini Belt Bag', category: 'Bags', brand: 'Lululemon', price: '$68' },
    ],
  },
  {
    title: 'Dark Academia',
    styleTag: 'Academic',
    isTrending: true,
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=85',
    tags: ['academic', 'vintage', 'scholar'],
    items: [
      { name: 'Plaid Blazer', category: 'Outerwear', brand: 'Polo Ralph Lauren', price: '$295' },
      { name: 'White Button-Down Shirt', category: 'Tops', brand: 'Brooks Brothers', price: '$98' },
      { name: 'High-Waist Plaid Trousers', category: 'Bottoms', brand: 'Zara', price: '$59' },
      { name: 'Oxford Shoes', category: 'Shoes', brand: 'Grenson', price: '$245' },
      { name: 'Leather Satchel', category: 'Bags', brand: 'Cambridge Satchel Co.', price: '$195' },
    ],
  },
  {
    title: 'Garden Party Florals',
    styleTag: 'Feminine',
    isTrending: true,
    imageUrl: 'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=600&q=85',
    tags: ['feminine', 'floral', 'brunch'],
    items: [
      { name: 'Floral Wrap Midi Dress', category: 'Dresses', brand: 'DVF', price: '$298' },
      { name: 'Kitten Heel Mules', category: 'Shoes', brand: 'Jacquemus', price: '$290' },
      { name: 'Pearl Hair Clips', category: 'Accessories', brand: 'Jennifer Behr', price: '$45' },
      { name: 'Mini Wicker Bag', category: 'Bags', brand: 'Cult Gaia', price: '$128' },
      { name: 'Delicate Pearl Necklace', category: 'Accessories', brand: 'Sophie Billie Brahe', price: '$185' },
    ],
  },
  {
    title: 'Autumn Layers',
    styleTag: 'Seasonal',
    isTrending: true,
    imageUrl: 'https://images.unsplash.com/photo-1511963211013-83bba110595d?w=600&q=85',
    tags: ['autumn', 'fall', 'layered'],
    items: [
      { name: 'Chunky Knit Sweater', category: 'Tops', brand: 'Arket', price: '$109' },
      { name: 'Plaid Mini Skirt', category: 'Bottoms', brand: 'Zara', price: '$49' },
      { name: 'Over-the-Knee Boots', category: 'Shoes', brand: 'Stuart Weitzman', price: '$398' },
      { name: 'Camel Wool Coat', category: 'Outerwear', brand: 'Weekday', price: '$160' },
      { name: 'Leather Crossbody', category: 'Bags', brand: 'A.P.C.', price: '$230' },
    ],
  },
  {
    title: 'Weekend Casual Vibes',
    styleTag: 'Casual',
    isTrending: false,
    imageUrl: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=600&q=85',
    tags: ['weekend', 'relaxed', 'everyday'],
    items: [
      { name: 'Relaxed White Linen Tee', category: 'Tops', brand: 'Everlane', price: '$28' },
      { name: "High-Rise Mom Jeans", category: 'Bottoms', brand: "Levi's", price: '$98' },
      { name: 'Denim Jacket', category: 'Outerwear', brand: 'Gap', price: '$79' },
      { name: 'White Canvas Sneakers', category: 'Shoes', brand: 'Veja', price: '$150' },
      { name: 'Canvas Shopper Tote', category: 'Bags', brand: 'Baggu', price: '$36' },
    ],
  },
  {
    title: 'NYC Winter Luxe',
    styleTag: 'Formal',
    isTrending: true,
    imageUrl: 'https://images.unsplash.com/photo-1548712848-b5dc6b6f3d41?w=600&q=85',
    tags: ['winter', 'luxury', 'city'],
    items: [
      { name: 'Cashmere Turtleneck', category: 'Tops', brand: 'Loro Piana', price: '$580' },
      { name: 'Wide-Leg Wool Trousers', category: 'Bottoms', brand: 'Max Mara', price: '$390' },
      { name: 'Long Camel Coat', category: 'Outerwear', brand: 'The Row', price: '$2890' },
      { name: 'Knee-High Leather Boots', category: 'Shoes', brand: 'Aquazzura', price: '$895' },
      { name: 'Mini Leather Handbag', category: 'Bags', brand: 'Polène', price: '$350' },
    ],
  },
  {
    title: 'Festival Ready',
    styleTag: 'Bohemian',
    isTrending: true,
    imageUrl: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=85',
    tags: ['festival', 'coachella', 'summer'],
    items: [
      { name: 'Crochet Crop Top', category: 'Tops', brand: 'Free People', price: '$68' },
      { name: 'Denim Cut-Off Shorts', category: 'Bottoms', brand: "Levi's", price: '$58' },
      { name: 'Fringe Suede Vest', category: 'Outerwear', brand: 'Anthropologie', price: '$128' },
      { name: 'Western Ankle Boots', category: 'Shoes', brand: 'Steve Madden', price: '$129' },
      { name: 'Beaded Crossbody', category: 'Bags', brand: 'Antik Batik', price: '$89' },
    ],
  },
  {
    title: 'Monochrome Black',
    styleTag: 'Minimal',
    isTrending: false,
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=85',
    tags: ['monochrome', 'black', 'chic'],
    items: [
      { name: 'Black Oversized Blazer', category: 'Outerwear', brand: 'Zara', price: '$119' },
      { name: 'Black Bodysuit', category: 'Tops', brand: 'Wolford', price: '$145' },
      { name: 'Black Straight Jeans', category: 'Bottoms', brand: 'AGOLDE', price: '$198' },
      { name: 'Black Pointed Boots', category: 'Shoes', brand: 'Tony Bianco', price: '$189' },
      { name: 'Black Mini Bag', category: 'Bags', brand: 'Jacquemus', price: '$450' },
    ],
  },
  {
    title: 'Tokyo Street Style',
    styleTag: 'Streetwear',
    isTrending: true,
    imageUrl: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=85',
    tags: ['tokyo', 'harajuku', 'japanese'],
    items: [
      { name: 'Cropped Logo Jacket', category: 'Outerwear', brand: 'A Bathing Ape', price: '$340' },
      { name: 'Wide-Leg Track Pants', category: 'Bottoms', brand: 'Adidas', price: '$85' },
      { name: 'Platform Sneakers', category: 'Shoes', brand: 'Buffalo London', price: '$160' },
      { name: 'Graphic Tee', category: 'Tops', brand: 'Undercover', price: '$120' },
      { name: 'Transparent Mini Backpack', category: 'Bags', brand: 'Furla', price: '$220' },
    ],
  },
  {
    title: 'Coastal Grandmother',
    styleTag: 'Casual',
    isTrending: true,
    imageUrl: 'https://images.unsplash.com/photo-1485462537746-965f33f4f4d4?w=600&q=85',
    tags: ['coastal', 'linen', 'relaxed'],
    items: [
      { name: 'Linen Wide-Leg Pants', category: 'Bottoms', brand: 'Reformation', price: '$148' },
      { name: 'Striped Linen Shirt', category: 'Tops', brand: 'Sézane', price: '$95' },
      { name: 'Espadrille Wedges', category: 'Shoes', brand: 'Ancient Greek Sandals', price: '$185' },
      { name: 'Raffia Tote', category: 'Bags', brand: 'Kayu', price: '$95' },
      { name: 'Tortoiseshell Sunglasses', category: 'Accessories', brand: 'Celine', price: '$380' },
    ],
  },
  {
    title: 'Red Carpet Glam',
    styleTag: 'Evening',
    isTrending: true,
    imageUrl: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=85',
    tags: ['gala', 'glamour', 'luxury'],
    items: [
      { name: 'Floor-Length Sequin Gown', category: 'Dresses', brand: 'Retrofête', price: '$498' },
      { name: 'Strappy Heeled Sandals', category: 'Shoes', brand: 'Jimmy Choo', price: '$895' },
      { name: 'Crystal Clutch Bag', category: 'Bags', brand: 'Judith Leiber', price: '$1200' },
      { name: 'Diamond Drop Earrings', category: 'Accessories', brand: 'Jennifer Fisher', price: '$380' },
      { name: 'Silk Evening Wrap', category: 'Outerwear', brand: 'Marchesa', price: '$290' },
    ],
  },
  {
    title: 'Preppy Classic',
    styleTag: 'Academic',
    isTrending: false,
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=85',
    tags: ['preppy', 'ivy', 'classic'],
    items: [
      { name: 'Cable-Knit Sweater Vest', category: 'Tops', brand: 'Polo Ralph Lauren', price: '$125' },
      { name: 'Pleated Plaid Mini Skirt', category: 'Bottoms', brand: 'Burberry', price: '$490' },
      { name: 'White Collared Shirt', category: 'Tops', brand: 'Thomas Pink', price: '$145' },
      { name: 'Loafers with Gold Bit', category: 'Shoes', brand: 'Gucci', price: '$790' },
      { name: 'Quilted Chain Bag', category: 'Bags', brand: 'Chanel', price: '$5200' },
    ],
  },
  {
    title: 'Soft Girl Aesthetic',
    styleTag: 'Feminine',
    isTrending: true,
    imageUrl: 'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=600&q=85',
    tags: ['soft', 'pastel', 'cute'],
    items: [
      { name: 'Pastel Pink Cardigan', category: 'Outerwear', brand: 'Shrimps', price: '$345' },
      { name: 'Floral Smock Mini Dress', category: 'Dresses', brand: 'Rixo', price: '$295' },
      { name: 'Mary Jane Flats', category: 'Shoes', brand: 'Miu Miu', price: '$650' },
      { name: 'Mini Bow Bag', category: 'Bags', brand: 'Simone Rocha', price: '$595' },
      { name: 'Pearl Hair Barrettes', category: 'Accessories', brand: 'Anthropologie', price: '$28' },
    ],
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    await Outfit.deleteMany({});
    console.log('🗑️  Cleared old outfits');

    const inserted = await Outfit.insertMany(outfits);
    console.log(`🌱 Seeded ${inserted.length} outfits successfully`);

    await mongoose.disconnect();
    console.log('✅ Done!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
}

seed();
