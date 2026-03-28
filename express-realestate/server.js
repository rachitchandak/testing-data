const express = require('express');
const path = require('path');
const app = express();
const PORT = 3010;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

const listings = [
  { id: 1, title: 'Modern Waterfront Villa', price: 2450000, beds: 5, baths: 4, sqft: 4200, image: 'https://picsum.photos/seed/house1/600/400', location: 'Miami Beach, FL', type: 'Villa', featured: true },
  { id: 2, title: 'Downtown Luxury Penthouse', price: 1890000, beds: 3, baths: 3, sqft: 2800, image: 'https://picsum.photos/seed/house2/600/400', location: 'Manhattan, NY', type: 'Penthouse', featured: true },
  { id: 3, title: 'Hillside Contemporary Home', price: 1250000, beds: 4, baths: 3, sqft: 3400, image: 'https://picsum.photos/seed/house3/600/400', location: 'Los Angeles, CA', type: 'House', featured: false },
  { id: 4, title: 'Charming Brownstone Townhouse', price: 980000, beds: 3, baths: 2, sqft: 2200, image: 'https://picsum.photos/seed/house4/600/400', location: 'Brooklyn, NY', type: 'Townhouse', featured: false },
  { id: 5, title: 'Lakefront Country Estate', price: 3200000, beds: 6, baths: 5, sqft: 5800, image: 'https://picsum.photos/seed/house5/600/400', location: 'Lake Tahoe, NV', type: 'Estate', featured: true },
  { id: 6, title: 'Urban Studio Loft', price: 425000, beds: 1, baths: 1, sqft: 850, image: 'https://picsum.photos/seed/house6/600/400', location: 'Austin, TX', type: 'Loft', featured: false },
];

const agents = [
  { name: 'Jennifer Walsh', title: 'Senior Agent', photo: 'https://i.pravatar.cc/150?img=20', phone: '(555) 123-4567', sales: 142 },
  { name: 'Michael Torres', title: 'Luxury Specialist', photo: 'https://i.pravatar.cc/150?img=12', phone: '(555) 234-5678', sales: 98 },
  { name: 'Sarah Kim', title: 'First-Time Buyers', photo: 'https://i.pravatar.cc/150?img=26', phone: '(555) 345-6789', sales: 76 },
];

app.get('/', (req, res) => {
  res.render('index', { listings, agents });
});

app.listen(PORT, () => {
  console.log(`Express Real Estate running at http://localhost:${PORT}`);
});
