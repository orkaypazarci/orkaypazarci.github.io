// ─────────────────────────────────────────────
// EVENTS — newest first.
// Each entry makes a card on the Events page AND its own page
// (slug → slug.html, e.g. event-prism17.html).
//
//   card   what the Events list shows (cover image is in public/assets/images)
//   page   the event's own page: title, date, time, venue,
//          optional about text, program and ensemble line-up
// ─────────────────────────────────────────────

export interface ProgramItem {
  composer: string;              // "Name (birth year)"
  title: string;                 // HTML allowed (e.g. <em>)
  lang?: string;                 // 'tr' → Turkish capital İ in the title
  instrumentation?: string;      // leave out = no line; '' = empty line
  movements?: string[];
  year: string;
  performers?: [string, string | null][]; // [name, instrument]
}

export interface Event {
  slug: string;
  card: {
    title: string;
    image: string;
    month: string;
    day: string;
    time?: string;     // badge time if different from page.time
    metaTime?: string; // list time if different from page.time
    date?: string;     // list date if different from page.date
    venue?: string;    // list venue if different from page.venue
    summary?: string;
  };
  page: {
    tabTitle: string;
    description?: string;
    title: string;
    date: string;
    time: string;
    venue: string;
    about?: string[];
    note?: string;
    program?: ProgramItem[];
    ensembles?: { name: string; members: [string, string][] }[];
  };
}

