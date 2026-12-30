import express from 'express';
import { MongoClient } from 'mongodb';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 5000;


  
let mongoClient;
let mongoClientPromise;

async function getEnquiriesCollection() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error('MONGODB_URI environment variable is missing');
  }

  if (!mongoClientPromise) {
    mongoClient = new MongoClient(uri, {
      serverSelectionTimeoutMS: 10000
    });

    mongoClientPromise = mongoClient.connect().catch((error) => {
      mongoClient = null;
      mongoClientPromise = null;
      throw error;
    });
  }

  const client = await mongoClientPromise;

  return client
    .db('neon_marketplace')
    .collection('enquiries');
}

app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://neon-international-marketplace.vercel.app'
  ]
}));
app.use(express.json({ limit: '2mb' }));
const read = (file) => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'data', file), 'utf8')); } catch { return []; } };
const write = (file, data) => fs.writeFileSync(path.join(__dirname, 'data', file), JSON.stringify(data, null, 2));
const categories = ['Machinery, Tools & Industrial Equipment','Electronics & Electrical Equipment','Agriculture & Agricultural Commodities','Food, Fruits & Beverages','Medical, Healthcare & Pharmaceuticals','Automobiles & Automotive Components','Chemicals & Petrochemical Products','Metals, Minerals & Raw Materials','Textiles, Apparel & Garments','Furniture, Home & Interior Products','Construction & Building Materials','Packaging & Paper Products','Consumer Goods & General Merchandise','Renewable Energy & Power Equipment','Safety & Protective Equipment','Marine, Shipping & Logistics Equipment'];
const seed = [
{id:1,name:'Industrial CNC Milling Machine',category:categories[0],price:18500,unit:'unit',origin:'Germany',supplier:'NordWerk Industrial GmbH',moq:'1 Unit',tag:'Featured',spec:'3-axis · 7.5 kW · 12,000 RPM',image:'https://images.unsplash.com/photo-1567789884554-0b844b597180?w=900',description:'Precision CNC milling equipment for industrial production lines.',stock:'Made to order'},
{id:2,name:'Solar Panel 550W Mono PERC',category:categories[13],price:118,unit:'panel',origin:'India',supplier:'Surya Energy Systems',moq:'100 Panels',tag:'Trending',spec:'550 W · Mono PERC · 21.3% efficiency',image:'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=900',description:'High-efficiency photovoltaic module for commercial and utility projects.',stock:'In stock'},
{id:3,name:'Industrial Control PLC Module',category:categories[1],price:245,unit:'unit',origin:'Japan',supplier:'Kanto Automation Co.',moq:'10 Units',tag:'Popular',spec:'24 V DC · 32 I/O · Ethernet',image:'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=900',description:'Programmable logic controller for automation and process control.',stock:'In stock'},
{id:4,name:'Organic Turmeric Finger',category:categories[2],price:3.8,unit:'kg',origin:'India',supplier:'Deccan Agro Exports',moq:'500 kg',tag:'New arrival',spec:'Curcumin 4% · Sortex cleaned · Moisture < 10%',image:'https://images.unsplash.com/photo-1615485500704-8e990f9900f5?w=900',description:'Carefully graded turmeric for food processing and wholesale distribution.',stock:'In stock'},
{id:5,name:'Fresh Cavendish Bananas',category:categories[3],price:0.65,unit:'kg',origin:'Ecuador',supplier:'Andes Fresh Produce',moq:'1,000 kg',tag:'Popular',spec:'Grade A · 18–22 cm · Export carton',image:'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=900',description:'Export-grade fresh bananas packed for international shipment.',stock:'Seasonal'},
{id:6,name:'Stainless Steel Sheet 304',category:categories[7],price:2.9,unit:'kg',origin:'South Korea',supplier:'HanSteel Trading',moq:'1 Metric Ton',tag:'Featured',spec:'Grade 304 · 2B finish · 0.5–3 mm',image:'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=900',description:'Corrosion-resistant stainless steel sheets for industrial applications.',stock:'In stock'},
{id:7,name:'Cotton Woven Fabric',category:categories[8],price:4.2,unit:'meter',origin:'India',supplier:'Sree Textiles Export House',moq:'2,000 Meters',tag:'New arrival',spec:'100% cotton · 180 GSM · Dobby weave',image:'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=900',description:'Versatile woven cotton fabric available in bulk export quantities.',stock:'Made to order'},
{id:8,name:'LED High Bay Light 150W',category:categories[1],price:39,unit:'unit',origin:'China',supplier:'BrightCore Lighting',moq:'50 Units',tag:'Trending',spec:'150 W · IP65 · 150 lm/W',image:'https://images.unsplash.com/photo-1558008258-3256797b43f3?w=900',description:'Energy-efficient industrial lighting for warehouses and factories.',stock:'In stock'},
{id:9,name:'Medical Examination Gloves',category:categories[4],price:0.08,unit:'pair',origin:'Malaysia',supplier:'MedSure Supplies',moq:'10,000 Pairs',tag:'Popular',spec:'Nitrile · Powder free · 3.5 g',image:'https://images.unsplash.com/photo-1584744982491-665216d95f8b?w=900',description:'Disposable nitrile examination gloves for healthcare and laboratory use.',stock:'In stock'},
{id:10,name:'Automotive Lithium Battery',category:categories[5],price:680,unit:'unit',origin:'South Korea',supplier:'VoltMotion Components',moq:'20 Units',tag:'Featured',spec:'12 V · 100 Ah · LiFePO4',image:'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=900',description:'Rechargeable lithium battery solution for mobility and automotive applications.',stock:'In stock'},
{id:11,name:'Corrugated Export Cartons',category:categories[11],price:0.42,unit:'piece',origin:'India',supplier:'PackRight Industries',moq:'5,000 Pieces',tag:'New arrival',spec:'5-ply · 32 ECT · Custom print',image:'https://images.unsplash.com/photo-1607166452427-7e4477079cb9?w=900',description:'Durable corrugated packaging for safe international product shipments.',stock:'Made to order'},
{id:12,name:'Commercial Water Pump',category:categories[0],price:520,unit:'unit',origin:'Italy',supplier:'AquaFlow Machinery',moq:'5 Units',tag:'Trending',spec:'5 HP · 3-phase · Cast iron body',image:'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=900',description:'Heavy-duty centrifugal pump for commercial water transfer applications.',stock:'In stock'},
{id:13,name:'Modern Office Furniture Set',category:categories[9],price:850,unit:'set',origin:'India',supplier:'Sample Furniture Works',moq:'5 Sets',tag:'New arrival',spec:'Solid wood · Ergonomic design · Custom finish',image:'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900',description:'Modern office furniture for commercial and residential interiors.',stock:'In stock'},
{id:14,name:'Modular Kitchen Cabinet Set',category:categories[9],price:1250,unit:'set',origin:'Germany',supplier:'Sample Home Interiors',moq:'2 Sets',tag:'Featured',spec:'Modular design · Moisture resistant · Custom sizes',image:'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=900',description:'Modular kitchen storage and cabinet solutions.',stock:'Made to order'},
{id:15,name:'Ceramic Floor Tiles',category:categories[10],price:12,unit:'box',origin:'India',supplier:'Sample Building Materials',moq:'100 Boxes',tag:'Popular',spec:'Ceramic · 600 x 600 mm · Matte finish',image:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900',description:'Ceramic flooring tiles for residential and commercial projects.',stock:'In stock'},
{id:16,name:'Reusable Household Storage Set',category:categories[12],price:25,unit:'set',origin:'China',supplier:'Sample Consumer Goods',moq:'50 Sets',tag:'Trending',spec:'Multi-purpose · Reusable · 5-piece set',image:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900',description:'Practical household storage products for everyday use.',stock:'In stock'},
{id:17,name:'Industrial Safety Helmet',category:categories[14],price:8,unit:'unit',origin:'India',supplier:'Sample Safety Products',moq:'100 Units',tag:'New arrival',spec:'ABS shell · Adjustable strap · Industrial use',image:'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900',description:'Protective safety helmets for industrial workplaces.',stock:'In stock'},
{id:18,name:'Marine Navigation Equipment',category:categories[15],price:950,unit:'unit',origin:'Japan',supplier:'Sample Marine Equipment',moq:'2 Units',tag:'Featured',spec:'Marine navigation · Digital display · GPS support',image:'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=900',description:'Navigation equipment for marine and shipping applications.',stock:'In stock'},
{id:19,name:'Industrial Chemical Solvent',category:categories[6],price:4.5,unit:'liter',origin:'India',supplier:'Sample Chemical Supplies',moq:'200 Liters',tag:'Featured',spec:'Industrial grade · High purity · Bulk packaging',image:'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=900',description:'Industrial chemical solvent for manufacturing applications.',stock:'In stock'}

];
if (read('products.json').length === 0) write('products.json', seed);
app.get('/api/health', (_req,res)=>res.json({status:'ok',service:'NEON marketplace API'}));
app.get('/api/categories', (_req,res)=>res.json(categories));
app.get('/api/products', (req,res)=>{let items=read('products.json');const {q,category,origin,sort}=req.query;if(q)items=items.filter(p=>`${p.name} ${p.category} ${p.supplier} ${p.origin}`.toLowerCase().includes(String(q).toLowerCase()));if(category)items=items.filter(p=>p.category===category);if(origin)items=items.filter(p=>p.origin===origin);if(sort==='price-asc')items.sort((a,b)=>a.price-b.price);if(sort==='price-desc')items.sort((a,b)=>b.price-a.price);res.json(items);});
app.get('/api/products/:id',(req,res)=>{const p=read('products.json').find(x=>x.id===Number(req.params.id));p?res.json(p):res.status(404).json({error:'Product not found'});});
app.post('/api/enquiries', async (req, res) => {
  try {
    const { name, email, product, quantity, destination } = req.body || {};

    if (!name || !email || !product || !quantity || !destination) {
      return res.status(400).json({
        error: 'Name, email, product, quantity and destination are required.'
      });
    }

    const collection = await getEnquiriesCollection();

    const entry = {
      name,
      email: String(email).toLowerCase(),
      company: req.body.company || '',
      product,
      quantity,
      destination,
      terms: req.body.terms || 'FOB',
      message: req.body.message || '',
      status: 'Received',
      createdAt: new Date().toISOString()
    };

    const result = await collection.insertOne(entry);

    res.status(201).json({
      ...entry,
      id: result.insertedId
    });

  } catch (error) {
    console.error('Enquiry save error:', error);
    res.status(500).json({ error: 'Failed to save enquiry.' });
  }
});
app.get('/api/enquiries', async (req, res) => {
  try {
    const email = String(req.query.email || '').toLowerCase();

    if (!email) {
      return res.status(400).json({
        error: 'Provide an email query to retrieve enquiries.'
      });
    }

    const collection = await getEnquiriesCollection();

    const enquiries = await collection
      .find({ email })
      .sort({ _id: -1 })
      .toArray();

    res.json(enquiries);

  } catch (error) {
    console.error('Enquiry retrieval error:', error);
    res.status(500).json({
      error: 'Failed to retrieve enquiries.'
    });
  }
});
app.post('/api/products',(req,res)=>{const {name,category,origin,supplier}=req.body||{};if(!name||!category||!origin||!supplier)return res.status(400).json({error:'Name, category, origin and supplier are required.'});const items=read('products.json');const entry={...req.body,id:Math.max(0,...items.map(p=>p.id))+1,tag:'New arrival'};items.push(entry);write('products.json',items);res.status(201).json(entry);});
app.listen(PORT,()=>console.log(`NEON API running at http://localhost:${PORT}`));
