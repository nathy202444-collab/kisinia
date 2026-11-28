import { BranchId, CategoryId, OrderRecord } from '../types';

export type Language = 'en' | 'sw';

export interface Translations {
  common: {
    brandSubtitle: string;
    orderNow: string;
    exploreMenu: string;
    orderOnWhatsapp: string;
    viewFullMenu: string;
    discoverMenu: string;
    seeAllSpecials: string;
    discoverStory: string;
    viewFullGallery: string;
    followInstagram: string;
    order: string;
    quickAdd: string;
    added: string;
    availableToday: string;
    soldOutToday: string;
    todaysSpecialBadge: string;
    directions: string;
    openMaps: string;
    copyAddress: string;
    addressCopied: string;
    close: string;
    prepPrefix: string;
    spicePrefix: string;
    minutesShort: string;
    languageLabel: string;
  };
  nav: {
    home: string;
    menu: string;
    story: string;
    gallery: string;
    locations: string;
    contact: string;
    mobileMenuTitle: string;
    openBasketAria: string;
    openMenuAria: string;
    closeMenuAria: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    menuCategories: string;
    branchesSocial: string;
    hoursLine: string;
    staffPortal: string;
    copyright: string;
    sampleNote: string;
    mlimaniShort: string;
    gobaShort: string;
  };
  home: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    twoLocations: string;
    serviceModes: string;
    signatureEyebrow: string;
    signatureTitle: string;
    signatureLead: string;
    signatureBody: string;
    signatureNote: string;
    exploreEyebrow: string;
    exploreTitle: string;
    exploreSubtitle: string;
    exploreNote: string;
    exploreCardLink: string;
    todaysEyebrow: string;
    todaysTitle: string;
    atmosphereTitle: string;
    storyEyebrow: string;
    storyTitle: string;
    storyBody: string;
    storyNote: string;
    findEyebrow: string;
    findTitle: string;
    addressLabel: string;
    hoursLabel: string;
    whatsappLabel: string;
    whatsappMlimani: string;
    whatsappGoba: string;
    finalCtaTitle: string;
    finalCtaSubtitle: string;
  };
  modal: {
    servingPrep: string;
    quantity: string;
    specialInstructions: string;
    instructionsPlaceholder: string;
    addToBasket: string;
    decreaseQty: string;
    increaseQty: string;
  };
  basket: {
    title: string;
    emptyMessage: string;
    notePrefix: string;
    subtotal: string;
    continueOrder: string;
  };
  menuPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    goToWhatsapp: string;
    allDishes: string;
    searchPlaceholder: string;
    todaysSpecialsToggle: string;
    emptyTitle: string;
    emptySubtitle: string;
    resetFilters: string;
  };
  storyPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pillarsEyebrow: string;
    pillarsTitle: string;
    pillars: { index: string; title: string; copy: string }[];
    craftEyebrow: string;
    craftTitle: string;
    craftBody: string;
    visitBranches: string;
  };
  galleryPage: {
    title: string;
    subtitle: string;
    followOnIg: string;
    orderPlatter: string;
    tabs: {
      all: string;
      platters: string;
      dining: string;
      kitchen: string;
    };
  };
  locationsPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    orderForBranch: string;
    emailLabel: string;
    coordinatesLabel: string;
    reserveEyebrow: string;
    reserveTitle: string;
    reserveSubtitle: string;
    receivedTitle: string;
    confirmViaWhatsapp: string;
    submitAnother: string;
    formError: string;
    branchLabel: string;
    partySizeLabel: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    dateLabel: string;
    timeLabel: string;
    occasionLabel: string;
    occasions: string[];
    notesLabel: string;
    notesPlaceholder: string;
    submitReservation: string;
  };
  orderPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addMoreDishes: string;
    orderLoggedTitle: string;
    orderRefPrefix: string;
    sampleTotal: string;
    openInWhatsapp: string;
    backToMenu: string;
    step1: string;
    step2: string;
    step3: string;
    fulfillmentModes: {
      Delivery: string;
      Pickup: string;
      'Dine-in': string;
    };
    yourName: string;
    yourNamePlaceholder: string;
    whatsappPhone: string;
    deliveryLocationLabel: string;
    dineInLocationLabel: string;
    pickupLocationLabel: string;
    deliveryPlaceholder: string;
    dineInPlaceholder: string;
    paymentPref: string;
    paymentOptions: {
      'Mobile Money (M-Pesa / Tigo Pesa)': string;
      Cash: string;
      'Card at Branch': string;
    };
    sendViaWhatsapp: string;
    confirmAndLog: string;
    itemsCount: string;
    emptyBasketMsg: string;
    addDrinkTitle: string;
    previewTitle: string;
    copyText: string;
    copied: string;
    errEmptyBasket: string;
    errMissingContact: string;
    errMissingAddress: string;
    waGreeting: string;
    waIntro: string;
    waNoItems: string;
    waSubtotal: string;
    waFulfillment: string;
    waPayment: string;
    waName: string;
    waPhone: string;
    waDeliveryArea: string;
    waNotesTable: string;
  };
  adminPage: {
    eyebrow: string;
    title: string;
    tabMenu: string;
    tabOrders: string;
    tabReservations: string;
    menuHint: string;
    resetMenu: string;
    colDish: string;
    colCategory: string;
    colPrice: string;
    colSpecial: string;
    colAvailable: string;
    featured: string;
    standard: string;
    inStock: string;
    soldOut: string;
    addDishHeading: string;
    dishNamePlaceholder: string;
    pricePlaceholder: string;
    servingPlaceholder: string;
    descPlaceholder: string;
    addDishButton: string;
    noOrdersTitle: string;
    noOrdersSubtitle: string;
    noResTitle: string;
    noResSubtitle: string;
    guestsLabel: string;
    statuses: Record<OrderRecord['status'], string>;
  };
  categories: Record<Exclude<CategoryId, 'all'>, { name: string; shortName: string; description: string }>;
  branches: Record<BranchId, { locationNumber: string; area: string; hours: string; highlights: string[] }>;
  dishes: Record<string, { name: string; description: string; servingInfo: string }>;
  galleryCaptions: Record<string, { title: string; categoryLabel: string; caption: string }>;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    common: {
      brandSubtitle: 'Dar es Salaam',
      orderNow: 'ORDER NOW',
      exploreMenu: 'EXPLORE OUR MENU',
      orderOnWhatsapp: 'ORDER ON WHATSAPP',
      viewFullMenu: 'VIEW FULL MENU',
      discoverMenu: 'DISCOVER THE MENU',
      seeAllSpecials: 'SEE ALL SPECIALS',
      discoverStory: 'DISCOVER OUR STORY',
      viewFullGallery: 'VIEW FULL GALLERY',
      followInstagram: 'FOLLOW KISINIA ON INSTAGRAM',
      order: 'Order',
      quickAdd: '+ Quick Add',
      added: 'Added',
      availableToday: 'Available today',
      soldOutToday: 'SOLD OUT TODAY',
      todaysSpecialBadge: "TODAY'S SPECIAL",
      directions: 'Directions',
      openMaps: 'Open Maps',
      copyAddress: 'Copy Address',
      addressCopied: 'Address Copied',
      close: 'Close',
      prepPrefix: 'prep',
      spicePrefix: 'Spice',
      minutesShort: 'm',
      languageLabel: 'Language',
    },
    nav: {
      home: 'Home',
      menu: 'Our Menu',
      story: 'Our Story',
      gallery: 'Gallery',
      locations: 'Locations',
      contact: 'Contact',
      mobileMenuTitle: 'Kisinia Menu',
      openBasketAria: 'Open order basket',
      openMenuAria: 'Open menu',
      closeMenuAria: 'Close navigation',
    },
    footer: {
      tagline:
        "Bring your people. We'll bring the flavour. Contemporary Tanzanian dining built around shared platters and warm hospitality.",
      quickLinks: 'Quick Links',
      menuCategories: 'Menu Categories',
      branchesSocial: 'Branches & Social',
      hoursLine: 'Hours: Daily · 11:00 AM – 11:00 PM',
      staffPortal: 'Staff Admin Portal →',
      copyright: '© 2026 Kisinia Restaurant · Dar es Salaam. All rights reserved.',
      sampleNote: 'Sample prices & branch details editable via Staff Admin Portal.',
      mlimaniShort: 'Mlimani City area',
      gobaShort: 'Goba Dangote',
    },
    home: {
      heroEyebrow: 'KISINIA RESTAURANT · DAR ES SALAAM',
      heroTitle: "Bring Your People. We'll Bring The Flavour.",
      heroSubtitle:
        'Discover memorable flavours, beautiful food and moments worth sharing at Kisinia.',
      twoLocations: 'Two Locations',
      serviceModes: 'Dine-in · Pickup · Delivery',
      signatureEyebrow: 'Signature Experience',
      signatureTitle: 'ONE TABLE. MANY FLAVOURS.',
      signatureLead: 'Good food tastes even better when shared.',
      signatureBody:
        'At Kisinia, the centrepiece is the shared platter—crafted to bring colleagues, friends, and families around one generous table. From tender charcoal-grilled goat to aromatic coastal pilau, every plate is built for conversation and second helpings.',
      signatureNote:
        'Editable proposal note: Signature platter selections can be tailored once official branch menus are confirmed.',
      exploreEyebrow: 'Explore Our Menu',
      exploreTitle: 'Something Delicious Awaits.',
      exploreSubtitle: 'Explore the flavours that bring people together.',
      exploreNote:
        "Provisional categories inspired by Kisinia's public social content (editable).",
      exploreCardLink: 'Explore',
      todaysEyebrow: "Today's Menu · Sample Specials",
      todaysTitle: 'FRESH FROM OUR KITCHEN.',
      atmosphereTitle: "MORE THAN A MEAL. IT'S A MOMENT.",
      storyEyebrow: 'Our Story',
      storyTitle: 'OUR LOVE FOR GOOD FOOD BRINGS US TOGETHER.',
      storyBody:
        'Kisinia was created around a simple Tanzanian truth: the best meals are unhurried, generous, and shared with the people who matter. Our kitchens in Dar es Salaam focus on honest fire-grilled meats, comforting rice dishes, and genuine warmth at every table.',
      storyNote:
        'Editable story placeholder — ready for verified founding milestones and owner notes.',
      findEyebrow: 'Find Your Kisinia',
      findTitle: 'YOUR TABLE IS WAITING.',
      addressLabel: 'Address:',
      hoursLabel: 'Hours:',
      whatsappLabel: 'WhatsApp:',
      whatsappMlimani: 'WhatsApp Mlimani',
      whatsappGoba: 'WhatsApp Goba',
      finalCtaTitle: 'GOOD FOOD IS BETTER TOGETHER.',
      finalCtaSubtitle: 'Make your next meal a Kisinia experience.',
    },
    modal: {
      servingPrep: 'mins',
      quantity: 'Quantity',
      specialInstructions: 'Special instructions (optional)',
      instructionsPlaceholder: 'e.g. Extra kachumbari, medium spice',
      addToBasket: 'ADD TO BASKET',
      decreaseQty: 'Decrease quantity',
      increaseQty: 'Increase quantity',
    },
    basket: {
      title: 'Your Order Basket',
      emptyMessage:
        'Your basket is empty. Add a platter or dish to start your WhatsApp order.',
      notePrefix: 'Note:',
      subtotal: 'Sample Subtotal',
      continueOrder: 'CONTINUE TO ORDER DETAILS',
    },
    menuPage: {
      eyebrow: 'Kisinia Kitchen · Dar es Salaam',
      title: 'OUR MENU & SHARED PLATTERS',
      subtitle:
        'Charcoal-grilled goat, generous shared platters, coastal spiced pilau, and chilled tropical coolers prepared fresh daily across Mlimani and Goba.',
      goToWhatsapp: 'GO TO WHATSAPP ORDER',
      allDishes: 'All Dishes',
      searchPlaceholder: 'Search platters, pilau, mbuzi...',
      todaysSpecialsToggle: "Today's Specials",
      emptyTitle: 'No dishes matched your filter',
      emptySubtitle:
        'Try clearing your search or switching back to all menu categories.',
      resetFilters: 'RESET FILTERS',
    },
    storyPage: {
      eyebrow: 'Our Story · Dar es Salaam',
      title: 'OUR LOVE FOR GOOD FOOD BRINGS US TOGETHER.',
      subtitle:
        'Kisinia began with a straightforward belief: great Tanzanian hospitality happens around one generous table where everyone eats well and nobody rushes home.',
      pillarsEyebrow: 'What Defines Kisinia',
      pillarsTitle: 'CRAFTED FOR CONVERSATION AND SECOND HELPINGS.',
      pillars: [
        {
          index: '01.',
          title: 'The Shared Platter Tradition',
          copy: 'In Tanzania, the word kisinia speaks to abundance placed at the centre of the table. Rather than dividing dinner into isolated plates, we build generous trays meant for reaching across, passing warm flatbread, and lingering together.',
        },
        {
          index: '02.',
          title: 'Hardwood Fire & Coastal Spice',
          copy: 'Our grill masters start with slow-marinated local cuts seared over seasoned hardwood charcoal, paired with rice steamed in whole cardamom, cinnamon, and caramelized shallots.',
        },
        {
          index: '03.',
          title: 'Two Neighbourhood Homes in Dar',
          copy: 'From busy midday lunches near Mlimani City to open-air evening gatherings at Goba Dangote, both kitchens share one commitment: warm service, generous portions, and honest flavour.',
        },
      ],
      craftEyebrow: 'From Fire to Table',
      craftTitle: 'HONEST INGREDIENTS. UNHURRIED HOSPITALITY.',
      craftBody:
        'Every morning our prep teams press fresh passion fruit and tamarind, chop crisp tomatoes and red onions for kachumbari, and stoke the charcoal pits well before lunch service. Whether you dine in with ten friends or order a platter home for Friday night, the care stays identical.',
      visitBranches: 'VISIT OUR BRANCHES',
    },
    galleryPage: {
      title: "MORE THAN A MEAL. IT'S A MOMENT.",
      subtitle:
        'Scenes from our dining rooms, charcoal grills, and shared platters in Mlimani City and Goba Dangote.',
      followOnIg: 'FOLLOW ON INSTAGRAM',
      orderPlatter: 'ORDER A PLATTER',
      tabs: {
        all: 'All Moments',
        platters: 'Platters & Food',
        dining: 'Dining & Atmosphere',
        kitchen: 'Kitchen & Fire',
      },
    },
    locationsPage: {
      eyebrow: 'Locations & Contact',
      title: 'YOUR TABLE IS WAITING IN DAR ES SALAAM.',
      subtitle:
        'Visit either of our Dar es Salaam branches for dine-in platters, quick pickup, or neighbourhood delivery.',
      orderForBranch: 'Order for',
      emailLabel: 'Email:',
      coordinatesLabel: 'Coordinates:',
      reserveEyebrow: 'Reserve or Inquire',
      reserveTitle: 'BOOK A GROUP TABLE OR EVENT PLATTER.',
      reserveSubtitle:
        'Planning a birthday dinner, office team lunch, or family celebration? Reserve your table below or message +255 685 919 313 directly on WhatsApp.',
      receivedTitle: 'Table Request Received',
      confirmViaWhatsapp: 'CONFIRM VIA WHATSAPP',
      submitAnother: 'SUBMIT ANOTHER REQUEST',
      formError: 'Please enter your name, phone number, and preferred date.',
      branchLabel: 'Branch',
      partySizeLabel: 'Party Size',
      fullNameLabel: 'Full Name *',
      fullNamePlaceholder: 'e.g. Asha Mwangi',
      phoneLabel: 'Phone / WhatsApp *',
      dateLabel: 'Preferred Date *',
      timeLabel: 'Preferred Time',
      occasionLabel: 'Occasion',
      occasions: [
        'Family / Friends Dinner',
        'Birthday Celebration',
        'Corporate / Team Lunch',
        'Weekend Platter Night',
      ],
      notesLabel: 'Seating or Platter Notes',
      notesPlaceholder: 'Courtyard seating, pre-ordered platters, allergies...',
      submitReservation: 'REQUEST RESERVATION',
    },
    orderPage: {
      eyebrow: 'WhatsApp & Direct Branch Order',
      title: 'COMPLETE YOUR KISINIA ORDER.',
      subtitle:
        'Choose your preferred Dar es Salaam branch, review your dishes, and send your formatted order directly to WhatsApp or log it with our kitchen.',
      addMoreDishes: '+ ADD MORE DISHES',
      orderLoggedTitle: 'Order Logged for',
      orderRefPrefix: 'Order Reference',
      sampleTotal: 'Sample Total',
      openInWhatsapp: 'OPEN IN WHATSAPP',
      backToMenu: 'BACK TO MENU',
      step1: '1. Choose Your Branch',
      step2: '2. How Would You Like Your Order?',
      step3: '3. Customer Details',
      fulfillmentModes: {
        Delivery: 'Delivery',
        Pickup: 'Pickup',
        'Dine-in': 'Dine-in',
      },
      yourName: 'Your Name *',
      yourNamePlaceholder: 'e.g. Juma Hassan',
      whatsappPhone: 'WhatsApp / Phone Number *',
      deliveryLocationLabel: 'Delivery Location / Landmark in Dar es Salaam *',
      dineInLocationLabel: 'Arrival Time & Party Size (optional)',
      pickupLocationLabel: 'Preferred Pickup Time (optional)',
      deliveryPlaceholder: 'e.g. Mikocheni B, near Rose Garden',
      dineInPlaceholder: 'e.g. Arriving at 7:30 PM, table for 5',
      paymentPref: 'Payment Preference',
      paymentOptions: {
        'Mobile Money (M-Pesa / Tigo Pesa)': 'Mobile Money (M-Pesa / Tigo Pesa)',
        Cash: 'Cash',
        'Card at Branch': 'Card at Branch',
      },
      sendViaWhatsapp: 'SEND VIA WHATSAPP',
      confirmAndLog: 'CONFIRM & LOG ORDER',
      itemsCount: 'items',
      emptyBasketMsg:
        'Your basket is currently empty. Add items from the menu or quick-add a drink below.',
      addDrinkTitle: 'Add a Chilled Drink',
      previewTitle: 'WhatsApp Message Preview',
      copyText: 'Copy Text',
      copied: 'Copied!',
      errEmptyBasket:
        'Your basket is empty. Add at least one dish before placing an order.',
      errMissingContact:
        'Please enter your name and phone number so our branch can confirm.',
      errMissingAddress:
        'Please enter your Dar es Salaam delivery neighbourhood or street.',
      waGreeting: 'Hello Kisinia Restaurant',
      waIntro: "I'd like to place an order:",
      waNoItems: '(No items selected yet)',
      waSubtotal: 'Sample Subtotal',
      waFulfillment: 'Fulfillment',
      waPayment: 'Payment',
      waName: 'Name',
      waPhone: 'Phone',
      waDeliveryArea: 'Delivery Area',
      waNotesTable: 'Notes / Table',
    },
    adminPage: {
      eyebrow: 'Kisinia Operations · Staff Portal',
      title: 'MENU, ORDERS & TABLE REQUESTS',
      tabMenu: 'Menu Catalog',
      tabOrders: 'Orders',
      tabReservations: 'Reservations',
      menuHint:
        'Changes made here update the live menu, homepage specials, and WhatsApp order builder immediately.',
      resetMenu: 'Reset Sample Menu',
      colDish: 'Dish',
      colCategory: 'Category',
      colPrice: 'Price (TZS)',
      colSpecial: "Today's Special",
      colAvailable: 'Available Today',
      featured: 'Featured',
      standard: 'Standard',
      inStock: 'In Stock',
      soldOut: 'Sold Out',
      addDishHeading: 'Add New Menu Item',
      dishNamePlaceholder: 'Dish name',
      pricePlaceholder: 'Price in TZS',
      servingPlaceholder: 'Serving size (e.g. Serves 2)',
      descPlaceholder: 'Short dish description...',
      addDishButton: 'ADD DISH TO MENU',
      noOrdersTitle: 'No logged orders yet',
      noOrdersSubtitle:
        'Orders submitted through the Order Now page appear here for kitchen tracking.',
      noResTitle: 'No table requests yet',
      noResSubtitle:
        'Table bookings submitted on the Locations & Contact page appear here.',
      guestsLabel: 'Guests',
      statuses: {
        Pending: 'Pending',
        Preparing: 'Preparing',
        Ready: 'Ready',
        Completed: 'Completed',
      },
    },
    categories: {
      platters: {
        name: 'Kisinia Platters',
        shortName: 'Kisinia Platters',
        description: 'Generous shared trays for groups and celebrations.',
      },
      mbuzi: {
        name: 'Mbuzi Specials',
        shortName: 'Mbuzi Specials',
        description: 'Tender slow-roasted and charcoal-grilled goat cuts.',
      },
      rice: {
        name: 'Rice & Meals',
        shortName: 'Rice & Meals',
        description: 'Fragrant spiced pilau, biriani, and accompaniments.',
      },
      grill: {
        name: 'Grill & BBQ',
        shortName: 'Grill & BBQ',
        description: 'Smoky mishkaki, chicken cuts, and nyama choma.',
      },
      drinks: {
        name: 'Refreshments',
        shortName: 'Refreshments',
        description: 'Fresh tropical juices, mocktails, and chilled sodas.',
      },
    },
    branches: {
      mlimani: {
        locationNumber: 'Location 01',
        area: 'Mlimani City area, Dar es Salaam.',
        hours: 'Daily · 11:00 AM – 11:00 PM',
        highlights: [
          'Group platter tables for 4–14 guests',
          'Lunch express & evening charcoal grill',
          'Easy parking & direct pickup counter',
        ],
      },
      goba: {
        locationNumber: 'Location 02',
        area: 'Goba Dangote, Dar es Salaam.',
        hours: 'Daily · 11:30 AM – 11:30 PM',
        highlights: [
          'Open-air evening courtyard seating',
          'Weekend live charcoal pit & family trays',
          'Fast neighbourhood delivery across Goba & Mbezi',
        ],
      },
    },
    dishes: {
      'kisinia-family-platter': {
        name: 'Kisinia Family Platter',
        description:
          'Sample price · Charcoal goat, spiced chicken, pilau, plantains & kachumbari.',
        servingInfo: 'Serves 4–5 · Sample dish',
      },
      'mbuzi-choma-ndizi': {
        name: 'Mbuzi Choma & Ndizi',
        description:
          'Sample price · Tender roasted goat ribs with crispy fried plantains and lime.',
        servingInfo: 'Serves 1–2 · Sample dish',
      },
      'dar-beef-pilau-special': {
        name: 'Dar Beef Pilau Special',
        description:
          'Sample price · Aromatic spiced basmati rice with braised beef and kachumbari.',
        servingInfo: 'Single plate · Sample dish',
      },
      'kisinia-duo-tray': {
        name: 'Kisinia Duo Tray',
        description:
          'Charcoal beef mishkaki, half grilled chicken, spiced pilau, chips masala & fresh salsa.',
        servingInfo: 'Serves 2–3 · Sample dish',
      },
      'grand-karamu-feast': {
        name: 'Grand Karamu Feast Tray',
        description:
          'Full celebration kisinia with mbuzi ribs, beef mishkaki, whole grilled chicken, coastal pilau, roasted ndizi & two sauces.',
        servingInfo: 'Serves 6–8 · Celebration tray',
      },
      'mbuzi-wet-fry-ugali': {
        name: 'Mbuzi Wet Fry & Ugali',
        description:
          'Slow-simmered goat cuts tossed with sweet bell peppers, onions, fresh coriander, and warm white ugali.',
        servingInfo: 'Single generous portion',
      },
      'coastal-chicken-biriani': {
        name: 'Coastal Chicken Biriani',
        description:
          'Layered saffron-kissed basmati rice with spiced roast chicken leg, caramelized onions & chilled raita.',
        servingInfo: 'Single plate · Friday & daily favourite',
      },
      'chips-mayai-kuku': {
        name: 'Chips Masala & Charcoal Kuku',
        description:
          'Crispy hand-cut potatoes tossed in tomato-garlic masala alongside quarter flame-grilled chicken.',
        servingInfo: 'Single plate · Comfort classic',
      },
      'mishkaki-skewers-board': {
        name: 'Smoky Beef Mishkaki Board',
        description:
          'Six tender marinated beef skewers seared over hardwood charcoal with tamarind glaze and toasted chapati.',
        servingInfo: '6 skewers · Great for sharing',
      },
      'kuku-choma-half': {
        name: 'Half Kuku Choma & Chips',
        description:
          'Citrus-garlic marinated half chicken grilled over open flame, served with golden fries and pili-pili.',
        servingInfo: 'Serves 1–2',
      },
      'passion-mint-cooler': {
        name: 'Fresh Passion & Mint Cooler',
        description:
          'Pressed Tanzanian passion fruit over crushed ice with garden mint and a hint of lime.',
        servingInfo: '450ml chilled glass',
      },
      'tamarind-ginger-spritz': {
        name: 'Ukwaju Ginger Spritz',
        description:
          'House-steeped coastal tamarind (ukwaju) balanced with fresh ginger root and sparkling soda.',
        servingInfo: '450ml chilled glass',
      },
    },
    galleryCaptions: {
      'gal-1': {
        title: 'Signature Kisinia Shared Tray',
        categoryLabel: 'Platters & Food',
        caption:
          'Charcoal-grilled cuts, golden ndizi, spiced pilau, and crisp kachumbari arranged for the whole table.',
      },
      'gal-2': {
        title: 'Evening Dining Room at Kisinia',
        categoryLabel: 'Dining & Atmosphere',
        caption:
          'Warm bronze lighting and unhurried communal tables built for evening conversations.',
      },
      'gal-3': {
        title: 'Plating Fresh off the Grill',
        categoryLabel: 'Kitchen & Fire',
        caption:
          'Every platter leaves the pass hot, carved to share, and finished with fresh lime and herbs.',
      },
      'gal-4': {
        title: 'Hardwood Charcoal Flame',
        categoryLabel: 'Kitchen & Fire',
        caption:
          'Slow-seared beef mishkaki and marinated ribs over glowing East African hardwood embers.',
      },
      'gal-5': {
        title: 'Wooden Platter Service',
        categoryLabel: 'Platters & Food',
        caption:
          'Crafted wooden trays paired with dipping sauces, roasted plantains, and warm flatbread.',
      },
      'gal-6': {
        title: 'Tropical Pressed Refreshments',
        categoryLabel: 'Platters & Food',
        caption:
          'Cold-pressed passion, mango, and ukwaju coolers poured fresh throughout service.',
      },
      'gal-7': {
        title: 'Goba Courtyard Hospitality',
        categoryLabel: 'Dining & Atmosphere',
        caption:
          'Breezy outdoor terrace seating at our Goba Dangote branch for sunset dinners.',
      },
      'gal-8': {
        title: 'Mlimani Dining Lounge',
        categoryLabel: 'Dining & Atmosphere',
        caption:
          'Welcoming tables near Mlimani City for team lunches, birthdays, and weekend catch-ups.',
      },
      'gal-9': {
        title: 'Coastal Spiced Pilau',
        categoryLabel: 'Platters & Food',
        caption:
          'Whole cardamom, cloves, and caramelized shallots folded into fragrant long-grain basmati.',
      },
    },
  },
  sw: {
    common: {
      brandSubtitle: 'Dar es Salaam',
      orderNow: 'AGIZA SASA',
      exploreMenu: 'TAZAMA MENYU YETU',
      orderOnWhatsapp: 'AGIZA WHATSAPP',
      viewFullMenu: 'TAZAMA MENYU KAMILI',
      discoverMenu: 'GUNDUA MENYU',
      seeAllSpecials: 'ONA VYAKULA MAALUM',
      discoverStory: 'SOMA HISTORIA YETU',
      viewFullGallery: 'TAZAMA PICHA ZOTE',
      followInstagram: 'TUFUATE INSTAGRAM',
      order: 'Agiza',
      quickAdd: '+ Ongeza',
      added: 'Imeongezwa',
      availableToday: 'Inapatikana leo',
      soldOutToday: 'IMEISHA LEO',
      todaysSpecialBadge: 'MAALUM YA LEO',
      directions: 'Maelekezo',
      openMaps: 'Fungua Ramani',
      copyAddress: 'Nakili Anwani',
      addressCopied: 'Anwani Imenakiliwa',
      close: 'Funga',
      prepPrefix: 'maandalizi',
      spicePrefix: 'Pilipili',
      minutesShort: 'dak',
      languageLabel: 'Lugha',
    },
    nav: {
      home: 'Nyumbani',
      menu: 'Menyu Yetu',
      story: 'Historia Yetu',
      gallery: 'Picha',
      locations: 'Matawi',
      contact: 'Mawasiliano',
      mobileMenuTitle: 'Menyu ya Kisinia',
      openBasketAria: 'Fungua kapu la oda',
      openMenuAria: 'Fungua menyu',
      closeMenuAria: 'Funga menyu',
    },
    footer: {
      tagline:
        'Leta watu wako. Tutaleta ladha. Mkahawa wa kisasa wa Kitanzania uliojengwa juu ya sinia za kushiriki na ukarimu wa dhati.',
      quickLinks: 'Viungo vya Haraka',
      menuCategories: 'Aina za Vyakula',
      branchesSocial: 'Matawi na Mitandao',
      hoursLine: 'Saa za Kazi: Kila Siku · 11:00 Asubuhi – 11:00 Usiku',
      staffPortal: 'Mfumo wa Wahudumu →',
      copyright: '© 2026 Kisinia Restaurant · Dar es Salaam. Haki zote zimehifadhiwa.',
      sampleNote: 'Bei za mfano na taarifa za matawi zinaweza kubadilishwa kupitia Mfumo wa Wahudumu.',
      mlimaniShort: 'Eneo la Mlimani City',
      gobaShort: 'Goba Dangote',
    },
    home: {
      heroEyebrow: 'KISINIA RESTAURANT · DAR ES SALAAM',
      heroTitle: 'Leta Watu Wako. Tutaleta Ladha.',
      heroSubtitle:
        'Gundua ladha za kukumbukwa, chakula kizuri na nyakati za kushiriki pamoja Kisinia.',
      twoLocations: 'Matawi Mawili',
      serviceModes: 'Kula Hapa · Chukua · Uletewe',
      signatureEyebrow: 'Uzoefu Wetu Maalum',
      signatureTitle: 'MEZA MOJA. LADHA NYINGI.',
      signatureLead: 'Chakula kizuri kinapendeza zaidi kikishirikiwa.',
      signatureBody:
        'Katika Kisinia, kiini chetu ni sinia ya pamoja—iliyoandaliwa kuwaleta wafanyakazi wenzako, marafiki, na familia kwenye meza moja yenye ukarimu. Kuanzia nyama laini ya mbuzi wa kuchoma hadi pilau yenye harufu ya pwani, kila sahani imeundwa kwa mazungumzo na nyongeza.',
      signatureNote:
        'Kumbuka: Chaguo za sinia maalum zinaweza kurekebishwa kulingana na menyu rasmi za matawi.',
      exploreEyebrow: 'Chunguza Menyu Yetu',
      exploreTitle: 'Kuna Kitu Kitamu Kinakusubiri.',
      exploreSubtitle: 'Gundua ladha zinazowaleta watu pamoja.',
      exploreNote:
        'Makundi ya awali yaliyoongozwa na maudhui ya kijamii ya Kisinia (yanaweza kuhaririwa).',
      exploreCardLink: 'Fungua',
      todaysEyebrow: 'Menyu ya Leo · Vyakula Maalum',
      todaysTitle: 'KUTOKA JIKONI KWETU SASA.',
      atmosphereTitle: 'ZAIDI YA CHAKULA. NI WAKATI WA KIPEKEE.',
      storyEyebrow: 'Historia Yetu',
      storyTitle: 'UPENDO WETU KWA CHAKULA KIZURI UNATULETA PAMOJA.',
      storyBody:
        'Kisinia ilianzishwa juu ya ukweli rahisi wa Kitanzania: milo bora ni ile isiyo na haraka, yenye ukarimu, na inayoshirikiwa na watu muhimu. Jiko letu la Dar es Salaam linalenga nyama halisi za kuchoma kwenye mkaa, wali wenye ladha, na uchangamfu katika kila meza.',
      storyNote:
        'Sehemu ya historia inayoweza kuhaririwa — tayari kwa hatua kuu za kuanzishwa na maelezo ya mmiliki.',
      findEyebrow: 'Pata Kisinia Yako',
      findTitle: 'MEZA YAKO INAKUSUBIRI.',
      addressLabel: 'Anwani:',
      hoursLabel: 'Saa:',
      whatsappLabel: 'WhatsApp:',
      whatsappMlimani: 'WhatsApp Mlimani',
      whatsappGoba: 'WhatsApp Goba',
      finalCtaTitle: 'CHAKULA KIZURI NI BORA TUKIWA PAMOJA.',
      finalCtaSubtitle: 'Fanya mlo wako ujao uwe uzoefu wa Kisinia.',
    },
    modal: {
      servingPrep: 'dak',
      quantity: 'Idadi',
      specialInstructions: 'Maelezo maalum (si lazima)',
      instructionsPlaceholder: 'mf. Kachumbari zaidi, pilipili kiasi',
      addToBasket: 'WEKA KWENYE KAPU',
      decreaseQty: 'Punguza idadi',
      increaseQty: 'Ongeza idadi',
    },
    basket: {
      title: 'Kapu Lako la Oda',
      emptyMessage:
        'Kapu lako halina kitu. Ongeza sinia au chakula ili kuanza oda yako ya WhatsApp.',
      notePrefix: 'Maelezo:',
      subtotal: 'Jumla ya Awali',
      continueOrder: 'ENDELEA KUKAMILISHA ODA',
    },
    menuPage: {
      eyebrow: 'Jiko la Kisinia · Dar es Salaam',
      title: 'MENYU YETU NA SINIA ZA PAMOJA',
      subtitle:
        'Mbuzi wa kuchoma kwenye mkaa, sinia kubwa za kushiriki, pilau yenye viungo vya pwani, na vinywaji baridi vya matunda vinavyoandaliwa kila siku Mlimani na Goba.',
      goToWhatsapp: 'NENDA KWENYE ODA YA WHATSAPP',
      allDishes: 'Vyakula Vyote',
      searchPlaceholder: 'Tafuta sinia, pilau, mbuzi...',
      todaysSpecialsToggle: 'Maalum ya Leo',
      emptyTitle: 'Hakuna chakula kilicholingana na utafutaji wako',
      emptySubtitle:
        'Jaribu kufuta maneno ya utafutaji au rudi kwenye makundi yote ya menyu.',
      resetFilters: 'ONDOA VICHUJIO',
    },
    storyPage: {
      eyebrow: 'Historia Yetu · Dar es Salaam',
      title: 'UPENDO WETU KWA CHAKULA KIZURI UNATULETA PAMOJA.',
      subtitle:
        'Kisinia ilianza kwa imani rahisi: ukarimu bora wa Kitanzania hutokea kwenye meza moja kubwa ambapo kila mtu anakula vizuri bila haraka.',
      pillarsEyebrow: 'Kinachotutambulisha Kisinia',
      pillarsTitle: 'IMEUNDWA KWA MAZUNGUMZO NA NYONGEZA.',
      pillars: [
        {
          index: '01.',
          title: 'Utamaduni wa Sinia ya Pamoja',
          copy: 'Nchini Tanzania, neno kisinia linaashiria wingi na ukarimu uliowekwa katikati ya meza. Badala ya kutenganisha sahani, tunaandaa sinia kubwa za kushirikiana na kufurahia pamoja.',
        },
        {
          index: '02.',
          title: 'Moto wa Mkaa na Viungo vya Pwani',
          copy: 'Wapishi wetu huchoma nyama laini zilizolowekwa vizuri juu ya mkaa wa miti migumu, zikiambatana na wali wa iliki, mdalasini, na vitunguu vilivyokaangwa taratibu.',
        },
        {
          index: '03.',
          title: 'Matawi Mawili Dar es Salaam',
          copy: 'Kuanzia chakula cha mchana karibu na Mlimani City hadi mikutano ya jioni hewani kule Goba Dangote, majiko yote mawili yanatoa huduma yenye joto na ladha ya kweli.',
        },
      ],
      craftEyebrow: 'Kutoka Motoni Hadi Mezani',
      craftTitle: 'VIUNGO HALISI. UKARIMU USIO NA HARAKA.',
      craftBody:
        'Kila asubuhi timu zetu hukamua juisi mpya ya pasheni na ukwaju, hukata nyanya na vitunguu vyekundu kwa kachumbari, na kuwasha mkaa kabla ya huduma ya mchana. Iwe unakula hapa na marafiki kumi au unaagiza nyumbani, ubora unabaki uleule.',
      visitBranches: 'TEMBELEA MATAWI YETU',
    },
    galleryPage: {
      title: 'ZAIDI YA CHAKULA. NI WAKATI WA KIPEKEE.',
      subtitle:
        'Matukio kutoka kumbi zetu za kulia chakula, majiko ya mkaa, na sinia za pamoja Mlimani City na Goba Dangote.',
      followOnIg: 'TUFUATE INSTAGRAM',
      orderPlatter: 'AGIZA SINIA',
      tabs: {
        all: 'Picha Zote',
        platters: 'Sinia & Chakula',
        dining: 'Ukumbi & Mazingira',
        kitchen: 'Jiko & Moto',
      },
    },
    locationsPage: {
      eyebrow: 'Matawi na Mawasiliano',
      title: 'MEZA YAKO INAKUSUBIRI DAR ES SALAAM.',
      subtitle:
        'Tembelea tawi lolote kati ya matawi yetu ya Dar es Salaam kwa chakula cha mezani, kuchukua haraka, au kuletewa nyumbani.',
      orderForBranch: 'Agiza kutoka',
      emailLabel: 'Barua pepe:',
      coordinatesLabel: 'Kuratibu:',
      reserveEyebrow: 'Weka Meza au Uliza',
      reserveTitle: 'WEKA MEZA YA KUNDI AU SINIA YA SHUGHULI.',
      reserveSubtitle:
        'Unapanga chakula cha siku ya kuzaliwa, mlo wa timu ya ofisi, au sherehe ya familia? Weka nafasi yako hapa chini au tuma ujumbe +255 685 919 313 moja kwa moja WhatsApp.',
      receivedTitle: 'Ombi la Meza Limepokelewa',
      confirmViaWhatsapp: 'THIBITISHA KUPITIA WHATSAPP',
      submitAnother: 'TUMA OMBI LINGINE',
      formError: 'Tafadhali weka jina lako, namba ya simu, na tarehe unayopendelea.',
      branchLabel: 'Tawi',
      partySizeLabel: 'Idadi ya Wageni',
      fullNameLabel: 'Jina Kamili *',
      fullNamePlaceholder: 'mf. Asha Mwangi',
      phoneLabel: 'Simu / WhatsApp *',
      dateLabel: 'Tarehe Unayopendelea *',
      timeLabel: 'Muda Unaopendelea',
      occasionLabel: 'Tukio',
      occasions: [
        'Chakula cha Familia / Marafiki',
        'Sherehe ya Kuzaliwa',
        'Chakula cha Ofisi / Timu',
        'Usiku wa Sinia wa Wikendi',
      ],
      notesLabel: 'Maelezo ya Meza au Sinia',
      notesPlaceholder: 'Kukaa nje, sinia za kuandaa mapema, mzio wa chakula...',
      submitReservation: 'TUMA OMBI LA MEZA',
    },
    orderPage: {
      eyebrow: 'Oda ya WhatsApp na Tawi Moja kwa Moja',
      title: 'KAMILISHA ODA YAKO YA KISINIA.',
      subtitle:
        'Chagua tawi unalopendelea Dar es Salaam, kagua vyakula vyako, kisha tuma oda yako moja kwa moja WhatsApp au uihifadhi jikoni.',
      addMoreDishes: '+ ONGEZA VYAKULA ZAIDI',
      orderLoggedTitle: 'Oda Imehifadhiwa kwa',
      orderRefPrefix: 'Namba ya Oda',
      sampleTotal: 'Jumla ya Awali',
      openInWhatsapp: 'FUNGUA WHATSAPP',
      backToMenu: 'RUDI KWENYE MENYU',
      step1: '1. Chagua Tawi Lako',
      step2: '2. Ungependa Kupataje Oda Yako?',
      step3: '3. Taarifa za Mteja',
      fulfillmentModes: {
        Delivery: 'Uletewe (Delivery)',
        Pickup: 'Chukua (Pickup)',
        'Dine-in': 'Kula Hapa',
      },
      yourName: 'Jina Lako *',
      yourNamePlaceholder: 'mf. Juma Hassan',
      whatsappPhone: 'Namba ya WhatsApp / Simu *',
      deliveryLocationLabel: 'Eneo la Kuletewa / Alama Maarufu Dar es Salaam *',
      dineInLocationLabel: 'Muda wa Kufika na Idadi ya Watu (si lazima)',
      pickupLocationLabel: 'Muda wa Kuchukua (si lazima)',
      deliveryPlaceholder: 'mf. Mikocheni B, karibu na Rose Garden',
      dineInPlaceholder: 'mf. Tunafika saa 1:30 usiku, meza ya watu 5',
      paymentPref: 'Njia ya Malipo',
      paymentOptions: {
        'Mobile Money (M-Pesa / Tigo Pesa)': 'Simu (M-Pesa / Tigo Pesa / Airtel Money)',
        Cash: 'Taslimu (Cash)',
        'Card at Branch': 'Kadi Tawini',
      },
      sendViaWhatsapp: 'TUMA KUPITIA WHATSAPP',
      confirmAndLog: 'THIBITISHA NA HIFADHI ODA',
      itemsCount: 'vipengele',
      emptyBasketMsg:
        'Kapu lako halina kitu kwa sasa. Ongeza vyakula kutoka kwenye menyu au ongeza kinywaji hapo chini.',
      addDrinkTitle: 'Ongeza Kinywaji Baridi',
      previewTitle: 'Mwonekano wa Ujumbe wa WhatsApp',
      copyText: 'Nakili Ujumbe',
      copied: 'Imenakiliwa!',
      errEmptyBasket:
        'Kapu lako halina kitu. Tafadhali ongeza angalau chakula kimoja kabla ya kutuma oda.',
      errMissingContact:
        'Tafadhali weka jina lako na namba ya simu ili tawi letu liweze kuthibitisha.',
      errMissingAddress:
        'Tafadhali weka mtaa au eneo lako la kuletewa Dar es Salaam.',
      waGreeting: 'Habari Kisinia Restaurant',
      waIntro: 'Ningependa kuweka oda ifuatayo:',
      waNoItems: '(Hakuna vyakula vilivyochaguliwa bado)',
      waSubtotal: 'Jumla ya Awali',
      waFulfillment: 'Huduma',
      waPayment: 'Malipo',
      waName: 'Jina',
      waPhone: 'Simu',
      waDeliveryArea: 'Eneo la Kuletewa',
      waNotesTable: 'Maelezo / Meza',
    },
    adminPage: {
      eyebrow: 'Uendeshaji wa Kisinia · Mfumo wa Wahudumu',
      title: 'MENYU, ODA NA MAOMBI YA MEZA',
      tabMenu: 'Orodha ya Menyu',
      tabOrders: 'Oda',
      tabReservations: 'Nafasi za Meza',
      menuHint:
        'Mabadiliko yanayofanywa hapa yanasasisha menyu, vyakula maalum vya ukurasa wa mwanzo, na oda za WhatsApp mara moja.',
      resetMenu: 'Rejesha Menyu ya Awali',
      colDish: 'Chakula',
      colCategory: 'Kundi',
      colPrice: 'Bei (TZS)',
      colSpecial: 'Maalum ya Leo',
      colAvailable: 'Kinapatikana Leo',
      featured: 'Maalum',
      standard: 'Kawaida',
      inStock: 'Kipo',
      soldOut: 'Kimeisha',
      addDishHeading: 'Ongeza Chakula Kipya',
      dishNamePlaceholder: 'Jina la chakula',
      pricePlaceholder: 'Bei kwa TZS',
      servingPlaceholder: 'Kipimo (mf. Watu 2)',
      descPlaceholder: 'Maelezo mafupi ya chakula...',
      addDishButton: 'ONGEZA KWENYE MENYU',
      noOrdersTitle: 'Bado hakuna oda zilizohifadhiwa',
      noOrdersSubtitle:
        'Oda zinazotumwa kupitia ukurasa wa Agiza Sasa zitaonekana hapa kwa ufuatiliaji wa jikoni.',
      noResTitle: 'Bado hakuna maombi ya meza',
      noResSubtitle:
        'Maombi ya meza yanayotumwa kupitia ukurasa wa Matawi na Mawasiliano yataonekana hapa.',
      guestsLabel: 'Wageni',
      statuses: {
        Pending: 'Inasubiri',
        Preparing: 'Inaandaliwa',
        Ready: 'Tayari',
        Completed: 'Imekamilika',
      },
    },
    categories: {
      platters: {
        name: 'Sinia za Kisinia',
        shortName: 'Sinia za Kisinia',
        description: 'Sinia kubwa za kushiriki kwa makundi na sherehe.',
      },
      mbuzi: {
        name: 'Vyakula vya Mbuzi',
        shortName: 'Vyakula vya Mbuzi',
        description: 'Nyama laini ya mbuzi iliyochomwa taratibu kwenye mkaa.',
      },
      rice: {
        name: 'Wali na Milo',
        shortName: 'Wali na Milo',
        description: 'Pilau yenye viungo, biriani, na viambatanisho.',
      },
      grill: {
        name: 'Nyama Choma & BBQ',
        shortName: 'Nyama Choma & BBQ',
        description: 'Mishkaki yenye harufu nzuri, kuku choma, na nyama choma.',
      },
      drinks: {
        name: 'Vinywaji Baridi',
        shortName: 'Vinywaji Baridi',
        description: 'Juisi mpya za matunda, mocktails, na soda baridi.',
      },
    },
    branches: {
      mlimani: {
        locationNumber: 'Tawi la 01',
        area: 'Eneo la Mlimani City, Dar es Salaam.',
        hours: 'Kila Siku · 11:00 Asubuhi – 11:00 Usiku',
        highlights: [
          'Meza za sinia kwa wageni 4–14',
          'Chakula cha mchana cha haraka & choma ya jioni',
          'Maegesho rahisi na sehemu ya kuchukulia oda',
        ],
      },
      goba: {
        locationNumber: 'Tawi la 02',
        area: 'Goba Dangote, Dar es Salaam.',
        hours: 'Kila Siku · 11:30 Asubuhi – 11:30 Usiku',
        highlights: [
          'Sehemu ya wazi ya kukaa jioni',
          'Jiko la mkaa la moja kwa moja wikendi & sinia za familia',
          'Huduma ya haraka ya kuletewa Goba na Mbezi',
        ],
      },
    },
    dishes: {
      'kisinia-family-platter': {
        name: 'Sinia la Familia la Kisinia',
        description:
          'Bei ya mfano · Mbuzi wa mkaa, kuku wa viungo, pilau, ndizi za kukaanga na kachumbari.',
        servingInfo: 'Kwa watu 4–5 · Mlo wa mfano',
      },
      'mbuzi-choma-ndizi': {
        name: 'Mbuzi Choma na Ndizi',
        description:
          'Bei ya mfano · Mbavu laini za mbuzi zilizochomwa na ndizi za kukaanga na ndimu.',
        servingInfo: 'Kwa watu 1–2 · Mlo wa mfano',
      },
      'dar-beef-pilau-special': {
        name: 'Pilau Maalum ya Nyama ya Dar',
        description:
          'Bei ya mfano · Wali wa basmati wenye viungo vya pwani, nyama ya ng’ombe na kachumbari.',
        servingInfo: 'Sahani moja · Mlo wa mfano',
      },
      'kisinia-duo-tray': {
        name: 'Sinia la Wawili la Kisinia',
        description:
          'Mishkaki ya ng’ombe ya mkaa, nusu kuku choma, pilau, chips masala na sosi freshi.',
        servingInfo: 'Kwa watu 2–3 · Mlo wa mfano',
      },
      'grand-karamu-feast': {
        name: 'Sinia Kubwa la Karamu',
        description:
          'Sinia kamili ya sherehe yenye mbavu za mbuzi, mishkaki, kuku mzima choma, pilau, ndizi na sosi mbili.',
        servingInfo: 'Kwa watu 6–8 · Sinia ya sherehe',
      },
      'mbuzi-wet-fry-ugali': {
        name: 'Mbuzi Wet Fry na Ugali',
        description:
          'Vipande vya mbuzi vilivyopikwa na hoho, vitunguu, giligilani freshi na ugali mweupe wa moto.',
        servingInfo: 'Sahani moja kubwa',
      },
      'coastal-chicken-biriani': {
        name: 'Biriani ya Kuku ya Pwani',
        description:
          'Wali wa basmati wa zafarani uliopangwa na paja la kuku wa viungo, vitunguu vya kukaanga na raita.',
        servingInfo: 'Sahani moja · Kipenzi cha kila siku',
      },
      'chips-mayai-kuku': {
        name: 'Chips Masala na Kuku Choma',
        description:
          'Viazi vitamu vilivyokaangwa kwenye sosi ya nyanya na kitunguu saumu pamoja na robo kuku choma.',
        servingInfo: 'Sahani moja · Chaguo pendwa',
      },
      'mishkaki-skewers-board': {
        name: 'Bodi ya Mishkaki ya Ng’ombe',
        description:
          'Mishkaki sita laini iliyochomwa kwenye mkaa wa miti migumu na sosi ya ukwaju na chapati.',
        servingInfo: 'Mishkaki 6 · Nzuri kwa kushiriki',
      },
      'kuku-choma-half': {
        name: 'Nusu Kuku Choma na Chips',
        description:
          'Nusu kuku aliyelowekwa katika ndimu na kitunguu saumu, akachomwa na kutolewa na chips na pilipili.',
        servingInfo: 'Kwa watu 1–2',
      },
      'passion-mint-cooler': {
        name: 'Kinywaji Baridi cha Pasheni na Nanaa',
        description:
          'Juisi halisi ya pasheni ya Tanzania juu ya barafu pamoja na majani ya nanaa na ndimu.',
        servingInfo: 'Glasi ya baridi 450ml',
      },
      'tamarind-ginger-spritz': {
        name: 'Ukwaju wa Tangawizi Baridi',
        description:
          'Ukwaju wa pwani uliolowekwa nyumbani ukichanganywa na tangawizi mbichi na soda baridi.',
        servingInfo: 'Glasi ya baridi 450ml',
      },
    },
    galleryCaptions: {
      'gal-1': {
        title: 'Sinia Maalum ya Kisinia',
        categoryLabel: 'Sinia & Chakula',
        caption:
          'Nyama za kuchoma kwenye mkaa, ndizi za dhahabu, pilau yenye viungo, na kachumbari kwa meza nzima.',
      },
      'gal-2': {
        title: 'Ukumbi wa Jioni Kisinia',
        categoryLabel: 'Ukumbi & Mazingira',
        caption:
          'Mwanga mwanana wa shaba na meza za pamoja zilizoundwa kwa mazungumzo ya jioni.',
      },
      'gal-3': {
        title: 'Upangaji wa Chakula Kutoka Motoni',
        categoryLabel: 'Jiko & Moto',
        caption:
          'Kila sinia hutoka jikoni ikiwa ya moto, ikikatwa kwa ajili ya kushiriki na kumaliziwa na ndimu.',
      },
      'gal-4': {
        title: 'Moto wa Mkaa wa Miti Migumu',
        categoryLabel: 'Jiko & Moto',
        caption:
          'Mishkaki ya ng’ombe na mbavu zikichomwa taratibu juu ya makaa yenye joto la kutosha.',
      },
      'gal-5': {
        title: 'Huduma ya Sinia ya Mbao',
        categoryLabel: 'Sinia & Chakula',
        caption:
          'Sinia za mbao zikiwa na sosi za kuchovya, ndizi choma, na chapati za moto.',
      },
      'gal-6': {
        title: 'Vinywaji Freshi vya Matunda',
        categoryLabel: 'Sinia & Chakula',
        caption:
          'Juisi zilizokamuliwa za pasheni, embe, na ukwaju zikitolewa baridi siku nzima.',
      },
      'gal-7': {
        title: 'Ukarimu wa Uani Goba',
        categoryLabel: 'Ukumbi & Mazingira',
        caption:
          'Viti vya nje vyenye upepo mwanana katika tawi letu la Goba Dangote kwa chakula cha jioni.',
      },
      'gal-8': {
        title: 'Sebule ya Chakula Mlimani',
        categoryLabel: 'Ukumbi & Mazingira',
        caption:
          'Meza za kukaribisha karibu na Mlimani City kwa chakula cha mchana cha timu, siku za kuzaliwa na marafiki.',
      },
      'gal-9': {
        title: 'Pilau ya Viungo vya Pwani',
        categoryLabel: 'Sinia & Chakula',
        caption:
          'Iliki nzima, karafuu, na vitunguu vilivyokaangwa vikichanganywa na mchele mrefu wa basmati.',
      },
    },
  },
};

export function getDishCopy(
  lang: Language,
  dish: { id: string; name: string; description?: string; servingInfo?: string }
) {
  const localized = TRANSLATIONS[lang].dishes[dish.id];
  if (localized) return localized;
  return {
    name: dish.name,
    description: dish.description || '',
    servingInfo: dish.servingInfo || '',
  };
}
