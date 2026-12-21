/**
 * Volume 4 Side A — the nine coffees, as the website uses them.
 * Read by scripts/build-side-a.js (coffee pages, QR redirects, /playlist hub)
 * and scripts/build-pages.js (sitemap).
 *
 * Where each field comes from (update the source first, then here):
 *  - farm / process / details / tastingNotes / houseProcess:
 *      Content/volume-4-record-drop/side-a/side-a-coffees.json (label, origin,
 *      varietals, elevation, specialSop). Elevation formatted with a comma.
 *  - notes + pull: the Roaster's notes card text, word for word, except one
 *      web-only fix (Dan, 21 Dec 2026): No. 07 "and to keep the party going",
 *      Content/volume-4-record-drop/side-a/print/card-print-ready-v24/roasters-notes-text.md
 *      (split into two paragraphs; the last sentence is the pull quote).
 *  - tracks: the live Spotify playlists, read from open.spotify.com/embed/playlist/<id>
 *      on 21 Dec 2026 (titles trimmed of " - Remaster"/" - Single Version" suffixes).
 *      Re-check if a playlist changes.
 *  - coffee: GA4 event value; keep it unchanged so reports stay continuous.
 *  - heading / fact: website copy drafted from the roaster's notes (Dec 2026).
 *  - shop.tokopedia / shop.shopee: per-coffee listings, taken 21 Dec 2026 from the
 *      Tokopedia etalase "volume-4-side-a" and Shopee collection 279263359.
 *      Tokopedia URLs open the 100g variant. null = link to the store front.
 *  - soldOut: true keeps the page and playlist up, swaps the buy section for a
 *      sold-out note (the QR on the bag must never dead-end).
 */
