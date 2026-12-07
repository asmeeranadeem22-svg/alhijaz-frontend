// ============================================
// Al Hijaz Packages – website ka saara text
// (Products ka data alag file mein hai: products.js)
// ============================================

// Company ki details
export const settings = {
  company: 'Al Hijaz Packages',
  phone: '042-35216868',          // PTCL
  mobile: '0322-2992010',         // Mobile
  whatsapp: '923222992010',      // WhatsApp: 92 se shuru, bina 0 ke, sirf numbers
  email: 'info@ahplastics.com',
  address: 'Township, Lahore, Pakistan',
  city: 'Lahore, Pakistan',
  hours: 'Mon–Sun, 10:00 am – 9:00 pm',
  since: 2009,
};

// Social media – "#" ki jagah apne account ka link daalein
export const socials = [
  { name: 'Instagram', url: 'https://www.instagram.com/alhijazpackages/', bg: 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]' },
  { name: 'YouTube',   url: 'https://www.youtube.com/@alhijazpackages', bg: 'bg-[#FF0000]' },
  { name: 'Facebook',  url: 'https://www.facebook.com/alhijazpakages/', bg: 'bg-[#1877F2]' },
  { name: 'WhatsApp',  url: 'https://whatsapp.com/channel/0029Vb9Q3jP0wajuwSU2m13', bg: 'bg-[#25D366]' },
  { name: 'TikTok',    url: 'https://www.tiktok.com/@al_hijaz_packages', bg: 'bg-black' },
];

// Who We Supply (safed section)
export const clientTypes = [
  { icon: 'restaurant', title: 'Restaurants & Fast Food', text: 'Takeaway boxes, cups, cutlery and sauce containers.' },
  { icon: 'tent', title: 'Caterers & Marquees', text: 'Plates, bowls and glasses in bulk for weddings and dawats.' },
  { icon: 'shop', title: 'General & Departmental Stores', text: 'Retail packs of cups, plates and spoons for everyday customers.' },
  { icon: 'cake', title: 'Bakeries & Sweet Shops', text: 'Food containers and boxes for cakes, biscuits, mithai and snacks.' },
  { icon: 'bed', title: 'Hotels & Guest Houses', text: 'Regular supply of disposables for rooms and kitchens.' },
  { icon: 'boxes', title: 'Wholesale Dealers', text: 'Bulk-level orders at dealer rates for resale in their area.' },
  { icon: 'cup', title: 'Cafes & Canteens', text: 'Cups, plates, cutlery and containers for all catering needs.' },
];

// Why Partner With Us (gold section)
export const benefits = [
  { icon: 'award', title: 'Quality & quantity', text: 'We provide high-quality products tailored to your specific needs.' },
  { icon: 'truck', title: 'Reliable supply', text: 'Regular stock delivery straight from the factory.' },
  { icon: 'pin', title: 'Area rights', text: 'Dedicated territory so you grow without competing with other distributors.' },
  { icon: 'megaphone', title: 'Marketing support', text: 'Shop branding, catalogues and promotional material.' },
  { icon: 'handshake', title: 'Customization', text: 'We can customize products with your logo or brand name.' },
];

// How to Order (gehra green section)
export const steps = [
  { n: '01', title: 'Send your requirement', text: 'Fill in the quote form or message us on WhatsApp with the items you need.' },
  { n: '02', title: 'Get your rates', text: 'Our team confirms stock, quantity and price with you.' },
  { n: '03', title: 'Receive delivery', text: 'Your order is packed and delivered to your business.' },
];

