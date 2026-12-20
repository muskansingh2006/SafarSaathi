/* ==========================================================================
   Your All-in-One Buddy Planner — Curated Destination, Stay, Transport,
   Guide, Experience & Accessibility Dataset
   All base prices are stored in INR (₹). Converted dynamically when USD ($)
   is toggled in the UI.
   ========================================================================== */

window.BUDDY_DATA = {
  usdRate: 84,

  groupProfiles: [
    { id: 'family', label: 'Family', desc: 'Balanced pace, comfort stays, multi-age spots', icon: 'users' },
    { id: 'kids', label: 'Kids Friendly', desc: 'Play arenas, safe parks, short transit', icon: 'smile' },
    { id: 'couple', label: 'Couple', desc: 'Romantic stays, candlelight dinners, sunsets', icon: 'heart' },
    { id: 'seniors', label: '60+ Seniors', desc: 'Low walking, calm pace, benches & care', icon: 'sun' },
    { id: 'accessible', label: 'Accessible / Disabled', desc: 'Step-free routes, ramps, accessible vehicles', icon: 'accessibility' },
    { id: 'pets', label: 'Pet-Friendly', desc: 'Paw-friendly stays, parks & open-air cafés', icon: 'paw' },
    { id: 'friends', label: 'Friends / Solo', desc: 'Local gems, cafés, budget Airbnbs, fun', icon: 'compass' }
  ],

  careNeedsList: [
    { id: 'wheelchair', label: 'Wheelchair Ramps & Step-Free Entry', desc: 'Zero-step entryways across stays & major sights' },
    { id: 'rollin', label: 'Roll-in Shower & Grab Bars', desc: 'Accessible bathrooms with non-slip flooring' },
    { id: 'elevator', label: 'Elevator / Ground-Floor Room', desc: 'Mandatory lift access or ground-level suites' },
    { id: 'accessibleVan', label: 'Accessible Private Vehicle', desc: 'Low-floor cab/van with wheelchair ramp & support' },
    { id: 'slowPace', label: 'Slow Pace (Max 2–3 Stops/Day)', desc: 'Extra rest windows, shade & bench-friendly routes' },
    { id: 'medicalNear', label: '24/7 Hospital & Pharmacy Nearby', desc: 'Prioritize stays within 15 min of emergency care' },
    { id: 'sensoryGuide', label: 'Audio / Visual / Tactile Guides', desc: 'Curated guided tours for hearing or vision needs' },
    { id: 'strollerKids', label: 'Kids Stroller & Restroom Access', desc: 'Family washrooms, baby care & stroller paths' }
  ],

  destinations: [
    {
      id: 'jaipur',
      name: 'Jaipur',
      region: 'Rajasthan, India',
      type: 'domestic',
      tagline: 'Pink City palaces, courtyard Airbnbs & warm family hospitality',
      image: 'assets/dest-jaipur.jpg',
      fallbackGradient: 'linear-gradient(135deg, #c96f53 0%, #8f3d2e 100%)',
      bestSeason: 'Oct – Mar',
      avgDailyPerPerson: 2400,
      budgetTier: 'Budget',
      highlights: ['Heritage', 'Family', 'Couple', '60+ Care'],
      scores: { family: 94, kids: 88, couple: 91, seniors: 92, accessible: 86, pets: 87, friends: 90 },
      accessibilitySummary: 'Flat lower courtyards at City Palace, golf-cart rides at Amber & Albert Hall lawns, and strong private hospital access near C-Scheme & Vaishali Nagar.',
      nearestHospital: 'SMS Hospital & Fortis Escorts (10–18 min from central stays)',
      paceTip: 'Visit forts before 10:30 AM, rest midday at your courtyard stay, and enjoy sunset tea or dinner dates.',
      weatherNote: 'Pleasant mornings (18°C–28°C in winter); shady verandas recommended midday.',
      stays: [
        {
          id: 'jai-s1', name: 'Bani Park Sunlit Courtyard Airbnb', tier: 'airbnb', pricePerNight: 2200,
          rating: 4.8, area: 'Bani Park', capacity: 'Up to 6 guests',
          tags: ['Ground Floor', 'Family Kitchen', 'Quiet Lane'],
          wheelchair: true, elevator: false, groundFloor: true, kidsFriendly: true, couplePick: false, seniorCare: true,
          note: 'Step-free ground-floor heritage apartment with home-cooked breakfast option and shaded garden seating.'
        },
        {
          id: 'jai-s2', name: 'Marigold Comfort Inn & Suites', tier: 'hotel', pricePerNight: 3400,
          rating: 4.6, area: 'C-Scheme', capacity: 'Up to 4 guests',
          tags: ['Elevator', 'Accessible Bath', 'Near Hospital'],
          wheelchair: true, elevator: true, groundFloor: true, kidsFriendly: true, couplePick: true, seniorCare: true,
          note: 'Modern central hotel with roll-in showers, grab bars, elevator to rooftop café, and calm senior-friendly rooms.'
        },
        {
          id: 'jai-s3', name: 'Kesar Bagh Family Resort & Kids Lawn', tier: 'resort', pricePerNight: 5600,
          rating: 4.9, area: 'Amer Road', capacity: 'Up to 6 guests',
          tags: ['Kids Arena', 'Pool', 'Garden Ramps'],
          wheelchair: true, elevator: true, groundFloor: true, kidsFriendly: true, couplePick: true, seniorCare: true,
          note: 'Sprawling low-rise resort with supervised kids play arena, heated shallow pool, and golf carts around the grounds.'
        },
        {
          id: 'jai-s4', name: 'Rajwada Veranda Heritage Haveli', tier: 'heritage', pricePerNight: 8400,
          rating: 4.9, area: 'Civil Lines', capacity: 'Up to 4 guests',
          tags: ['Candlelight Dining', 'Butler Care', 'Couple Pick'],
          wheelchair: false, elevator: true, groundFloor: true, kidsFriendly: false, couplePick: true, seniorCare: true,
          note: 'Boutique restored haveli perfect for anniversary dinner dates, evening folk music with cushioned seating, and quiet lawns.'
        }
      ],
      transports: [
        { id: 'jai-t1', mode: 'train', name: 'Express AC Chair / Sleeper Train', price: 650, perUnit: 'person', duration: '4–5 hrs avg', comfort: 4, accessibleNote: 'Wheelchair assistance available at Jaipur Junction (free advance request).' },
        { id: 'jai-t2', mode: 'bus', name: 'AC Volvo Tourist Coach', price: 900, perUnit: 'person', duration: '5–6 hrs avg', comfort: 3.5, accessibleNote: 'Low-step entry only; best for mobile travelers & young families.' },
        { id: 'jai-t3', mode: 'cab', name: 'Private AC Sedan / SUV (Round-Trip Local)', price: 4200, perUnit: 'vehicle', duration: 'Flexible', comfort: 4.5, accessibleNote: 'Door-to-door comfort with flexible rest stops for kids & 60+ travelers.' },
        { id: 'jai-t4', mode: 'accessible_van', name: 'Wheelchair-Accessible Ramp Van + Chauffeur', price: 6400, perUnit: 'vehicle', duration: 'Flexible', comfort: 5, accessibleNote: 'Hydraulic ramp, wheelchair lock-in, helper trained for senior & disabled boarding.' },
        { id: 'jai-t5', mode: 'flight', name: 'Direct Economy Flight + Airport Transfer', price: 5200, perUnit: 'person', duration: '1–2 hrs', comfort: 5, accessibleNote: 'Full airport Meet & Assist wheelchair escort straight to your hotel door.' }
      ],
      places: [
        { id: 'jai-p1', name: 'City Palace Courtyard & Museum', category: 'Heritage', fee: 300, feeNote: 'Kids <5 free · 50% senior discount', duration: '2 hrs', bestTime: '9:30 AM', day: 1, tags: ['Step-Free', 'Bench Rest Areas', 'Audio Guide', 'Must Visit'], accessNote: 'Smooth marble ramps across outer courtyards; wheelchairs available at entry gate.' },
        { id: 'jai-p2', name: 'Jawahar Circle Garden & Musical Fountain', category: 'Park & Kids', fee: 0, feeNote: 'Free entry', duration: '1.5 hrs', bestTime: '5:30 PM', day: 1, tags: ['Step-Free', '60+ Low Walk', 'Kids Play Zone', 'Bench Rest Areas'], accessNote: 'Circular flat paved jogging track, shaded benches every 50m, gentle fountain light show.' },
        { id: 'jai-p3', name: 'Hawa Mahal Street View & Rooftop Chai', category: 'Landmark', fee: 50, feeNote: 'Skip steep inner stairs — rooftop lift view!', duration: '1 hr', bestTime: '8:30 AM', day: 2, tags: ['Romantic Viewpoint', '60+ Low Walk', 'Must Visit'], accessNote: 'Buddy Tip: Use opposite café elevator for breathtaking panoramic photos with zero climbing.' },
        { id: 'jai-p4', name: 'Amber Fort (Golf Cart Access Route)', category: 'Heritage', fee: 200, feeNote: 'Golf cart ₹150 round-trip', duration: '2.5 hrs', bestTime: '8:00 AM', day: 2, tags: ['Audio Guide', 'Must Visit', 'Romantic Viewpoint'], accessNote: 'Skip the steep climb with pre-booked battery golf cart directly to the main courtyard.' },
        { id: 'jai-p5', name: 'Albert Hall Lawn & Pigeon Courtyard', category: 'Museum', fee: 100, feeNote: 'Kids & Seniors concessions available', duration: '1.5 hrs', bestTime: '4:30 PM', day: 3, tags: ['Step-Free', 'Kids Play Zone', '60+ Low Walk'], accessNote: 'Wide flat lawns ideal for kids running around and calm sunset viewing from benches.' },
        { id: 'jai-p6', name: 'Block-Printing & Pottery Family Studio', category: 'Workshop', fee: 450, feeNote: 'Includes souvenir tote bag', duration: '1.5 hrs', bestTime: '11:00 AM', day: 3, tags: ['Kids Play Zone', 'Step-Free', 'Bench Rest Areas'], accessNote: 'Seated indoor AC workshop — loved by kids, couples & grandparents together!' }
      ],
      experiences: [
        { id: 'jai-e1', name: 'Private Candlelight Rooftop Dinner (Nahargarh View)', category: 'dinner', price: 3200, perUnit: 'couple', duration: '2.5 hrs', tags: ['Couple Pick', 'Lift Access', 'Custom Menu'], desc: 'Lantern-lit table for two overlooking the illuminated Pink City, roses, soft live sitar & personalized 4-course meal.' },
        { id: 'jai-e2', name: 'Pink City Kids Adventure & Science Arena Pass', category: 'kids', price: 850, perUnit: 'kid', duration: '3 hrs', tags: ['Safe Zone', 'Indoor AC', 'Parent Lounge'], desc: 'Supervised climbing zones, pottery corner, interactive mini-planetarium & café seating right beside play areas.' },
        { id: 'jai-e3', name: '60+ Royal Courtyard High Tea & Folk Seating Show', category: 'senior', price: 1100, perUnit: 'person', duration: '2 hrs', tags: ['Cushioned Seating', 'Low Volume', 'Step-Free'], desc: 'Warm masala chai, fresh Rajasthani snacks, gentle acoustic folk music, comfortable armchairs & easy washrooms.' },
        { id: 'jai-e4', name: 'Accessible Chauffeur Golden Hour Heritage Loop', category: 'accessible', price: 2400, perUnit: 'group', duration: '3 hrs', tags: ['Door-to-Door', 'Zero Stairs', 'Guide Included'], desc: 'Curated photo-stop tour hitting illuminated Jal Mahal, Albert Hall & Patrika Gate with gentle ramp access.' },
        { id: 'jai-e5', name: 'Blue Pottery Painting + Local Kulfi Tasting Walk', category: 'random', price: 650, perUnit: 'person', duration: '1.5 hrs', tags: ['Surprise Fun', 'All Ages', 'Take-Home Gift'], desc: 'Paint your own ceramic coaster with a local artisan, then sample famous cardamom-pistachio kulfi.' }
      ]
    },
    {
      id: 'udaipur',
      name: 'Udaipur',
      region: 'Rajasthan, India',
      type: 'domestic',
      tagline: 'Lake Pichola sunsets, candlelight dinners & calm boat rides',
      image: 'assets/dest-udaipur.jpg',
      fallbackGradient: 'linear-gradient(135deg, #2d6f8e 0%, #19455a 100%)',
      bestSeason: 'Sep – Mar',
      avgDailyPerPerson: 3100,
      budgetTier: 'Moderate',
      highlights: ['Romantic', 'Dinner Dates', 'Lakeside', '60+ Calm'],
      scores: { family: 90, kids: 79, couple: 98, seniors: 91, accessible: 80, pets: 85, friends: 86 },
      accessibilitySummary: 'Fateh Sagar Lake promenade is completely flat and scenic for wheelchairs and strollers. Select boat jetties provide staff boarding help.',
      nearestHospital: 'Geetanjali & American International Hospital (12–20 min)',
      paceTip: 'Base near Fateh Sagar or Ambamata for flat vehicle access; Old City lanes are narrow and charming but hilly.',
      weatherNote: 'Cool evening lake breeze makes sunset dining ideal year-round except peak May–June heat.',
      stays: [
        {
          id: 'uda-s1', name: 'Fateh Sagar Lakeview Airbnb Flat', tier: 'airbnb', pricePerNight: 2600,
          rating: 4.7, area: 'Fateh Sagar', capacity: 'Up to 5 guests',
          tags: ['Elevator', 'Lake Balcony', 'Full Kitchen'],
          wheelchair: true, elevator: true, groundFloor: false, kidsFriendly: true, couplePick: true, seniorCare: true,
          note: 'Breezy modern flat 2 minutes from the flat lakeside promenade with elevator and quiet bedrooms.'
        },
        {
          id: 'uda-s2', name: 'Ambamata Lotus Boutique Hotel', tier: 'hotel', pricePerNight: 4100,
          rating: 4.8, area: 'Ambamata', capacity: 'Up to 4 guests',
          tags: ['Step-Free Lobby', 'Grab Bars', 'Easy Parking'],
          wheelchair: true, elevator: true, groundFloor: true, kidsFriendly: true, couplePick: true, seniorCare: true,
          note: 'Direct cab drop-off at porch (rare in Udaipur!), calm garden restaurant & senior-friendly beds.'
        },
        {
          id: 'uda-s3', name: 'Aravalli Mist Family Retreat', tier: 'resort', pricePerNight: 6200,
          rating: 4.8, area: 'Shilpgram Road', capacity: 'Up to 6 guests',
          tags: ['Kids Pool', 'Open Lawns', 'Bonfire'],
          wheelchair: true, elevator: false, groundFloor: true, kidsFriendly: true, couplePick: false, seniorCare: true,
          note: 'Spacious ground-floor cottages, gentle pathways, outdoor kids garden games & puppet show evenings.'
        },
        {
          id: 'uda-s4', name: 'Pichola Terrace Romantic Palace Stay', tier: 'heritage', pricePerNight: 11500,
          rating: 4.9, area: 'Haridasji Ki Magri', capacity: 'Up to 2–3 guests',
          tags: ['Private Plunge Pool', 'Dinner Deck', 'Couple Icon'],
          wheelchair: false, elevator: true, groundFloor: true, kidsFriendly: false, couplePick: true, seniorCare: true,
          note: 'Signature lake-facing suite built for special proposals, anniversaries & serene sunset moments.'
        }
      ],
      transports: [
        { id: 'uda-t1', mode: 'train', name: 'AC Express Train to Udaipur City', price: 780, perUnit: 'person', duration: '6–7 hrs avg', comfort: 4, accessibleNote: 'Battery cart service and wheelchair ramp available on Platform 1.' },
        { id: 'uda-t2', mode: 'bus', name: 'AC Sleeper / Volvo Coach', price: 1100, perUnit: 'person', duration: '7 hrs avg', comfort: 3.5, accessibleNote: 'Standard coach; better suited for couples & budget friends.' },
        { id: 'uda-t3', mode: 'cab', name: 'Private AC SUV + Local Sightseeing', price: 4800, perUnit: 'vehicle', duration: 'Flexible', comfort: 4.5, accessibleNote: 'Essential for hill viewpoints and skipping crowded Old City traffic.' },
        { id: 'uda-t4', mode: 'accessible_van', name: 'Accessible Comfort Van + Care Driver', price: 6900, perUnit: 'vehicle', duration: 'Flexible', comfort: 5, accessibleNote: 'Smooth ramp entry + reserved drop-offs at Fateh Sagar & Saheliyon Ki Bari.' },
        { id: 'uda-t5', mode: 'flight', name: 'Direct Flight + Lakeside Cab', price: 5900, perUnit: 'person', duration: '1.5 hrs', comfort: 5, accessibleNote: 'Udaipur Maharana Pratap Airport is smooth & wheelchair equipped.' }
      ],
      places: [
        { id: 'uda-p1', name: 'Fateh Sagar Flat Lakeside Promenade', category: 'Scenic Walk', fee: 0, feeNote: 'Free entry · Stalls & benches', duration: '1.5 hrs', bestTime: '5:00 PM', day: 1, tags: ['Step-Free', '60+ Low Walk', 'Romantic Viewpoint', 'Bench Rest Areas'], accessNote: 'Best step-free sunset walk in Rajasthan with wide smooth walkways.' },
        { id: 'uda-p2', name: 'Saheliyon Ki Bari (Garden of Maidens)', category: 'Garden', fee: 50, feeNote: 'Kids <5 free', duration: '1 hr', bestTime: '9:30 AM', day: 1, tags: ['Step-Free', '60+ Low Walk', 'Bench Rest Areas', 'Must Visit'], accessNote: 'Shaded lotus pools, flat gravel-free marble paths, calm fountain sounds.' },
        { id: 'uda-p3', name: 'Lake Pichola Sunset Boat Cruise', category: 'Boat Ride', fee: 500, feeNote: 'Private boat upgrade available', duration: '1 hr', bestTime: '4:45 PM', day: 2, tags: ['Romantic Viewpoint', 'Must Visit', '60+ Low Walk'], accessNote: 'Assisted boarding from Rameshwar Ghat jetty; cushioned shaded deck seats.' },
        { id: 'uda-p4', name: 'Sajjangarh Biological Park (Battery Tram)', category: 'Nature & Kids', fee: 120, feeNote: 'Electric golf cart ₹100', duration: '2 hrs', bestTime: '10:00 AM', day: 2, tags: ['Kids Play Zone', '60+ Low Walk', 'Step-Free'], accessNote: 'Sit comfortably inside the eco golf cart to spot deer, birds & calm greenery.' },
        { id: 'uda-p5', name: 'Bagore Ki Haveli Cultural Evening', category: 'Culture', fee: 150, feeNote: 'Chair seating reserved early', duration: '1 hr', bestTime: '7:00 PM', day: 3, tags: ['Must Visit', 'Bench Rest Areas'], accessNote: 'Front-row cushioned chair option available on request for 60+ guests.' }
      ],
      experiences: [
        { id: 'uda-e1', name: 'Private Lakeside Floating Lantern Dinner Date', category: 'dinner', price: 4800, perUnit: 'couple', duration: '2.5 hrs', tags: ['Signature Couple', 'Acoustic Violin', 'Lakefront'], desc: 'Candlelit wooden jetty dinner for two facing lit City Palace, rose petals, photographer mini-shoot & curated tasting menu.' },
        { id: 'uda-e2', name: 'Kids Eco-Craft, Puppet Making & Ice-Cream Hour', category: 'kids', price: 750, perUnit: 'kid', duration: '2 hrs', tags: ['Indoor Shaded', 'Creative Fun', 'Take-Home Puppet'], desc: 'Friendly local puppeteers teach kids to craft & perform their own mini puppet show.' },
        { id: 'uda-e3', name: 'Senior Morning Herbal Tea & Calm Boat Float', category: 'senior', price: 1350, perUnit: 'person', duration: '1.5 hrs', tags: ['Zero Crowd', 'Assisted Boarding', 'Shaded Boat'], desc: 'Beat the evening rush with a peaceful 8 AM mirror-lake cruise, warm ginger tea & light breakfast.' },
        { id: 'uda-e4', name: 'Inclusive Chauffeur Sunset Viewpoints + Audio Guide', category: 'accessible', price: 2600, perUnit: 'group', duration: '2.5 hrs', tags: ['Zero Stairs', 'Easy Boarding', 'Private Pace'], desc: 'Drive-up panoramic stops at Monsoon base, Fateh Sagar & Dudh Talai gardens with personal storyteller.' },
        { id: 'uda-e5', name: 'Miniature Painting Postcard Workshop', category: 'random', price: 600, perUnit: 'person', duration: '1.5 hrs', tags: ['Surprise Fun', 'All Ages', 'Air-Conditioned'], desc: 'Paint a charming peacock or lake postcard using fine brushes alongside a fourth-generation Udaipur artist.' }
      ]
    },
    {
      id: 'goa',
      name: 'South Goa',
      region: 'Goa, India',
      type: 'domestic',
      tagline: 'Quiet beaches, flat boardwalks, pool villas & coastal sunsets',
      image: 'assets/dest-goa.jpg',
      fallbackGradient: 'linear-gradient(135deg, #0f766e 0%, #0d4b4a 100%)',
      bestSeason: 'Nov – Mar',
      avgDailyPerPerson: 3300,
      budgetTier: 'Moderate',
      highlights: ['Beach', 'Airbnb Villas', 'Pet-Friendly', 'Couples'],
      scores: { family: 95, kids: 94, couple: 96, seniors: 88, accessible: 84, pets: 96, friends: 92 },
      accessibilitySummary: 'South Goa resorts feature wide paved beach pathways and wooden beach mats at Benaulim & Colva select zones; much calmer than North Goa.',
      nearestHospital: 'Victor Hospital & Apollo Clinic Margao (15–20 min)',
      paceTip: 'Stay between Colva, Benaulim, and Varca for gentle flat beaches, warm shallow waves, and quiet evenings.',
      weatherNote: 'Balmy coastal breeze (24°C–31°C); morning and post-4 PM beach time is bliss.',
      stays: [
        {
          id: 'goa-s1', name: 'Benaulim Palm Garden Airbnb Villa', tier: 'airbnb', pricePerNight: 3200,
          rating: 4.8, area: 'Benaulim', capacity: 'Up to 6 guests',
          tags: ['Private Kitchen', 'Flat Porch', '5 min to Beach'],
          wheelchair: true, elevator: false, groundFloor: true, kidsFriendly: true, couplePick: true, seniorCare: true,
          note: 'Breezy ground-floor Goan villa with mango-tree veranda, washer, kitchen for kids/elders & calm lane.'
        },
        {
          id: 'goa-s2', name: 'Colva Breeze Accessible Resort Hotel', tier: 'hotel', pricePerNight: 4500,
          rating: 4.7, area: 'Colva', capacity: 'Up to 4 guests',
          tags: ['Elevator', 'Beach Wheelchairs', 'Kids Pool'],
          wheelchair: true, elevator: true, groundFloor: true, kidsFriendly: true, couplePick: true, seniorCare: true,
          note: 'Smooth ramp access from lobby to pool lawn and beach walkway, plus grab-bar equipped suites.'
        },
        {
          id: 'goa-s3', name: 'Varca Sands Family Resort & Kids Arena', tier: 'resort', pricePerNight: 7400,
          rating: 4.9, area: 'Varca', capacity: 'Up to 6 guests',
          tags: ['Kids Club & Splash', 'Direct Beach', 'Buggy Service'],
          wheelchair: true, elevator: true, groundFloor: true, kidsFriendly: true, couplePick: true, seniorCare: true,
          note: 'All-in-one beachfront resort with supervised kids splash arena, senior-friendly evening lawn dining & golf carts.'
        },
        {
          id: 'goa-s4', name: 'Cavelossim White-Sand Couple Villa', tier: 'heritage', pricePerNight: 9800,
          rating: 4.9, area: 'Cavelossim', capacity: '2–3 guests',
          tags: ['Private Cabana', 'Sunset Spa', 'Couple Pick'],
          wheelchair: true, elevator: false, groundFloor: true, kidsFriendly: false, couplePick: true, seniorCare: true,
          note: 'Portuguese-inspired single-level cottage tucked among dunes with private beach dinner cabana.'
        }
      ],
      transports: [
        { id: 'goa-t1', mode: 'train', name: 'Konkan Scenic AC Train to Madgaon', price: 850, perUnit: 'person', duration: '8–10 hrs avg', comfort: 4, accessibleNote: 'Madgaon station has lifts & smooth taxi stand right outside.' },
        { id: 'goa-t2', mode: 'bus', name: 'AC Sleeper Volvo Coach', price: 1300, perUnit: 'person', duration: '10–12 hrs avg', comfort: 3.5, accessibleNote: 'Best for friends & budget couples traveling overnight.' },
        { id: 'goa-t3', mode: 'cab', name: 'Private AC Innova / Self-Drive SUV', price: 4500, perUnit: 'vehicle', duration: 'Flexible', comfort: 4.6, accessibleNote: 'Easy highway roads across South Goa with minimal walking.' },
        { id: 'goa-t4', mode: 'accessible_van', name: 'Coastal Accessible Van + Beach Assistance', price: 6800, perUnit: 'vehicle', duration: 'Flexible', comfort: 5, accessibleNote: 'Hydraulic ramp van plus team coordination for sandy boardwalk drops.' },
        { id: 'goa-t5', mode: 'flight', name: 'Direct Flight to Dabolim (GOI) + Cab', price: 4900, perUnit: 'person', duration: '1–2 hrs', comfort: 5, accessibleNote: 'Only 35 min smooth flat drive to South Goa resorts.' }
      ],
      places: [
        { id: 'goa-p1', name: 'Benaulim Quiet Beach & Sunset Chairs', category: 'Beach', fee: 0, feeNote: 'Free · Loungers optional', duration: '2 hrs', bestTime: '4:30 PM', day: 1, tags: ['60+ Low Walk', 'Kids Play Zone', 'Romantic Viewpoint', 'Must Visit'], accessNote: 'Firm wet sand near shoreline and flat concrete beach approach.' },
        { id: 'goa-p2', name: 'Goa Chitra Accessible Ethnographic Museum', category: 'Museum', fee: 300, feeNote: 'Senior discount available', duration: '1.5 hrs', bestTime: '11:00 AM', day: 1, tags: ['Step-Free', 'Audio Guide', '60+ Low Walk', 'Bench Rest Areas'], accessNote: 'Calm indoor shaded courtyard showcasing Goan heritage with smooth walkways.' },
        { id: 'goa-p3', name: 'Sal River Backwater Mangrove Boat', category: 'Nature', fee: 600, feeNote: 'Calm water · Kids love birds!', duration: '1.5 hrs', bestTime: '8:30 AM', day: 2, tags: ['60+ Low Walk', 'Kids Play Zone', 'Romantic Viewpoint'], accessNote: 'Gentle flat-water eco-cruise with zero waves and cushioned shaded bench seats.' },
        { id: 'goa-p4', name: 'Margao Heritage Bakery & Church Square', category: 'Culture', fee: 0, feeNote: 'Free walk · Snacks ₹200', duration: '1 hr', bestTime: '5:00 PM', day: 2, tags: ['Bench Rest Areas', 'Must Visit'], accessNote: 'Easy drop-off beside paved plaza for famous Bebinca & Goan poi tasting.' },
        { id: 'goa-p5', name: 'Kids Coastal Splash & Trampoline Arena', category: 'Kids Arena', fee: 550, feeNote: 'Accompanying parent free', duration: '2.5 hrs', bestTime: '1:30 PM', day: 3, tags: ['Kids Play Zone', 'Step-Free', 'Bench Rest Areas'], accessNote: 'Cool indoor midday beat-the-heat zone while parents relax over iced coffee.' }
      ],
      experiences: [
        { id: 'goa-e1', name: 'Private Beach Cabana Fairy-Light Dinner Date', category: 'dinner', price: 4200, perUnit: 'couple', duration: '2.5 hrs', tags: ['Barefoot Luxury', 'Ocean Waves', 'Custom Seafood/Veg'], desc: 'Dine under flowing white linen & fairy lights with a private server, acoustic guitar & custom coastal menu.' },
        { id: 'goa-e2', name: 'Full-Day Kids Arena, Sandcastle & Gelato Pass', category: 'kids', price: 950, perUnit: 'kid', duration: '4 hrs', tags: ['Supervised', 'Safe Splash', 'Parent Break'], desc: 'Indoor soft arena + guided beach treasure hunt + craft shells + unlimited gelato cup.' },
        { id: 'goa-e3', name: '60+ Ayurvedic Foot Reflexology & Sunset Chai', category: 'senior', price: 1400, perUnit: 'person', duration: '1.5 hrs', tags: ['Seated Comfort', 'Herbal Oils', 'Garden View'], desc: 'Deeply relaxing warm herbal foot spa overlooking palm gardens followed by spiced coastal tea.' },
        { id: 'goa-e4', name: 'Accessible Beach-Mat Sunset Session + Van Pickup', category: 'accessible', price: 2200, perUnit: 'group', duration: '2 hrs', tags: ['Beach Wheelchair', 'Assisted Staff', 'Shaded Tent'], desc: 'Enjoy toes-in-the-water ocean air comfortably with roll-out sand mat & attentive buddy coordinator.' },
        { id: 'goa-e5', name: 'Surprise Goan Feni/Mocktail & Coconut Dessert Flight', category: 'random', price: 750, perUnit: 'person', duration: '1 hr', tags: ['Surprise Fun', 'Non-Alcoholic Option', 'Local Host'], desc: 'Taste quirky coastal mocktails, fresh kokum coolers & warm layered Bebinca at a hidden garden shack.' }
      ]
    },
    {
      id: 'kerala',
      name: 'Kerala Backwaters',
      region: 'Alleppey & Munnar, India',
      type: 'domestic',
      tagline: 'Serene houseboats, misty tea hills & calm wellness stays',
      image: 'assets/dest-kerala.jpg',
      fallbackGradient: 'linear-gradient(135deg, #2b6e4c 0%, #15402b 100%)',
      bestSeason: 'Sep – Mar',
      avgDailyPerPerson: 2900,
      budgetTier: 'Moderate',
      highlights: ['Nature', 'Houseboat', '60+ Wellness', 'Pet-Friendly'],
      scores: { family: 96, kids: 86, couple: 95, seniors: 97, accessible: 85, pets: 91, friends: 85 },
      accessibilitySummary: 'Top-rated destination for 60+ travelers! Flat Alleppey lakeside resorts, accessible private day-boats, and calm Ayurvedic wellness centers.',
      nearestHospital: 'KIMS Health / KVM Hospital Alleppey & Kochi (15–25 min)',
      paceTip: 'Book a ground-floor backwater resort + private 4-hour day cruise instead of narrow overnight cabins for ultimate accessibility.',
      weatherNote: 'Lush green humidity softened by canal breezes (23°C–30°C in season).',
      stays: [
        {
          id: 'ker-s1', name: 'Punnamada Canal View Homestay (Airbnb)', tier: 'airbnb', pricePerNight: 2400,
          rating: 4.9, area: 'Alleppey', capacity: 'Up to 5 guests',
          tags: ['Home-Cooked Meals', 'Ground Floor', 'Quiet Water'],
          wheelchair: true, elevator: false, groundFloor: true, kidsFriendly: true, couplePick: true, seniorCare: true,
          note: 'Warm family-hosted waterfront cottage serving fresh Kerala appam & stew right on a flat sit-out porch.'
        },
        {
          id: 'ker-s2', name: 'Emerald Palm Accessible Hotel', tier: 'hotel', pricePerNight: 3900,
          rating: 4.7, area: 'Alleppey Town', capacity: 'Up to 4 guests',
          tags: ['Elevator', 'Roll-In Shower', 'Ayurveda Desk'],
          wheelchair: true, elevator: true, groundFloor: true, kidsFriendly: true, couplePick: true, seniorCare: true,
          note: 'Thoughtfully designed accessible hotel with wide doorways, lift, doctor-on-call & gentle canal shuttle.'
        },
        {
          id: 'ker-s3', name: 'Backwater Bliss Family Resort & Kids Park', tier: 'resort', pricePerNight: 6500,
          rating: 4.9, area: 'Vembanad Lake', capacity: 'Up to 6 guests',
          tags: ['Paved Gardens', 'Kids Play Lawn', 'Private Jetty'],
          wheelchair: true, elevator: false, groundFloor: true, kidsFriendly: true, couplePick: true, seniorCare: true,
          note: 'Flat resort peninsula with zero stairs, kids butterfly garden, pool & smooth jetty boarding.'
        },
        {
          id: 'ker-s4', name: 'Private Luxury Houseboat Suite (AC)', tier: 'heritage', pricePerNight: 10500,
          rating: 4.9, area: 'Alleppey Backwaters', capacity: '2–4 guests',
          tags: ['Private Chef', 'Romantic Deck', 'All-Inclusive Meals'],
          wheelchair: false, elevator: false, groundFloor: true, kidsFriendly: true, couplePick: true, seniorCare: true,
          note: 'Your own personal wooden kettuvallam gliding past emerald rice paddies with onboard chef & sunset deck.'
        }
      ],
      transports: [
        { id: 'ker-t1', mode: 'train', name: 'AC Train to Alleppey / Ernakulam', price: 720, perUnit: 'person', duration: '6–10 hrs avg', comfort: 4.2, accessibleNote: 'Smooth ramp platforms and easy pre-booked wheelchair porters.' },
        { id: 'ker-t2', mode: 'bus', name: 'KSRTC Swift AC Volvo Bus', price: 850, perUnit: 'person', duration: '7 hrs avg', comfort: 3.6, accessibleNote: 'Good highway roads; select low-floor AC services.' },
        { id: 'ker-t3', mode: 'cab', name: 'Private AC SUV (Alleppey + Munnar Scenic)', price: 4600, perUnit: 'vehicle', duration: 'Flexible', comfort: 4.7, accessibleNote: 'Ideal for families & seniors wanting stop-anywhere tea-garden photos.' },
        { id: 'ker-t4', mode: 'accessible_van', name: 'Accessible Kerala Care Van + Boat Aid', price: 6700, perUnit: 'vehicle', duration: 'Flexible', comfort: 5, accessibleNote: 'Wide ramp entry + trained staff assisting at boat jetties.' },
        { id: 'ker-t5', mode: 'flight', name: 'Flight to Kochi (COK) + Calm Transfer', price: 5400, perUnit: 'person', duration: '1.5–2 hrs', comfort: 5, accessibleNote: 'India’s smoothest solar-powered accessible airport.' }
      ],
      places: [
        { id: 'ker-p1', name: 'Alleppey Backwater Slow Canoe / Houseboat Ride', category: 'Nature', fee: 800, feeNote: 'Private boat per family options', duration: '3 hrs', bestTime: '9:00 AM', day: 1, tags: ['60+ Low Walk', 'Romantic Viewpoint', 'Must Visit'], accessNote: 'Flat wide jetty access on select accessible boats; shaded cushioned lounge.' },
        { id: 'ker-p2', name: 'Kumarakom Bird Sanctuary Flat Trail', category: 'Park & Kids', fee: 100, feeNote: 'Kids <5 free', duration: '1.5 hrs', bestTime: '7:30 AM', day: 2, tags: ['Step-Free', 'Bench Rest Areas', 'Kids Play Zone', '60+ Low Walk'], accessNote: 'Shady flat lakeside path under bamboo canopies with birdwatching benches.' },
        { id: 'ker-p3', name: 'Marari Calm Beach & Coconut Grove', category: 'Beach', fee: 0, feeNote: 'Free entry', duration: '1.5 hrs', bestTime: '4:45 PM', day: 2, tags: ['Romantic Viewpoint', '60+ Low Walk'], accessNote: 'Tranquil crowd-free sunset beach ideal for quiet family photos.' },
        { id: 'ker-p4', name: 'Coir Weaving & Spice Garden Seated Tour', category: 'Culture', fee: 200, feeNote: 'Free herbal tea included', duration: '1.5 hrs', bestTime: '11:00 AM', day: 3, tags: ['Step-Free', 'Audio Guide', '60+ Low Walk', 'Bench Rest Areas'], accessNote: 'Aromatic sensory spice tour — wonderful for visually impaired & senior guests!' },
        { id: 'ker-p5', name: 'Kathakali Classical Dance & Kids Face-Paint Demo', category: 'Culture', fee: 350, feeNote: 'Front-row chair seating', duration: '1.5 hrs', bestTime: '6:00 PM', day: 3, tags: ['Must Visit', 'Kids Play Zone', 'Bench Rest Areas'], accessNote: 'Air-conditioned theater with step-free back/front row options & story leaflet.' }
      ],
      experiences: [
        { id: 'ker-e1', name: 'Private Candlelight Banana-Leaf Boat Dinner', category: 'dinner', price: 3900, perUnit: 'couple', duration: '2.5 hrs', tags: ['Private Deck', 'Oil Lamps', 'Chef Onboard'], desc: 'Float quietly at dusk with glowing brass lamps, lotus flowers & freshly grilled coastal delicacies.' },
        { id: 'ker-e2', name: 'Kids Kayak Splash, Fish Feed & Coconut Candy Class', category: 'kids', price: 800, perUnit: 'kid', duration: '2.5 hrs', tags: ['Safe Life-Jackets', 'Hands-On Fun', 'Outdoor Lawn'], desc: 'Supervised lagoon paddle + koi feeding + making sweet coconut ladoos with local chefs.' },
        { id: 'ker-e3', name: '60+ Classic Ayurvedic Rejuvenation & Warm Tea', category: 'senior', price: 1650, perUnit: 'person', duration: '2 hrs', tags: ['Certified Vaidya', 'Gentle Pressure', 'Zero Stairs'], desc: 'Calm warm oil shoulder & foot therapy customized for senior joints, followed by herbal infusion.' },
        { id: 'ker-e4', name: 'Sensory Spice & Accessible Sunset Boat Experience', category: 'accessible', price: 2500, perUnit: 'group', duration: '2.5 hrs', tags: ['Tactile & Aroma', 'Wide Jetty', 'Guide Included'], desc: 'Touch & smell fresh cardamom, cinnamon & pepper before a calm wheelchair-friendly canal glide.' },
        { id: 'ker-e5', name: 'Surprise Sunset Fishing Net Pull + Local Tea Stall', category: 'random', price: 450, perUnit: 'person', duration: '1 hr', tags: ['Surprise Fun', 'Photo Moment', 'Budget Gem'], desc: 'Try pulling traditional bamboo fishing nets with local hosts & enjoy crisp banana fritters.' }
      ]
    },
    {
      id: 'pondicherry',
      name: 'Pondicherry',
      region: 'Puducherry, India',
      type: 'domestic',
      tagline: 'Pastel French streets, car-free seaside promenade & cozy cafés',
      image: 'assets/dest-pondicherry.jpg',
      fallbackGradient: 'linear-gradient(135deg, #d89b3c 0%, #9b641c 100%)',
      bestSeason: 'Oct – Mar',
      avgDailyPerPerson: 2200,
      budgetTier: 'Budget',
      highlights: ['Walkable', 'Pet-Friendly', 'Cafés', 'Accessible'],
      scores: { family: 88, kids: 81, couple: 95, seniors: 93, accessible: 92, pets: 93, friends: 96 },
      accessibilitySummary: 'One of India’s most accessible towns! Flat gridded White Town streets and a traffic-free 1.5 km seaside Rock Beach Promenade perfect for wheelchairs & strollers.',
      nearestHospital: 'JIPMER & East Coast Hospital (10–15 min)',
      paceTip: 'Stay inside or beside White Town — nearly every café, beach promenade & bakery is flat and 5 minutes away.',
      weatherNote: 'Pleasant morning sea breeze; enjoy slow café afternoons while midday sun softens.',
      stays: [
        {
          id: 'pon-s1', name: 'Bougainvillea Lane Airbnb Studio', tier: 'airbnb', pricePerNight: 2100,
          rating: 4.9, area: 'White Town', capacity: 'Up to 4 guests',
          tags: ['Ground Floor', 'Bakery Nearby', 'Couple Gem'],
          wheelchair: true, elevator: false, groundFloor: true, kidsFriendly: true, couplePick: true, seniorCare: true,
          note: 'Sun-drenched mustard heritage studio on a calm paved street 300m from the ocean promenade.'
        },
        {
          id: 'pon-s2', name: 'Promenade Horizon Accessible Hotel', tier: 'hotel', pricePerNight: 3600,
          rating: 4.7, area: 'Beach Road', capacity: 'Up to 4 guests',
          tags: ['Sea View Lift', 'Step-Free Entry', 'Roll-In Bath'],
          wheelchair: true, elevator: true, groundFloor: true, kidsFriendly: true, couplePick: true, seniorCare: true,
          note: 'Direct elevator access facing the car-free Rock Beach promenade — watch sunrise from your window.'
        },
        {
          id: 'pon-s3', name: 'Auroville Canopy Family Cottages', tier: 'resort', pricePerNight: 5200,
          rating: 4.8, area: 'Auroville Road', capacity: 'Up to 6 guests',
          tags: ['Kids Play Space', 'Organic Café', 'Flat Paths'],
          wheelchair: true, elevator: false, groundFloor: true, kidsFriendly: true, couplePick: true, seniorCare: true,
          note: 'Peaceful tree-shaded single-level cottages with kids clay studio & calm reading veranda.'
        },
        {
          id: 'pon-s4', name: 'Villa Camille French Heritage Suites', tier: 'heritage', pricePerNight: 7900,
          rating: 4.9, area: 'Rue Suffren', capacity: '2–3 guests',
          tags: ['Private Courtyard', 'French Dinner', 'Romantic'],
          wheelchair: false, elevator: false, groundFloor: true, kidsFriendly: false, couplePick: true, seniorCare: true,
          note: 'Intimate colonial courtyard villa offering private candlelight French-Tamil tasting dinners.'
        }
      ],
      transports: [
        { id: 'pon-t1', mode: 'train', name: 'Direct Train to Puducherry Station', price: 520, perUnit: 'person', duration: '3.5–5 hrs avg', comfort: 4, accessibleNote: 'Compact flat station just 5 minutes from White Town.' },
        { id: 'pon-t2', mode: 'bus', name: 'AC Volvo / ECR Coastal Bus', price: 650, perUnit: 'person', duration: '3.5 hrs (from Chennai)', comfort: 3.8, accessibleNote: 'Scenic coastal drive; smooth road.' },
        { id: 'pon-t3', mode: 'cab', name: 'Private AC Hatchback / SUV (ECR Route)', price: 3200, perUnit: 'vehicle', duration: '3 hrs avg', comfort: 4.6, accessibleNote: 'Easy highway with café & Mahabalipuram comfort stops.' },
        { id: 'pon-t4', mode: 'accessible_van', name: 'Accessible E-Cart / Ramp Van Local Pass', price: 4800, perUnit: 'vehicle', duration: 'Flexible', comfort: 5, accessibleNote: 'Permitted easy drops right at the flat Promenade walkway.' },
        { id: 'pon-t5', mode: 'flight', name: 'Flight to Chennai (MAA) + ECR Cab', price: 4600, perUnit: 'person', duration: '3.5 hrs total', comfort: 4.9, accessibleNote: 'Best connectivity for pan-India travelers.' }
      ],
      places: [
        { id: 'pon-p1', name: 'Rock Beach Car-Free Seaside Promenade', category: 'Promenade', fee: 0, feeNote: 'Free entry', duration: '1.5 hrs', bestTime: '6:30 AM / 5:30 PM', day: 1, tags: ['Step-Free', '60+ Low Walk', 'Romantic Viewpoint', 'Bench Rest Areas', 'Must Visit'], accessNote: 'Closed to traffic every evening — silky flat surface for wheelchairs, strollers & grandparents!' },
        { id: 'pon-p2', name: 'White Town Pastel Street & Bakery Trail', category: 'Walk & Food', fee: 0, feeNote: 'Croissants from ₹120', duration: '1.5 hrs', bestTime: '9:00 AM', day: 1, tags: ['Step-Free', 'Romantic Viewpoint', 'Must Visit'], accessNote: 'Flat gridded lanes lined with shade trees and cozy sit-down cafés.' },
        { id: 'pon-p3', name: 'Auroville Matrimandir Viewpoint (Electric Shuttle)', category: 'Wellness', fee: 0, feeNote: 'Free advance shuttle', duration: '1.5 hrs', bestTime: '9:30 AM', day: 2, tags: ['60+ Low Walk', 'Step-Free', 'Bench Rest Areas'], accessNote: 'Quiet shaded walk + free electric buggy available for senior & disabled guests.' },
        { id: 'pon-p4', name: 'Chunnambar Calm Boat Ride to Paradise Cove', category: 'Beach', fee: 350, feeNote: 'Round-trip boat included', duration: '2 hrs', bestTime: '3:30 PM', day: 2, tags: ['Kids Play Zone', 'Romantic Viewpoint'], accessNote: 'Assisted boarding available at calm backwater dock.' },
        { id: 'pon-p5', name: 'Botanical Garden Heritage Toy Train & Lawns', category: 'Park & Kids', fee: 40, feeNote: 'Toy train ₹30', duration: '1 hr', bestTime: '4:30 PM', day: 3, tags: ['Kids Play Zone', '60+ Low Walk', 'Bench Rest Areas'], accessNote: 'Kids & grandparents ride the gentle shaded park train together.' }
      ],
      experiences: [
        { id: 'pon-e1', name: 'Private French Courtyard Candlelight Dinner', category: 'dinner', price: 2900, perUnit: 'couple', duration: '2 hrs', tags: ['Courtyard Glow', '3-Course Gourmet', 'Vegan/Veg Option'], desc: 'Fresh sourdough, herb butter, grilled mains & warm crème brûlée under bougainvillea fairy lights.' },
        { id: 'pon-e2', name: 'Kids Clay Pottery, Tie-Dye & Croissant Workshop', category: 'kids', price: 700, perUnit: 'kid', duration: '2 hrs', tags: ['Creative Arena', 'Safe AC Space', 'Take-Home Crafts'], desc: 'Play with wet clay on the wheel, make colorful scarves & enjoy warm chocolate croissants.' },
        { id: 'pon-e3', name: '60+ Sunrise Ocean Promenade Tea & Sound Bath', category: 'senior', price: 950, perUnit: 'person', duration: '1.5 hrs', tags: ['Seated Calm', 'Ocean Breeze', 'Zero Effort'], desc: 'Soft Tibetan singing-bowl relaxation indoors followed by French filter coffee by the sea.' },
        { id: 'pon-e4', name: 'Wheelchair-Friendly Heritage Audio Tour + Gelato', category: 'accessible', price: 1500, perUnit: 'group', duration: '2 hrs', tags: ['100% Flat Route', 'Slow Pace', 'Story Audio'], desc: 'Effortless guided glide across pastel streets, churches & seaside square ending with artisanal gelato.' },
        { id: 'pon-e5', name: 'Surprise Café-Hop & Postcard Mail Game', category: 'random', price: 500, perUnit: 'person', duration: '1.5 hrs', tags: ['Surprise Fun', 'Budget Gem', 'Cute Memory'], desc: 'Visit 3 tucked-away cafés, draw a quirky clue card, and mail real postcards back home!' }
      ]
    },
    {
      id: 'vietnam',
      name: 'Da Nang & Hoi An',
      region: 'Central Vietnam (International)',
      type: 'international',
      tagline: 'Budget international gem — lantern nights, beaches & family fun',
      image: 'assets/dest-vietnam.jpg',
      fallbackGradient: 'linear-gradient(135deg, #27536b 0%, #8a4a2b 100%)',
      bestSeason: 'Feb – Aug',
      avgDailyPerPerson: 4400,
      budgetTier: 'Value Intl',
      highlights: ['International', 'Lantern Nights', 'Family Parks', 'Couple'],
      scores: { family: 94, kids: 95, couple: 97, seniors: 90, accessible: 88, pets: 82, friends: 95 },
      accessibilitySummary: 'One of Asia’s best-value accessible international trips! Smooth Da Nang beachfront boardwalks, modern lifts at Ba Na Hills cable cars, and flat Hoi An riverside paths.',
      nearestHospital: 'Vinmec Da Nang International Hospital (10–15 min)',
      paceTip: 'Stay along flat My Khe Beach (Da Nang) and take gentle 35-min cab rides to Hoi An Ancient Town evenings.',
      weatherNote: 'Sunny dry coastal days from Feb–Jul; evenings glow comfortably by the river.',
      stays: [
        {
          id: 'vie-s1', name: 'An Thuong Sunny Balcony Airbnb', tier: 'airbnb', pricePerNight: 2600,
          rating: 4.9, area: 'Da Nang Beachside', capacity: 'Up to 4 guests',
          tags: ['Elevator', 'Walk to Sea', 'Great Value'],
          wheelchair: true, elevator: true, groundFloor: false, kidsFriendly: true, couplePick: true, seniorCare: true,
          note: 'Bright modern apartment with lift, kitchen, and flat sidewalk cafés 3 minutes to the ocean.'
        },
        {
          id: 'vie-s2', name: 'My Khe Coastal Accessible Hotel', tier: 'hotel', pricePerNight: 4200,
          rating: 4.8, area: 'My Khe Beach', capacity: 'Up to 4 guests',
          tags: ['Roll-In Shower', 'Sea Breakfast', 'Airport Shuttle'],
          wheelchair: true, elevator: true, groundFloor: true, kidsFriendly: true, couplePick: true, seniorCare: true,
          note: 'Sparkling 4-star comfort hotel with grab bars, spacious elevators & warm international breakfast.'
        },
        {
          id: 'vie-s3', name: 'Cam An Family Resort & Kids Splash Club', tier: 'resort', pricePerNight: 7200,
          rating: 4.9, area: 'Between Da Nang & Hoi An', capacity: 'Up to 6 guests',
          tags: ['Kids Arena', 'Flat Lawns', 'Shuttle to Lanterns'],
          wheelchair: true, elevator: true, groundFloor: true, kidsFriendly: true, couplePick: true, seniorCare: true,
          note: 'Resort oasis featuring a supervised kids play arena, lagoon pool, and complimentary Hoi An shuttle.'
        },
        {
          id: 'vie-s4', name: 'Thu Bon Lantern Riverfront Boutique Suite', tier: 'heritage', pricePerNight: 9900,
          rating: 4.9, area: 'Hoi An Riverside', capacity: '2–3 guests',
          tags: ['River Balcony', 'Couple Spa', 'Free Lantern Boat'],
          wheelchair: true, elevator: true, groundFloor: true, kidsFriendly: false, couplePick: true, seniorCare: true,
          note: 'Dreamy yellow-walled villa right on the glowing lantern river with private dinner deck.'
        }
      ],
      transports: [
        { id: 'vie-t1', mode: 'cab', name: 'Private Airport Transfer + Grab/SUV Day Pass', price: 2900, perUnit: 'vehicle', duration: 'Flexible', comfort: 4.8, accessibleNote: 'Ultra-affordable private AC cars everywhere in Da Nang & Hoi An.' },
        { id: 'vie-t2', mode: 'bus', name: 'Coastal Sightseeing Shuttle Pass', price: 750, perUnit: 'person', duration: '45 min', comfort: 3.8, accessibleNote: 'Budget friendly for solo & friend travelers.' },
        { id: 'vie-t3', mode: 'accessible_van', name: 'Accessible Low-Floor Private Van + Guide', price: 5400, perUnit: 'vehicle', duration: 'Flexible', comfort: 5, accessibleNote: 'Smooth ramp van with English-speaking buddy assistant.' },
        { id: 'vie-t4', mode: 'flight', name: 'Direct/1-Stop Round-Trip Flight (Est.)', price: 16500, perUnit: 'person', duration: '4.5–6 hrs', comfort: 4.8, accessibleNote: 'Full airline wheelchair & senior escort available end-to-end.' }
      ],
      places: [
        { id: 'vie-p1', name: 'Hoi An Lantern Ancient Town & River Walk', category: 'Heritage', fee: 420, feeNote: 'Covers 5 heritage spots', duration: '2.5 hrs', bestTime: '5:30 PM', day: 1, tags: ['Step-Free', 'Romantic Viewpoint', '60+ Low Walk', 'Must Visit'], accessNote: 'Pedestrian-only flat riverside lane glowing with thousands of silk lanterns.' },
        { id: 'vie-p2', name: 'Ba Na Hills Golden Hand Bridge (Cable Car)', category: 'Scenic Park', fee: 3200, feeNote: 'Kids & Senior discounts', duration: '4 hrs', bestTime: '8:30 AM', day: 2, tags: ['Kids Play Zone', 'Must Visit', 'Romantic Viewpoint', 'Audio Guide'], accessNote: 'Modern wheelchair-accessible cable car gondolas & elevator towers up to the iconic bridge!' },
        { id: 'vie-p3', name: 'My Khe Beach Sunrise Boardwalk', category: 'Beach', fee: 0, feeNote: 'Free entry', duration: '1.5 hrs', bestTime: '6:30 AM', day: 2, tags: ['Step-Free', '60+ Low Walk', 'Bench Rest Areas'], accessNote: 'Wide spotless concrete promenade along gentle golden surf.' },
        { id: 'vie-p4', name: 'Marble Mountains Elevator Lookout', category: 'Landmark', fee: 220, feeNote: 'Glass lift ₹55 each way', duration: '1.5 hrs', bestTime: '10:00 AM', day: 3, tags: ['60+ Low Walk', 'Romantic Viewpoint'], accessNote: 'Skip the steps using the panoramic glass elevator to the upper pagoda terrace.' },
        { id: 'vie-p5', name: 'Coconut Basket Boat Ride & Eco Village', category: 'Fun & Family', fee: 650, feeNote: 'Gentle calm ride option', duration: '1.5 hrs', bestTime: '4:00 PM', day: 3, tags: ['Kids Play Zone', '60+ Low Walk'], accessNote: 'Choose the calm scenic paddle through shady water-palm tunnels.' }
      ],
      experiences: [
        { id: 'vie-e1', name: 'Hoi An Floating Lantern Release + Rooftop Dinner', category: 'dinner', price: 3600, perUnit: 'couple', duration: '2.5 hrs', tags: ['Dream Couple Date', 'Lantern Boat', 'River View'], desc: 'Float wish-lanterns from a private wooden boat followed by a candlelit river-balcony tasting dinner.' },
        { id: 'vie-e2', name: 'Kids Lantern-Making + Fantasy Arcade Arena Pass', category: 'kids', price: 1100, perUnit: 'kid', duration: '3 hrs', tags: ['Hands-On Craft', 'Keep Your Lantern', 'Indoor Fun'], desc: 'Build and fold a glowing silk lantern with artisans, then enjoy a safe modern kids arcade & gelato.' },
        { id: 'vie-e3', name: '60+ Slow Evening Foot Spa & Vietnamese Egg Coffee', category: 'senior', price: 900, perUnit: 'person', duration: '1.5 hrs', tags: ['Warm Herbal Soak', 'Recliner Chairs', 'Step-Free'], desc: 'Melt away travel tiredness with warm lemongrass foot massage and velvety egg or coconut coffee.' },
        { id: 'vie-e4', name: 'Accessible Golden Bridge & Silk Town Private Day', category: 'accessible', price: 4200, perUnit: 'group', duration: '5 hrs', tags: ['Lift Gondolas', 'Zero Rush', 'Private Guide'], desc: 'Door-to-door van, elevator-friendly bridge viewpoints & relaxed riverside lunch pacing.' },
        { id: 'vie-e5', name: 'Surprise Night Market Street Food & Dessert Hunt', category: 'random', price: 700, perUnit: 'person', duration: '1.5 hrs', tags: ['Surprise Fun', 'Banh Mi & Smoothies', 'All Ages'], desc: 'Roll our mystery dish wheel across safe hygienic stalls: mango smoothies, crispy banh mi & coconut rolls.' }
      ]
    }
  ],

  /* Extra global surprise activities for the interactive Random Activity Spinner */
  randomActivityPool: [
    { title: 'Sunset Polaroid Scavenger Walk', cost: 250, bestFor: 'Couple / Family / Friends', desc: 'Capture 5 themed memories (a smile, a bright door, a local snack, a shadow & your favorite view) and print keepsake cards.' },
    { title: 'Blindfold Local Snack Tasting Challenge', cost: 350, bestFor: 'Family / Kids / Friends', desc: 'Order 4 mild regional sweets & snacks and have everyone guess the secret ingredient — hilarious for all ages!' },
    { title: 'Handwritten Postcard to Future Self', cost: 120, bestFor: '60+ / Couple / Solo', desc: 'Stop at a shady café, write a warm memory postcard with today’s date, and actually mail it to your home address.' },
    { title: 'Golden-Hour Courtyard Board Game Hour', cost: 0, bestFor: 'All Ages · Zero Walk', desc: 'Unplug with Uno, chess or card trivia over warm masala chai or fresh lime soda during the calm afternoon break.' },
    { title: 'Mini Local Artisan Souvenir Hunt (Under ₹300)', cost: 300, bestFor: 'Kids / Family / Friends', desc: 'Give each traveler a fun ₹300 budget to pick the coolest handmade craft for someone else in the group.' },
    { title: 'Guided 20-Min Stargazing App Session', cost: 0, bestFor: 'Couple / Kids / 60+', desc: 'Sit comfortably outdoors after dinner, spot constellations together & share favorite family travel stories.' },
    { title: 'Morning Market Color & Spice Walk', cost: 200, bestFor: 'Accessible / Foodies', desc: 'Slow 45-min sensory visit to flower garlands, fresh tropical fruit & spice vendors ending with hot local tea.' },
    { title: 'Spontaneous Pottery or Paint-a-Mug Drop-In', cost: 550, bestFor: 'Kids / Couples / Seniors', desc: 'Relax indoors under AC with clay or ceramic brushes — leave with a real memory you made together!' }
  ]
};

