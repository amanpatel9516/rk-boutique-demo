// Product catalog and dashboard mock data tailored for RK Boutique

export const categories = [
  {
    id: 'sharara-sets',
    name: 'Sharara Sets',
    count: 14,
    image: 'https://images.unsplash.com/photo-1605787020600-b9ebd5df1d07?auto=format&fit=crop&q=80&w=600',
    description: 'Designer georgette & silk sharara suits with intricate border embroidery.'
  },
  {
    id: 'designer-kurtis',
    name: 'Designer Kurtis',
    count: 28,
    image: 'https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&q=80&w=600',
    description: 'Daily wear, office wear, and festive long & short kurtis.'
  },
  {
    id: 'indo-western',
    name: 'Indo-Western',
    count: 12,
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=600',
    description: 'Palazzo crop-top sets, asymmetrical tunics, and modern capes.'
  },
  {
    id: 'jumpsuits',
    name: 'Jumpsuits',
    count: 8,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600',
    description: 'Ethnic block-print jumpsuits blending comfort with chic style.'
  },
  {
    id: 'cotton-collection',
    name: 'Cotton Collection',
    count: 22,
    image: 'https://images.unsplash.com/photo-1561414927-6d86591d0c4f?auto=format&fit=crop&q=80&w=600',
    description: 'Breezy Jaipur cotton coordinates, Anarkalis, and daily suits.'
  },
  {
    id: 'party-wear',
    name: 'Party Wear',
    count: 19,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600',
    description: 'Glamorous georgettes, rich velvet kurtas, and heavy zari outfits.'
  },
  {
    id: 'wedding-collection',
    name: 'Wedding Collection',
    count: 15,
    image: 'https://images.unsplash.com/photo-1631856955409-df9cfc1bc696?auto=format&fit=crop&q=80&w=600',
    description: 'Heavy organza lehengas, silk hand-embroidered suits, and festive ensembles.'
  }
];