// ============================================
// CATEGORY CARDS – Home par har category ka naam, main tasveer aur text
// (har category ke items products.js se aate hain)
// Saari tasveerein: public/images/items/
// ============================================
export const categoryCards = {
  clear:          { name: 'Cups & Glasses',           image: '/images/items/clear-cups.jpg',         description: 'PET & PP glasses, flat & dome lids and bowls.' },
  'paper-cups':   { name: 'Paper Cups & Bowls',       image: '/images/items/paper-cups.jpg',         description: 'Paper cups 120 ml to 16 Oz, ripple coffee cups, coffee lids and paper bowls.' },
  foil:           { name: 'Aluminium Foil Containers', image: '/images/items/foil-f3.jpg',           description: 'Aluminium foil containers F-1, F-2 and F-3 with lids.' },
  foam:           { name: 'Foam Packaging',           image: '/images/items/foam-containers.jpg',    description: 'Trays, plates, bowls, burger & biryani boxes and foam cups.' },
  'foam-diamond': { name: 'Foam Packaging – Diamond', image: '/images/items/foam-plates.jpg',        description: 'Economy Diamond range of foam trays, plates and boxes.' },
  takeaway:       { name: 'PP Food Containers',       image: '/images/items/clear-container.jpg',    description: 'Dip pots, round, rectangular & square containers and 2, 3, 5 portion boxes.' },
  bakery:         { name: 'Bakery & sweets',            image: '/images/items/clear-clamshell.jpg',    description: 'Hinged containers, cake boxes, egg trays, meat trays and plates.' },
  cutlery:        { name: 'Disposable Cutlery',       image: '/images/items/cutlery-all.jpg',        description: 'Spoons, forks, knives, stirrers and ice cream sticks.' },
  crystal:        { name: 'Crystal Tableware',        image: '/images/items/acrylic-collection.jpg', description: 'Crystal jugs, plates and glasses for events.' },
  printing:       { name: 'Customize Printing Available', image: '/images/items/custom-printing-all.jpg', description: 'Your logo printed on cups, tissue paper, styrofoam boxes, polyethylene and shopper bags.' },
  tissue:         { name: 'Tissue Papers',            image: '/images/items/tissue-prints.jpg',      description: 'Elegance+ soft tissue papers, 2 ply.' },
  hygiene:        { name: 'Hygiene & General Supplies', image: '/images/items/hygiene-all.jpg',     description: 'Straws, garbage bags, gloves, shoppers, tissue, tapes and courier bags.' },
  other:          { name: 'Other Items',              image: '/images/items/other-all.jpg',          description: 'Hand wash, butter paper, spray, printer rolls, toothpicks and more.' },
  cling:          { name: 'Cling Film',               image: '/images/items/cling-king.jpg',         description: 'Cling film rolls in 30 cm and 45 cm widths.' },
};

// Home par categories is tarteeb mein aayengi
export const categoryOrder = ['clear', 'paper-cups', 'foam', 'foam-diamond', 'takeaway', 'foil', 'bakery', 'cutlery', 'crystal', 'printing', 'tissue', 'cling', 'hygiene', 'other'];

// Nayi categories jo products.js mein nahi hain.
// Price abhi null hai, is liye website "Call for price" dikhayegi. Rate pata ho to price: null ki jagah number likh dein.
// Catalogue 2026 se naye items bhi isi tarah add hue hain (pack = carton mein kitne)
const item = (id, name, image, extra = {}) => ({ id, name, code: null, price: null, pack: null, image, ...extra });

