// Long Way East: every fact on the page lives in this file.
//
// NEW ITINERARY
//   1. Copy long-way-east.html and long-way-east.js, and rename both (for example spiti.html and spiti.js).
//   2. In the new .html, change the title, the description and the .js file name.
//   3. In the new .js, change "id" and fill in your days. Leave out any line you don't need.
//   4. Add the .html to "itinerary" in ../links.js.
//
// A DAY
//   km      a number                        time    how long the ride takes
//   high    highest point of the day in feet, roughly. It only picks the scenery: plains, hills, mountains or snow.
//   via     the places you ride through, in order
//   at      [latitude, longitude] of the night stop, used for sunset and weather
//   times   ["9:00 AM", "place"]. Leave the time empty ("") for a halt.
//   see     ["place", "what it is", "map link"]
//   fuel, eat, sleep, watch, tips, planB   lines of text, or ["text", "link"]

const RIDE = {
  id: "long-way-east",
  name: "Long Way East",
  route: "Guwahati to Guwahati",
  distance: "5,000+ km",
  ridden: "18 March to 10 April 2026",
  about: "Tawang, Ziro, Mechuka, India's first sunrise at Dong, Majuli, Kaziranga and Shillong, in one loop.",
  image: "../images/route.webp",
  map: "https://maps.app.goo.gl/EcX8qsnvPruHEXSc9",
  shorter: "Short on time? Ride days 1 to 17 for Arunachal only, then head straight back to Assam.",

  days: [
    { // Day 1
      title: "Guwahati to Tezpur",
      km: 185,
      time: "about 4h 30m",
      via: "Guwahati, Jagiroad, Nagaon, Kaliabor, Kolia Bhomora Bridge, Tezpur",
      high: 300,
      sleepIn: "Tezpur",
      at: [26.64, 92.82],
      map: "https://www.google.com/maps/dir/Guwahati%2C%2BAssam/Nagaon%2C%2BAssam/Kolia%2BBhomora%2BSetu/Tezpur%2C%2BAssam/",
      warning: ["Check your permit today", "Verify your Arunachal Pradesh Inner Line Permit (ILP) printout + Aadhaar/DL before leaving Assam. You cross into Arunachal at Bhalukpong tomorrow morning."],
      times: [
        ["10:30 AM", "Guwahati"],
        ["", "Kamrup, lunch"],
        ["3:20 PM", "Kolia Bhomora Bridge"],
        ["4:00 PM", "Tezpur"],
      ],
      see: [
        ["Brahmaputra crossing and Kolia Bhomora Bridge", "Iconic bridge leading into Tezpur", "https://www.google.com/maps/search/?api=1&query=Kolia%20Bhomora%20Setu%20Tezpur"],
        ["Agnigarh Hill", "Panoramic evening view over the Brahmaputra", "https://www.google.com/maps/search/?api=1&query=Agnigarh%20Hill%20Tezpur"],
        ["Padum Pukhuri or Mahabhairab Temple", "Easy town walk after parking", "https://www.google.com/maps/search/?api=1&query=Mahabhairab%20Temple%20Tezpur"],
      ],
      fuel: [
        "Top up in Guwahati and again in Tezpur before the hills",
      ],
      eat: [
        "Breakfast in Guwahati before rollout",
        "Lunch stop near Nagaon or Kaliabor highway eateries",
        ["Dinner in Tezpur town, Assamese thali and tea", "https://www.google.com/maps/search/?api=1&query=Assamese%20restaurant%20Tezpur"],
      ],
      sleep: [
        ["Hotel Luit or mid-range stay, Tezpur, confirm gated bike parking", "https://www.google.com/maps/search/?api=1&query=Hotel%20Luit%20Tezpur"],
        "Last big Assam city before entering West Kameng; stock up on cash, dry snacks and chain lube",
      ],
      watch: [
        "Heavy highway truck traffic around Nagaon and Kaliabor",
        "Aim to be off NH 715 before dusk",
      ],
      tips: [
        "Leave between 7:00–10:30 AM to reach Tezpur comfortably before dusk",
        "Tea break around Kamrup Metro or Jagiroad",
        "ATMs are reliable in Tezpur. Withdraw extra cash",
        "Print 3–4 copies of your ILP; checkpoints keep records",
        "Do a final bolt, chain and tyre pressure check tonight",
      ],
    },
    { // Day 2
      title: "Tezpur to Sangti Valley",
      km: 175,
      time: "about 6h",
      via: "Tezpur, Bhalukpong (ILP check), Bomdila, Dirang, Sangti Valley",
      high: 8000,
      sleepIn: "Sangti Valley",
      at: [27.4, 92.28],
      map: "https://www.google.com/maps/dir/Tezpur%2C%2BAssam/Bhalukpong/Bomdila/Dirang/Sangti%2BValley%2C%2BArunachal%2BPradesh/",
      warning: ["Bhalukpong permit check", "Keep your ILP, RC, insurance, PUC and Aadhaar in a top tank-bag pocket. Entry check typically takes 15–30 min. Fuel up at Tezpur or Bhalukpong before climbing."],
      times: [
        ["8:00 AM", "Tezpur"],
        ["9:20 AM", "Bhalukpong ILP"],
        ["", "Bomdila, lunch"],
        ["2:20 PM", "Dirang"],
        ["3:30 PM", "Sangti Valley"],
      ],
      see: [
        ["Bhalukpong Entry Gate and Kameng River", "Official entry into Arunachal", "https://www.google.com/maps/search/?api=1&query=Bhalukpong%20Check%20Gate%20Arunachal%20Pradesh"],
        ["Tipi Orchidarium and Nechiphu Tunnel", "Dense misty foothills climb", "https://www.google.com/maps/search/?api=1&query=Tipi%20Orchidarium%20West%20Kameng"],
        ["Bomdila Monastery or Viewpoint", "Tea break with sweeping valley views", "https://www.google.com/maps/search/?api=1&query=Bomdila%20Monastery"],
        ["Sangti Valley", "Terraced fields, river bed and winter crane habitat", "https://www.google.com/maps/search/?api=1&query=Sangti%20Valley%20Dirang"],
      ],
      fuel: [
        "Top up at Tezpur or Bhalukpong and again in Dirang",
      ],
      eat: [
        "Breakfast in Tezpur before leaving",
        "Lunch at Bomdila or Dirang market, momos, thukpa and hot tea",
        "Dinner at your Sangti Valley homestay or riverside camp",
      ],
      sleep: [
        ["Sangti Valley riverside campsite or stay, you can pitch your own tent here", "https://maps.app.goo.gl/iKc3iCf7f9DqL59v6"],
        "Quiet, scenic overnight base before the Sela Pass climb tomorrow (aim to arrive by about 3:30–4:00 PM)",
      ],
      watch: [
        "Watch for landslides, gravel corners and BRO roadworks after Bhalukpong",
        "Keep headlight on in fog near Nechiphu",
      ],
      tips: [
        "Carry warm gloves before crossing Bomdila ridge",
        "Sangti Valley is an ideal acclimatisation night before Sela Pass (13,700 ft)",
        "Layer up. Night temperatures drop sharply by the river",
      ],
    },
    { // Day 3
      title: "Sangti Valley to Tawang",
      km: 145,
      time: "about 5h 30m",
      via: "Sangti, Senge, Sela Pass (13,700 ft) or Sela Tunnel, Jaswant Garh, Jang and Nuranang Falls, Tawang",
      high: 13700,
      sleepIn: "Tawang",
      at: [27.63, 91.87],
      map: "https://www.google.com/maps/dir/Sangti%2BValley%2C%2BArunachal%2BPradesh/Sela%2BPass/Jaswant%2BGarh%2BWar%2BMemorial/Nuranang%2BFalls/Tawang%2C%2BArunachal%2BPradesh/",
      warning: ["Altitude and black ice", "Sela Pass reaches 13,700 ft. In March expect snow walls, sub-zero wind chill and icy patches near shaded bends. Check if the old Sela Pass top road is open before choosing between the pass and Sela Tunnel."],
      times: [
        ["9:00 AM", "Sangti Valley"],
        ["11:00 AM", "Sela Pass and Lake"],
        ["12:45 PM", "Jaswant Garh"],
        ["2:25 PM", "Nuranang Falls"],
        ["4:15 PM", "Tawang"],
      ],
      see: [
        ["Sela Pass and Sela Lake (13,700 ft)", "Prayer flags, frozen lake and Himalayan peaks", "https://www.google.com/maps/search/?api=1&query=Sela%20Pass%20Arunachal%20Pradesh"],
        ["Jaswant Garh War Memorial", "1962 memorial with legendary army chai", "https://www.google.com/maps/search/?api=1&query=Jaswant%20Garh%20War%20Memorial"],
        ["Nuranang (Jang) Waterfall", "Dramatic 100 m plunge near Jang", "https://www.google.com/maps/search/?api=1&query=Nuranang%20Falls%20Jang%20Tawang"],
      ],
      fuel: [
        "Top up in Dirang and again in Tawang",
      ],
      eat: [
        "Hot breakfast at Sangti Valley homestay",
        "Army canteen tea/snacks at Jaswant Garh and lunch in Jang",
        ["Dinner in Tawang market, Dharma Coffee House or Dragon Restaurant", "https://www.google.com/maps/search/?api=1&query=Dragon%20Restaurant%20Tawang"],
      ],
      sleep: [
        ["Recommended stay, Tawang", "https://maps.app.goo.gl/4FxReefLE5ZBjJF79"],
        "Confirm room heater or hot water and secure bike parking (aim to arrive by about 4:00 PM)",
      ],
      watch: [
        "Do not descend Sela late in the afternoon. Fog rolls in fast",
        "Watch for black ice on shaded curves near the pass",
      ],
      tips: [
        "Eat light at altitude and sip warm water",
        "Carry waterproof winter gloves and thermal base layers",
        "Apply for Bumla Pass permit locally today/tomorrow if riding on Day 5",
      ],
    },
    { // Day 4
      title: "Tawang",
      km: 35,
      time: "easy day",
      via: "Tawang, Tawang Monastery, Giant Buddha Statue, Urgelling Monastery, Tawang War Memorial, Old Market",
      high: 10000,
      sleepIn: "Tawang",
      at: [27.6, 91.87],
      map: "https://www.google.com/maps/dir/Tawang/Tawang%2BMonastery/Giant%2BBuddha%2BStatue%2BTawang/Tawang%2BWar%2BMemorial/",
      times: [
        ["9:00 AM", "Tawang stay"],
        ["9:25 AM", "Tawang Monastery"],
        ["11:15 AM", "Giant Buddha"],
        ["12:35 PM", "Urgelling Monastery"],
        ["2:00 PM", "War Memorial"],
        ["3:00 PM", "Market, stay"],
      ],
      see: [
        ["Tawang Monastery (Galden Namgey Lhatse)", "India's largest monastery, 400+ years old", "https://www.google.com/maps/search/?api=1&query=Tawang%20Monastery"],
        ["Giant Buddha Statue (Shakyamuni)", "Overlooks the whole valley", "https://www.google.com/maps/search/?api=1&query=Giant%20Buddha%20Statue%20Tawang"],
        ["Urgelling Monastery", "Birthplace of the 6th Dalai Lama", "https://www.google.com/maps/search/?api=1&query=Urgelling%20Monastery%20Tawang"],
        ["Tawang War Memorial", "Light and sound show in the evening", "https://www.google.com/maps/search/?api=1&query=Tawang%20War%20Memorial"],
      ],
      eat: [
        "Breakfast: bakery and butter tea in Old Market",
        ["Lunch: Dharma Coffee House or local thukpa joint", "https://www.google.com/maps/search/?api=1&query=Dharma%20Coffee%20House%20Tawang"],
        "Dinner: steaming momos, zan and local Monpa fare",
      ],
      sleep: [
        ["Same Tawang stay (Night 2 in Tawang)", "https://maps.app.goo.gl/4FxReefLE5ZBjJF79"],
        "Rest day for acclimatisation and Bumla permit clearance",
      ],
      tips: [
        "Confirm DC Office or Army permit paperwork for Bumla Pass and Madhuri Lake tomorrow",
        "Carry copies of ILP, RC, DL and Aadhaar",
        "Check air filter, chain and brake pads before the Bumla/Mago snow legs",
        "Respect monastery photography rules and keep voices low",
      ],
    },
    { // Day 5
      title: "Bumla Pass and Madhuri Lake",
      km: 115,
      time: "about 6h",
      via: "Tawang, PT Tso, Y-Junction, Bumla Pass (15,200 ft), Sangetsar (Madhuri) Lake, Tawang or Jang",
      high: 15200,
      sleepIn: "Tawang or Jang",
      at: [27.63, 91.87],
      map: "https://www.google.com/maps/dir/Tawang/PT%2BTso%2BLake/Bumla%2BPass/Sangetsar%2BLake/Jang%2C%2BArunachal%2BPradesh/",
      warning: ["Separate permit, and snow can close the road", "Bumla Pass requires a separate DC + Army permit (not covered by standard ILP). Confirm local bike entry rules on the day. Heavy snow can restrict two-wheelers past Y-Junction. Leave early to return before afternoon fog."],
      times: [
        ["7:00 AM", "Tawang"],
        ["8:15 AM", "PT Tso"],
        ["10:30 AM", "Bumla Pass"],
        ["12:45 PM", "Madhuri Lake"],
        ["3:00 PM", "Jang, Tawang"],
      ],
      see: [
        ["PT Tso (Panga Teng Tso) Lake", "High-altitude alpine lake", "https://www.google.com/maps/search/?api=1&query=Panga%20Teng%20Tso%20Lake%20Tawang"],
        ["Bumla Pass (15,200 ft)", "McMahon Line or India–China border post", "https://www.google.com/maps/search/?api=1&query=Bumla%20Pass%20Arunachal%20Pradesh"],
        ["Sangetsar (Madhuri) Lake", "Surreal sunken trunks and snow peaks", "https://www.google.com/maps/search/?api=1&query=Sangetsar%20Lake%20Tawang"],
      ],
      fuel: [
        "Top up in Tawang. Zero fuel pumps on the Bumla loop",
      ],
      eat: [
        "Early breakfast in Tawang before permit check",
        "Army tea at Bumla or Y-Junction; carry chocolates, dry fruits and warm flask",
        "Late lunch back in Tawang before descending to Jang",
      ],
      sleep: [
        ["Recommended hostel, Jang", "https://maps.app.goo.gl/4KWuzWd6NPPDSDu5A"],
        "Optional detour note: Zemithang (Holy Tree and Gorsam Chorten) is nearby if you add a day",
      ],
      watch: [
        "Acute mountain sickness risk above 14,000 ft. Stay 20–30 min max at Bumla",
        "Follow all Army photography restrictions near border installations",
      ],
      tips: [
        "Start early (7 AM or earlier) to catch clear blue skies at Bumla before clouds build",
        "Carry ORS, dry snacks and a thermos of hot water",
      ],
      planB: [
        "If snow closes Bumla to bikes, park safely or hire a local Sumo from Tawang",
      ],
    },
    { // Day 6
      title: "Mago Valley",
      km: 130,
      time: "about 6h 30m",
      via: "Jang, Thingbu, Mago Valley (out-and-back or frontier loop), Jang",
      high: 11500,
      sleepIn: "Jang",
      at: [27.67, 92.15],
      map: "https://www.google.com/maps/dir/Jang%2C%2BArunachal%2BPradesh/Thingbu%2C%2BArunachal%2BPradesh/Mago%2C%2BArunachal%2BPradesh/",
      warning: ["No fuel and little network after Jang", "Zero fuel stations and patchy/no network past Jang. Plan for roughly a 6.5-hour out-and-back mountain ride (about 9:30 AM to 4:15 PM). Carry spare fuel, a puncture kit, and tell your stay your expected return time."],
      times: [
        ["9:00 AM", "Jang"],
        ["11:00 AM", "Thingbu, Pass"],
        ["1:00 PM", "Mago Valley"],
        ["5:00 PM", "Back in Jang"],
      ],
      see: [
        ["Mago Valley", "Pristine, untouched high-altitude Brokpa valley", "https://www.google.com/maps/search/?api=1&query=Mago%20Village%20Arunachal%20Pradesh"],
        ["Thingbu Ridge and River Gorge", "Dramatic switchbacks and pine forests", "https://www.google.com/maps/search/?api=1&query=Thingbu%20Tawang"],
      ],
      fuel: [
        "Fill tank to the brim in Tawang/Jang + carry 5 L spare petrol if going deep",
      ],
      eat: [
        "Hot breakfast in Jang before rollout",
        "Pack lunch or dry rations from Jang, limited eateries past Thingbu",
        "Dinner back at Jang homestay or army-side dhaba",
      ],
      sleep: [
        ["Recommended hostel, Jang", "https://maps.app.goo.gl/4KWuzWd6NPPDSDu5A"],
        "Turn in early, tomorrow is the massive descent back to Tezpur",
      ],
      watch: [
        "Steep loose gravel and river crossings. Stand on pegs and keep momentum steady",
        "Download offline maps before leaving Tawang",
      ],
      tips: [
        "Plan 6–7 hours round trip on the Mago frontier stretch; turn back by 1:30 PM",
        "No ATMs or UPI after Jang. Carry cash",
      ],
    },
    { // Day 7
      title: "Jang to Tezpur",
      km: 295,
      time: "about 9h",
      via: "Jang, Sela Pass or Tunnel, Dirang, Bomdila, Bhalukpong, Tezpur",
      high: 13700,
      sleepIn: "Tezpur",
      at: [26.64, 92.82],
      map: "https://www.google.com/maps/dir/Jang%2C%2BArunachal%2BPradesh/Sela%2BPass/Dirang/Bomdila/Bhalukpong/Tezpur%2C%2BAssam/",
      warning: ["Long day, 295 km downhill", "This is a tiring full-day downhill run. Aim to cross Sela before 9:30 AM, reach Bomdila by about 3:00 PM, and clear Bhalukpong before 4:30 PM. If fatigued at Bomdila, sleep there instead of riding into Assam after dark."],
      times: [
        ["7:00 AM", "Jang"],
        ["8:30 AM", "Sela Pass"],
        ["", "Dirang, lunch"],
        ["1:25 PM", "Bomdila"],
        ["3:55 PM", "Bhalukpong"],
        ["5:40 PM", "Tezpur"],
      ],
      see: [
        ["Sela Pass or Tunnel (return view)", "Completely different morning light", "https://www.google.com/maps/search/?api=1&query=Sela%20Tunnel%20Arunachal%20Pradesh"],
        ["Dirang Valley and hot springs side", "Quick stretch and coffee break", "https://www.google.com/maps/search/?api=1&query=Dirang%20Hot%20Water%20Spring"],
        ["Bhalukpong Exit Gate", "Drop from cold alpine back to warm plains", "https://www.google.com/maps/search/?api=1&query=Bhalukpong%20Check%20Gate"],
      ],
      eat: [
        "Early tea and eggs in Jang",
        "Lunch at Dirang or Bomdila",
        "Dinner in Tezpur, celebrate surviving the West Kameng loop",
      ],
      sleep: [
        ["Tezpur hotel, hot shower, laundry and bike wash if needed", "https://www.google.com/maps/search/?api=1&query=Hotel%20Tezpur%20Assam"],
      ],
      watch: [
        "Give brakes a break on long descents. Use engine braking",
        "Watch for fatigue after 6 hours in the saddle",
      ],
      tips: [
        "Start early to clear Bhalukpong before dusk",
      ],
      planB: [
        "Behind schedule past 2 PM? Overnight in Dirang or Bomdila and finish Tezpur in the morning",
      ],
    },
    { // Day 8
      title: "Tezpur to Ziro",
      km: 270,
      time: "about 7h 30m",
      via: "Tezpur, Sonitpur or Biswanath, North Lakhimpur, Kimin, Potin, Ziro",
      high: 5500,
      sleepIn: "Ziro",
      at: [27.6, 93.83],
      map: "https://www.google.com/maps/dir/Tezpur%2C%2BAssam/North%2BLakhimpur%2C%2BAssam/Kimin/Ziro%2C%2BArunachal%2BPradesh/",
      times: [
        ["7:00 AM", "Tezpur"],
        ["8:30 AM", "Sonitpur, tea"],
        ["", "North Lakhimpur, lunch"],
        ["1:35 PM", "Kimin, Papum Pare"],
        ["3:55 PM", "Ziro"],
      ],
      see: [
        ["Biswanath and North Lakhimpur tea gardens", "Fast Assam highway run", "https://www.google.com/maps/search/?api=1&query=North%20Lakhimpur%20Assam"],
        ["Kimin–Potin mountain climb (Papum Pare)", "Dense bamboo forests and misty bends", "https://www.google.com/maps/search/?api=1&query=Kimin%20Arunachal%20Pradesh"],
        ["Ziro Valley sunset approach", "Emerald basin surrounded by pines", "https://www.google.com/maps/search/?api=1&query=Ziro%20Valley%20Arunachal%20Pradesh"],
      ],
      fuel: [
        "Top up at North Lakhimpur before entering the Ziro climb",
      ],
      eat: [
        "Breakfast near Tezpur or Sonitpur (about 8:30–9:00 AM)",
        "Lunch at North Lakhimpur or Kimin (about 1:00 PM)",
        "Dinner in Old Ziro or Hapoli, local Apatani pork/fish with bamboo shoot",
      ],
      sleep: [
        ["Recommended hostel, Ziro", "https://maps.app.goo.gl/vkp3RwYfnc7T3sR87"],
        "Confirm parking and warm blankets (aim to arrive by about 3:00–4:00 PM)",
      ],
      tips: [
        "Smooth NH 15 across Assam until North Lakhimpur, then scenic hill climb via Kimin",
        "Arrive before 4 PM for golden hour across the valley floor",
      ],
    },
    { // Day 9
      title: "Ziro Valley",
      km: 40,
      time: "slow day",
      via: "Ziro (Hapoli), Hong Village, Hari Village, Kile Pakho, Meghna Cave Temple, Talley Valley edge",
      high: 5500,
      sleepIn: "Ziro",
      at: [27.6, 93.83],
      map: "https://www.google.com/maps/dir/Hapoli%2C%2BZiro/Kile%2BPakho/Hong%2BVillage%2C%2BZiro/Meghna%2BCave%2BTemple%2C%2BZiro/",
      times: [
        ["8:30 AM", "Ziro stay"],
        ["8:55 AM", "Kile Pakho"],
        ["10:10 AM", "Hong and Hari Villages"],
        ["12:45 PM", "Meghna Cave"],
        ["2:15 PM", "Hapoli Market"],
      ],
      see: [
        ["Hong and Hari Apatani Villages", "Traditional bamboo houses and elder artisans", "https://www.google.com/maps/search/?api=1&query=Hong%20Village%20Ziro"],
        ["Kile Pakho Viewpoint", "Panoramic view of the Ziro plateau", "https://www.google.com/maps/search/?api=1&query=Kile%20Pakho%20Ziro"],
        ["Meghna Cave Temple", "Limestone shrine in lush forest", "https://www.google.com/maps/search/?api=1&query=Meghna%20Cave%20Temple%20Ziro"],
        ["Paddy-cum-fish farms", "UNESCO tentative cultural landscape", "https://www.google.com/maps/search/?api=1&query=Ziro%20Paddy%20Fields"],
      ],
      eat: [
        "Local breakfast at Hapoli market",
        "Lunch at a family-run Apatani kitchen, try rice beer (apong) only if not riding",
        "Cozy café dinner in Hapoli",
      ],
      sleep: [
        ["Same Ziro hostel (Night 2 in Ziro)", "https://maps.app.goo.gl/vkp3RwYfnc7T3sR87"],
        "Pack early, Day 10 departs before 7 AM for Aalo",
      ],
      tips: [
        "Always ask permission before photographing Apatani elders",
        "Support local handloom or bamboo craft makers",
        "Check fuel in Hapoli tonight before the long Trans-Arunachal run to Aalo",
      ],
    },
    { // Day 10
      title: "Ziro to Aalo",
      km: 245,
      time: "about 7h 30m",
      via: "Ziro, Raga (Kamle), Daporijo (Upper Subansiri), Sippi, Aalo",
      high: 5500,
      sleepIn: "Aalo",
      at: [28.2, 94.72],
      map: "https://www.google.com/maps/dir/Ziro/Raga%2C%2BArunachal%2BPradesh/Daporijo/Aalo%2C%2BArunachal%2BPradesh/",
      times: [
        ["6:45 AM", "Ziro"],
        ["8:35 AM", "Raga, Kamle"],
        ["", "Daporijo, lunch"],
        ["3:20 PM", "Aalo"],
      ],
      see: [
        ["Subansiri River Gorge (Daporijo)", "Emerald river slicing through steep cliffs", "https://www.google.com/maps/search/?api=1&query=Daporijo%20Arunachal%20Pradesh"],
        ["Traditional cane and bamboo suspension bridges", "Galo tribal country", "https://www.google.com/maps/search/?api=1&query=Aalo%20Hanging%20Bridge%20Arunachal"],
        ["Aalo (Along) riverside town", "Gateway to Mechuka Valley", "https://www.google.com/maps/search/?api=1&query=Aalo%20West%20Siang"],
      ],
      fuel: [
        "Top up in Ziro, Daporijo and Aalo. Keep tank above half",
      ],
      eat: [
        "Early breakfast in Hapoli before leaving",
        "Lunch stop in Daporijo (about 11:30 AM–1:00 PM)",
        "Dinner in Aalo market",
      ],
      sleep: [
        ["Hotel or guesthouse in Aalo", "https://www.google.com/maps/search/?api=1&query=Hotel%20Aalo%20Arunachal%20Pradesh"],
      ],
      tips: [
        "Smooth newly-paved sections mixed with landslide/mud patches near Daporijo",
        "Check Mechuka road status with locals in Aalo tonight",
      ],
    },
    { // Day 11
      title: "Aalo to Mechuka",
      km: 185,
      time: "about 6h",
      via: "Aalo, Kaying, Tato (Shi Yomi), Mechuka",
      high: 6000,
      sleepIn: "Mechuka",
      at: [28.6, 94.14],
      map: "https://www.google.com/maps/dir/Aalo/Kaying/Tato%2C%2BArunachal%2BPradesh/Mechuka%2C%2BArunachal%2BPradesh/",
      times: [
        ["7:45 AM", "Aalo"],
        ["9:45 AM", "Shi Yomi, Kaying"],
        ["", "Tato, lunch"],
        ["2:45 PM", "Mechuka"],
      ],
      see: [
        ["Siyom River and Tato Valley (Shi Yomi)", "Constant emerald river companion", "https://www.google.com/maps/search/?api=1&query=Tato%20Shi%20Yomi%20Arunachal%20Pradesh"],
        ["Waterfalls and hanging bridges en route", "Narrow cliff-hugging bends", "https://www.google.com/maps/search/?api=1&query=Aalo%20to%20Mechuka%20road"],
        ["Mechuka Valley entrance", "Vast flat meadow ring at 6,000 ft", "https://www.google.com/maps/search/?api=1&query=Mechuka%20Valley%20Arunachal%20Pradesh"],
      ],
      fuel: [
        "Top up in Aalo. Mechuka fuel can be limited/black-marketed",
      ],
      eat: [
        "Breakfast in Aalo",
        "Lunch at Tato or Shi Yomi roadside dhaba (about 12:30 PM)",
        "Warm homestay dinner in Mechuka (thukpa, local veggies and rice)",
      ],
      sleep: [
        ["Yargyap-Chu Cottage Homestay, Mechuka, riverside stay option", "https://maps.app.goo.gl/vBdGq6KetkgTckYa7"],
        ["River View Homestay, Mechuka, scenic valley stay option", "https://maps.app.goo.gl/qpMmbrwH4y5HigZXA"],
      ],
      watch: [
        "Watch for wet rockfalls and blind hairpin turns after Tato",
      ],
      tips: [
        "Carry cash; UPI is unreliable in Shi Yomi",
      ],
    },
    { // Day 12
      title: "Mechuka",
      km: 40,
      time: "slow day",
      via: "Mechuka, Samten Yongcha Monastery, Dorjeeling Village, WWII Airstrip, Hanuman Camp, Siyom River",
      high: 6200,
      sleepIn: "Mechuka",
      at: [28.6, 94.14],
      map: "https://www.google.com/maps/dir/Mechuka/Samten%2BYongcha%2BMonastery/Dorjeeling%2BVillage%2C%2BMechuka/Hanuman%2BCamp%2C%2BMechuka/",
      times: [
        ["8:30 AM", "Mechuka stay"],
        ["9:00 AM", "Samten Yongcha"],
        ["10:40 AM", "WWII Airstrip"],
        ["11:55 AM", "Dorjeeling Bridge"],
        ["1:30 PM", "Hanuman Camp"],
        ["2:15 PM", "Mechuka"],
      ],
      see: [
        ["Samten Yongcha Monastery", "400-year-old hilltop monastery (older than Tawang)", "https://www.google.com/maps/search/?api=1&query=Samten%20Yongcha%20Monastery%20Mechuka"],
        ["Mechuka WWII Airstrip and Valley View", "Iconic flat strip ringed by snow peaks", "https://www.google.com/maps/search/?api=1&query=Mechuka%20Airstrip"],
        ["Dorjeeling Village and Wooden Suspension Bridge", "Memba tribe heritage", "https://www.google.com/maps/search/?api=1&query=Dorjeeling%20Village%20Mechuka"],
        ["Hanuman Camp or Yarlung", "Rock-face shrine on the frontier", "https://www.google.com/maps/search/?api=1&query=Hanuman%20Camp%20Mechuka"],
      ],
      eat: [
        "Homestay breakfast with hot chai",
        "Lunch at Mechuka bazaar cafés, momos, chowmein, butter tea",
        "Home-cooked dinner at your homestay",
      ],
      sleep: [
        "Same Mechuka homestay (Night 2 in Mechuka)",
        "Pack early, Day 13 is a long ride out to Pasighat",
      ],
      tips: [
        "Mechuka is one of the best drone valleys of the entire trip (check local army rules first)",
        "Clean and lube chain tonight after the Aalo–Mechuka dust/water",
        "Check fuel stock before departing at 6:45 AM tomorrow",
      ],
    },
    { // Day 13
      title: "Mechuka to Pasighat",
      km: 260,
      time: "about 8h",
      via: "Mechuka, Tato, Aalo, Pangin, Ranaghat Bridge, Pasighat",
      high: 6000,
      sleepIn: "Pasighat",
      at: [28.05, 95.33],
      map: "https://www.google.com/maps/dir/Mechuka/Tato/Aalo/Pangin/Pasighat%2C%2BArunachal%2BPradesh/",
      times: [
        ["6:45 AM", "Mechuka"],
        ["9:05 AM", "Tato, Shi Yomi"],
        ["", "Aalo, lunch"],
        ["1:40 PM", "Pangin Confluence"],
        ["4:10 PM", "Pasighat"],
      ],
      see: [
        ["Pangin Confluence (Siyom meets Siang)", "Dramatic turquoise-meets-grey river junction", "https://www.google.com/maps/search/?api=1&query=Pangin%20Arunachal%20Pradesh"],
        ["Siang Riverfront, Pasighat", "Oldest town in Arunachal Pradesh (est. 1911)", "https://www.google.com/maps/search/?api=1&query=Pasighat%20Siang%20River"],
      ],
      fuel: [
        "Top up in Aalo and Pasighat",
      ],
      eat: [
        "Early breakfast in Mechuka",
        "Lunch at Aalo or Pangin along the Siang",
        ["Dinner in Pasighat market, hot shower, signal and full town food", "https://www.google.com/maps/search/?api=1&query=Pasighat%20restaurant"],
      ],
      sleep: [
        ["Hotel or lodge in Pasighat", "https://www.google.com/maps/search/?api=1&query=Hotel%20Pasighat%20Arunachal%20Pradesh"],
      ],
      tips: [
        "Long transit day. Leave right at first light (6:45 AM)",
        "ATMs and bike mechanics are easily available in Pasighat",
        "Good spot to wash dust off the visor/air filter and upload backups on strong 4G/5G",
      ],
    },
    { // Day 14
      title: "Pasighat to Parshuram Kund",
      km: 175,
      time: "about 5h",
      via: "Pasighat, Mebo, Dambuk, Roing, Wakro or Tezu side, Parshuram Kund",
      high: 1500,
      sleepIn: "Parshuram Kund",
      at: [27.89, 96.35],
      map: "https://www.google.com/maps/dir/Pasighat/Roing/Tezu/Parshuram%2BKund%2C%2BArunachal%2BPradesh/",
      times: [
        ["7:45 AM", "Pasighat"],
        ["9:45 AM", "Roing, Dibang Bridge"],
        ["", "Tezu, lunch"],
        ["2:00 PM", "Parshuram Kund Camp"],
      ],
      see: [
        ["Dambuk or Dibang River Bridge", "Wide sweeping riverbed crossing", "https://www.google.com/maps/search/?api=1&query=Dibang%20River%20Bridge%20Roing"],
        ["Parshuram Kund", "Sacred Hindu pilgrimage site on the Lohit River", "https://www.google.com/maps/search/?api=1&query=Parshuram%20Kund%20Arunachal%20Pradesh"],
        ["Thresia Eco Resort camp area", "Lush hillside camp overlooking the valley", "https://www.google.com/maps/search/?api=1&query=Thresia%20Eco%20Resort%20Parshuram%20Kund"],
      ],
      fuel: [
        "Top up at Roing or Tezu before heading up to the camp",
      ],
      eat: [
        "Breakfast in Pasighat before leaving (about 7:45 AM)",
        "Lunch in Roing or Tezu",
        "Campfire or resort dinner at Parshuram Kund",
      ],
      sleep: [
        ["Thresia Eco Resort, Parshuram Kund, recommended eco-camp stay", "https://www.google.com/maps/search/?api=1&query=Thresia%20Eco%20Resort%20Parshuram%20Kund"],
        "Aim to arrive around 3:15 PM (great sunset and starry night camping spot)",
      ],
      tips: [
        "Smooth river bridges and foothills highway through Roing toward Lohit",
        "Arrive before 4 PM to pitch camp and shoot sunset in calm light",
      ],
    },
    { // Day 15
      title: "Parshuram Kund to Walong",
      km: 190,
      time: "about 6h 30m",
      via: "Parshuram Kund, Hayuliang, Hawai turnoff, Helmet Top side, Walong",
      high: 4000,
      sleepIn: "Walong",
      at: [28.16, 97.03],
      map: "https://www.google.com/maps/dir/Parshuram%2BKund/Hayuliang/Walong%2C%2BArunachal%2BPradesh/",
      warning: ["Sunset comes early", "At 97°E longitude, sunset in Walong is around 5:15–5:20 PM IST. Over an hour earlier than western India. Be parked before 5:00 PM."],
      times: [
        ["8:30 AM", "Parshuram Kund"],
        ["", "Hayuliang, lunch"],
        ["1:45 PM", "Anjaw Gorge"],
        ["4:00 PM", "Walong"],
      ],
      see: [
        ["Hayuliang Valley and Lohit River Gorge", "Dramatic turquoise canyon", "https://www.google.com/maps/search/?api=1&query=Hayuliang%20Anjaw%20Arunachal%20Pradesh"],
        ["Walong 1962 War Memorial", "Tribute to the heroic 1962 stand", "https://www.google.com/maps/search/?api=1&query=Walong%20War%20Memorial%20Arunachal%20Pradesh"],
        ["Tilam Hot Spring", "Natural riverside sulphur spring", "https://www.google.com/maps/search/?api=1&query=Tilam%20Hot%20Spring%20Walong"],
      ],
      fuel: [
        "Top up in Tezu/Wakro before Hayuliang. Very sparse pumps after Hayuliang",
      ],
      eat: [
        "Breakfast at Parshuram Kund camp",
        "Lunch at Hayuliang bazaar (about 12:30–2:00 PM)",
        "Simple hot dinner at Walong IB or homestay",
      ],
      sleep: [
        ["Walong Circuit House or Inspection Bungalow or homestay", "https://www.google.com/maps/search/?api=1&query=Walong%20homestay%20Arunachal%20Pradesh"],
        "Aim to arrive by about 4:30 PM, right before east-Arunachal dusk",
      ],
      watch: [
        "Sunset is about 5:15 PM here. Never push past dusk on narrow gorge roads",
      ],
    },
    { // Day 16
      title: "Dong sunrise and Kaho",
      km: 50,
      time: "frontier day",
      via: "Walong, Dong Village (sunrise hike), Kaho (India's easternmost village), Kibithoo, Walong",
      high: 4700,
      sleepIn: "Walong or Kaho",
      at: [28.28, 97.02],
      map: "https://www.google.com/maps/dir/Walong/Dong%2C%2BArunachal%2BPradesh/Kaho%2C%2BArunachal%2BPradesh/Kibithoo/",
      warning: ["Start in the dark", "Start your Dong trek around 3:30–4:00 AM with a headlamp. Sunrise here is around 4:55–5:05 AM IST in early April. Bring warm layers, water and gloves."],
      times: [
        ["4:00 AM", "Dong Trek Start"],
        ["5:00 AM", "Dong Sunrise Point"],
        ["7:15 AM", "Kaho Village"],
        ["9:35 AM", "Kibithoo"],
        ["10:30 AM", "Walong, Kaho"],
      ],
      see: [
        ["Dong Valley Sunrise Point", "Where India sees its very first dawn", "https://www.google.com/maps/search/?api=1&query=Dong%20Valley%20Arunachal%20Pradesh"],
        ["Kaho Village", "India's easternmost inhabited village on the Lohit", "https://www.google.com/maps/search/?api=1&query=Kaho%20Village%20Arunachal%20Pradesh"],
        ["Kibithoo Border Viewpoint", "McMahon Line border village", "https://www.google.com/maps/search/?api=1&query=Kibithoo%20Arunachal%20Pradesh"],
      ],
      eat: [
        "Hot tea and maggi after descending from Dong trek",
        "Lunch at Kaho homestay or Walong canteen",
        "Warm dinner back at Walong or Kaho",
      ],
      sleep: [
        ["Kaho homestay or Walong stay", "https://www.google.com/maps/search/?api=1&query=Kaho%20homestay%20Anjaw"],
        "Spend the afternoon exploring Kaho and Kibithoo, returning to Walong or staying overnight in Kaho",
      ],
      tips: [
        "First light hits around 4:40 AM. Give yourself 60–90 min for the uphill hike from Dong suspension bridge",
        "Shoot DNG RAW at dawn. Mind military installations near Kibithoo/Kaho",
        "Carry plenty of cash. No ATMs past Hayuliang",
      ],
    },
    { // Day 17
      title: "Kaho to Tezu",
      km: 195,
      time: "about 6h 30m",
      via: "Kaho, Walong, Hayuliang, Parshuram Kund or Tezu",
      high: 4000,
      sleepIn: "Tezu or Parshuram Kund",
      at: [27.92, 96.38],
      map: "https://www.google.com/maps/dir/Kaho%2C%2BArunachal%2BPradesh/Walong/Hayuliang/Tezu%2C%2BArunachal%2BPradesh/",
      times: [
        ["7:30 AM", "Kaho, Walong"],
        ["", "Hayuliang, lunch"],
        ["12:35 PM", "Anjaw Exit"],
        ["3:00 PM", "Tezu, Lohit"],
      ],
      see: [
        ["Morning walk at Kaho and Walong airstrip", "Final frontier frames", "https://www.google.com/maps/search/?api=1&query=Walong%20ALG%20Arunachal"],
        ["Lohit River return drive", "Evening calm near Tezu", "https://www.google.com/maps/search/?api=1&query=Lohit%20River%20Tezu"],
      ],
      eat: [
        "Breakfast in Kaho or Walong",
        "Lunch at Hayuliang",
        "Dinner in Tezu or Parshuram Kund area",
      ],
      sleep: [
        ["Tezu hotel or Parshuram Kund camp", "https://www.google.com/maps/search/?api=1&query=Hotel%20Tezu%20Arunachal%20Pradesh"],
        "Final night inside Arunachal Pradesh before crossing back to Assam",
      ],
      tips: [
        "Leave Kaho/Walong by late morning to reach Lohit/Tezu before dark",
        "Check tyre pressure and chain tension at Tezu before the Assam plains sprint",
      ],
    },
    { // Day 18
      title: "Tezu to Majuli",
      km: 275,
      time: "about 7h + ferry",
      via: "Tezu, Tinsukia, Dibrugarh, Bogibeel Bridge, Lakhimpur, Majuli ferry",
      high: 500,
      sleepIn: "Majuli",
      at: [26.94, 94.16],
      map: "https://www.google.com/maps/dir/Tezu/Tinsukia/Dibrugarh/Bogibeel%2BBridge/Majuli%2C%2BAssam/",
      warning: ["Don't miss the last ferry", "Reach the ferry ghat in early afternoon so you don't miss the last crossing to Majuli with your motorcycle. Load carefully on the wooden ramp."],
      times: [
        ["7:15 AM", "Tezu, Lohit"],
        ["8:45 AM", "Tinsukia"],
        ["", "Dibrugarh, lunch"],
        ["1:30 PM", "Bogibeel and Lakhimpur"],
        ["3:35 PM", "Majuli Ferry"],
      ],
      see: [
        ["Bogibeel Bridge, Dibrugarh", "India's longest rail-cum-road bridge", "https://www.google.com/maps/search/?api=1&query=Bogibeel%20Bridge%20Dibrugarh"],
        ["Majuli Island Ferry Crossing", "Golden-hour crossing over the Brahmaputra", "https://www.google.com/maps/search/?api=1&query=Majuli%20Ferry%20Ghat%20Assam"],
      ],
      eat: [
        "Breakfast in Tinsukia (about 9:30 AM)",
        "Lunch at Dibrugarh (about 12:00 PM)",
        "Dinner at Majuli bamboo cottage or homestay",
      ],
      sleep: [
        ["Recommended stay, Majuli", "https://maps.app.goo.gl/g77nUCVZz2aespy3A"],
        "Aim to reach Majuli ferry ghat before 2:30 PM",
      ],
      tips: [
        "Withdraw cash in Dibrugarh. Majuli has limited ATMs",
      ],
    },
    { // Day 19
      title: "Majuli Island",
      km: 45,
      time: "island loop",
      via: "Garamur, Samaguri Satra (mask making), Uttar Kamalabari Satra, Mishing village, riverbank sunset",
      high: 300,
      sleepIn: "Majuli",
      at: [26.97, 94.26],
      map: "https://www.google.com/maps/dir/Garamur%2C%2BMajuli/Samaguri%2BSatra/Auniati%2BSatra/Kamalabari%2C%2BMajuli/",
      times: [
        ["9:00 AM", "Majuli stay"],
        ["9:30 AM", "Samaguri Satra"],
        ["11:15 AM", "Kamalabari Satra"],
        ["12:45 PM", "Mishing Village"],
        ["2:15 PM", "Riverbank Sunset"],
      ],
      see: [
        ["Samaguri Satra (Mask Making)", "Centuries-old bamboo and clay mask craft", "https://www.google.com/maps/search/?api=1&query=Samaguri%20Satra%20Majuli"],
        ["Uttar Kamalabari or Auniati Satra", "Vaishnavite monastery heritage", "https://www.google.com/maps/search/?api=1&query=Auniati%20Satra%20Majuli"],
        ["Mishing tribal village and bamboo stilt homes", "Peaceful dirt-lane riding", "https://www.google.com/maps/search/?api=1&query=Mishing%20village%20Majuli"],
      ],
      eat: [
        "Assamese jolpan breakfast at your homestay",
        "Traditional Mishing lunch (fish/pork smoked over hearth)",
        "Evening tea on the riverbank",
      ],
      sleep: [
        ["Same Majuli stay (Night 2 on the island)", "https://maps.app.goo.gl/g77nUCVZz2aespy3A"],
      ],
      tips: [
        "Confirm next day's morning ferry departure time from Kamalabari or Neemati ghat",
        "Brahmaputra sandbars and winding island channels look unreal from above",
      ],
    },
    { // Day 20
      title: "Majuli to Kaziranga",
      km: 115,
      time: "about 4h incl. ferry",
      via: "Majuli, Ferry to Neemati Ghat, Jorhat, NH 715, Kaziranga (Kohora or Golaghat)",
      high: 300,
      sleepIn: "Kaziranga",
      at: [26.61, 93.39],
      map: "https://www.google.com/maps/dir/Majuli/Neemati%2BGhat/Jorhat/Kohora%2C%2BKaziranga/",
      times: [
        ["9:30 AM", "Majuli"],
        ["10:30 AM", "Ferry to Neemati"],
        ["", "Jorhat, lunch"],
        ["3:00 PM", "Kaziranga"],
      ],
      see: [
        ["Neemati Ghat Ferry and Jorhat Tea Gardens", "Back to mainland Assam", "https://www.google.com/maps/search/?api=1&query=Neemati%20Ghat%20Jorhat"],
        ["Kaziranga National Park edge", "UNESCO World Heritage rhino habitat", "https://www.google.com/maps/search/?api=1&query=Kaziranga%20National%20Park%20Kohora"],
      ],
      eat: [
        "Breakfast in Majuli before heading to the ferry",
        "Lunch in Jorhat (about 2:00–2:30 PM)",
        "Dinner at Kaziranga camp or lodge",
      ],
      sleep: [
        ["Camp One Horned Rhino, Kaziranga, recommended camp stay", "https://maps.app.goo.gl/BUmdPwkn3NrrYKSg9"],
        "Aim to arrive by about 4:15 PM",
      ],
      watch: [
        "Strict speed limits through animal corridor zones along NH 715",
      ],
      tips: [
        "Book your early-morning Central (Kohora) or Western (Bagori) Jeep safari tonight",
      ],
    },
    { // Day 21
      title: "Kaziranga safari",
      km: 30,
      time: "rest and safari",
      via: "Kohora Safari Gate (morning), Orchid and Biodiversity Park, Kaziranga stay",
      high: 300,
      sleepIn: "Kaziranga",
      at: [26.61, 93.39],
      map: "https://www.google.com/maps/dir/Kohora%2C%2BKaziranga/Kaziranga%2BNational%2BOrchid%2BPark/",
      times: [
        ["6:00 AM", "Camp"],
        ["6:30 AM", "Morning Safari"],
        ["10:15 AM", "Orchid Park"],
        ["1:30 PM", "Camp Rest"],
      ],
      see: [
        ["Kaziranga Jeep or Elephant Safari", "One-horned rhinos, wild water buffalo and elephants", "https://www.google.com/maps/search/?api=1&query=Kohora%20Safari%20Gate%20Kaziranga"],
        ["Kaziranga National Orchid Park", "Cultural folk dance and local orchids", "https://www.google.com/maps/search/?api=1&query=Kaziranga%20National%20Orchid%20Park"],
      ],
      eat: [
        "Post-safari brunch at Kohora",
        "Relaxed Assamese dinner at camp",
      ],
      sleep: [
        ["Same Kaziranga camp (Night 2)", "https://maps.app.goo.gl/BUmdPwkn3NrrYKSg9"],
      ],
      watch: [
        "NO drones allowed inside Kaziranga National Park. Keep it strictly packed in the park zone",
      ],
      tips: [
        "Check chain, brakes and oil before climbing into Meghalaya tomorrow",
      ],
    },
    { // Day 22
      title: "Kaziranga to Shillong",
      km: 225,
      time: "about 6h",
      via: "Kaziranga, Nagaon, Marigaon or Jorabat, Umiam Lake, Shillong",
      high: 4600,
      sleepIn: "Shillong",
      at: [25.61, 91.9],
      map: "https://www.google.com/maps/dir/Kaziranga/Nagaon/Nongpoh/Umiam%2BLake/Shillong%2C%2BMeghalaya/",
      times: [
        ["7:25 AM", "Kaziranga"],
        ["", "Marigaon, break"],
        ["", "Nongpoh, lunch"],
        ["1:45 PM", "Umiam Lake"],
        ["2:55 PM", "Shillong"],
      ],
      see: [
        ["Umiam Lake (Barapani)", "Sweeping blue lake surrounded by Khasi pine hills", "https://www.google.com/maps/search/?api=1&query=Umiam%20Lake%20Shillong"],
        ["Police Bazaar or Ward's Lake", "Evening stroll in Shillong", "https://www.google.com/maps/search/?api=1&query=Wards%20Lake%20Shillong"],
      ],
      eat: [
        "Breakfast en route around Nagaon or Marigaon (about 9:45 AM)",
        "Lunch near Nongpoh highway",
        ["Dinner in Shillong, Café Shillong or Jadoh spot", "https://www.google.com/maps/search/?api=1&query=Cafe%20Shillong%20Laitumkhrah"],
      ],
      sleep: [
        ["Hostel or guesthouse in Laitumkhrah or Police Bazaar, Shillong", "https://www.google.com/maps/search/?api=1&query=Shillong%20hostel%20bike%20parking"],
        "Aim to arrive by about 1:30–2:30 PM",
      ],
      tips: [
        "Fast, smooth 4-lane highway up from Jorabat to Shillong. Watch for mist and weekend traffic",
        "Carry rain gear. Meghalaya weather turns fast",
      ],
    },
    { // Day 23
      title: "Shillong",
      km: 25,
      time: "chill day",
      via: "Shillong, Don Bosco Museum, Ward's Lake, Laitumkhrah cafés, Police Bazaar",
      high: 5000,
      sleepIn: "Shillong",
      at: [25.61, 91.9],
      map: "https://www.google.com/maps/dir/Shillong/Don%2BBosco%2BMuseum%2BShillong/Wards%2BLake%2BShillong/Laitumkhrah/",
      times: [
        ["9:30 AM", "Shillong stay"],
        ["9:55 AM", "Don Bosco Museum"],
        ["12:15 PM", "Ward's Lake"],
        ["1:40 PM", "Laitumkhrah cafés"],
        ["3:30 PM", "Stay"],
      ],
      see: [
        ["Don Bosco Museum", "Best cultural overview of all 7 Northeast sisters", "https://www.google.com/maps/search/?api=1&query=Don%20Bosco%20Museum%20Shillong"],
        ["Ward's Lake and Cathedral", "Classic pine-lined Shillong walk", "https://www.google.com/maps/search/?api=1&query=Cathedral%20of%20Mary%20Help%20of%20Christians%20Shillong"],
        ["Laitumkhrah café strip", "Coffee, music and recovery", "https://www.google.com/maps/search/?api=1&query=Laitumkhrah%20Shillong%20cafes"],
      ],
      eat: [
        "Specialty coffee and breakfast in Laitumkhrah",
        "Khasi Jadoh and dohneiiong for lunch",
        "Early dinner, tomorrow starts at 3:00 AM for Nongjrong sunrise",
      ],
      sleep: [
        "Same Shillong stay (Night 2)",
      ],
      tips: [
        "Sleep early tonight. Tomorrow is a pre-dawn ride out to Nongjrong cloud-sea sunrise",
      ],
    },
    { // Day 24
      title: "Shillong to Guwahati",
      km: 175,
      time: "about 5h 30m",
      via: "Shillong, Nongjrong Viewpoint (sunrise), Laitlum or East Khasi Hills, Shillong, Guwahati",
      high: 6000,
      sleepIn: "Guwahati",
      at: [26.12, 91.79],
      map: "https://www.google.com/maps/dir/Shillong/Nongjrong%2BViewpoint/Laitlum%2BCanyons/Guwahati%2C%2BAssam/",
      warning: ["Very early start", "Leave Shillong about 3:00 AM to reach Nongjrong by 4:15 AM for sunrise, explore East Khasi Hills in the morning, brunch in Shillong, and roll into Guwahati by 2:00 PM."],
      times: [
        ["3:00 AM", "Shillong"],
        ["4:15 AM", "Nongjrong Sunrise"],
        ["6:45 AM", "Laitlum, Khasi Hills"],
        ["8:40 AM", "Shillong, brunch"],
        ["12:10 PM", "Guwahati"],
      ],
      see: [
        ["Nongjrong Viewpoint", "Surreal sea of clouds floating in the valley below", "https://www.google.com/maps/search/?api=1&query=Nongjrong%20Viewpoint%20Meghalaya"],
        ["Laitlum Canyons", "Sweeping Khasi cliffside gorge", "https://www.google.com/maps/search/?api=1&query=Laitlum%20Canyons%20Meghalaya"],
        ["Guwahati arrival", "Full Guwahati-to-Guwahati loop complete", "https://www.google.com/maps/search/?api=1&query=Guwahati%20Assam"],
      ],
      eat: [
        "Hot Maggi and chai at Nongjrong viewpoint after sunrise",
        "Brunch back in Shillong",
        "Celebratory dinner in Guwahati",
      ],
      sleep: [
        ["Trip concludes in Guwahati", "https://www.google.com/maps/search/?api=1&query=Guwahati%20hotel%20bike%20parking"],
        "Wash bike, inspect chain/tyres and back up all SD cards",
      ],
      watch: [
        "Pre-dawn fog on the Nongjrong lane is thick: ride slow with hazard lights off and fog lamps on",
      ],
      tips: [
        "Smooth downhill return to Guwahati. Aim to arrive early afternoon well before dark",
      ],
      planB: [
        "If tired after sunrise, skip Laitlum and descend straight to Guwahati after breakfast",
      ],
    },
  ],

  prepare: [
    {
      title: "Permits",
      items: [
        ["Indian citizens need an Inner Line Permit (ILP) for Arunachal Pradesh. Apply online before you reach Bhalukpong.", "https://eilp.arunachal.gov.in/"],
        "Carry 3–4 printed copies, original Aadhaar or Voter ID, a passport photo, bike RC, insurance and PUC.",
        "Entry gates on this route: Bhalukpong (West Kameng), Kimin (Ziro), and exit or re-entry near Pasighat, Roing and Tezu.",
        "Bumla Pass needs a DC Office Tawang permit and an Army permit. The ILP does not cover it.",
        "Mago Valley: check local checkpost clearance at Jang or Thingbu.",
        "Dong, Kaho and Kibithoo: the standard ILP covers Walong and Kaho. Carry several photocopies for Army checkposts.",
      ],
    },
    {
      title: "Altitude",
      items: [
        "Sangti Valley, about 5,200 ft. A good first night to acclimatise.",
        "Sela Pass, 13,700 ft. Black ice and sub-zero winds.",
        "Tawang, about 10,000 ft. Bumla Pass, 15,200 ft.",
        "Ziro, about 5,500 ft. Mechuka, about 6,000 ft.",
        "Walong and Kaho, about 3,500–4,200 ft. Dong trek, about 4,000–5,200 ft.",
      ],
    },
    {
      title: "Camera and drone",
      items: [
        "Sela Pass and Bumla look clearest before 11 AM, before clouds roll in.",
        "Check local Army and DC drone rules near border zones: Bumla, Mago, Kaho and Kibithoo.",
        "No drones inside Kaziranga National Park.",
        "Carry extra batteries. Lithium drains about twice as fast at 13,000+ ft.",
      ],
    },
    {
      title: "Offline maps",
      items: [
        "Download offline Google Maps for Assam, Arunachal Pradesh and Meghalaya before leaving Guwahati.",
        "Signal drops completely around Mago, Shi Yomi, Walong, Kaho and Dong.",
      ],
    },
  ],

  packing: {
    "Bike and documents": [
      "Service, oil, coolant, chain slack and lube",
      "Tyres, brakes, fog lamps and battery checked",
      "Puncture kit, inflator, spare tube, levers and tools",
      "RC, insurance, PUC, DL and 4 copies of the ILP",
      "5 L jerrycan or spare fuel plan for Mago and Walong",
    ],
    "Riding kit and cold gear": [
      "Full-face helmet, pinlock, warm waterproof gloves",
      "Thermals, fleece or down mid-layer, rain shell",
      "Waterproof dry bags and bungee or ROK straps",
      "Phone mount, offline maps, power banks",
      "First aid, Diamox (ask a doctor first), ORS, lip balm",
    ],
    "Camping and electronics": [
      "4-season tent, sub-zero sleeping bag and insulated mat",
      "Headlamp with spare batteries for the Dong trek",
      "Drone batteries kept warm in a jacket pocket",
      "Cash, ₹10,000–15,000. UPI fails past Aalo and Tezu",
    ],
  },

  rules: [
    "Start early. Park by 5:00 PM in East Arunachal.",
    "Confirm road and landslide status before Mechuka and Mago.",
    "Respect Army checkposts and border photo rules.",
    "Take a break every 90–120 minutes and drink water at altitude.",
    "Never push on tired after dusk on mountain gorge roads.",
  ],
};