module.exports = [
  {
    "id": "v4a1",
    "n": 1,
    "slug": "finca-suprapto-vst-natural",
    "coffee": "Finca Suprapto – VST Natural",
    "farm": "Finca Suprapto",
    "process": "VST Natural",
    "name": "Finca Suprapto VST Natural",
    "spotify": "1RZgt4lYzKrkPljsA0o4sI",
    "houseProcess": false,
    "soldOut": false,
    "shop": {
      "tokopedia": "https://www.tokopedia.com/roots-and-acre/finca-suprapto-vst-natural-single-origin-specialty-coffee-1739109025213482518-1739109151118886422",
      "shopee": "https://shopee.co.id/product/1552879342/52073326898"
    },
    "heading": "Fermented in a vacuum, sweet as **cotton candy**",
    "fact": "Fermented in a tank kept below 0 bar.",
    "notes": [
      "Vacuum Sealed Tank, a very modern processing where coffee cherries are fermented inside a tank that is kept below 0 bar pressure at all times. This method effectively slows down microbial activity and metabolism to promote unique taste, like sweet cotton candy and grape yogurt.",
      "The coffee flavor is very vivid and feels like a fruity party with a smooth and silky mouthfeel."
    ],
    "pull": "The coffee feels a lot like breezy, sun-kissed, groovy songs with a touch of funk and disco here and there.",
    "details": {
      "producer": "Finca Suprapto",
      "origin": "Ledug Village, Prigen",
      "process": "VST Natural",
      "varietal": "Linie S",
      "elevation": "1,200 masl"
    },
    "tastingNotes": [
      "Cotton Candy",
      "Grape Yoghurt",
      "Papaya"
    ],
    "tracks": [
      {
        "title": "Feels Like Summer",
        "artists": "Childish Gambino"
      },
      {
        "title": "I Feel It Coming",
        "artists": "The Weeknd, Daft Punk"
      },
      {
        "title": "Feels (feat. Pharrell Williams, Katy Perry & Big Sean)",
        "artists": "Calvin Harris, Pharrell Williams, Katy Perry, Big Sean, Funk Wav"
      },
      {
        "title": "See You Again (feat. Kali Uchis)",
        "artists": "Tyler, The Creator, Kali Uchis"
      },
      {
        "title": "Passionfruit",
        "artists": "Drake"
      },
      {
        "title": "Rock Your Body",
        "artists": "Justin Timberlake"
      },
      {
        "title": "Virtual Insanity",
        "artists": "Jamiroquai"
      },
      {
        "title": "Baby I'm Yours",
        "artists": "Breakbot, Irfane"
      },
      {
        "title": "(It Goes Like) Nanana",
        "artists": "Peggy Gou"
      },
      {
        "title": "Rock With You",
        "artists": "Michael Jackson"
      },
      {
        "title": "Pumped Up Kicks",
        "artists": "Foster The People"
      }
    ]
  },
  {
    "id": "v4a2",
    "n": 2,
    "slug": "gedong-alas-45-natural",
    "coffee": "Gedong Alas – 45 Natural",
    "farm": "Gedong Alas",
    "process": "45 Natural",
    "name": "Gedong Alas 45 Natural",
    "spotify": "7yA3pQAfj1u45rxyTR0cIU",
    "houseProcess": true,
    "soldOut": false,
    "shop": {
      "tokopedia": "https://www.tokopedia.com/roots-and-acre/gedong-alas-mt-prau-45-natural-typica-single-origin-specialty-coffee-roasted-beans-biji-kopi-arabika-java-roots-and-acre-1739154303990793750-1739155652141483542",
      "shopee": "https://shopee.co.id/product/1552879342/50673340158"
    },
    "heading": "Slow-dried for **45 days**, four hours at a time",
    "fact": "Slow-dried for 45 days on Mt. Prau.",
    "notes": [
      "An extended natural coffee from Mt. Prau, where the coffee cherries are slow-dried for 45 days. They are dried for no more than 4 hours a day to limit any contact with external sunlight and fresh air.",
      "With these limited conditions, we control the fermentation to interact with their own wild yeast very slowly and intimately, producing flavor that is clear and smooth."
    ],
    "pull": "No rushed notes and unnecessary funk; just a soulful cup with flirty fruit notes.",
    "details": {
      "producer": "Gedong Alas",
      "origin": "Sigedong, Mt. Prau",
      "process": "Extended Natural, 45 days",
      "varietal": "Kartika, Typica",
      "elevation": "1,500 masl"
    },
    "tastingNotes": [
      "Lontar",
      "Rock Sugar",
      "Black Tea"
    ],
    "tracks": [
      {
        "title": "Pink + White",
        "artists": "Frank Ocean"
      },
      {
        "title": "Get You (feat. Kali Uchis)",
        "artists": "Daniel Caesar, Kali Uchis"
      },
      {
        "title": "telepatía",
        "artists": "Kali Uchis"
      },
      {
        "title": "Tadow",
        "artists": "Masego, FKJ"
      },
      {
        "title": "Shut up My Moms Calling",
        "artists": "Hotel Ugly"
      },
      {
        "title": "luther (with sza)",
        "artists": "Kendrick Lamar, SZA"
      },
      {
        "title": "Kiss Me More (feat. SZA)",
        "artists": "Doja Cat, SZA"
      },
      {
        "title": "Smooth Operator",
        "artists": "Sade"
      },
      {
        "title": "So Easy (To Fall In Love)",
        "artists": "Olivia Dean"
      },
      {
        "title": "Until I Found You",
        "artists": "Stephen Sanchez"
      },
      {
        "title": "Training Season",
        "artists": "Dua Lipa"
      }
    ]
  },
  {
    "id": "v4a3",
    "n": 3,
    "slug": "pandansari-hermetically-sealed-natural",
    "coffee": "Pandansari – HSN",
    "farm": "Pandansari",
    "process": "Hermetically Sealed Natural",
    "name": "Pandansari Hermetically Sealed Natural",
    "spotify": "6Nx2c1RXTwhzIkgMDGmGPG",
    "houseProcess": false,
    "soldOut": false,
    "shop": {
      "tokopedia": "https://www.tokopedia.com/roots-and-acre/pandansari-mt-slamet-hermetically-sealed-natural-single-origin-specialty-coffee-roasted-beans-biji-kopi-arabika-java-roots-and-acre-1739155678149445142-1739155680180078102",
      "shopee": "https://shopee.co.id/product/1552879342/57173300373"
    },
    "heading": "A modest process meets an **amazing origin**",
    "fact": "Kartika from Mt. Slamet, fermented whole in a sealed bag.",
    "notes": [
      "A very modest process meets an amazing origin: Pandansari's HSN coffee is made from the Kartika varietal on the slopes of Mt. Slamet. The fermentation happens with whole coffee cherries inside a sealed bag. The process here is not designed for funk; instead, it elevates Kartika's stone fruit notes to the next level.",
      "Just an easygoing and carefree coffee that goes well hot or iced, espresso or filter, night or day. Just a laidback coffee for good times."
    ],
    "pull": "Good times don't wait, and neither does good coffee.",
    "details": {
      "producer": "Pandansari",
      "origin": "Mt. Slamet",
      "process": "Hermetically Sealed Natural",
      "varietal": "Kartika, Catimor",
      "elevation": "1,400–1,500 masl"
    },
    "tastingNotes": [
      "Jujube",
      "Mandarin Orange",
      "Passionfruit"
    ],
    "tracks": [
      {
        "title": "Is This Love",
        "artists": "Bob Marley & The Wailers"
      },
      {
        "title": "Babydoll",
        "artists": "Dominic Fike"
      },
      {
        "title": "Santeria",
        "artists": "Sublime"
      },
      {
        "title": "Sunflower",
        "artists": "Post Malone, Swae Lee"
      },
      {
        "title": "Escape (The Pina Colada Song)",
        "artists": "Rupert Holmes"
      },
      {
        "title": "Africa",
        "artists": "TOTO"
      },
      {
        "title": "Don't Worry Be Happy",
        "artists": "Bobby McFerrin"
      },
      {
        "title": "Easy",
        "artists": "Commodores"
      },
      {
        "title": "Isn't She Lovely",
        "artists": "Stevie Wonder"
      },
      {
        "title": "Waterfalls",
        "artists": "TLC"
      },
      {
        "title": "A Message to You Rudy",
        "artists": "The Specials"
      }
    ]
  },
  {
    "id": "v4a4",
    "n": 4,
    "slug": "gedong-alas-hybrid-mossto-honey",
    "coffee": "Gedong Alas – Hybrid Mossto Honey",
    "farm": "Gedong Alas",
    "process": "Hybrid Mossto Honey",
    "name": "Gedong Alas Hybrid Mossto Honey",
    "spotify": "3OUWYDgeVOjdiFjrY6eRq5",
    "houseProcess": true,
    "soldOut": false,
    "shop": {
      "tokopedia": "https://www.tokopedia.com/roots-and-acre/gedong-alas-mt-prau-hybrid-mossto-honey-typica-single-origin-specialty-coffee-roasted-beans-biji-kopi-arabika-java-roots-and-acre-1739155709381805590-1739155710565189142",
      "shopee": "https://shopee.co.id/product/1552879342/46423337030"
    },
    "heading": "Fermented twice, the second time **with Mossto**",
    "fact": "Fermented with Mossto, the wild-yeast juice of fermented coffee.",
    "notes": [
      "Mt. Prau's Typica and Kartika are packed with natural sugar, and this coffee is made to use every last bit of it. Fresh cherries are fermented in a sealed tank with Mossto, the juice of fermented coffee full of active wild yeast, before being pulped and sealed in a tank again.",
      "Imagine sarsaparilla meeting cherry soda: this coffee is rowdy and energetic. Like a high-voltage, adrenaline-fueled burst of flavor, rocking a swagger unlike any other coffee."
    ],
    "pull": "Definitely for the adventurous coffee enjoyer, or festival goer and party crasher.",
    "details": {
      "producer": "Gedong Alas",
      "origin": "Sigedong, Mt. Prau",
      "process": "Hybrid Mossto Honey",
      "varietal": "Kartika, Typica",
      "elevation": "1,500 masl"
    },
    "tastingNotes": [
      "Sarsaparilla",
      "Starfruit",
      "Tamarind"
    ],
    "tracks": [
      {
        "title": "Victory Lap",
        "artists": "Fred again.., Skepta, PlaqueBoyMax"
      },
      {
        "title": "Baddadan (feat. IRAH, Flowdan, Trigga & Takura)",
        "artists": "Chase & Status, Bou, Flowdan, IRAH, Trigga, Takura"
      },
      {
        "title": "FE!N (feat. Playboi Carti)",
        "artists": "Travis Scott, Playboi Carti"
      },
      {
        "title": "Power",
        "artists": "Netsky, Urbandawn"
      },
      {
        "title": "Gecko (Overdrive)",
        "artists": "Oliver Heldens, Becky Hill"
      },
      {
        "title": "Rumble",
        "artists": "Skrillex, Fred again.., Flowdan"
      },
      {
        "title": "Glue",
        "artists": "BICEP"
      },
      {
        "title": "Like That",
        "artists": "Future, Metro Boomin, Kendrick Lamar"
      },
      {
        "title": "Big Dawgs",
        "artists": "Hanumankind, Kalmi"
      },
      {
        "title": "JUMP",
        "artists": "BLACKPINK"
      },
      {
        "title": "LET'S GET FKD UP",
        "artists": "Alok, Mondello'G, CERES, Tribbs"
      }
    ]
  },
  {
    "id": "v4a5",
    "n": 5,
    "slug": "nikami-ox-natural",
    "coffee": "Nikami – O.X. Natural",
    "farm": "Nikami",
    "process": "O.X. Natural",
    "name": "Nikami O.X. Natural",
    "spotify": "0EJabDcO7stFxm0QI0E2RB",
    "houseProcess": true,
    "soldOut": false,
    "shop": {
      "tokopedia": "https://www.tokopedia.com/roots-and-acre/nikami-bener-meriah-o-x-natural-red-bourbon-single-origin-specialty-coffee-roasted-beans-biji-kopi-arabika-gayo-roots-and-acre-1739155711630149142-1739155728299623958",
      "shopee": "https://shopee.co.id/product/1552879342/53323262144"
    },
    "heading": "**Oxidized** first, then fermented",
    "fact": "Red Bourbon from Gayo, oxidized before a sealed-tank fermentation.",
    "notes": [
      "Grown on a single-varietal Red Bourbon farm in the heart of Gayo, this coffee is processed by Roots & Acre's longtime partners in Bener Meriah. After many mediocre results, we finally figured out how to make Bourbon's deep, bold character shine: oxidizing the cherries before fermenting them in a sealed tank.",
      "This coffee starts off slow on your palate, hypnotizing with a little boozy aroma before sobering up into a synthwave of cherries and redcurrants."
    ],
    "pull": "Then it settles into a constant psychedelic state of red stone fruit notes and creamy, nostalgic nougat.",
    "details": {
      "producer": "Nikami",
      "origin": "Bener Meriah, Gayo",
      "process": "O.X. Natural",
      "varietal": "Red Bourbon",
      "elevation": "1,500 masl"
    },
    "tastingNotes": [
      "Red Cherry",
      "Almond Nougat",
      "Allspice"
    ],
    "tracks": [
      {
        "title": "Borderline",
        "artists": "Tame Impala"
      },
      {
        "title": "505",
        "artists": "Arctic Monkeys"
      },
      {
        "title": "Bad Habit",
        "artists": "Steve Lacy"
      },
      {
        "title": "Heat Waves",
        "artists": "Glass Animals"
      },
      {
        "title": "Purple Rain",
        "artists": "Prince"
      },
      {
        "title": "Cool Cat",
        "artists": "Queen"
      },
      {
        "title": "Where'd All the Time Go?",
        "artists": "Dr. Dog"
      },
      {
        "title": "Little Dark Age",
        "artists": "MGMT"
      },
      {
        "title": "Back On 74",
        "artists": "Jungle"
      },
      {
        "title": "Eyes Without A Face",
        "artists": "Billy Idol"
      },
      {
        "title": "Everybody Wants To Rule The World",
        "artists": "Tears For Fears"
      }
    ]
  },
  {
    "id": "v4a6",
    "n": 6,
    "slug": "bunge-lungi-hermetically-sealed-natural",
    "coffee": "Bunge Lungi – HSN",
    "farm": "Bunge Lungi",
    "process": "Hermetically Sealed Natural",
    "name": "Bunge Lungi Hermetically Sealed Natural",
    "spotify": "7IxtPsfLflxv4jqWZFrG3r",
    "houseProcess": false,
    "soldOut": false,
    "shop": {
      "tokopedia": "https://www.tokopedia.com/roots-and-acre/bunge-lungi-jagong-jeget-hermetically-sealed-natural-abyssinia-single-origin-specialty-coffee-roasted-beans-biji-kopi-arabika-gayo-roots-and-acre-1739155740115961366-1739155737695258134",
      "shopee": "https://shopee.co.id/product/1552879342/52123265506"
    },
    "heading": "An old-school varietal, done **meticulously**",
    "fact": "P88 from Jagong Jeget, Gayo, in a simple sealed natural.",
    "notes": [
      "P88 has always been an interesting Catimor variety. It's an old-school varietal, processed with a post-harvest method that is also simple. However, the marriage between a meticulously done fermentation and a well-endowed origin gives birth to Bunge Lungi's beautiful lot.",
      "This coffee is full-on ripe fruit, mixed berries flavor with intense sweetness and a long aftertaste. Who knew an old-school varietal and post-harvest method can rock with the new age of modern coffee."
    ],
    "pull": "This coffee is coast-to-coast fruity and vibrant with a laidback acidity, R&B-infused hip-hop with a touch of floral notes.",
    "details": {
      "producer": "Bunge Lungi",
      "origin": "Jagong Jeget, Gayo",
      "process": "Hermetically Sealed Natural",
      "varietal": "P88, Ateng Super, Abyssinia",
      "elevation": "1,600 masl"
    },
    "tastingNotes": [
      "Apple Pie",
      "Caramel Candy",
      "Mixed Berries"
    ],
    "tracks": [
      {
        "title": "Big Poppa",
        "artists": "The Notorious B.I.G."
      },
      {
        "title": "Do For Love",
        "artists": "2Pac"
      },
      {
        "title": "Young, Wild & Free (feat. Bruno Mars)",
        "artists": "Snoop Dogg, Wiz Khalifa, Bruno Mars"
      },
      {
        "title": "Get Down On It",
        "artists": "Kool & The Gang"
      },
      {
        "title": "Drink A Yak",
        "artists": "Jidanofu"
      },
      {
        "title": "Ooh Ahh (My Life Be Like) [feat. Tobymac]",
        "artists": "Grits, TobyMac"
      },
      {
        "title": "100 Degrees",
        "artists": "Rich Brian"
      },
      {
        "title": "Summertime In Paris",
        "artists": "Jaden, WILLOW"
      },
      {
        "title": "Lotus Flower Bomb (feat. Miguel)",
        "artists": "Wale, Miguel"
      },
      {
        "title": "Long Beach",
        "artists": "Kota the Friend, Hello O'shay, Alex Banin"
      },
      {
        "title": "DEVASTATED",
        "artists": "Joey Bada$$"
      }
    ]
  },
  {
    "id": "v4a7",
    "n": 7,
    "slug": "gedong-alas-hybrid-wash",
    "coffee": "Gedong Alas – Hybrid Wash",
    "farm": "Gedong Alas",
    "process": "Hybrid Wash",
    "name": "Gedong Alas Hybrid Wash",
    "spotify": "1zEnZ8d75PSwn2TqCvt03D",
    "houseProcess": false,
    "soldOut": false,
    "shop": {
      "tokopedia": "https://www.tokopedia.com/roots-and-acre/gedong-alas-mt-prau-hybrid-wash-typica-single-origin-specialty-coffee-roasted-beans-biji-kopi-arabika-java-roots-and-acre-1739174023631701526-1739174062764426774",
      "shopee": "https://shopee.co.id/product/1552879342/55673304864"
    },
    "heading": "Double-fermented, then **pulped and washed**",
    "fact": "Double-fermented, then pulped and washed before drying.",
    "notes": [
      "Reaching Gedong Alas is no easy matter. Through fog and hills, down a curved alley into a sharp turn over a hiking trail. Feeling slumped and drained, we were treated to this coffee, and just like that, everything was alright.",
      "We thought it was a natural coffee; then we learned it was a double-fermented coffee that is pulped and washed before drying. This coffee is playful and bouncy, full of citric notes that remind us of lime cordial, with a soulful, throwback, dance-like floral hint."
    ],
    "pull": "This coffee reminds us to enjoy the little things, everything is alright, and to keep the party going.",
    "details": {
      "producer": "Gedong Alas",
      "origin": "Sigedong, Mt. Prau",
      "process": "Hybrid Wash",
      "varietal": "Kartika, Typica",
      "elevation": "1,500 masl"
    },
    "tastingNotes": [
      "Lime Cordial",
      "Orange Blossom",
      "Fig"
    ],
    "tracks": [
      {
        "title": "MILLION DOLLAR BABY",
        "artists": "Tommy Richman"
      },
      {
        "title": "Hey Ya!",
        "artists": "Outkast"
      },
      {
        "title": "Gypsy Woman (She's Homeless) (La Da Dee La Da Da)",
        "artists": "Crystal Waters, The Basement Boys"
      },
      {
        "title": "NOW IT'S GONE",
        "artists": "IN PARALLEL"
      },
      {
        "title": "summer on the inside",
        "artists": "warner case, Jean Tonique, Max Kaluza"
      },
      {
        "title": "TN's",
        "artists": "Lance Savali"
      },
      {
        "title": "Surround Sound (feat. 21 Savage & Baby Tate)",
        "artists": "JID, 21 Savage, Baby Tate"
      },
      {
        "title": "No Broke Boys",
        "artists": "Disco Lines, Tinashe"
      },
      {
        "title": "LET'S GO",
        "artists": "Jaden Bojsen, Sami Brielle"
      },
      {
        "title": "Rush",
        "artists": "Troye Sivan"
      },
      {
        "title": "Rasputin",
        "artists": "Majestic, Boney M."
      }
    ]
  },
  {
    "id": "v4a8",
    "n": 8,
    "slug": "pandansari-submerged-natural",
    "coffee": "Pandansari – Submerged Natural",
    "farm": "Pandansari",
    "process": "Submerged Natural",
    "name": "Pandansari Submerged Natural",
    "spotify": "1KT0kxCRSgIRTQcuTtiCTB",
    "houseProcess": true,
    "soldOut": false,
    "shop": {
      "tokopedia": "https://www.tokopedia.com/roots-and-acre/pandansari-mt-slamet-submerged-natural-single-origin-specialty-coffee-roasted-beans-biji-kopi-arabika-java-roots-and-acre-1739174062981547542-1739174105934104086",
      "shopee": "https://shopee.co.id/product/1552879342/54623259940"
    },
    "heading": "Submerged between a **dry and a wet** fermentation",
    "fact": "Kartika from Mt. Slamet, submerged between two fermentations.",
    "notes": [
      "Pandansari's Kartika has a distinct orange-red spectrum of flavors, like stone fruits and mandarin orange, and we didn't want to stray too far from its natural origin character. By submerging the cherries in between a dry and a wet fermentation process, we were able to stop some microbial activity and revitalize the process back again.",
      "The result: a rich vocal and lush melodies of fruit notes like pomegranate and persimmon, plus timeless, comforting, tea-like aromatics."
    ],
    "pull": "The coffee notes are very familiar and soul-stirring, reminding you of all the old-time classic songs you used to enjoy, and still do.",
    "details": {
      "producer": "Pandansari",
      "origin": "Mt. Slamet",
      "process": "Submerged Natural",
      "varietal": "Kartika, Catimor",
      "elevation": "1,400–1,500 masl"
    },
    "tastingNotes": [
      "Black Tea",
      "Pomegranate",
      "Hibiscus"
    ],
    "tracks": [
      {
        "title": "Come and Get Your Love",
        "artists": "Redbone"
      },
      {
        "title": "Baby, I Love Your Way",
        "artists": "Big Mountain"
      },
      {
        "title": "Have You Ever Seen The Rain",
        "artists": "Creedence Clearwater Revival"
      },
      {
        "title": "Killing Me Softly With His Song",
        "artists": "Fugees, Ms. Lauryn Hill"
      },
      {
        "title": "It Ain't Over 'Til It's Over",
        "artists": "Lenny Kravitz"
      },
      {
        "title": "More Than A Woman",
        "artists": "Bee Gees"
      },
      {
        "title": "American Pie",
        "artists": "Don McLean"
      },
      {
        "title": "Blame It on the Boogie",
        "artists": "The Jacksons"
      },
      {
        "title": "You Make My Dreams (Come True)",
        "artists": "Daryl Hall & John Oates"
      },
      {
        "title": "Lemon Tree",
        "artists": "Fools Garden"
      },
      {
        "title": "Let's Get It On",
        "artists": "Marvin Gaye"
      }
    ]
  },
  {
    "id": "v4a9",
    "n": 9,
    "slug": "gedong-alas-hermetically-sealed-natural",
    "coffee": "Gedong Alas – HSN",
    "farm": "Gedong Alas",
    "process": "Hermetically Sealed Natural",
    "name": "Gedong Alas Hermetically Sealed Natural",
    "spotify": "2nmZJwyGeWhOgbaJReqEkU",
    "houseProcess": false,
    "soldOut": false,
    "shop": {
      "tokopedia": "https://www.tokopedia.com/roots-and-acre/gedong-alas-mt-prau-hermetically-sealed-natural-typica-single-origin-specialty-coffee-roasted-beans-biji-kopi-arabika-java-roots-and-acre-1739174106119177750-1739174108258076182",
      "shopee": "https://shopee.co.id/product/1552879342/54873310736"
    },
    "heading": "Dried on the **village rooftops**",
    "fact": "Sealed-bag fermented, then slow-dried on Gedong Alas rooftops.",
    "notes": [
      "Gedong Alas has one of the most fascinating drying rooftops. That's right, the village rooftops radiate reflecting sunlight onto the drying beds for the coffee cherries.",
      "After a slow fermentation in a sealed bag, this coffee is then slow-dried on the rooftops to promote a very intense sweetness with notes like berries and melon, boozy enough to be mistaken for sangria or a strawberry margarita. This coffee is unapologetically cathartic, makes you clap after the first sip and click your tongue like it's a shot of vodka."
    ],
    "pull": "This coffee is emotionally resonant and comforting, makes you swing left and right with hands up in the air and sing along ready.",
    "details": {
      "producer": "Gedong Alas",
      "origin": "Sigedong, Mt. Prau",
      "process": "Hermetically Sealed Natural",
      "varietal": "Kartika, Typica",
      "elevation": "1,500 masl"
    },
    "tastingNotes": [
      "Raspberry",
      "Watermelon",
      "Choco Malt"
    ],
    "tracks": [
      {
        "title": "Linger",
        "artists": "The Cranberries"
      },
      {
        "title": "The Reason",
        "artists": "Hoobastank"
      },
      {
        "title": "Don't Dream It's Over",
        "artists": "Crowded House"
      },
      {
        "title": "Sunday Morning",
        "artists": "Maroon 5"
      },
      {
        "title": "Creep",
        "artists": "Radiohead"
      },
      {
        "title": "Iris",
        "artists": "The Goo Goo Dolls"
      },
      {
        "title": "Mr. Brightside",
        "artists": "The Killers"
      },
      {
        "title": "Hey Jude",
        "artists": "The Beatles"
      },
      {
        "title": "High And Dry",
        "artists": "Jamie Cullum"
      },
      {
        "title": "Island In The Sun",
        "artists": "Weezer"
      },
      {
        "title": "Higher",
        "artists": "Creed"
      }
    ]
  }
];