export const products = [
  {
    id: 'prod-001',
    title: 'Mubina Georgette Sharara Set',
    category: 'sharara-sets',
    price: 3499,
    originalPrice: 4999,
    fabric: 'Premium Georgette',
    color: 'Fuchsia Pink',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'An elegant fuchsia pink sharara set detailed with heavy gota-patti work, styled with a fluid georgette dupatta. Perfect for pre-wedding functions and festivals.',
    images: [
      'https://images.unsplash.com/photo-1605787020600-b9ebd5df1d07?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=600'
    ],
    isBestseller: true,
    rating: 4.9,
    reviewsCount: 42
  },
  {
    id: 'prod-002',
    title: 'Mulchanderi Floral Cotton Kurti',
    category: 'designer-kurtis',
    price: 1850,
    originalPrice: 2499,
    fabric: 'Mulchanderi Cotton',
    color: 'Lilac Lavender',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Ultra-soft Mulchanderi cotton kurti in lilac lavender, featuring intricate hand-block prints and delicate Chikankari embroidery panels on the yoke.',
    images: [
      'https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1561414927-6d86591d0c4f?auto=format&fit=crop&q=80&w=600'
    ],
    isBestseller: true,
    rating: 4.8,
    reviewsCount: 38
  },
  {
    id: 'prod-003',
    title: 'Banarasi Crop Top & Palazzo Cape Set',
    category: 'indo-western',
    price: 2999,
    originalPrice: 4200,
    fabric: 'Banarasi Brocade & Georgette',
    color: 'Mustard Gold',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'A contemporary crop top crafted from luxury gold brocade, paired with solid georgette palazzos and a sheer matching cape jacket for a modern ethnic statement.',
    images: [
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600'
    ],
    isBestseller: true,
    rating: 5.0,
    reviewsCount: 15
  },
  {
    id: 'prod-004',
    title: 'Indigo Block-Print Cotton Jumpsuit',
    category: 'jumpsuits',
    price: 1999,
    originalPrice: 2800,
    fabric: '100% Pure Jaipur Cotton',
    color: 'Indigo Blue',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Breezy and modern ethnic jumpsuit in indigo blue hand-block print. Features a halter neck, elasticated drawstring waist, and functional side pockets.',
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1561414927-6d86591d0c4f?auto=format&fit=crop&q=80&w=600'
    ],
    isBestseller: false,
    rating: 4.7,
    reviewsCount: 24
  },
  {
    id: 'prod-005',
    title: 'Zari Organza Wedding Lehenga',
    category: 'wedding-collection',
    price: 5800,
    originalPrice: 8500,
    fabric: 'Premium Organza & Silk Lining',
    color: 'Powder Blue',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Stunning powder blue lehenga set in organza, shimmering with dense zari embroidery, complete with a satin silk lining, matching choli, and heavily bordered dupatta.',
    images: [
      'https://images.unsplash.com/photo-1631856955409-df9cfc1bc696?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600'
    ],
    isBestseller: true,
    rating: 4.9,
    reviewsCount: 19
  },
  {
    id: 'prod-006',
    title: 'Shanaya Velvet Zardozi Kurta Set',
    category: 'party-wear',
    price: 4200,
    originalPrice: 5999,
    fabric: 'Royal Micro-Velvet',
    color: 'Deep Maroon',
    sizes: ['M', 'L', 'XL', 'XXL'],
    description: 'A royal deep maroon micro-velvet straight kurta adorned with luxury hand-done Zardozi embroidery on the neck and cuffs. Set includes silk-blend pants.',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1605787020600-b9ebd5df1d07?auto=format&fit=crop&q=80&w=600'
    ],
    isBestseller: false,
    rating: 4.9,
    reviewsCount: 31
  },
  {
    id: 'prod-007',
    title: 'Mira Sage Green Suit Set',
    category: 'cotton-collection',
    price: 2200,
    originalPrice: 2999,
    fabric: 'Linen Cotton Blend',
    color: 'Sage Green',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Breathable linen cotton blend straight suit set in sage green. Accented with subtle lace detailing on the sleeves and bottom hem, paired with a Kota Doria dupatta.',
    images: [
      'https://images.unsplash.com/photo-1608976479524-77bfd4a7d4a7?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1561414927-6d86591d0c4f?auto=format&fit=crop&q=80&w=600'
    ],
    isBestseller: false,
    rating: 4.8,
    reviewsCount: 14
  },
  {
    id: 'prod-008',
    title: 'Royal Indigo Mirror Work Suit',
    category: 'sharara-sets',
    price: 3850,
    originalPrice: 5200,
    fabric: 'Heavy Rayon Crêpe',
    color: 'Indigo Blue',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Rich royal indigo blue flared sharara set featuring authentic mirror embroidery panels and a golden gota trim. Lightweight and incredibly comfortable for festive events.',
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1605787020600-b9ebd5df1d07?auto=format&fit=crop&q=80&w=600'
    ],
    isBestseller: false,
    rating: 4.6,
    reviewsCount: 22
  }
];

export const reviews = [
  {
    id: 1,
    name: 'Priya Sharma',
    city: 'Andheri West, Mumbai',
    rating: 5,
    text: 'Beautiful quality and perfect fitting! I ordered the Fuchsia Pink Sharara Set and it exceeded my expectations. The fabric feels very premium and looks exactly like the photo.'
  },
  {
    id: 2,
    name: 'Neha Mehta',
    city: 'Malad, Mumbai',
    rating: 5,
    text: 'Amazing collection and excellent service. I visited their Malad boutique and also ordered online. The delivery was extremely quick and the custom alterations are top-notch!'
  },
  {
    id: 3,
    name: 'Anjali Desai',
    city: 'Bandra, Mumbai',
    rating: 5,
    text: 'Exactly as shown in the pictures. The embroidery and mirror work details are beautiful. Highly recommend RK Boutique for all festival collections!'
  },
  {
    id: 4,
    name: 'Kiran Gada',
    city: 'Kandivali East, Mumbai',
    rating: 5,
    text: 'Highly recommended boutique! The Cotton Collection is super comfortable for daily wear, and their custom fitting is flawless. Excellent support on WhatsApp too.'
  }
];

// Believable and aspirational metrics for the owner
export const ownerMetrics = {
  monthlyVisitors: 12450,
  ordersCount: 386,
  revenueAmount: 482000,
  returningRate: 42,
  whatsAppOrdersCount: 215,
  leadsCount: 1120,
  averageOrderValue: 2450,
  topProduct: 'Designer Sharara Set'
};