/* ==========================================================================
   SafarSaathi Modular Extensions — Bento Highlights, Filter Pills,
   Verified Local Buddies / Care Companions, Accessible Munnar & 3D Flip Pool
   (Non-breaking additions synced seamlessly with window.BUDDY_DATA)
   ========================================================================== */

window.BUDDY_DATA.destinations.push({
  id: 'munnar',
  name: 'Munnar Tea Hills',
  region: 'Kerala, India',
  type: 'domestic',
  tagline: 'Misty tea terraces, easy-access viewpoints & ground-floor cottages',
  image: 'assets/dest-munnar.jpg',
  fallbackGradient: 'linear-gradient(135deg, #1B4332 0%, #3E7B5D 100%)',
  bestSeason: 'Sep – Mar',
  avgDailyPerPerson: 2650,
  budgetTier: 'Budget',
  highlights: ['Hills', '60+ Care', 'Pet-Friendly', 'Ground Floor'],
  scores: { family: 93, kids: 88, couple: 95, seniors: 94, accessible: 89, pets: 94, friends: 89 },
  accessibilitySummary: 'Curated easy-access tea museum walkways, low-gradient viewpoint decks, and ground-floor boutique cottages near Mattupetty Road.',
  nearestHospital: 'Tata General Hospital Munnar (12–18 min from central stays)',
  paceTip: 'Schedule misty morning viewpoints before 10:30 AM, enjoy a warm afternoon rest overlooking tea gardens, and calm evening bonfires.',
  weatherNote: 'Crisp pleasant hill air (14°C–24°C); bring light shawls for 60+ travelers and kids.',
  stays: [
    {
      id: 'mun-s1', name: 'Cardamom Breeze Ground-Floor Airbnb Cottage', tier: 'airbnb', pricePerNight: 2300,
      rating: 4.8, area: 'Chithirapuram', capacity: 'Up to 5 guests',
      tags: ['Ground Floor', 'Tea Balcony', 'Home Breakfast'],
      wheelchair: true, elevator: false, groundFloor: true, kidsFriendly: true, couplePick: true, seniorCare: true,
      note: 'Drive-up zero-step porch cottage with home-cooked Kerala breakfast and calm rolling valley views.'
    },
    {
      id: 'mun-s2', name: 'Emerald Ridge Accessible Boutique Hotel', tier: 'hotel', pricePerNight: 3600,
      rating: 4.7, area: 'Old Munnar', capacity: 'Up to 4 guests',
      tags: ['Elevator', 'Grab Bars', 'Heated Rooms'],
      wheelchair: true, elevator: true, groundFloor: true, kidsFriendly: true, couplePick: true, seniorCare: true,
      note: 'Step-free mountain hotel with elevator, heated floors, non-slip roll-in showers & doctor-on-call.'
    },
    {
      id: 'mun-s3', name: 'Misty Valley Family Resort & Kids Lawn', tier: 'resort', pricePerNight: 5800,
      rating: 4.9, area: 'Pothamedu', capacity: 'Up to 6 guests',
      tags: ['Kids Arena', 'Flat Lawns', 'Bonfire Evening'],
      wheelchair: true, elevator: true, groundFloor: true, kidsFriendly: true, couplePick: true, seniorCare: true,
      note: 'Family-first tea estate resort featuring indoor kids play arena, calm paved paths & garden tea service.'
    },
    {
      id: 'mun-s4', name: 'Highland Cloud Romantic Planter Bungalow', tier: 'heritage', pricePerNight: 8900,
      rating: 4.9, area: 'Devikulam', capacity: '2–3 guests',
      tags: ['Fireplace', 'Private Dining', 'Couple Pick'],
      wheelchair: false, elevator: false, groundFloor: true, kidsFriendly: false, couplePick: true, seniorCare: true,
      note: 'Colonial planter bungalow tucked amid whispering pines with private candlelight lawn dining.'
    }
  ],
  transports: [
    { id: 'mun-t1', mode: 'train', name: 'Scenic Train to Aluva/Ernakulam + Transfer', price: 950, perUnit: 'person', duration: '6 hrs avg', comfort: 4, accessibleNote: 'Smooth station lift access paired with private hilltop car.' },
    { id: 'mun-t2', mode: 'bus', name: 'KSRTC AC Low-Floor Hill Coach', price: 780, perUnit: 'person', duration: '4.5 hrs (from Kochi)', comfort: 3.5, accessibleNote: 'Value pick for friends & budget solo travelers.' },
    { id: 'mun-t3', mode: 'cab', name: 'Private AC Innova (Gentle Scenic Drive)', price: 4400, perUnit: 'vehicle', duration: 'Flexible', comfort: 4.8, accessibleNote: 'Experienced hill driver with smooth braking & rest stops for kids/elders.' },
    { id: 'mun-t4', mode: 'accessible_van', name: 'Wheelchair-Accessible Hill Van + Escort', price: 6500, perUnit: 'vehicle', duration: 'Flexible', comfort: 5, accessibleNote: 'Hydraulic ramp van, wide cushions, wheelchair locks & tea-break pacing.' },
    { id: 'mun-t5', mode: 'flight', name: 'Flight to Kochi (COK) + Private Hill Cab', price: 5600, perUnit: 'person', duration: '3.5 hrs total', comfort: 5, accessibleNote: 'Seamless airport Meet & Assist escort to your cottage door.' }
  ],
  places: [
    { id: 'mun-p1', name: 'KFDC Floriculture & Easy-Access Tea Walk', category: 'Garden', fee: 80, feeNote: 'Kids <5 free · Senior discount', duration: '1.5 hrs', bestTime: '9:30 AM', day: 1, tags: ['Step-Free', '60+ Low Walk', 'Bench Rest Areas', 'Must Visit'], accessNote: 'Flat smooth stone pathways surrounded by roses, orchids & tea slopes.' },
    { id: 'mun-p2', name: 'Mattupetty Dam Calm Lakeside View Deck', category: 'Scenic', fee: 50, feeNote: 'Optional calm boat ₹400', duration: '1.5 hrs', bestTime: '11:00 AM', day: 1, tags: ['60+ Low Walk', 'Romantic Viewpoint', 'Kids Play Zone'], accessNote: 'Easy car drop-off directly beside flat panoramic lake railings & benches.' },
    { id: 'mun-p3', name: 'Tata Tea Museum (Seated Tasting Tour)', category: 'Culture', fee: 150, feeNote: 'Warm tea sample included', duration: '1.5 hrs', bestTime: '3:00 PM', day: 2, tags: ['Step-Free', 'Audio Guide', '60+ Low Walk', 'Must Visit'], accessNote: 'Indoor ramp access, documentary theater with cushioned chairs & aromatic tasting.' },
    { id: 'mun-p4', name: 'Pothamedu Sunset Point (Drive-Up Deck)', category: 'Viewpoint', fee: 0, feeNote: 'Free entry', duration: '1 hr', bestTime: '5:15 PM', day: 2, tags: ['Romantic Viewpoint', '60+ Low Walk', 'Bench Rest Areas'], accessNote: 'Drive straight to the wooden viewpoint deck with zero steep hiking.' },
    { id: 'mun-p5', name: 'Blossom Kids Park & Shaded Lawn Arena', category: 'Park & Kids', fee: 60, feeNote: 'Safe gated zones', duration: '2 hrs', bestTime: '10:30 AM', day: 3, tags: ['Kids Play Zone', 'Step-Free', 'Bench Rest Areas'], accessNote: 'Gentle flat gardens, swings, cycling track & relaxed shaded benches for grandparents.' }
  ],
  experiences: [
    { id: 'mun-e1', name: 'Tea-Valley Candlelight Bonfire Dinner Date', category: 'dinner', price: 3400, perUnit: 'couple', duration: '2.5 hrs', tags: ['Valley View', 'Warm Shawls', 'Private Chef'], desc: 'Intimate lantern table overlooking misty valleys with spiced cardamom soup, local delicacies & warm dessert.' },
    { id: 'mun-e2', name: 'Kids Tea-Estate Adventure & Chocolate Arena', category: 'kids', price: 820, perUnit: 'kid', duration: '2.5 hrs', tags: ['Safe Zone', 'Chocolate Craft', 'Parent Café'], desc: 'Make handmade dark-chocolate truffles, explore soft climbing zones & feed friendly rabbits.' },
    { id: 'mun-e3', name: '60+ Herbal Steam Tea & Calm Valley High Tea', category: 'senior', price: 1100, perUnit: 'person', duration: '1.5 hrs', tags: ['Seated Comfort', 'Warm Infusion', 'Zero Stairs'], desc: 'Freshly brewed ginger-cardamom estate tea, warm snacks & peaceful acoustic flute music.' },
    { id: 'mun-e4', name: 'Accessible Mist-Hill Drive & Tasting Loop', category: 'accessible', price: 2300, perUnit: 'group', duration: '3 hrs', tags: ['Ramp Van', 'Drive-Up Views', 'Personal Guide'], desc: 'Zero-stair sightseeing loop stopping at cardamom spice gardens, tea decks & calm chocolate boutique.' },
    { id: 'mun-e5', name: 'Sunset Boardwalk Tea + Traditional Puppet Show', category: 'random', price: 550, perUnit: 'person', duration: '1.5 hrs', tags: ['Wheelchair Ready', 'Stroller Friendly', 'All Ages'], desc: 'Warm masala chai on a smooth paved deck followed by a vibrant family puppet show under glowing lanterns.' }
  ]
});