export const extraCategories = [
  {
    id: 'paper-cups', title: 'Paper Cups & Bowls', unit: 'pc',
    items: [
      item('paper-cup-6-oz', 'Printed Paper Cup 6 Oz', '/images/items/paper-cups.jpg', { size: '6 Oz', material: 'Paper' }),
      item('paper-cup-8-oz', 'Printed Paper Cup 8 Oz', '/images/items/premium-paper-cups.jpg', { size: '8 Oz', material: 'Paper' }),
      item('ripple-cup-6-oz', 'Ripple Coffee Cup 6 Oz (with lid)', '/images/items/ripple-cups.jpg', { size: '6 Oz', material: 'Paper' }),
      item('ripple-cup-8-oz', 'Ripple Coffee Cup 8 Oz (with lid)', '/images/items/ripple-cups.jpg', { size: '8 Oz', material: 'Paper' }),
      item('paper-cup-120', 'Paper Cup 120 ml', '/images/items/paper-cup-120.jpg', { size: '120 ml', pack: 2000, material: 'Paper' }),
      item('paper-cup-140', 'Paper Cup 140 ml', '/images/items/paper-cup-140.jpg', { size: '140 ml', pack: 2000, material: 'Paper' }),
      item('paper-cup-160', 'Paper Cup 160 ml', '/images/items/paper-cup-160.jpg', { size: '160 ml', pack: 2000, material: 'Paper' }),
      item('paper-cup-180', 'Paper Cup 180 ml', '/images/items/paper-cup-180.jpg', { size: '180 ml', pack: 2000, material: 'Paper' }),
      item('paper-cup-250', 'Paper Cup 250 ml', '/images/items/paper-cup-250.jpg', { size: '250 ml', pack: 1000, material: 'Paper' }),
      item('paper-cup-12', 'Paper Cup 12 Oz', '/images/items/paper-cup-12.jpg', { size: '12 Oz', pack: 1000, material: 'Paper' }),
      item('paper-cup-14', 'Paper Cup 14 Oz', '/images/items/paper-cup-14.jpg', { size: '14 Oz', pack: 1000, material: 'Paper' }),
      item('paper-cup-16', 'Paper Cup 16 Oz', '/images/items/paper-cup-16.jpg', { size: '16 Oz', pack: 1000, material: 'Paper' }),
      item('paper-bowl-500', 'Paper Bowl 500 ml', '/images/items/paper-bowl.jpg', { size: '500 ml', material: 'Paper' }),
      item('paper-bowl-750', 'Paper Bowl 750 ml', '/images/items/paper-bowl.jpg', { size: '750 ml', material: 'Paper' }),
      item('paper-bowl-1000', 'Paper Bowl 1000 ml', '/images/items/paper-bowl.jpg', { size: '1000 ml', material: 'Paper' }),
    ],
  },
  {
    // Ye items "PP Food Containers" (takeaway) mein mil jaate hain (neeche mergeCategories dekhein)
    id: 'black', title: 'Black Containers & Trays', unit: 'pc',
    items: [
      item('portion-box-2-crystal', 'Portion Box 2 Portion – Crystal (with lid)', '/images/items/clear-container.jpg', { size: '2 Portion', material: 'PP' }),
      item('portion-box-3-crystal', 'Portion Box 3 Portion – Crystal (with lid)', '/images/items/clear-container.jpg', { size: '3 Portion', material: 'PP' }),
      item('portion-box-5-crystal', 'Portion Box 5 Portion – Crystal (with lid)', '/images/items/clear-container.jpg', { size: '5 Portion', material: 'PP' }),
      item('portion-box-2-black', 'Portion Box 2 Portion – Black (with lid)', '/images/items/portion-boxes.jpg', { size: '2 Portion', material: 'PP' }),
      item('portion-box-3-black', 'Portion Box 3 Portion – Black (with lid)', '/images/items/portion-boxes.jpg', { size: '3 Portion', material: 'PP' }),
      item('portion-box-5-black', 'Portion Box 5 Portion – Black (with lid)', '/images/items/portion-boxes.jpg', { size: '5 Portion', material: 'PP' }),
      item('black-container', 'Black Rectangular Container', '/images/items/black-container.jpg', { material: 'PP' }),
      item('black-food-tray', 'Black Food Tray', '/images/items/black-tray.jpg'),
      item('white-food-tray', 'White Food Tray', '/images/items/foam-tray.jpg'),
    ],
  },
  {
    // Customize Printing: in sab par aap ka logo / brand name
    id: 'printing', title: 'Customize Printing Available', unit: 'pc',
    items: [
      item('printed-plastic-cups', 'Custom Printed Plastic Cups', '/images/items/custom-printing.jpg', { size: 'All sizes', material: 'PET / PP' }),
      item('printed-paper-cups', 'Custom Printed Paper Cups', '/images/items/paper-cups.jpg', { size: '6 Oz & 8 Oz', material: 'Paper' }),
      item('printed-coffee-cups', 'Custom Printed Coffee Cups', '/images/items/premium-paper-cups.jpg', { size: 'All sizes', material: 'Paper' }),
      item('printed-tissue-paper', 'Custom Printed Tissue Paper', '/images/items/tissue-prints.jpg', { size: '2 Ply', material: 'Tissue' }),
      item('printed-styrofoam-boxes', 'Custom Printed Styrofoam Boxes', '/images/items/foam-box.jpg', { size: 'All sizes', material: 'Styrofoam' }),
      item('printed-polyethylene-bags', 'Custom Printed Polyethylene Bags', '/images/items/poly-bag.jpg', { size: 'All sizes', material: 'Polyethylene' }),
      item('printed-shopper-bags', 'Custom Printed Shopper Bags', '/images/items/shopper-bag.jpg', { size: 'All sizes', material: 'Paper / Non-woven' }),
    ],
  },
  {
    id: 'tissue', title: 'Tissue Papers', unit: 'pack',
    items: [
      item('elegance-simple', 'Elegance+ Soft Tissue – Simple Print', '/images/items/tissue-pack.jpg', { size: '2 Ply, 330 sheets', material: 'Tissue' }),
      item('elegance-embossed', 'Elegance+ Soft Tissue – Embossed Print', '/images/items/tissue-prints.jpg', { size: '2 Ply, 330 sheets', material: 'Tissue' }),
      item('elegance-540', 'Elegance+ Soft Tissue 540 Sheets', '/images/items/tissue-prints.jpg', { size: '2 Ply, 540 sheets', material: 'Tissue' }),
    ],
  },
  {
    id: 'foil', title: 'Aluminium Foil Containers', unit: 'pc',
    items: [
      item('foil-f1', 'Aluminium Foil Container F-1', '/images/items/foil-f1.jpg', { size: 'F-1', pack: 1000, material: 'Aluminium' }),
      item('foil-f2', 'Aluminium Foil Container F-2', '/images/items/foil-f2.jpg', { size: 'F-2', pack: 1000, material: 'Aluminium' }),
      item('foil-f3', 'Aluminium Foil Container F-3', '/images/items/foil-f3.jpg', { size: 'F-3', pack: 500, material: 'Aluminium' }),
    ],
  },
  {
    id: 'hygiene', title: 'Hygiene & General Supplies', unit: 'pack',
    items: [
      item('straw-bending-white', 'Straw Bending – White', '/images/items/straw-white.jpg'),
      item('straw-bending-colourful', 'Straw Bending – Colourful', '/images/items/straw-colour.jpg'),
      item('straw-bending-wrapped', 'Straw Bending – Wrapped', '/images/items/straw-wrapped.jpg'),
      item('straw-8mm-assorted', 'Straw 8mm – Assorted Colours', '/images/items/straw-8mm.jpg'),
      item('straw-8mm-wrapped', 'Straw 8mm – Wrapped, Colourful', '/images/items/straw-8mm-wrapped.jpg'),
      item('colourful-straws', 'Colourful Straws', '/images/items/straw-colourful.jpg'),
      item('garbage-bag-16x22', 'Garbage Bag 16x22', '/images/items/garbage-bag.jpg'),
      item('garbage-bag-18x24', 'Garbage Bag 18x24', '/images/items/garbage-bag.jpg'),
      item('garbage-bag-20x30', 'Garbage Bag 20x30', '/images/items/garbage-bag.jpg'),
      item('garbage-bag-24x36', 'Garbage Bag 24x36', '/images/items/garbage-bag.jpg'),
      item('garbage-bag-30x40', 'Garbage Bag 30x40', '/images/items/garbage-bag.jpg'),
      item('garbage-bag-36x48', 'Garbage Bag 36x48', '/images/items/garbage-bag.jpg'),
      item('gloves-polythene', 'Gloves – Polythene', '/images/items/gloves.jpg'),
      item('gloves-disposable-vinyl', 'Gloves – Disposable Vinyl', '/images/items/gloves.jpg'),
      item('gloves-surgical', 'Gloves – Surgical', '/images/items/gloves.jpg'),
      item('gloves-nitrile', 'Gloves – Nitrile', '/images/items/gloves.jpg'),
      item('gloves-latex', 'Gloves – Latex', '/images/items/gloves.jpg'),
      item('shopper-8x11', 'Shopper 8x11', '/images/items/poly-bag.jpg'),
      item('shopper-pure-10x11', 'Shopper Pure 10x11', '/images/items/poly-bag.jpg'),
      item('shopper-semi-pure-12x15', 'Shopper Semi-Pure 12x15', '/images/items/poly-bag.jpg'),
      item('shopper-15x18', 'Shopper 15x18', '/images/items/poly-bag.jpg'),
      item('shopper-18x24', 'Shopper 18x24', '/images/items/poly-bag.jpg'),
      item('shopper-24x26', 'Shopper 24x26', '/images/items/poly-bag.jpg'),
      item('tissue-small', 'Tissue – Small', '/images/items/tissue-pack.jpg'),
      item('tissue-medium', 'Tissue – Medium', '/images/items/tissue-pack.jpg'),
      item('tissue-large', 'Tissue – Large', '/images/items/tissue-pack.jpg'),
      item('tissue-extra-large', 'Tissue – Extra Large', '/images/items/tissue-pack.jpg'),
      item('binding-tape', 'Binding Tape', '/images/items/tape.jpg'),
      item('scotch-tape', 'Scotch Tape', '/images/items/tape.jpg'),
      item('pvc-tape', 'PVC Tape', '/images/items/tape.jpg'),
      item('masking-tape', 'Masking Tape', '/images/items/tape.jpg'),
      item('flyer-courier-bag', 'Flyer & Courier Bag', '/images/items/courier-bag.jpg'),
      item('flyer-bag', 'Flyer Bag', '/images/items/courier-bag.jpg'),
    ],
  },
  {
    id: 'other', title: 'Other Items', unit: 'pc',
    items: [
      item('hand-wash', 'Hand Wash', '/images/items/hand-wash.jpg'),
      item('butter-paper', 'Butter Paper', '/images/items/butter-paper.jpg'),
      item('spray', 'Spray', '/images/items/spray.jpg'),
      item('printer-roll', 'Printer Roll', '/images/items/printer-roll.jpg'),
      item('toothpick', 'Toothpick (Paper Wrapped)', '/images/items/toothpick.jpg'),
      item('pizza-box-paper', 'Pizza Box', '/images/items/pizza-box.jpg'),
      item('shopping-bag', 'Shopping Bag', '/images/items/shopper-bag.jpg'),
      item('water-bottle', 'Water Bottle', '/images/items/water-bottle.jpg'),
      item('bubble-roll', 'Bubble Roll', '/images/items/bubble-roll.jpg'),
    ],
  },
];