export const events: Event[] = [
  {
    "slug": "event-sesin-yolculugu-17",
    "card": {
      "title": "17TH JOURNEY OF SOUND YOUNG COMPOSERS FESTIVAL – STUDENT ENSEMBLES CONCERT",
      "image": "17thsesinyolculugu.png",
      "month": "MAY",
      "day": "08"
    },
    "page": {
      "tabTitle": "17th Journey of Sound Young Composers Festival",
      "description": "Events of Orkay Pazarcı — Istanbul-based composer bridging Eastern and Western traditions.",
      "title": "17TH JOURNEY OF SOUND YOUNG COMPOSERS FESTIVAL – STUDENT ENSEMBLES CONCERT",
      "date": "Friday, May 8, 2026",
      "time": "3:00 PM",
      "venue": "Sedad Hakkı Eldem Auditorium, Mimar Sinan Fine Arts University, Istanbul",
      "program": [
        {
          "composer": "Dilhan Hıdıroğlu (2005)",
          "title": "Kerpe&#x27;yi Beklerken",
          "lang": "tr",
          "instrumentation": "for drum set, piano, violoncello & double bass",
          "year": "2026",
          "performers": [
            [
              "Deniz Işıkdemir",
              "drum set"
            ],
            [
              "Nazrin İbrahimova",
              "piano"
            ],
            [
              "Hasti Esfandiari",
              "violoncello"
            ],
            [
              "Dilhan Hıdıroğlu",
              "double bass"
            ],
            [
              "Yağmur Kale",
              "conductor"
            ]
          ]
        },
        {
          "composer": "Hasti Esfandiari (2005)",
          "title": "Farklı Macera",
          "lang": "tr",
          "instrumentation": "for piano, violoncello, double bass & electric guitar",
          "year": "2026",
          "performers": [
            [
              "Yaman Sertan Acar",
              "electric guitar"
            ],
            [
              "Nazrin İbrahimova",
              "piano/synthesizer"
            ],
            [
              "Hasti Esfandiari",
              "violoncello"
            ],
            [
              "Dilhan Hıdıroğlu",
              "double bass"
            ],
            [
              "Yağmur Kale",
              "conductor"
            ]
          ]
        },
        {
          "composer": "Nazrin İbrahimova (2005)",
          "title": "panic, atta<em>C#</em>k!",
          "instrumentation": "for electric guitar, violoncello, double bass & piano",
          "year": "2026",
          "performers": [
            [
              "Deniz Işıkdemir",
              "electric guitar"
            ],
            [
              "Hasti Esfandiari",
              "violoncello"
            ],
            [
              "Dilhan Hıdıroğlu",
              "double bass"
            ],
            [
              "Nazrin İbrahimova",
              "piano"
            ],
            [
              "Yağmur Kale",
              "conductor"
            ]
          ]
        },
        {
          "composer": "Göksu Poyraz (2004)",
          "title": "Piyano için Üç Küçük Parça",
          "lang": "tr",
          "instrumentation": "for piano",
          "year": "2026",
          "performers": [
            [
              "Rüya Aydın",
              "piano"
            ]
          ]
        },
        {
          "composer": "Hasan Burak Ünal (2004)",
          "title": "Paslanmış Kökler",
          "lang": "tr",
          "instrumentation": "for piano & electronics",
          "year": "2026",
          "performers": [
            [
              "Fatma Ece Ergün",
              "piano"
            ]
          ]
        },
        {
          "composer": "Leyla Ravza Albay (2008)",
          "title": "The Noise Between Voices",
          "instrumentation": "for soprano, flute & piano",
          "year": "2025",
          "performers": [
            [
              "Açelya Çaylı",
              "soprano"
            ],
            [
              "Melis Şahin",
              "flute"
            ],
            [
              "Melodi Çelik",
              "piano"
            ]
          ]
        },
        {
          "composer": "Berzan Bayhan (2006)",
          "title": "Metropolitan Gündelikler",
          "lang": "tr",
          "instrumentation": "for violin, viola & bassoon",
          "year": "2025",
          "performers": [
            [
              "Toprak Çakıcı",
              "violin"
            ],
            [
              "Ulaş Yıldırım",
              "viola"
            ],
            [
              "Ceylin Naz Saygılı",
              "bassoon"
            ]
          ]
        },
        {
          "composer": "Hümeyra Meriş Karslı (2007)",
          "title": "Üç Aydan Kesitler",
          "lang": "tr",
          "instrumentation": "for voice & piano",
          "movements": [
            "I. Son Liman",
            "II. Kopuş",
            "V. Sığmam"
          ],
          "year": "2025",
          "performers": [
            [
              "Sibel Edikli",
              "voice"
            ],
            [
              "Hümeyra Meriş Karslı",
              "piano"
            ]
          ]
        },
        {
          "composer": "Batuhan Alper Bozkurt (2003)",
          "title": "Harmony and Anarchy",
          "instrumentation": "for piano",
          "year": "2023",
          "performers": [
            [
              "Mehrshad Hashemi",
              "piano"
            ]
          ]
        },
        {
          "composer": "Doruk Çınar Kardaş (2006)",
          "title": "Türk Ressamlardan İzlenimler",
          "lang": "tr",
          "instrumentation": "for piano",
          "movements": [
            "Balon Satıcısı (Fikret Mualla)",
            "Melankoli (Nurullah Berk)",
            "Gelincik Tarlası (Nazmi Ziya Güran)",
            "Atlı Mustafa Kemal (Avni Arbaş)",
            "Balık Pazarı (Abidin Dino)"
          ],
          "year": "2024",
          "performers": [
            [
              "Elif Ebru Sakar",
              "piano"
            ]
          ]
        },
        {
          "composer": "Deniz Sipahioğlu (2005)",
          "title": "İki Keman için Birkaç Müzik!",
          "lang": "tr",
          "instrumentation": "for two violins",
          "year": "2026",
          "performers": [
            [
              "Deniz Sipahioğlu",
              "violin"
            ],
            [
              "Deniz Eryiğit",
              "violin"
            ]
          ]
        },
        {
          "composer": "Deniz Eryiğit (2006)",
          "title": "! Mozart&#x27;ın Sigortaları Attı !",
          "lang": "tr",
          "instrumentation": "for two violins",
          "year": "2026",
          "performers": [
            [
              "Deniz Sipahioğlu",
              "violin"
            ],
            [
              "Deniz Eryiğit",
              "violin"
            ]
          ]
        },
        {
          "composer": "Melikşah Alkan (2005)",
          "title": "Mahzen-ül Esrar",
          "lang": "tr",
          "instrumentation": "for string quartet",
          "year": "2025",
          "performers": [
            [
              "Mustafa Orhan",
              "violin I"
            ],
            [
              "Mehmet Efe Özşahin",
              "violin II"
            ],
            [
              "Nazlı Hira Örsel",
              "viola"
            ],
            [
              "Balkan Alya Özgür",
              "violoncello"
            ]
          ]
        },
        {
          "composer": "Orkay Pazarcı (2003)",
          "title": "1982",
          "instrumentation": "for string quartet",
          "year": "2024",
          "performers": [
            [
              "Mustafa Orhan",
              "violin I"
            ],
            [
              "Mehmet Efe Özşahin",
              "violin II"
            ],
            [
              "Nazlı Hira Örsel",
              "viola"
            ],
            [
              "Balkan Alya Özgür",
              "violoncello"
            ]
          ]
        },
        {
          "composer": "Hayal Candaş (2004)",
          "title": "An",
          "instrumentation": "for choir & triangle",
          "year": "2026",
          "performers": [
            [
              "Nehir Ada Kaygusuz, Esra Altay, Biricik Pelin Göyünç",
              "soprano"
            ],
            [
              "Azra Çelik, Mina Asya Aslan, Yaren Zekioğlu",
              "alto"
            ],
            [
              "Çığ Tokgöz, Ali Yiğit Kürtür, Yasin Yolcu",
              "tenor"
            ],
            [
              "Atilla Kaan Kavrak, Ararat Sertaç Tümerdem, Ensar Kır",
              "bass"
            ],
            [
              "Hayal Candaş",
              "conductor"
            ]
          ]
        }
      ]
    }
  },
  {
    "slug": "event-prism17",
    "card": {
      "title": "PRISM#17 NEUESTE MUSIK TÜRKISCHER KOMPONIST*INNEN",
      "image": "prism#17.png",
      "month": "MAY",
      "day": "18",
      "summary": "The ensemble airborne extended presents the newest works by young Turkish composers in Vienna, which were premiered at the Journey of Sound Festival in Istanbul in early May 2025, showcasing excerpts from a diverse contemporary Turkish music landscape."
    },
    "page": {
      "tabTitle": "PRISM#17",
      "description": "Events of Orkay Pazarcı — Istanbul-based composer bridging Eastern and Western traditions.",
      "title": "PRISM#17 NEUESTE MUSIK TÜRKISCHER KOMPONIST*INNEN, JOURNEY OF SOUND",
      "date": "Sunday, May 18, 2025",
      "time": "11:30 AM",
      "venue": "WUK, Wien",
      "about": [
        "The ensemble airborne extended presents the newest works by young Turkish composers in Vienna, which were premiered at the Journey of Sound Festival in Istanbul in early May 2025, showcasing excerpts from a diverse contemporary Turkish music landscape: including music by Onur Dülger, Mehmet Ali Uzunselvi, Uğurcan Öztekin, Didem Coşkunseven (Austrian Premiere), Azra Kaya (Austrian Premiere), Yunus Eren Kırmızıgül (Austrian Premiere), Toykan Efe Kahraman (Austrian Premiere), Orkay Pazarcı (Austrian Premiere) and Egemen Kurt (World Premiere)."
      ],
      "note": "Matinee concert with Turkish coffee and desserts.",
      "program": [
        {
          "composer": "Toykan Efe Kahraman (1999)",
          "title": "CIYAK",
          "instrumentation": "for quartet",
          "year": "2025, Austrian Premiere"
        },
        {
          "composer": "Azra Kaya (2002)",
          "title": "GECE YARISI VE SABAH YAĞMURUNDA",
          "instrumentation": "for quartet",
          "year": "2025, Austrian Premiere"
        },
        {
          "composer": "Onur Dülger (1980)",
          "title": "IRK BITIG",
          "instrumentation": "for Paetzold recorder & live electronics",
          "year": "2018"
        },
        {
          "composer": "Orkay Pazarcı (2003)",
          "title": "UIGWE",
          "instrumentation": "for quartet",
          "year": "2025, Austrian Premiere"
        },
        {
          "composer": "Didem Coşkunseven (1985)",
          "title": "DAMLA",
          "instrumentation": "for fixed media",
          "year": "Austrian Premiere"
        },
        {
          "composer": "Yunus Eren Kırmızıgül (2002)",
          "title": "KATABASIS",
          "instrumentation": "for quartet",
          "year": "2025, Austrian Premiere"
        },
        {
          "composer": "Uğurcan Öztekin (1990)",
          "title": "BLOCS",
          "instrumentation": "for flute & recorders",
          "year": "2018"
        },
        {
          "composer": "Egemen Kurt (2002)",
          "title": "LA PARALLAXE DU CHIFFRE",
          "instrumentation": "for quartet",
          "year": "2024, World Premiere"
        },
        {
          "composer": "Mehmet Ali Uzunselvi (1980)",
          "title": "PARALLEL TEXTURES",
          "instrumentation": "for piccolo, soprano recorder, prepared harp & electronics",
          "year": "2018"
        }
      ],
      "ensembles": [
        {
          "name": "AIRBORNE EXTENDED",
          "members": [
            [
              "Elena Gabbrielli",
              "flutes"
            ],
            [
              "Sonja Leipold",
              "harpsichord"
            ],
            [
              "Caroline Mayrhofer",
              "recorders/Paetzold"
            ],
            [
              "Tina Zerdin",
              "harp"
            ],
            [
              "Peter Jakober",
              "electronics"
            ]
          ]
        }
      ]
    }
  },
  {
    "slug": "event-sesin-yolculugu",
    "card": {
      "title": "16TH JOURNEY OF SOUND YOUNG COMPOSERS FESTIVAL – AIRBORNE EXTENDED",
      "image": "16thsesinyolculugu.png",
      "month": "MAY",
      "day": "04"
    },
    "page": {
      "tabTitle": "16th Journey of Sound Young Composers Festival",
      "description": "Events of Orkay Pazarcı — Istanbul-based composer bridging Eastern and Western traditions.",
      "title": "16TH JOURNEY OF SOUND YOUNG COMPOSERS FESTIVAL – ENSEMBLE AIRBORNE EXTENDED",
      "date": "Sunday, May 4, 2025",
      "time": "8:30 PM",
      "venue": "Atatürk Cultural Center (AKM), Istanbul",
      "program": [
        {
          "composer": "Çağkan Cezzar Bircan (2000)",
          "title": "TRANQUILLITATIS",
          "instrumentation": "for quartet",
          "year": "2025"
        },
        {
          "composer": "Deniz Eğilmezbaş",
          "title": "DURÉLLE",
          "instrumentation": "for quartet",
          "year": "2025"
        },
        {
          "composer": "Azra Kaya (2002)",
          "title": "GECE YARISI VE SABAH YAĞMURUNDA",
          "instrumentation": "for quartet",
          "year": "2025"
        },
        {
          "composer": "Kamil Deniz (2002)",
          "title": "FOR ME TO EXIST",
          "instrumentation": "for quartet",
          "year": "2025"
        },
        {
          "composer": "Şahin Kureta (1984)",
          "title": "PIECE FOR CONTRABASS PAETZOLD RECORDER",
          "instrumentation": "",
          "year": "2025"
        },
        {
          "composer": "Toykan Efe Kahraman (1999)",
          "title": "CIYAK",
          "instrumentation": "for quartet",
          "year": "2025"
        },
        {
          "composer": "Orkay Pazarcı (2003)",
          "title": "UIGWE",
          "instrumentation": "for quartet",
          "year": "2025"
        },
        {
          "composer": "Yunus Eren Kırmızıgül (2002)",
          "title": "KATABASIS",
          "instrumentation": "for quartet",
          "year": "2025"
        }
      ],
      "ensembles": [
        {
          "name": "AIRBORNE EXTENDED",
          "members": [
            [
              "Elena Gabbrielli",
              "flutes"
            ],
            [
              "Sonja Leipold",
              "harpsichord"
            ],
            [
              "Caroline Mayrhofer",
              "recorders/Paetzold"
            ],
            [
              "Tina Zerdin",
              "harp"
            ]
          ]
        }
      ]
    }
  },
  {
    "slug": "event-diskant-ensemble",
    "card": {
      "title": "BILGI NEW MUSIC FESTIVAL 15 – DISKANT ENSEMBLE",
      "image": "15thbilgimusicfestival.png",
      "month": "DEC",
      "day": "14",
      "summary": "The contemporary music ensemble Diskant aims to contribute to the composition and interpretation of musical works, the production of audio and visual recordings, and to create a research and communication environment in this field."
    },
    "page": {
      "tabTitle": "Bilgi New Music Festival 15",
      "description": "Bilgi New Music Festival 15 - Diskant Ensemble at Arter, Istanbul. December 14, 2024.",
      "title": "BILGI NEW MUSIC FESTIVAL 15 – DISKANT ENSEMBLE",
      "date": "Saturday, December 14, 2024",
      "time": "7:30 PM",
      "venue": "Arter, Istanbul",
      "about": [
        "The contemporary music ensemble Diskant aims to contribute to the composition and interpretation of musical works, the production of audio and visual recordings, and to create a research and communication environment in this field. It seeks to include significant works of contemporary music in its repertoire and aims to introduce listeners, performers, and composers to the new techniques and aesthetic directions of contemporary music. Giving particular importance to collaborative work with composers during the composition process, Diskant has so far premiered the works of many composers and brought previously unperformed works of Turkish contemporary music to audiences."
      ],
      "ensembles": [
        {
          "name": "DISKANT ENSEMBLE",
          "members": [
            [
              "Ebru Mine Sonakın",
              "clarinet"
            ],
            [
              "Kübra Çadırcıoğlu Uyar",
              "horn"
            ],
            [
              "Okan Akan",
              "percussion"
            ],
            [
              "İpek Mine Sonakın",
              "harp"
            ],
            [
              "Deniz Yurdakul",
              "double bass"
            ],
            [
              "Ahmet Altınel",
              "conductor"
            ]
          ]
        }
      ]
    }
  },
  {
    "slug": "event-sesin-yolculugu-15",
    "card": {
      "title": "15TH JOURNEY OF SOUND YOUNG COMPOSERS FESTIVAL – ENSEMBLE MUSIKFABRIK",
      "image": "15thsesinyolculugu.png",
      "month": "JUN",
      "day": "23"
    },
    "page": {
      "tabTitle": "15th Journey of Sound Young Composers Festival",
      "description": "15th Journey of Sound Young Composers Festival - Ensemble Musikfabrik at CRR, Istanbul. June 23, 2024.",
      "title": "15TH JOURNEY OF SOUND YOUNG COMPOSERS FESTIVAL – ENSEMBLE MUSIKFABRIK",
      "date": "Sunday, June 23, 2024",
      "time": "7:00 PM",
      "venue": "Cemal Reşit Rey Concert Hall (CRR), Istanbul",
      "program": [
        {
          "composer": "Anita Sağlam (2002)",
          "title": "ENTROPY",
          "instrumentation": "for violoncello, percussion & piano",
          "year": "2024"
        },
        {
          "composer": "Furkan Keçeli (1995)",
          "title": "MONOMANIA",
          "instrumentation": "for violoncello & piano",
          "year": "2024"
        },
        {
          "composer": "Uğurcan Kurt (1988)",
          "title": "SACRED CHILDREN OF WICKED ISLAND: A CURSE MUSIC FOR MAJESTY",
          "instrumentation": "for violoncello, percussion & piano",
          "year": "2024"
        },
        {
          "composer": "Yusif Bayramov (1993)",
          "title": "WILD TIMES",
          "instrumentation": "for violoncello, percussion & piano",
          "year": "2024"
        },
        {
          "composer": "Adil Köprülü (2003)",
          "title": "MUT",
          "instrumentation": "for violoncello, percussion & piano",
          "year": "2024"
        },
        {
          "composer": "Amir Nabizad (1991)",
          "title": "ÜÇ DOĞULU KIZ",
          "instrumentation": "for violoncello, percussion & piano",
          "year": "2024"
        },
        {
          "composer": "Özkan Umutcan Bapbacı (1996)",
          "title": "THIS AMBER LIGHT",
          "instrumentation": "for violoncello, percussion & piano",
          "year": "2024"
        },
        {
          "composer": "Deniz Hatipoğlu (2003)",
          "title": "TULPA",
          "instrumentation": "for violoncello, percussion & piano",
          "year": "2024"
        },
        {
          "composer": "Toygar Babacan (1997)",
          "title": "SOLID LIQUID",
          "instrumentation": "for percussion & piano",
          "year": "2024"
        },
        {
          "composer": "Metehan Esen (2000)",
          "title": "DAĞINIK",
          "instrumentation": "for violoncello, percussion & piano",
          "year": "2024"
        },
        {
          "composer": "Orkay Pazarcı (2003)",
          "title": "TAIJI",
          "instrumentation": "for violoncello, percussion & piano",
          "year": "2024"
        }
      ],
      "ensembles": [
        {
          "name": "ENSEMBLE MUSIKFABRIK",
          "members": [
            [
              "Dirk Wietheger",
              "violoncello"
            ],
            [
              "Dirk Rothbrust",
              "percussion"
            ],
            [
              "Benjamin Kobler",
              "piano"
            ]
          ]
        }
      ]
    }
  },
  {
    "slug": "event-klasik-keyifler",
    "card": {
      "title": "KLASIK KEYIFLER \"COMPOSERS CAULDRON\" – HOPPA PROJECT QUARTET",
      "image": "klasikkeyifler.png",
      "month": "JUN",
      "day": "21",
      "summary": "In this concert, through a collaboration between Klasik Keyifler and Hoppa Project, string quartet works by significant composers from the first half of the 20th century will be performed."
    },
    "page": {
      "tabTitle": "Klasik Keyifler \"Composers Cauldron\"",
      "description": "Klasik Keyifler Composers Cauldron - Hoppa Project Quartet at Sabancı University, Balıkesir. June 21, 2024.",
      "title": "KLASIK KEYIFLER \"COMPOSERS CAULDRON\" – HOPPA PROJECT QUARTET",
      "date": "Friday, June 21, 2024",
      "time": "8:30 PM",
      "venue": "Sabancı University Küçükköy Creative Technologies Workshop, Balıkesir",
      "about": [
        "In this concert, through a collaboration between Klasik Keyifler and Hoppa Project, string quartet works by significant composers from the first half of the 20th century will be performed. Together, we will discover this unfortunately forgotten repertoire and reflect on what we can learn from it. Alongside these works, composers of our time with various aesthetic approaches will come together in the concert program with the timbres of string quartet, bağlama, and Anatolian percussion instruments."
      ],
      "program": [
        {
          "composer": "Erberk Eryılmaz",
          "title": "BOLULU ÂMÂ RASİM",
          "instrumentation": "for string quartet",
          "year": "2021"
        },
        {
          "composer": "Erberk Eryılmaz",
          "title": "FROM MINIATURES SET NO. 5",
          "instrumentation": "for string quartet & davul",
          "movements": [
            "Aksak Horo",
            "Ağır Aksak Şarkı",
            "Saçını da Boyamış Sarıya"
          ],
          "year": "2015"
        },
        {
          "composer": "Ekrem Zeki Ün (1910-1987)",
          "title": "FROM STRING QUARTET NO. 2",
          "movements": [
            "Ağır",
            "Deruni"
          ],
          "year": "1937"
        },
        {
          "composer": "Orkay Pazarcı (2003)",
          "title": "1982",
          "instrumentation": "for string quartet",
          "year": "2024, World Premiere"
        },
        {
          "composer": "Cemal Reşit Rey (1904-1985)",
          "title": "FROM STRING QUARTET NO. 1",
          "movements": [
            "Adagio"
          ],
          "year": "1935"
        },
        {
          "composer": "Ceren Türkmenoğlu (1989)",
          "title": "MÂÎ",
          "instrumentation": "for string quartet & bendir",
          "year": "2021"
        },
        {
          "composer": "Can Bilir",
          "title": "FALLEN FRAGMENT",
          "instrumentation": "for string quartet",
          "year": "2024, World Premiere"
        },
        {
          "composer": "Atakan Turaç (2000)",
          "title": "SEYYAR SEGÂH",
          "instrumentation": "for bağlama & string quartet",
          "year": "2023"
        },
        {
          "composer": "Ekrem Zeki Ün (1910-1987)",
          "title": "TURKISH QUARTET — \"YURDUMUN SAZ ŞAİRİNE\"",
          "instrumentation": "for string quartet",
          "movements": [
            "Ağır",
            "Yürük"
          ],
          "year": "1937"
        }
      ],
      "ensembles": [
        {
          "name": "HOPPA PROJECT QUARTET",
          "members": [
            [
              "Ellen Jewett",
              "violin"
            ],
            [
              "Ceren Türkmenoğlu",
              "violin"
            ],
            [
              "Laura Krentzman",
              "viola"
            ],
            [
              "Gözde Yaşar",
              "violoncello"
            ],
            [
              "Atakan Turaç",
              "bağlama"
            ],
            [
              "Erberk Eryılmaz",
              "davul & conductor"
            ]
          ]
        }
      ]
    }
  },
  {
    "slug": "event-sesin-yolculugu-14",
    "card": {
      "title": "14TH JOURNEY OF SOUND YOUNG COMPOSERS FESTIVAL – SCHALLFELD ENSEMBLE",
      "image": "14thsesinyolculugu.png",
      "month": "MAY",
      "day": "08"
    },
    "page": {
      "tabTitle": "14th Journey of Sound Young Composers Festival",
      "description": "14th Journey of Sound Young Composers Festival - Schallfeld Ensemble at CRR, Istanbul. May 8, 2023.",
      "title": "14TH JOURNEY OF SOUND YOUNG COMPOSERS FESTIVAL – SCHALLFELD ENSEMBLE",
      "date": "Monday, May 8, 2023",
      "time": "8:00 PM",
      "venue": "Cemal Reşit Rey Concert Hall (CRR), Istanbul",
      "program": [
        {
          "composer": "Sabina Khujaeva (1988)",
          "title": "RESIST",
          "instrumentation": "for flute, accordion & double bass",
          "year": "2023"
        },
        {
          "composer": "Sude Ergen (2001)",
          "title": "F.I.V.",
          "instrumentation": "for flute / bass flute, accordion & double bass",
          "year": "2023"
        },
        {
          "composer": "Yusif Bayramov (1993)",
          "title": "OXAY",
          "instrumentation": "for flute, accordion & double bass",
          "year": "2023"
        },
        {
          "composer": "Orkay Pazarcı (2003)",
          "title": "DELUGE",
          "instrumentation": "for solo accordion",
          "year": "2023"
        },
        {
          "composer": "Ege Gür (1998)",
          "title": "LİKİT BİR İNCİ",
          "instrumentation": "for piccolo, accordion & double bass",
          "year": "2023"
        },
        {
          "composer": "Kaan Selçuk (2000)",
          "title": "DIGGING",
          "instrumentation": "for flute, accordion & double bass",
          "year": "2023"
        },
        {
          "composer": "Arda Bayram (2001)",
          "title": "EROS THEREFORE PSYCHE (OR NOT AN ORIENTAL RUG)",
          "instrumentation": "for bass flute, accordion & double bass",
          "year": "2023"
        }
      ],
      "ensembles": [
        {
          "name": "SCHALLFELD ENSEMBLE",
          "members": [
            [
              "Elisa Azzara",
              "piccolo / flute / bass flute"
            ],
            [
              "Mirko Jevtović",
              "accordion"
            ],
            [
              "František Výrostko",
              "double bass"
            ]
          ]
        }
      ]
    }
  }
];
