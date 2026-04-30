const STORE = {
  name: "Hare Krishna Divine Store",
  tagline: "Divine Goods for Devotees",
  location: "Point Cook, Victoria, Australia",
  shipping: "Australia & New Zealand",
  email: "info@hkdivinestore.com.au",
  phone: "+61 3 0000 0000",
  templeUrl: "https://harekrishnamelbourne.com.au",
  freeShippingThreshold: 120,
  flatShipping: 9.95,

  categories: [
    { id: "books",    name: "Sacred Books",         icon: "📚", count: 10 },
    { id: "incense",  name: "Incense & Aromatics",  icon: "🪔", count: 7  },
    { id: "clothing", name: "Devotional Clothing",  icon: "👘", count: 8  },
    { id: "deity",    name: "Deity & Puja Items",   icon: "🕌", count: 9  },
    { id: "japa",     name: "Japa & Meditation",    icon: "📿", count: 5  },
    { id: "kirtan",   name: "Kirtan Instruments",   icon: "🥁", count: 5  },
    { id: "art",      name: "Art & Gifts",          icon: "🎨", count: 6  },
    { id: "spices",   name: "Spices & Prasad",      icon: "🌿", count: 5  }
  ],

  products: [
    // ── BOOKS ──
    { id:1,  name:"Bhagavad Gita As It Is (Hardcover)",    cat:"books",    price:25.00, emoji:"📖", badge:"popular", featured:true,  desc:"The most widely read edition of the Gita, translated by Srila Prabhupada. Complete with Sanskrit verses, transliteration, word-for-word meanings and purports." },
    { id:2,  name:"Bhagavad Gita As It Is (Softcover)",    cat:"books",    price:13.00, emoji:"📗", badge:"new",     featured:false, desc:"Pocket-sized softcover edition. Perfect for daily reading, travel and gifting to friends." },
    { id:3,  name:"Srimad Bhagavatam (18 Vol Set)",        cat:"books",    price:199.00,emoji:"📚", badge:null,      featured:true,  desc:"The complete 18-volume Srimad Bhagavatam — the ripened fruit of the tree of Vedic knowledge. A lifetime treasure for every devotee." },
    { id:4,  name:"Nectar of Devotion",                    cat:"books",    price:18.00, emoji:"📕", badge:null,      featured:false, desc:"A summary study of Srila Rupa Goswami's Bhakti-rasamrta-sindhu. The complete science of bhakti-yoga." },
    { id:5,  name:"Sri Isopanisad",                        cat:"books",    price:9.00,  emoji:"📘", badge:null,      featured:false, desc:"One of the principal Upanishads with illuminating purports by Srila Prabhupada. Essential for understanding Vedic philosophy." },
    { id:6,  name:"Krsna Book",                            cat:"books",    price:22.00, emoji:"📙", badge:"popular", featured:true,  desc:"The pastimes of Lord Sri Krishna in Vrindavan and Mathura. A joyful account of the Supreme Personality of Godhead." },
    { id:7,  name:"Science of Self Realization",           cat:"books",    price:12.00, emoji:"📗", badge:null,      featured:false, desc:"Srila Prabhupada in conversation — on topics of consciousness, yoga, meditation and the eternal soul." },
    { id:8,  name:"Perfect Questions Perfect Answers",     cat:"books",    price:8.00,  emoji:"📘", badge:null,      featured:false, desc:"A refreshing dialogue between a young American seeker and Srila Prabhupada. Ideal introductory book." },
    { id:9,  name:"Light of the Bhagavata",                cat:"books",    price:22.00, emoji:"📖", badge:"new",     featured:false, desc:"Beautifully illustrated edition with original ISKCON artwork. Poetic verses describing the Bhagavata's themes." },
    { id:10, name:"Beyond Birth and Death",                cat:"books",    price:8.00,  emoji:"📗", badge:null,      featured:false, desc:"Understanding the eternal nature of the soul and liberation from the cycle of birth and death." },

    // ── INCENSE ──
    { id:11, name:"Vrindavan Flora Incense (100g)",        cat:"incense",  price:9.00,  emoji:"🌸", badge:"popular", featured:true,  desc:"Classic floral blend with sacred herbs from the holy dham of Vrindavan. Rich, devotional fragrance." },
    { id:12, name:"Sandalwood Premium Incense Sticks",     cat:"incense",  price:11.00, emoji:"🪵", badge:null,      featured:false, desc:"Pure sandalwood incense. Rich, calming aroma ideal for meditation, prayer and home altar." },
    { id:13, name:"Rose Incense Sticks (50 pack)",         cat:"incense",  price:7.00,  emoji:"🌹", badge:null,      featured:false, desc:"Delicate rose fragrance — a traditional offering to Lord Krishna and the Divine Mother." },
    { id:14, name:"Nag Champa Incense (100g)",             cat:"incense",  price:9.00,  emoji:"🪷", badge:"popular", featured:false, desc:"The iconic spiritual incense. A staple in every devotee's home and meditation space." },
    { id:15, name:"Sandalwood Dhoop Cones (20 pc)",        cat:"incense",  price:8.00,  emoji:"🔶", badge:"new",     featured:false, desc:"Premium dhoop cones for temple and meditation room. Long-lasting, smoke-rich fragrance." },
    { id:16, name:"Jasmine Floral Incense Sticks",         cat:"incense",  price:7.00,  emoji:"🌼", badge:null,      featured:false, desc:"Sweet jasmine — a beloved offering for Lord Krishna and Srimati Radharani." },
    { id:17, name:"Devotional Incense Gift Set (6 pack)",  cat:"incense",  price:38.00, emoji:"🎁", badge:"new",     featured:true,  desc:"Six premium incense varieties beautifully packaged. The perfect gift for any devotee or spiritual seeker." },

    // ── CLOTHING ──
    { id:18, name:"Men's White Kurta (Cotton)",            cat:"clothing", price:38.00, emoji:"👕", badge:null,      featured:true,  desc:"Pure white cotton kurta in traditional style. Comfortable for temple visits and daily wear. Sizes S–XXL." },
    { id:19, name:"Men's White Dhoti",                     cat:"clothing", price:32.00, emoji:"🩱", badge:null,      featured:false, desc:"Traditional pre-stitched white cotton dhoti. Easy to wear, ideal for arati and festivals." },
    { id:20, name:"Women's Sari (Saffron)",                cat:"clothing", price:75.00, emoji:"👘", badge:"popular", featured:true,  desc:"Beautiful saffron cotton sari. Perfect for temple, kirtan events and Vaishnava festivals." },
    { id:21, name:"Unisex Yogi Pants",                     cat:"clothing", price:32.00, emoji:"👖", badge:"new",     featured:false, desc:"Comfortable breathable cotton yogi pants. Ideal for japa, yoga, kirtan and meditation." },
    { id:22, name:"Hare Krishna Mantra T-Shirt",           cat:"clothing", price:28.00, emoji:"👕", badge:null,      featured:false, desc:"100% cotton t-shirt with Hare Krishna mantra print. Available in saffron, white and blue." },
    { id:23, name:"Women's Gopi Dress",                    cat:"clothing", price:55.00, emoji:"👗", badge:null,      featured:false, desc:"Traditional-style gopi dress. Beautiful, comfortable and devotional. Various colours available." },
    { id:24, name:"Ladies' Punjabi Suit Set (3 piece)",    cat:"clothing", price:65.00, emoji:"👘", badge:null,      featured:false, desc:"Elegant kurta, salwar and dupatta set. Great for kirtan and Vaishnava gatherings." },
    { id:25, name:"Saffron Devotional Shawl",              cat:"clothing", price:28.00, emoji:"🧣", badge:null,      featured:false, desc:"Warm saffron chadar/shawl. Ideal for morning sadhana and chilly kirtan evenings." },

    // ── DEITY & PUJA ──
    { id:26, name:"Radha Krishna Murti (8 inch, Brass)",   cat:"deity",    price:65.00, emoji:"🙏", badge:"popular", featured:true,  desc:"Hand-crafted brass Radha Krishna murti, 8 inches. Beautiful detail and finish. Ready for your home altar." },
    { id:27, name:"Jagannath, Baladeva & Subhadra Set",    cat:"deity",    price:42.00, emoji:"✨", badge:null,      featured:false, desc:"Traditional Lord Jagannath set. Bright, joyful forms of the Lord. 4–6 inch hand-painted." },
    { id:28, name:"Gaura Nitai Murti (6 inch)",            cat:"deity",    price:48.00, emoji:"🌟", badge:null,      featured:false, desc:"Lord Chaitanya and Lord Nityananda in brass. The most merciful forms for this age of Kali." },
    { id:29, name:"Panchamukhi Puja Lamp (Brass)",         cat:"deity",    price:35.00, emoji:"🪔", badge:"popular", featured:true,  desc:"Traditional 5-wick brass ghee lamp for arati. Beautifully crafted. Includes wick cotton." },
    { id:30, name:"Natural Conch Shell (Shankha)",         cat:"deity",    price:28.00, emoji:"🐚", badge:null,      featured:false, desc:"Natural conch shell for blowing during arati. Carefully selected for quality tone." },
    { id:31, name:"Brass Temple Bell",                     cat:"deity",    price:22.00, emoji:"🔔", badge:null,      featured:false, desc:"Clear-toned brass bell for arati and worship ceremonies. Various sizes available." },
    { id:32, name:"Deity Clothing Set (Radha Krishna)",    cat:"deity",    price:38.00, emoji:"👗", badge:"new",     featured:false, desc:"Hand-stitched deity clothing for 6-inch Radha Krishna. Multiple colour options." },
    { id:33, name:"Home Altar Complete Kit",               cat:"deity",    price:55.00, emoji:"🌺", badge:"new",     featured:false, desc:"Everything to set up your home altar — lamp, bell, incense holder, altar cloth and flower pot." },
    { id:34, name:"Tulsi Plant & Brass Pot Set",           cat:"deity",    price:28.00, emoji:"🌿", badge:null,      featured:false, desc:"Sacred Tulsi plant in a traditional brass pot. Tulsi seeds also included." },

    // ── JAPA ──
    { id:35, name:"Tulsi Japa Mala (108 beads)",           cat:"japa",     price:18.00, emoji:"📿", badge:"popular", featured:true,  desc:"Authentic tulsi wood japa mala with 108 beads and head bead. The most sacred chanting beads." },
    { id:36, name:"Japa Bead Bag (Cotton)",                cat:"japa",     price:9.00,  emoji:"👜", badge:null,      featured:false, desc:"Traditional saffron cotton bead bag. Protects your mala beads and keeps them clean." },
    { id:37, name:"Tulsi Neck Beads (Kunti Mala)",         cat:"japa",     price:14.00, emoji:"📿", badge:null,      featured:false, desc:"Three-round tulsi neck beads — the traditional mark of a Vaishnava devotee." },
    { id:38, name:"Japa Counter Clicker Beads",            cat:"japa",     price:7.00,  emoji:"🔢", badge:null,      featured:false, desc:"Portable counter beads to accurately track rounds of japa. Durable and compact." },
    { id:39, name:"Meditation Zafu Cushion",               cat:"japa",     price:48.00, emoji:"🧘", badge:"new",     featured:false, desc:"Round meditation cushion in saffron colour. Perfect height and support for extended japa sessions." },

    // ── KIRTAN ──
    { id:40, name:"Kartal Hand Cymbals (Pair)",            cat:"kirtan",   price:38.00, emoji:"🎵", badge:"popular", featured:true,  desc:"Traditional brass kartals. Rich, clear tone — suitable for beginners through to experienced kirtaniyas." },
    { id:41, name:"Mridanga Clay Drum",                    cat:"kirtan",   price:195.00,emoji:"🥁", badge:null,      featured:false, desc:"Handcrafted traditional clay mridanga. Produces the authentic deep kirtan sound. Tuning kit included." },
    { id:42, name:"Travel Harmonium (2.5 Octave)",         cat:"kirtan",   price:295.00,emoji:"🎹", badge:null,      featured:false, desc:"Compact Indian harmonium. 2.5 octave keyboard. Perfect for home kirtan, travel and bhajan sessions." },
    { id:43, name:"ISKCON Kirtan Music CD",                cat:"kirtan",   price:15.00, emoji:"💿", badge:null,      featured:false, desc:"Devotional kirtan recordings by ISKCON devotees. 12 soul-stirring tracks of Hare Krishna chanting." },
    { id:44, name:"Electronic Tambura Drone Box",          cat:"kirtan",   price:95.00, emoji:"🎸", badge:"new",     featured:false, desc:"Electronic tambura for kirtan accompaniment. Multiple drone settings. Lightweight and portable." },

    // ── ART & GIFTS ──
    { id:45, name:"Radha Krishna Canvas Print (A3)",       cat:"art",      price:48.00, emoji:"🎨", badge:"popular", featured:true,  desc:"Museum-quality A3 canvas print of Radha Krishna. Vivid colours, solid timber frame. Ready to hang." },
    { id:46, name:"Krishna Playing Flute (Framed Print)",  cat:"art",      price:42.00, emoji:"🖼️", badge:null,      featured:false, desc:"Stunning artwork of Lord Krishna playing his flute in Vrindavan. Framed and ready to hang." },
    { id:47, name:"Srila Prabhupada Portrait (Framed)",    cat:"art",      price:35.00, emoji:"🖼️", badge:null,      featured:false, desc:"Respectful framed portrait of His Divine Grace A.C. Bhaktivedanta Swami Prabhupada." },
    { id:48, name:"Children's Krishna Story Book",         cat:"art",      price:14.00, emoji:"📚", badge:"new",     featured:false, desc:"Full-colour illustrated stories of Lord Krishna for children aged 4–10. Educational and devotional." },
    { id:49, name:"Krishna Soft Doll (Kids)",              cat:"art",      price:22.00, emoji:"🧸", badge:"new",     featured:false, desc:"Soft, cuddly Krishna doll for children. A loving introduction to Krishna consciousness." },
    { id:50, name:"Devotional Gift Hamper",                cat:"art",      price:88.00, emoji:"🎁", badge:"popular", featured:true,  desc:"Beautifully presented hamper with Bhagavad Gita, incense set, mala beads and more. Perfect for gifting." },

    // ── SPICES & PRASAD ──
    { id:51, name:"Pure Cow Ghee (500g)",                  cat:"spices",   price:22.00, emoji:"🫙", badge:"popular", featured:true,  desc:"Premium quality pure cow ghee. Perfect for cooking prasad, offering lamps and Ayurvedic use." },
    { id:52, name:"Organic Tulsi Tea (30 bags)",           cat:"spices",   price:12.00, emoji:"🍵", badge:null,      featured:false, desc:"Pure organic Holy Basil (Tulsi) tea. Calming, sattvic and deeply nourishing for body and mind." },
    { id:53, name:"Indian Prasad Spice Set (6 jars)",      cat:"spices",   price:28.00, emoji:"🌶️", badge:"new",     featured:false, desc:"Premium spice set including turmeric, cumin, coriander, garam masala, mustard seeds and fenugreek." },
    { id:54, name:"Saffron Threads (1g)",                  cat:"spices",   price:18.00, emoji:"🌺", badge:null,      featured:false, desc:"Finest Kashmiri saffron. For offering to the Lord, cooking prasad and Ayurvedic preparations." },
    { id:55, name:"Rock Sugar (Mishri) 500g",              cat:"spices",   price:9.00,  emoji:"🍬", badge:null,      featured:false, desc:"Pure unrefined rock sugar used in prasad offerings and as a mouth freshener after meals." }
  ]
};
