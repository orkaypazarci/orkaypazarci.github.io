// ─────────────────────────────────────────────
// WORKS — newest first. Each entry becomes one row on the Works page.
//
//   title            name of the work (HTML allowed, e.g. <em>)
//   instrumentation  "for …, duration"  (HTML allowed)
//   year             optional — leave out for works in progress
//   performedBy      optional — who played it and where/when
//   links            optional — soundcloud / youtube
// ─────────────────────────────────────────────

export interface Work {
  title: string;
  instrumentation: string;
  year?: string;
  performedBy?: { by: string; performances: string[] }[];
  links?: { type: 'soundcloud' | 'youtube'; url: string }[];
}

export const works: Work[] = [
  {
    "title": "New Work",
    "instrumentation": "for string quartet, ~<em>wip</em>"
  },
  {
    "title": "Irworobongdo",
    "instrumentation": "for solo guitar, ~<em>wip</em>"
  },
  {
    "title": "Öd",
    "instrumentation": "for flute, clarinet, piano & string quartet, 5´",
    "year": "2026"
  },
  {
    "title": "Drönma",
    "instrumentation": "for percussion duo, 7´",
    "year": "2026"
  },
  {
    "title": "Uylak",
    "instrumentation": "for solo viola, 5´ 30´´",
    "year": "2025"
  },
  {
    "title": "Uigwe",
    "instrumentation": "for alto flute, Paetzold recorder, harp & harpsichord, 5´",
    "year": "2025",
    "performedBy": [
      {
        "by": "Airborne Extended",
        "performances": [
          "Atatürk Culture Centre, Istanbul · 4th May 2025",
          "WUK, Wien · 18th May 2025"
        ]
      }
    ],
    "links": [
      {
        "type": "soundcloud",
        "url": "https://soundcloud.com/orkaypazarci/uigwe"
      },
      {
        "type": "youtube",
        "url": "https://youtu.be/yOwv7ktTkn4?si=ova8rvSCTClRl4WX"
      }
    ]
  },
  {
    "title": "Tiangou",
    "instrumentation": "for clarinet, horn, percussion, harp & contrabass, 4´ 30´´",
    "year": "2024",
    "performedBy": [
      {
        "by": "Diskant Ensemble",
        "performances": [
          "Arter, Istanbul · 14th December 2024"
        ]
      }
    ]
  },
  {
    "title": "Taiji",
    "instrumentation": "for percussion, piano & violoncello, 5´ 30´´",
    "year": "2024",
    "performedBy": [
      {
        "by": "Ensemble Musikfabrik",
        "performances": [
          "Cemal Reşit Rey Concert Hall, Istanbul · 23rd June 2024"
        ]
      }
    ],
    "links": [
      {
        "type": "soundcloud",
        "url": "https://soundcloud.com/orkaypazarci/taiji"
      }
    ]
  },
  {
    "title": "1982",
    "instrumentation": "for string quartet, 6´",
    "year": "2024",
    "performedBy": [
      {
        "by": "Hoppa Project Quartet",
        "performances": [
          "Sabancı University Küçükköy Creative Technologies Workshop, Balıkesir · 21st June 2024"
        ]
      },
      {
        "by": "Mustafa Orhan, Mehmet Efe Özşahin, Nazlı Hira Örsel & Balkan Alya Özgür",
        "performances": [
          "Sedad Hakkı Eldem Auditorium, Mimar Sinan Fine Arts University, Istanbul · 8th May 2026"
        ]
      }
    ],
    "links": [
      {
        "type": "soundcloud",
        "url": "https://soundcloud.com/orkaypazarci/1982a"
      }
    ]
  },
  {
    "title": "Deluge",
    "instrumentation": "for solo accordion, 7´",
    "year": "2023",
    "performedBy": [
      {
        "by": "Mirko Jevtović",
        "performances": [
          "Cemal Reşit Rey Concert Hall, Istanbul · 8th May 2023"
        ]
      }
    ],
    "links": [
      {
        "type": "soundcloud",
        "url": "https://soundcloud.com/orkaypazarci/deluge"
      },
      {
        "type": "youtube",
        "url": "https://youtu.be/SYG9nqSy3uQ?si=MMROvQ3VSFcIRKVV"
      }
    ]
  }
];
