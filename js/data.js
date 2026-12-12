/* ==========================================================================
   NOOLAM — site content & asset map
   Edit names, prices, copy and file paths here. No other file needs to change
   when you swap in real products. Missing images show a labelled placeholder
   with the exact file name the site is looking for.
   ========================================================================== */
window.NOOLAM_DATA = {
  store: {
    name: "NOOLAM",
    tagline: "Kanchipuram Silk",
    whatsapp: "919999999999", // country code + number, no + or spaces
    phone: "+91 99999 99999",
    email: "hello@noolam.example",
    address: "12, Temple Car Street, Kanchipuram, Tamil Nadu",
    hours: "Mon – Sun, 10:00 am – 8:30 pm",
    instagram: "https://instagram.com/",
    mapUrl: "https://maps.google.com/"
  },

  hero: {
    image: "assets/hero/hero-showroom.jpg",
    video: "assets/hero/hero-loop.mp4" // optional, muted loop
  },

  ticker: [
    ["Try the Look", "Six Kanjivaram looks, styled head to toe"],
    ["Pure Zari", "Silver-core zari woven into every temple border"],
    ["The Rack", "Browse the full rail of silks"],
    ["Bridal", "Heirloom bridal silks for the day that matters"],
    ["The Looms", "Handwoven in Kanchipuram, one saree at a time"]
  ],

  moods: [
    { title: "Wedding Edit", note: "Red and gold for the main muhurtham", img: "assets/moods/wedding-edit.jpg" },
    { title: "Kanchipuram Icons", note: "Temple borders, bold contrast, pure mulberry", img: "assets/moods/kanchipuram-icons.jpg" },
    { title: "Banarasi Heirlooms", note: "Deep jewel tones, brocade you pass down", img: "assets/moods/banarasi-heirlooms.jpg" },
    { title: "Festive Radiance", note: "Saffron and sunlight for celebrations", img: "assets/moods/festive-radiance.jpg" },
    { title: "Zari Signatures", note: "Silver-core zari that catches every lamp", img: "assets/moods/zari-signatures.jpg" },
    { title: "Bridal Élan", note: "Bridal sets with the bride's whole circle", img: "assets/moods/bridal-elan.jpg" }
  ],

  /* Try the Look — each look = 1 model cut-out + 6 product thumbnails */
  bundleDiscount: 0.10,
  looks: [
    { name: "Ivory Elephant", items: [
      ["saree", "Ivory Kanjivaram with Elephant Border", 32000],
      ["blouse", "Dusty Rose Silk Blouse", 4200],
      ["choker", "Pink Stone Temple Choker", 9400],
      ["jhumkas", "Jhumkas with Pearl Drops", 4600],
      ["ottiyanam", "Elephant Motif Ottiyanam", 15000],
      ["bangles", "Gold and Rose Bangle Stack", 3800] ] },
    { name: "Peacock Green", items: [
      ["saree", "Peacock Green Kanjivaram with Tree-of-Life Border", 38500],
      ["blouse", "Turmeric Gold Silk Blouse", 4800],
      ["choker", "Emerald Temple Choker", 11200],
      ["jhumkas", "Peacock Jhumkas", 5200],
      ["ottiyanam", "Lakshmi Ottiyanam", 14500],
      ["bangles", "Green and Gold Bangle Stack", 4100] ] },
    { name: "Temple Orange", items: [
      ["saree", "Temple Orange Silk with Swan Pallu", 29800],
      ["blouse", "Teal Silk Blouse", 3900],
      ["choker", "Ruby Temple Choker", 8600],
      ["jhumkas", "Classic Gold Jhumkas", 4300],
      ["ottiyanam", "Antique Gold Ottiyanam", 12800],
      ["bangles", "Antique Gold Bangles", 3500] ] },
    { name: "Wine Mango Border", items: [
      ["saree", "Wine Kanjivaram with Mango Border", 34200],
      ["blouse", "Bottle Green Silk Blouse", 4400],
      ["choker", "Kemp Stone Choker", 9900],
      ["jhumkas", "Kemp Jhumkas", 4800],
      ["ottiyanam", "Floral Ottiyanam", 13600],
      ["bangles", "Wine and Gold Bangle Stack", 3900] ] },
    { name: "Royal Purple Horse", items: [
      ["saree", "Royal Purple Kanjivaram with Yali Border", 36800],
      ["blouse", "Mustard Silk Blouse", 4600],
      ["choker", "Amethyst Temple Choker", 10400],
      ["jhumkas", "Amethyst Jhumkas", 5000],
      ["ottiyanam", "Peacock Ottiyanam", 14200],
      ["bangles", "Purple and Gold Bangle Stack", 4000] ] },
    { name: "Lotus Pink Pallu", items: [
      ["saree", "Lotus Pink Kanjivaram with Zari Pallu", 27600],
      ["blouse", "Ivory Silk Blouse", 3700],
      ["choker", "Pearl Layer Choker", 8200],
      ["jhumkas", "Pearl Jhumkas", 4100],
      ["ottiyanam", "Lotus Ottiyanam", 12000],
      ["bangles", "Pink and Gold Bangle Stack", 3300] ] }
  ],

  /* Pick a Silk — colour cards. title = two lines behind the model */
  silks: [
    { title: ["Temple", "Saffron"], price: 22400, c1: "#ee7a2a", c2: "#c9501a", tc: "#fff4e6" },
    { title: ["Magenta", "Shot Silk"], price: 29800, c1: "#8a35bd", c2: "#5e1d8c", tc: "#ffffff" },
    { title: ["Palace", "Check"], price: 19900, c1: "#b8222f", c2: "#8c1424", tc: "#ffffff" },
    { title: ["Bengal", "Garden"], price: 24600, c1: "#f4b13c", c2: "#dd9223", tc: "#3a1a05" },
    { title: ["Kanchi", "Rani"], price: 32400, c1: "#c71a45", c2: "#8f1030", tc: "#ffffff" },
    { title: ["Benares", "Gold"], price: 41800, c1: "#f2bd12", c2: "#d79a00", tc: "#3a2504" },
    { title: ["Kosa", "Check"], price: 18600, c1: "#27a85c", c2: "#14703b", tc: "#ffffff" }
  ],

  /* The Rack — 1 front image per piece (back optional). cat: silk|half|blouse|checked|zari */
  rackCats: [
    ["all", "All pieces"], ["silk", "Silk Sarees"], ["half", "Half Sarees"],
    ["blouse", "Blouses"], ["checked", "Checked Sarees"], ["zari", "Zari & Brocade"]
  ],
  rack: [
    ["temple-gold-brocade", "Noolam Temple Gold Brocade", 32000, "silk"],
    ["royal-blue-zari", "Noolam Royal Blue Zari Silk", 28500, "silk"],
    ["ivory-butta", "Noolam Ivory Butta Silk", 24800, "silk"],
    ["magenta-rudraksha", "Noolam Magenta Rudraksha Silk", 31200, "silk"],
    ["emerald-mango", "Noolam Emerald Mango Silk", 27400, "silk"],
    ["rose-pavadai", "Noolam Rose Pavadai Half Saree", 18500, "half"],
    ["mustard-pattu-half", "Noolam Mustard Pattu Half Saree", 17200, "half"],
    ["teal-langa-voni", "Noolam Teal Langa Voni", 19600, "half"],
    ["maroon-zari-blouse", "Noolam Maroon Zari Full-Sleeve Blouse", 5200, "blouse", "full"],
    ["bottle-green-blouse", "Noolam Bottle Green Full-Sleeve Blouse", 5000, "blouse", "full"],
    ["gold-tissue-blouse", "Noolam Gold Tissue Half-Sleeve Blouse", 4300, "blouse", "half"],
    ["dusty-rose-blouse", "Noolam Dusty Rose Half-Sleeve Blouse", 4200, "blouse", "half"],
    ["ink-blue-blouse", "Noolam Ink Blue Half-Sleeve Blouse", 4100, "blouse", "half"],
    ["marigold-kattam", "Noolam Marigold Kattam Check", 16800, "checked"],
    ["indigo-kattam", "Noolam Indigo Kattam Check", 17400, "checked"],
    ["rosewood-check", "Noolam Rosewood Check Silk", 18200, "checked"],
    // TODO add photo, then uncomment: ["antique-zari-brocade", "Noolam Antique Zari Brocade", 36500, "zari"],
    // TODO add photo, then uncomment: ["silver-zari-tissue", "Noolam Silver Zari Tissue", 33800, "zari"]
  ],
  blouseSizes: ["34", "36", "38", "40", "42"],

  film: {
    video: "assets/film/brand-film.mp4",
    poster: "assets/film/brand-film-poster.jpg",
    left: [1, 2, 3, 4].map(n => `assets/muse/lifestyle-0${n}.jpg`),
    right: [5, 6, 7, 8].map(n => `assets/muse/lifestyle-0${n}.jpg`)
  },

  showReels: true, // all 5 reels are in
  reels: [
    { n: 1, title: "Ponni Kanjivaram", fabric: "Tissue Kanjivaram", place: "Lamp room, Kanchipuram", dur: "0:08" },
    { n: 2, title: "Marina Morning", fabric: "Hand-block Cotton", place: "Mylapore to the sea", dur: "0:08" },
    { n: 3, title: "Kaali Banarasi", fabric: "Banarasi Katan", place: "Studio, Varanasi red", dur: "0:08" },
    { n: 4, title: "Pachai Pattu", fabric: "Kanjivaram Silk", place: "The bride's chamber", dur: "0:10" },
    { n: 5, title: "Galli Sindoor", fabric: "Georgette Silk", place: "Old-city lanes", dur: "0:09" }
  ].map(r => ({ ...r, video: `assets/reels/reel-0${r.n}.mp4`, poster: `assets/reels/reel-0${r.n}-poster.jpg` })),

  bridal: [
    { name: "Manjal Kalyanam Pattu", fabric: "Pattu", pallu: "Red-gold pallu", price: 27300 },
    { name: "Kumkum Vivaaham", fabric: "Kanjivaram", pallu: "Zari peacock pallu", price: 45800, off: 8 },
    { name: "Arakku Muhurtham", fabric: "Pure silk", pallu: "Temple-border pallu", price: 52400 },
    { name: "Thamarai Pink", fabric: "Soft silk", pallu: "Lotus pallu", price: 38900, off: 10 },
    { name: "Maragatha Bride", fabric: "Kanjivaram", pallu: "Emerald rich pallu", price: 48600 },
    { name: "Sandal Ivory Pattu", fabric: "Tissue silk", pallu: "Gold butta pallu", price: 41200, off: 12 },
    { name: "Mehendi Green Kanchi", fabric: "Pure silk", pallu: "Rudraksha pallu", price: 36700 }
  ].map((b, i) => ({ ...b, img: `assets/bridal/bridal-0${i + 1}.jpg` })),

  weave: [
    { img: "assets/weave/loom.jpg", cap: "The pit loom, Kanchipuram" },
    { img: "assets/weave/zari.jpg", cap: "Silver-core zari thread" },
    { img: "assets/weave/hands.jpg", cap: "Two weavers, one saree" },
    { img: "assets/weave/border.jpg", cap: "A temple border, close up" }
  ],
  storeImage: "assets/store/store-front.jpg"
};