// Initial database of customer leads (to be merged with localStorage on load)
export const initialLeads = [
  {
    id: 'lead-1',
    name: 'Riya Sen',
    phone: '9820154321',
    email: 'riya.sen@gmail.com',
    category: 'sharara-sets',
    timestamp: '2026-06-09T14:30:00Z',
    status: 'Interested',
    source: 'Lead Popup'
  },
  {
    id: 'lead-2',
    name: 'Kavita Patel',
    phone: '9833445566',
    email: 'kavita.patel@yahoo.com',
    category: 'wedding-collection',
    timestamp: '2026-06-09T11:15:00Z',
    status: 'Followed Up',
    source: 'Lead Popup'
  },
  {
    id: 'lead-3',
    name: 'Shweta Salve',
    phone: '9167891234',
    email: 'shweta.s@hotmail.com',
    category: 'designer-kurtis',
    timestamp: '2026-06-08T18:45:00Z',
    status: 'Interested',
    source: 'AI Assistant'
  },
  {
    id: 'lead-4',
    name: 'Divya Iyer',
    phone: '9769012345',
    email: 'divya.iyer@outlook.com',
    category: 'indo-western',
    timestamp: '2026-06-08T10:00:00Z',
    status: 'Closed',
    source: 'WhatsApp Order'
  },
  {
    id: 'lead-5',
    name: 'Meera Rajput',
    phone: '9819765432',
    email: 'meera.rajput@gmail.com',
    category: 'party-wear',
    timestamp: '2026-06-07T16:20:00Z',
    status: 'Interested',
    source: 'Lead Popup'
  }
];

export const initialOrders = [
  {
    id: 'RKB-5892',
    customerName: 'Poonam Shah',
    phone: '9920334455',
    items: 'Gulnaaz Georgette Sharara Set (M)',
    total: 3499,
    status: 'Delivered',
    date: '2026-06-09'
  },
  {
    id: 'RKB-5891',
    customerName: 'Aarti Sawant',
    phone: '9892112233',
    items: 'Mulchanderi Floral Cotton Kurti (L)',
    total: 1850,
    status: 'Processing',
    date: '2026-06-09'
  },
  {
    id: 'RKB-5890',
    customerName: 'Tanuja Joshi',
    phone: '9768556677',
    items: 'Banarasi Crop Top Palazzo Set (S)',
    total: 2999,
    status: 'Shipped',
    date: '2026-06-08'
  },
  {
    id: 'RKB-5889',
    customerName: 'Kajal Lodha',
    phone: '9322448899',
    items: 'Zari Organza Wedding Lehenga (M)',
    total: 5800,
    status: 'Delivered',
    date: '2026-06-07'
  }
];

export const marketingCampaigns = [
  {
    id: 'camp-1',
    name: 'Diwali Festive Broadcast',
    channel: 'WhatsApp Broadcast',
    target: 'All Customers (1,120)',
    message: 'Hello [Name], celebrate Diwali in style! ✨ RK Boutique brings you a premium Festive Collection with 15% OFF on custom stitching & Sharara sets. Order on WhatsApp now!',
    sentCount: 1120,
    readRate: '96%',
    clicks: 342,
    salesGenerated: '₹84,500'
  },
  {
    id: 'camp-2',
    name: 'Sharara Set Launch',
    channel: 'WhatsApp Automated SMS',
    target: 'Category Segment: Sharara (245)',
    message: 'Hey [Name], our newest Mulberry Silk Sharara sets are live! Click to view custom sizing & order directly on WhatsApp. First 50 orders get free matching potli bags!',
    sentCount: 245,
    readRate: '98%',
    clicks: 112,
    salesGenerated: '₹38,500'
  },
  {
    id: 'camp-3',
    name: 'Abandoned Cart Recovery',
    channel: 'WhatsApp Automatic Trigger',
    target: 'High-intent users (42/month)',
    message: 'Hi [Name], we noticed you liked the [Product Name]. Would you like custom alterations or styling help? WhatsApp us back to confirm your order & get free home delivery.',
    sentCount: 42,
    readRate: '95%',
    clicks: 28,
    salesGenerated: '₹24,990 (54% recovery)'
  }
];