// ============================================
// MANUFACTURERS – jin companies ke hum distributor hain (Brand slider)
// ============================================
export const manufacturers = [
  { name: 'Lucky Plastic Industries', logo: '/images/brands/lucky.png' },
  { name: 'Mumtaz Packages',          logo: '/images/brands/mumtaz.png' },
  { name: 'PPIPL',                    logo: '/images/brands/ppipl.png' },
  { name: 'Accupak',                  logo: '/images/brands/accupak.png' },
  { name: 'Nice Pak',                 logo: '/images/brands/nicepak.png' },
  { name: 'Pearl',                    logo: '/images/brands/pearl.png' },
  { name: 'Oaks Packaging',           logo: '/images/brands/oaks.png' },
  { name: 'Amir Packages',            logo: '/images/brands/amir.png' },
  { name: 'Polyplas',                 logo: '/images/brands/polyplass.png' },
  { name: 'Amin Industries',          logo: '/images/brands/amin.png' },
  { name: 'Secure Polymer',           logo: '/images/brands/secure.png' },
];
// ============================================
// HOW WE WORK – videos (Home page slider)
// Video files: public/videos/ mein rakhein, jaise public/videos/packing.mp4
// src: null ho to card par "Video coming soon" aata hai
// ============================================
export const workVideos = [
  { title: 'Order Preparation', text: 'Every order is counted and checked item by item before packing.', src: null, poster: '/images/items/disposable-range.jpg' },
  { title: 'Careful Packing',   text: 'Cartons are packed tightly and sealed so nothing breaks on the way.', src: null, poster: '/images/items/foam-containers.jpg' },
  { title: 'Order Dispatch',    text: 'Orders are loaded and dispatched on time, the same day where possible.', src: null, poster: '/images/items/clear-cups.jpg' },
  { title: 'Safe Transport',    text: 'Our own loaders deliver across Lahore and send cargo to other cities.', src: null, poster: '/images/items/paper-cups.jpg' },
  { title: 'Careful Unloading', text: 'Goods are unloaded with care and counted in front of the customer.', src: null, poster: '/images/items/cutlery-all.jpg' },
  { title: 'Quality Check',     text: 'Every batch is checked for quality before it reaches your shop.', src: null, poster: '/images/items/food-trays.jpg' },
];

// ============================================
// ITEMS KI JAGAH BADALNA (products.js ko chhede baghair)
// ============================================
// Kuch items ek category se doosri mein le jao.
// match: item ke naam mein ye lafz ho (chhote/bade huroof ka farq nahi)
export const moveItems = [
  { match: 'coffee lid', from: 'clear', to: 'paper-cups' },
];

// Poori category doosri category mein mila do: { purani: 'nayi' }
export const mergeCategories = {
  black: 'takeaway', // portion boxes + black containers → PP Food Containers
};