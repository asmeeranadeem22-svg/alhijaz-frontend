// ============================================
// PRODUCT PHOTOS – har item ko uske naam se tasveer milti hai
// Tasveerein: public/images/items/
//
// Kaise kaam karta hai: har category ki list upar se neeche check hoti hai.
// Item ke naam mein jo pehla lafz (word) milta hai, wahi tasveer lagti hai.
// Jaise "Soup Bowl Dia 6.6 inches" mein "soup bowl" hai, to foam-bowls.jpg lagegi.
// ============================================

const foamRules = [
  ['egg', 'foam-egg-tray'],
  ['cup', 'eps-foam-cup'],
  ['portion', 'foam-portion-tray'],
  ['soup bowl', 'foam-bowls'],
  ['deep plate', 'foam-bowls'],
  ['plate', 'foam-plates'],
  ['burger', 'burger-box'],
  ['biryani', 'foam-containers'],
  ['hot dog', 'foam-containers'],
  ['box', 'foam-box'],
  ['tray', 'foam-tray'],
];

const rules = {
  foam: foamRules,
  'foam-diamond': foamRules,
  takeaway: [
    ['dip pot', 'dips-black'],
    ['round container', 'round-clear-container'],
    ['rectangular', 'clear-container'],
    ['square', 'food-containers'],
  ],
  clear: [
    ['printed', 'printed-cups'],
    ['flat / dome', 'dome-lid-cups'],
    ['dome lid', 'dome-lid'],
    ['coffee lid', 'coffee-lid'],
    ['flat lid', 'flat-lid'],
    ['bowl', 'pp-bowl'],
    ['pet glass', 'clear-cups'],
    ['glass', 'pp-glass'],
  ],
  bakery: [
    ['egg', 'egg-tray'],
    ['meat tray', 'black-tray'],
    ['ketchup', 'ketchup-tray'],
    ['portion plate', 'portion-plate'],
    ['(pet)', 'crystal-plate'],
    ['(hips)', 'hips-plate'],
    ['cake box', 'round-clear-container'],
    ['pastry box', 'round-hinged'],
    ['fruit cake box', 'round-hinged'],
    ['tray', 'cake-tray'],
    ['', 'clear-clamshell'], // baaki sab hinged containers / boxes
  ],
  cutlery: [
    ['stirrer', 'stirrer'],
    ['ice cream', 'color-spoons'],
    ['taster', 'color-spoons'],
    ['(b&r)', 'color-spoons'],
    ['colour', 'color-spoons'],
    ['premium', 'black-cutlery'],
    ['sandblast', 'white-cutlery'],
    ['fork', 'black-fork'],
    ['knife', 'black-cutlery'],
    ['spork', 'black-cutlery'],
    ['', 'clear-cutlery'], // baaki sab spoons
  ],
  crystal: [
    ['jug', 'crystal-jug'],
    ['plate', 'crystal-plate'],
    ['pp glass', 'clear-cups'],
    ['glass', 'acrylic-products'],
  ],
    cling: [
    ['30cm', 'cling-30'],
    ['45cm', 'cling-45'],
    ['', 'cling-30'],
  ],
};

// categoryId = 'foam', 'clear' waghera; item = products.js ka item
export function photoFor(categoryId, item) {
  const name = item.name.toLowerCase();
  const match = (rules[categoryId] || []).find(([word]) => name.includes(word));
  return match ? `/images/items/${match[1]}.jpg` : item.image;
}