window.SAFARSAATHI_DATA = {
  filterPills: [
    { id: 'all', icon: 'compass', label: 'All Curated' },
    { id: 'seniors60', icon: 'shield', label: '60+ Verified Care' },
    { id: 'wheelchair', icon: 'accessibility', label: 'Wheelchair-Ready' },
    { id: 'kids', icon: 'smile', label: 'Kids Arena' },
    { id: 'romantic', icon: 'heart', label: 'Romantic Date Night' },
    { id: 'stays', icon: 'home', label: 'Airbnb & Hotels' },
    { id: 'transport', icon: 'truck', label: 'Accessible Transport' },
    { id: 'surprise', icon: 'dice', label: '🎲 Surprise Me Activity' }
  ],

  bentoCards: [
    {
      id: 'bento-kerala',
      layout: 'bento-large',
      destId: 'kerala',
      title: 'Kerala Backwaters & Houseboat Escape',
      priceLabel: '₹32,500 total',
      priceInr: 32500,
      image: 'assets/dest-kerala.jpg',
      subtitle: 'Calm canal gliding, flat lakeside resorts & authentic home-cooked meals.',
      badges: ['60+ Step-Free Access', 'Kids Play Arena', 'Wheelchair-Accessible Van', 'Private Dinner Date Organized'],
      categories: ['seniors60', 'wheelchair', 'kids', 'romantic', 'stays', 'transport'],
      presetProfile: 'family',
      actionLabel: 'Build Kerala Trip'
    },
    {
      id: 'bento-jaipur',
      layout: 'bento-wide',
      destId: 'jaipur',
      title: 'Heritage Jaipur Family Palace',
      priceLabel: '₹26,000 total',
      priceInr: 26000,
      image: 'assets/dest-jaipur.jpg',
      subtitle: 'Golf-cart fort tours, sunlit courtyards & multi-gen family suites.',
      badges: ['Kids Adventure Hub', 'Elderly Care Companion', 'Budget-Friendly'],
      categories: ['seniors60', 'kids', 'stays'],
      presetProfile: 'family',
      actionLabel: 'Explore Jaipur'
    },
    {
      id: 'bento-date',
      layout: 'bento-tall',
      destId: 'udaipur',
      expId: 'uda-e1',
      title: "Couple's Candlelight Date & Kids Chaperone",
      priceLabel: '₹3,800',
      priceInr: 3800,
      image: 'assets/exp-dinner.jpg',
      subtitle: 'Private lakeside lantern dining while kids & grandparents enjoy calm verified care.',
      badges: ['Includes 3h Babysitter & Senior Care Companion'],
      categories: ['romantic', 'kids', 'seniors60'],
      presetProfile: 'couple',
      actionLabel: 'Add Date Night'
    },
    {
      id: 'bento-munnar',
      layout: 'bento-medium',
      destId: 'munnar',
      title: 'Accessible Munnar Tea Hills',
      priceLabel: '₹21,500 total',
      priceInr: 21500,
      image: 'assets/dest-munnar.jpg',
      subtitle: 'Drive-up misty viewpoints, smooth estate paths & warm ground-floor cottages.',
      badges: ['Easy-Access Trails', 'Ground-Floor Stays', 'Kids Arena Access'],
      categories: ['seniors60', 'wheelchair', 'kids', 'stays', 'transport'],
      presetProfile: 'seniors',
      actionLabel: 'Plan Munnar'
    },
    {
      id: 'bento-surprise',
      layout: 'bento-surprise',
      destId: 'munnar',
      title: "🎲 'Surprise Me!' Random Activity",
      priceLabel: 'Interactive Pick',
      priceInr: 550,
      image: 'assets/dest-vietnam.jpg',
      subtitle: 'Sunset Boardwalk Tea + Traditional Puppet Show (Wheelchair & Stroller Accessible)',
      badges: ['Wheelchair & Stroller Accessible', 'Spin 3D Flip Card'],
      categories: ['surprise', 'kids', 'seniors60', 'wheelchair', 'romantic'],
      isSurprise: true,
      actionLabel: 'Spin Surprise Card'
    }
  ],

  localBuddies: [
    {
      id: 'buddy-guide',
      role: 'Certified Local Sightseeing Guide',
      name: 'Rohan Nair & Local Guild',
      rating: 4.9,
      reviews: 318,
      languages: 'English · Hindi · Malayalam · Tamil',
      pricePerDay: 1400,
      badge: 'Storyteller & Fast-Track Entry',
      icon: 'compass',
      desc: 'Skip confusing queues, unlock hidden cafés, and get photo-perfect pacing curated around your family energy.',
      perks: ['Govt. Certified Badge', 'Local Cuisine Guide', 'Flexible Half/Full Day']
    },
    {
      id: 'buddy-senior',
      role: '60+ Senior Care Escort',
      name: 'Meera Deshmukh & Care Team',
      rating: 4.96,
      reviews: 204,
      languages: 'English · Hindi · Marathi · Kannada',
      pricePerDay: 1800,
      badge: 'First-Aid & Wheelchair Trained',
      icon: 'shield',
      desc: 'Warm, respectful companion trained in safe wheelchair boarding, medication reminders, hydration breaks & hospital coordination.',
      perks: ['CPR & First-Aid Certified', 'Wheelchair Assist', '24/7 Family Check-in']
    },
    {
      id: 'buddy-kids',
      role: 'Verified Kids Arena Chaperone / Babysitter',
      name: 'Ananya Verma & Play Buddies',
      rating: 4.92,
      reviews: 176,
      languages: 'English · Hindi',
      pricePerDay: 1200,
      badge: 'Perfect for Couple Date Nights',
      icon: 'smile',
      desc: 'Background-verified child specialist for safe indoor kids arena play & crafts so parents enjoy a peaceful candlelight dinner.',
      perks: ['ID & Police Verified', 'Safe Activity Kit', 'Live Photo Updates']
    }
  ],

  surprisePool: [
    {
      id: 'srp-1',
      title: 'Sunset Boardwalk Tea + Traditional Puppet Show',
      cost: 550,
      duration: '1.5 hrs',
      tags: ['wheelchair', 'seniors', 'kids'],
      badge: 'Wheelchair & Stroller Accessible',
      image: 'assets/dest-vietnam.jpg',
      desc: 'Sip freshly brewed masala chai on a silky-flat boardwalk overlooking calm water while local artisans perform a glowing lantern puppet show.'
    },
    {
      id: 'srp-2',
      title: 'Candlelight Terrace Stargazing & Flute Evening',
      cost: 950,
      duration: '2 hrs',
      tags: ['romantic', 'seniors', 'wheelchair'],
      badge: 'Romantic · Zero Stairs',
      image: 'assets/exp-dinner.jpg',
      desc: 'Step-free rooftop terrace with warm brass lanterns, soft acoustic flute, herbal tea & cozy blankets under the stars.'
    },
    {
      id: 'srp-3',
      title: 'Mini Clay Pottery & Chocolate Truffle Arena',
      cost: 650,
      duration: '2 hrs',
      tags: ['kids', 'wheelchair', 'seniors'],
      badge: 'Kids Favorite · Indoor AC',
      image: 'assets/exp-kids.jpg',
      desc: 'Seated family workshop where kids, parents & grandparents shape clay souvenirs and hand-dip chocolate truffles together.'
    },
    {
      id: 'srp-4',
      title: 'Golden-Hour Spice Aroma & Postcard Café Walk',
      cost: 400,
      duration: '1.5 hrs',
      tags: ['seniors', 'wheelchair', 'romantic'],
      badge: 'Tactile & Low-Walk',
      image: 'assets/dest-pondicherry.jpg',
      desc: 'Unwind on a calm flat heritage street smelling fresh cardamom & vanilla, then mail handwritten postcards home from a pastel bakery.'
    },
    {
      id: 'srp-5',
      title: 'Calm Backwater Sunrise Boat & Warm Appam Breakfast',
      cost: 850,
      duration: '2 hrs',
      tags: ['seniors', 'wheelchair', 'romantic', 'kids'],
      badge: 'Assisted Jetty Boarding',
      image: 'assets/dest-kerala.jpg',
      desc: 'Beat midday crowds on a mirror-calm morning canal float with hot appam, coconut stew & birdwatching binoculars.'
    },
    {
      id: 'srp-6',
      title: 'Lantern-Making Family Craft & Dessert Tasting',
      cost: 700,
      duration: '1.5 hrs',
      tags: ['kids', 'romantic', 'wheelchair'],
      badge: 'Take-Home Glow Souvenir',
      image: 'assets/dest-vietnam.jpg',
      desc: 'Fold your own colorful silk lantern with a friendly host, then savor mango smoothies, warm kulfi or regional sweets!'
    }
  ],

  travelPartners: [
    {
      id: 'tp-1',
      name: 'Kabir Mehta',
      age: 24,
      from: 'Delhi NCR',
      destId: 'udaipur',
      destName: 'Udaipur',
      dates: '10–13 Jan · 4 Days',
      soloCost: 19500,
      splitCost: 9800,
      spotsLeft: 2,
      verified: true,
      femaleFriendly: false,
      vibe: ['Split Airbnb', 'Lake Sunset', 'Foodie'],
      bio: 'Chill software engineer looking for 1–2 easygoing bachelors to split a lake-view Airbnb, scooters & Fateh Sagar dinners.'
    },
    {
      id: 'tp-2',
      name: 'Riya Sharma',
      age: 25,
      from: 'Bengaluru',
      destId: 'goa',
      destName: 'South Goa',
      dates: '18–21 Jan · 4 Days',
      soloCost: 22000,
      splitCost: 11200,
      spotsLeft: 2,
      verified: true,
      femaleFriendly: true,
      vibe: ['Solo Female', 'Beach Café', 'Workation'],
      bio: 'Remote designer seeking fellow solo travelers for quiet Benaulim villas, sunset beaches & split airport cabs.'
    },
    {
      id: 'tp-3',
      name: 'Arjun Patel',
      age: 26,
      from: 'Ahmedabad',
      destId: 'jaipur',
      destName: 'Jaipur',
      dates: '24–26 Jan · 3 Days',
      soloCost: 14500,
      splitCost: 7400,
      spotsLeft: 3,
      verified: true,
      femaleFriendly: false,
      vibe: ['Road Trip', 'Heritage', 'Photography'],
      bio: 'Planning a budget weekend road trip to Jaipur — splitting fuel, Bani Park courtyard stay & street-food crawls.'
    },
    {
      id: 'tp-4',
      name: 'Vikram Rao',
      age: 23,
      from: 'Hyderabad',
      destId: 'munnar',
      destName: 'Munnar Tea Hills',
      dates: '1–4 Feb · 4 Days',
      soloCost: 16800,
      splitCost: 8900,
      spotsLeft: 2,
      verified: true,
      femaleFriendly: false,
      vibe: ['Hills', 'Trekking', 'Budget Cab'],
      bio: 'Love misty mornings & tea estates! Looking for 1–2 bachelors to split a Kochi-to-Munnar cab and cozy cottage.'
    },
    {
      id: 'tp-5',
      name: 'Neha Kulkarni',
      age: 27,
      from: 'Pune',
      destId: 'pondicherry',
      destName: 'Pondicherry',
      dates: '14–17 Feb · 4 Days',
      soloCost: 15200,
      splitCost: 7800,
      spotsLeft: 1,
      verified: true,
      femaleFriendly: true,
      vibe: ['Solo Female', 'Café Hopping', 'Slow Travel'],
      bio: 'White Town bakeries, beach sunrises & cycling — looking for 1 friendly partner to share a cute Airbnb studio.'
    },
    {
      id: 'tp-6',
      name: 'Devansh Joshi',
      age: 25,
      from: 'Mumbai',
      destId: 'kerala',
      destName: 'Kerala Backwaters',
      dates: '20–23 Feb · 4 Days',
      soloCost: 23000,
      splitCost: 11800,
      spotsLeft: 2,
      verified: true,
      femaleFriendly: false,
      vibe: ['Houseboat Split', 'Chill Vibe', 'Local Food'],
      bio: 'Houseboats are way cheaper in a group! Let’s split a private Alleppey kettuvallam day-cruise and homestay.'
    }
  ]
};

