const PRODUCTS = [
  // --- LADIES CATEGORY ---
  {
    id: 'l1',
    category: 'ladies',
    subcategory: 'nightwear',
    name: 'Silk Satin Camisole Set',
    description: 'Ultra-soft, premium silk satin matching top and shorts set with delicate lace trim.',
    price: 29.90,
    salePrice: 19.90,
    isSale: true,
    tag: 'BESTSELLER',
    image: 'assets/category-ladies.png'
  },
  {
    id: 'l2',
    category: 'ladies',
    subcategory: 'nightwear',
    name: 'Organic Cotton Night Shirt',
    description: 'Relaxed-fit classic button-down night shirt made from breathable 100% organic cotton.',
    price: 24.90,
    isSale: false,
    tag: 'NEW IN',
    image: 'assets/category-ladies.png'
  },
  {
    id: 'l3',
    category: 'ladies',
    subcategory: 'tops',
    name: 'Linen Blend Wrap Top',
    description: 'Chic, breathable linen-blend wrap blouse featuring adjustable side-tie closure.',
    price: 19.90,
    salePrice: 14.90,
    isSale: true,
    tag: 'HOMELY WEAR',
    image: 'assets/category-ladies.png'
  },
  {
    id: 'l4',
    category: 'ladies',
    subcategory: 'tops',
    name: 'Ribbed Cotton Tee',
    description: 'Everyday crewneck tee in a soft ribbed organic cotton stretch fabric.',
    price: 12.90,
    isSale: false,
    tag: 'ESSENTIALS',
    image: 'assets/category-ladies.png'
  },
  {
    id: 'l5',
    category: 'ladies',
    subcategory: 'jeans',
    name: 'Sleek Wide-Leg Denim',
    description: 'High-waisted wide-leg jeans in light wash, durable rigid cotton denim.',
    price: 34.90,
    isSale: false,
    tag: 'TRENDING',
    image: 'assets/category-ladies.png'
  },
  {
    id: 'l6',
    category: 'ladies',
    subcategory: 'churidhar',
    name: 'Classic Embroidered Churidhar',
    description: 'Elegant cotton churidhar set featuring traditional embroidery and dynamic matching dupatta.',
    price: 39.90,
    salePrice: 29.90,
    isSale: true,
    tag: 'BESTSELLER',
    image: 'assets/category-ladies.png'
  },
  {
    id: 'l7',
    category: 'ladies',
    subcategory: 'shawls',
    name: 'Soft Cashmere Blend Shawl',
    description: 'Warm, lightweight cashmere-blend shawl with fine fringe details.',
    price: 19.90,
    isSale: false,
    tag: 'WINTER WEAR',
    image: 'assets/category-ladies.png'
  },
  {
    id: 'l8',
    category: 'ladies',
    subcategory: 'pyjamas',
    name: 'Flannel Check Pyjama Pants',
    description: 'Cozy lounge pants in soft brushed flannel cotton with drawstring elastic waist.',
    price: 19.90,
    salePrice: 12.90,
    isSale: true,
    tag: 'COZY',
    image: 'assets/category-ladies.png'
  },
  {
    id: 'l9',
    category: 'ladies',
    subcategory: 'skirts',
    name: 'A-Line Denim Midi Skirt',
    description: 'High-waisted A-line skirt with a front slit and classic 5-pocket denim styling.',
    price: 27.90,
    isSale: false,
    tag: 'CLASSIC',
    image: 'assets/category-ladies.png'
  },

  // --- KIDS CATEGORY ---
  {
    id: 'k1',
    category: 'kids',
    subcategory: 'jeans',
    name: 'Kids Straight-Fit Jeans',
    description: 'Sturdy, comfortable straight-fit jeans with adjustable elastic waistband.',
    price: 19.90,
    salePrice: 12.90,
    isSale: true,
    tag: 'DURABLE',
    image: 'assets/category-kids.png'
  },
  {
    id: 'k2',
    category: 'kids',
    subcategory: 'shirts',
    name: 'Cotton Poplin Check Shirt',
    description: 'Smart button-down check shirt in light and breathable cotton poplin.',
    price: 14.90,
    isSale: false,
    tag: 'SMART CASUAL',
    image: 'assets/category-kids.png'
  },
  {
    id: 'k3',
    category: 'kids',
    subcategory: 'tops',
    name: 'Kids Floral Ruffle Blouse',
    description: 'Charming cotton ruffle-shoulder blouse featuring hand-painted floral motifs.',
    price: 12.90,
    isSale: false,
    tag: 'NEW IN',
    image: 'assets/category-kids.png'
  },
  {
    id: 'k4',
    category: 'kids',
    subcategory: 'skirts',
    name: 'Tulle Layered Skirt',
    description: 'Fun layered tulle skirt with a comfortable glittery elastic waistband.',
    price: 15.90,
    salePrice: 9.90,
    isSale: true,
    tag: 'PARTY',
    image: 'assets/category-kids.png'
  },
  {
    id: 'k5',
    category: 'kids',
    subcategory: 'toys',
    name: 'Organic Cotton Soft Teddy Bear',
    description: 'Hypoallergenic soft knit teddy bear, safe for newborns and infants.',
    price: 14.90,
    isSale: false,
    tag: 'ORGANIC',
    image: 'assets/category-kids.png'
  },
  {
    id: 'k6',
    category: 'kids',
    subcategory: 'toys',
    name: 'Wooden Building Blocks Set',
    description: '24-piece natural wood building blocks in various geometric shapes.',
    price: 19.90,
    isSale: false,
    tag: 'CREATIVE',
    image: 'assets/category-kids.png'
  },
  {
    id: 'k7',
    category: 'kids',
    subcategory: 'jerseys',
    name: 'Active Quick-Dry Jersey',
    description: 'Moisture-wicking mesh jersey perfect for sports and outdoor play.',
    price: 15.90,
    isSale: false,
    tag: 'SPORTSWEAR',
    image: 'assets/category-kids.png'
  },
  {
    id: 'k8',
    category: 'kids',
    subcategory: 'trousers',
    name: 'Comfort Drawstring Chinos',
    description: 'Casual chinos in soft cotton twill with mock fly and drawstring waist.',
    price: 18.90,
    salePrice: 14.90,
    isSale: true,
    tag: 'DAILY WEAR',
    image: 'assets/category-kids.png'
  },

  // --- ACCESSORIES CATEGORY ---
  {
    id: 'a1',
    category: 'accessories',
    subcategory: 'bags',
    name: 'Minimalist Leather Tote Bag',
    description: 'Spacious structured shopper tote bag in premium grain faux leather.',
    price: 49.90,
    salePrice: 39.90,
    isSale: true,
    tag: 'PREMIUM',
    image: 'assets/category-accessories.png'
  },
  {
    id: 'a2',
    category: 'accessories',
    subcategory: 'eyewear',
    name: 'Classic Tortoise Sunglasses',
    description: 'UV400 protective sunglasses in a timeless amber tortoise-shell frame.',
    price: 14.90,
    isSale: false,
    tag: 'ESSENTIAL',
    image: 'assets/category-accessories.png'
  },
  {
    id: 'a3',
    category: 'accessories',
    subcategory: 'jewelry',
    name: 'Stacked Chain Gold Necklace',
    description: '18k gold-plated double-layered dainty chain necklace with lobster clasp.',
    price: 12.90,
    isSale: false,
    tag: '18K GOLD',
    image: 'assets/category-accessories.png'
  },
  {
    id: 'a4',
    category: 'accessories',
    subcategory: 'belts',
    name: 'Sleek Black Leather Belt',
    description: 'Fine leather dress belt featuring a brushed silver buckle.',
    price: 15.90,
    salePrice: 11.90,
    isSale: true,
    tag: 'CLASSIC',
    image: 'assets/category-accessories.png'
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PRODUCTS };
}
