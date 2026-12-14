/**
 * OT Geography — Part 1 content
 * ----------------------------
 * This is the one file to edit when the lesson changes. Coordinates are WGS84
 * degrees as [longitude, latitude] (east and north are positive). Polygons are
 * rings of [lon, lat]; the app closes them. River `lines` run upstream to
 * downstream. The map is Web Mercator, 25°E–56°E, 39.6°N–24.92757°N (see
 * `projection` below and the formulas in geo.js).
 *
 * ADD A PLACE
 * 1. Copy an item in `items` and give it a new `id`.
 * 2. Set `unit` to "regions", "nations", "capitals", "waters", or a new unit id.
 * 3. Give it a `name`, an optional `biblical` name, and a `blurb`.
 * 4. Give it geometry: `polygons`, `lines`, and/or a `point` [lon, lat].
 * 5. Set `anchor` (where the dot or number sits) and `labelAt` (where the name sits).
 * 6. Set `quiz: true` to include it in that unit's quizzes.
 * 7. Set `inAll: false` only when the same place is already quizzed on another item
 *    (the Mediterranean is a region and a sea; only the sea is in the All quiz).
 * 8. Add the id to the `shapes`, `labels`, `pins`, or `emphasis` arrays of a lesson step.
 *
 * ADD A UNIT (later lessons: Israel's regions, tribal territories, the Mediterranean world)
 * 1. Add an object to `units`.
 * 2. Add items whose `unit` matches that id.
 * 3. Add lesson steps with the same `unit`. The app picks them up; no other file
 *    needs a change unless you want a new color or interaction.
 *
 * CAPITALS
 * A nation may set `capitalId` to a capital item's id. Egypt's is null on purpose
 * (this lesson does not quiz an Egyptian capital). To add one, create the city
 * item and set egypt.capitalId to its id. It will then be quizzed with the others
 * if that item has quiz: true — also add it to the capital lesson steps' `pins`.
 *
 * HIT TESTING
 * `radiusKm` is the Find-it tolerance for a point. `corridorKm` is the tolerance
 * for a river. `bufferKm` pads a small lake. `loseTo` lists item ids that win
 * when a tap lands inside them (the Jordan loses to Galilee and the Dead Sea).
 *
 * CONTENT DECISIONS (so a later edit doesn't "correct" them by accident)
 * - Babylon the city is at 32.54°N, 44.42°E, the ancient site, not the lesson
 *   deck's dot (which sat about 30 km northwest, on a modern reservoir).
 * - Deck typos are fixed: "shipwrecked"; the Egypt sentence ends with a period;
 *   the Persia sentence no longer has a double space or a broken "but where";
 *   the waters introduction matches the nations line ("where … are located").
 * - A comma was added in the mountains sentence ("Sea and Desert, prohibit").
 * - Nation outlines are the deck's heartlands. The nations introduction says so,
 *   and it keeps the deck's warning that these powers did not peak together.
 * - The Mediterranean is quizzed in Regions and again in Waters. The All quiz
 *   asks it once (the sea), so a student is not scored twice for one sea.
 * - Biblical names shown on reveal: Mediterranean = the Great Sea; Sea of Galilee
 *   = Sea of Chinnereth; Dead Sea = Salt Sea; Red Sea = Yam Suph (Sea of Reeds);
 *   Syria = Aram. Other biblical names were not added.
 * - Israel has a one-sentence bridge because the deck labeled it and gave it no
 *   callout. Egypt still has no capital.
 * - Nations are taught west to east: Egypt, Israel, Syria, Assyria, Babylon, Persia.
 * - Nineveh, Babylon, and Susa stay on the waters map as orientation dots. They
 *   are not waters-quiz items.
 * - Tigris and Euphrates are drawn along the rivers painted on the base map and
 *   share the Shatt al-Arab to the gulf. The Red Sea item includes the gulfs of
 *   Suez and Aqaba, not only the deck's small ellipse.
 */

export const course = {
  "id": "ot-geo-part-1",
  "title": "Old Testament Geography",
  "subtitle": "Spiritual insights from the Stage of the Bible",
  "part": "Part 1: The Fertile Crescent, Major nations, and Cities",
  "course": "Old Testament Literature",
  "school": "Cedarville University",
  "storageKey": "ot-geo-part1-v1"
};

export const projection = {
  "name": "Web Mercator",
  "lonMin": 25.0,
  "lonMax": 56.0,
  "latMax": 39.6,
  "latMin": 24.927570186739153,
  "note": "x = (lon - 25) / 31. y uses the Mercator formula in PROJECTION.md: (M(39.6°) - M(lat)) / (M(39.6°) - M(24.92757°))."
};

export const units = [
  {
    "id": "regions",
    "title": "Regions",
    "blurb": "Sea, desert, mountains, and the crescent they protect."
  },
  {
    "id": "nations",
    "title": "Nations",
    "blurb": "Six ancient powers. They never peaked together."
  },
  {
    "id": "capitals",
    "title": "Capitals",
    "blurb": "Five capital cities. Egypt has none in this quiz."
  },
  {
    "id": "waters",
    "title": "Waters",
    "blurb": "Seas and the four rivers, with biblical names."
  }
];

export const items = [
  {
    "id": "mediterranean-region",
    "unit": "regions",
    "kind": "region",
    "name": "Mediterranean Sea",
    "short": "Mediterranean",
    "biblical": "the Great Sea",
    "quiz": true,
    "inAll": false,
    "fill": "rgba(46, 116, 168, 0.45)",
    "stroke": "rgba(214, 232, 242, 0.95)",
    "polygons": [
      [
        [
          28.227,
          36.509
        ],
        [
          29.323,
          36.001
        ],
        [
          30.027,
          35.942
        ],
        [
          30.312,
          35.968
        ],
        [
          30.483,
          36.037
        ],
        [
          30.577,
          36.135
        ],
        [
          30.748,
          36.564
        ],
        [
          30.956,
          36.621
        ],
        [
          31.704,
          36.214
        ],
        [
          32.416,
          35.966
        ],
        [
          33.172,
          35.809
        ],
        [
          33.777,
          35.869
        ],
        [
          34.17,
          36.039
        ],
        [
          34.985,
          36.53
        ],
        [
          35.193,
          36.533
        ],
        [
          35.5,
          36.307
        ],
        [
          35.667,
          36.124
        ],
        [
          35.756,
          35.821
        ],
        [
          35.698,
          35.322
        ],
        [
          35.183,
          34.216
        ],
        [
          35.094,
          33.82
        ],
        [
          34.987,
          33.632
        ],
        [
          34.881,
          33.032
        ],
        [
          34.767,
          32.706
        ],
        [
          34.33,
          31.985
        ],
        [
          34.074,
          31.652
        ],
        [
          33.807,
          31.539
        ],
        [
          33.112,
          31.463
        ],
        [
          32.341,
          31.552
        ],
        [
          31.66,
          31.769
        ],
        [
          30.299,
          31.858
        ],
        [
          30.242,
          31.795
        ],
        [
          29.694,
          31.651
        ],
        [
          29.366,
          31.286
        ],
        [
          29.12,
          31.169
        ],
        [
          28.766,
          31.225
        ],
        [
          28.348,
          31.476
        ],
        [
          28.288,
          31.59
        ],
        [
          28.287,
          32.145
        ],
        [
          28.363,
          33.27
        ],
        [
          28.343,
          34.881
        ],
        [
          28.288,
          35.395
        ],
        [
          28.122,
          36.111
        ],
        [
          28.14,
          36.385
        ],
        [
          28.218,
          36.499
        ]
      ]
    ],
    "anchor": [
      31.7,
      34.15
    ],
    "labelAt": [
      31.15,
      34.35
    ],
    "blurb": "The Sea represents a huge barrier for travel in the ancient world. Even 2,000 years later, during the NT era, Paul was shipwrecked frequently!"
  },
  {
    "id": "arabian-desert",
    "unit": "regions",
    "kind": "region",
    "name": "Arabian Desert",
    "quiz": true,
    "fill": "rgba(176, 132, 78, 0.42)",
    "stroke": "rgba(243, 224, 190, 0.95)",
    "polygons": [
      [
        [
          39.24,
          34.463
        ],
        [
          38.352,
          34.306
        ],
        [
          37.935,
          34.128
        ],
        [
          37.434,
          33.675
        ],
        [
          37.11,
          33.14
        ],
        [
          37.057,
          32.956
        ],
        [
          36.969,
          31.663
        ],
        [
          37.057,
          30.549
        ],
        [
          37.041,
          30.36
        ],
        [
          36.954,
          30.157
        ],
        [
          37.0,
          30.098
        ],
        [
          36.934,
          29.995
        ],
        [
          36.878,
          29.732
        ],
        [
          36.867,
          29.05
        ],
        [
          37.26,
          28.775
        ],
        [
          38.454,
          28.227
        ],
        [
          40.337,
          28.08
        ],
        [
          41.002,
          27.93
        ],
        [
          41.88,
          27.846
        ],
        [
          42.558,
          27.879
        ],
        [
          43.405,
          28.033
        ],
        [
          43.725,
          28.137
        ],
        [
          44.154,
          28.448
        ],
        [
          44.292,
          28.623
        ],
        [
          44.468,
          29.062
        ],
        [
          44.502,
          29.791
        ],
        [
          44.379,
          30.348
        ],
        [
          44.002,
          30.864
        ],
        [
          43.68,
          31.139
        ],
        [
          43.667,
          31.228
        ],
        [
          43.419,
          31.492
        ],
        [
          42.799,
          32.458
        ],
        [
          41.977,
          33.249
        ],
        [
          41.509,
          33.607
        ],
        [
          40.886,
          33.979
        ],
        [
          40.012,
          34.342
        ],
        [
          39.262,
          34.462
        ]
      ]
    ],
    "anchor": [
      40.69,
      30.61
    ],
    "labelAt": [
      40.7,
      30.55
    ],
    "blurb": "The Arabian Desert, like the Sea, prohibited travel, forcing movement through the more hospitable corridor of the fertile crescent."
  },
  {
    "id": "mountains",
    "unit": "regions",
    "kind": "region",
    "name": "Mountains",
    "quiz": true,
    "fill": "rgba(122, 86, 52, 0.40)",
    "stroke": "rgba(232, 214, 190, 0.95)",
    "polygons": [
      [
        [
          36.212,
          37.025
        ],
        [
          36.247,
          37.456
        ],
        [
          36.527,
          37.791
        ],
        [
          37.331,
          38.433
        ],
        [
          37.647,
          38.599
        ],
        [
          37.925,
          38.679
        ],
        [
          39.493,
          38.737
        ],
        [
          40.758,
          38.921
        ],
        [
          41.383,
          38.947
        ],
        [
          44.393,
          38.9
        ],
        [
          48.37,
          38.737
        ],
        [
          48.702,
          38.55
        ],
        [
          48.793,
          38.445
        ],
        [
          49.157,
          37.611
        ],
        [
          49.351,
          37.308
        ],
        [
          50.195,
          36.636
        ],
        [
          50.366,
          36.365
        ],
        [
          50.535,
          35.929
        ],
        [
          50.827,
          35.384
        ],
        [
          51.014,
          34.609
        ],
        [
          51.042,
          34.236
        ],
        [
          50.986,
          33.781
        ],
        [
          50.729,
          33.145
        ],
        [
          50.682,
          32.253
        ],
        [
          50.623,
          32.105
        ],
        [
          50.351,
          32.023
        ],
        [
          50.113,
          32.03
        ],
        [
          49.7,
          32.162
        ],
        [
          49.013,
          32.489
        ],
        [
          48.111,
          33.041
        ],
        [
          47.326,
          33.35
        ],
        [
          47.039,
          33.52
        ],
        [
          46.805,
          33.74
        ],
        [
          46.461,
          34.234
        ],
        [
          46.298,
          34.631
        ],
        [
          45.924,
          35.896
        ],
        [
          45.667,
          36.338
        ],
        [
          45.112,
          36.745
        ],
        [
          43.017,
          37.691
        ],
        [
          42.381,
          37.88
        ],
        [
          41.384,
          38.032
        ],
        [
          39.917,
          38.128
        ],
        [
          38.435,
          38.08
        ],
        [
          38.117,
          38.01
        ],
        [
          37.134,
          37.643
        ],
        [
          36.302,
          37.108
        ]
      ]
    ],
    "anchor": [
      46.5,
      37.05
    ],
    "labelAt": [
      47.2,
      37.35
    ],
    "blurb": "The Mountains, like the Sea and Desert, prohibit any kind of robust travel or movement."
  },
  {
    "id": "fertile-crescent",
    "unit": "regions",
    "kind": "region",
    "name": "Fertile Crescent",
    "quiz": true,
    "fill": "rgba(96, 150, 88, 0.40)",
    "stroke": "rgba(214, 232, 200, 0.95)",
    "polygons": [
      [
        [
          35.229,
          31.015
        ],
        [
          34.926,
          31.079
        ],
        [
          34.697,
          31.207
        ],
        [
          34.594,
          31.412
        ],
        [
          34.614,
          31.574
        ],
        [
          34.764,
          32.034
        ],
        [
          35.441,
          33.32
        ],
        [
          35.637,
          33.831
        ],
        [
          35.9,
          34.317
        ],
        [
          35.998,
          34.758
        ],
        [
          36.05,
          35.766
        ],
        [
          36.522,
          36.546
        ],
        [
          36.786,
          36.881
        ],
        [
          37.053,
          37.117
        ],
        [
          38.056,
          37.637
        ],
        [
          38.408,
          37.77
        ],
        [
          39.009,
          37.833
        ],
        [
          40.179,
          37.822
        ],
        [
          41.353,
          37.66
        ],
        [
          42.14,
          37.394
        ],
        [
          43.369,
          36.833
        ],
        [
          43.788,
          36.461
        ],
        [
          44.154,
          36.012
        ],
        [
          44.803,
          35.44
        ],
        [
          44.923,
          35.277
        ],
        [
          45.245,
          34.511
        ],
        [
          45.426,
          34.197
        ],
        [
          45.935,
          33.607
        ],
        [
          46.272,
          33.321
        ],
        [
          47.099,
          32.957
        ],
        [
          48.049,
          32.378
        ],
        [
          48.377,
          32.122
        ],
        [
          48.506,
          31.959
        ],
        [
          49.474,
          31.297
        ],
        [
          49.702,
          31.097
        ],
        [
          50.012,
          30.713
        ],
        [
          50.138,
          30.488
        ],
        [
          50.092,
          30.373
        ],
        [
          49.942,
          30.32
        ],
        [
          49.492,
          30.34
        ],
        [
          49.262,
          30.411
        ],
        [
          48.914,
          30.398
        ],
        [
          48.267,
          30.171
        ],
        [
          48.143,
          29.984
        ],
        [
          48.116,
          29.616
        ],
        [
          47.914,
          29.317
        ],
        [
          46.988,
          29.354
        ],
        [
          46.479,
          29.542
        ],
        [
          46.194,
          29.748
        ],
        [
          45.644,
          30.477
        ],
        [
          45.343,
          30.787
        ],
        [
          45.111,
          31.135
        ],
        [
          44.474,
          31.673
        ],
        [
          43.576,
          32.756
        ],
        [
          42.936,
          33.341
        ],
        [
          42.395,
          33.95
        ],
        [
          41.973,
          34.261
        ],
        [
          41.507,
          34.519
        ],
        [
          40.083,
          34.784
        ],
        [
          39.086,
          34.79
        ],
        [
          38.072,
          34.697
        ],
        [
          37.394,
          34.549
        ],
        [
          37.089,
          34.376
        ],
        [
          36.877,
          34.191
        ],
        [
          36.771,
          33.968
        ],
        [
          36.553,
          33.221
        ],
        [
          36.41,
          32.422
        ],
        [
          35.977,
          31.545
        ],
        [
          35.828,
          30.949
        ],
        [
          35.773,
          30.912
        ],
        [
          35.228,
          31.014
        ]
      ]
    ],
    "anchor": [
      40.4,
      36.25
    ],
    "labelAt": [
      39.6,
      36.55
    ],
    "blurb": "The Fertile Crescent was the only pathway suitable for travel and living. It was watered on the west (Israel) by the prevailing moisture from the Mediterranean, and in the north and east by the Tigris and Euphrates rivers."
  },
  {
    "id": "egypt",
    "unit": "nations",
    "kind": "nation",
    "name": "Egypt",
    "quiz": true,
    "fill": "rgba(148, 48, 44, 0.42)",
    "stroke": "rgba(244, 210, 204, 0.95)",
    "polygons": [
      [
        [
          31.039,
          31.474
        ],
        [
          30.22,
          31.366
        ],
        [
          29.812,
          31.232
        ],
        [
          29.617,
          30.996
        ],
        [
          29.503,
          30.655
        ],
        [
          29.413,
          29.53
        ],
        [
          29.302,
          28.911
        ],
        [
          29.222,
          27.703
        ],
        [
          29.254,
          27.311
        ],
        [
          29.295,
          27.077
        ],
        [
          29.413,
          26.887
        ],
        [
          29.609,
          26.699
        ],
        [
          29.844,
          26.622
        ],
        [
          31.173,
          26.482
        ],
        [
          32.905,
          26.467
        ],
        [
          33.335,
          26.566
        ],
        [
          33.463,
          26.82
        ],
        [
          33.379,
          27.489
        ],
        [
          33.054,
          28.165
        ],
        [
          32.426,
          28.994
        ],
        [
          32.251,
          29.421
        ],
        [
          32.409,
          30.322
        ],
        [
          32.347,
          30.786
        ],
        [
          32.299,
          30.867
        ],
        [
          31.96,
          31.081
        ],
        [
          31.093,
          31.463
        ]
      ]
    ],
    "anchor": [
      31.15,
      28.85
    ],
    "labelAt": [
      31.15,
      28.7
    ],
    "blurb": "Egypt figures into Israel's history from the very beginning stories of Abraham in Genesis 12 down to her escape from slavery in the book of Exodus.",
    "capitalId": null,
    "z": 1
  },
  {
    "id": "israel",
    "unit": "nations",
    "kind": "nation",
    "name": "Israel",
    "quiz": true,
    "fill": "rgba(110, 176, 214, 0.5)",
    "stroke": "rgba(226, 242, 248, 0.98)",
    "polygons": [
      [
        [
          34.579,
          31.622
        ],
        [
          34.44,
          31.33
        ],
        [
          34.467,
          31.002
        ],
        [
          34.834,
          30.881
        ],
        [
          35.284,
          30.89
        ],
        [
          35.408,
          30.921
        ],
        [
          35.623,
          31.082
        ],
        [
          35.854,
          32.078
        ],
        [
          35.857,
          32.653
        ],
        [
          35.828,
          32.74
        ],
        [
          35.695,
          32.783
        ],
        [
          35.534,
          32.95
        ],
        [
          35.271,
          32.946
        ],
        [
          35.003,
          32.651
        ],
        [
          34.913,
          32.478
        ],
        [
          34.764,
          31.83
        ],
        [
          34.582,
          31.627
        ]
      ]
    ],
    "anchor": [
      35.05,
      31.55
    ],
    "labelAt": [
      34.85,
      31.35
    ],
    "blurb": "Israel is the land at the center of the Old Testament story, on the western end of the Fertile Crescent, between Egypt and the powers to the north and east.",
    "capitalId": "jerusalem",
    "z": 2
  },
  {
    "id": "syria",
    "unit": "nations",
    "kind": "nation",
    "name": "Syria",
    "quiz": true,
    "fill": "rgba(196, 146, 36, 0.5)",
    "stroke": "rgba(255, 236, 196, 0.98)",
    "polygons": [
      [
        [
          36.651,
          33.668
        ],
        [
          36.077,
          33.562
        ],
        [
          35.838,
          33.247
        ],
        [
          35.87,
          32.876
        ],
        [
          35.908,
          32.841
        ],
        [
          36.077,
          32.797
        ],
        [
          36.483,
          32.815
        ],
        [
          36.679,
          32.899
        ],
        [
          36.862,
          33.149
        ],
        [
          36.922,
          33.398
        ],
        [
          36.852,
          33.645
        ],
        [
          36.716,
          33.705
        ],
        [
          36.656,
          33.673
        ]
      ]
    ],
    "anchor": [
      36.45,
      33.35
    ],
    "labelAt": [
      36.15,
      33.85
    ],
    "blurb": "Syria plays a small role around the time of the exile of the northern 10 tribes, approximately 730 BC.",
    "capitalId": "damascus",
    "z": 4,
    "biblical": "Aram",
    "date": "730 BC"
  },
  {
    "id": "assyria",
    "unit": "nations",
    "kind": "nation",
    "name": "Assyria",
    "quiz": true,
    "fill": "rgba(96, 104, 114, 0.48)",
    "stroke": "rgba(230, 232, 234, 0.95)",
    "polygons": [
      [
        [
          43.315,
          36.481
        ],
        [
          42.001,
          36.769
        ],
        [
          40.159,
          36.773
        ],
        [
          39.68,
          36.735
        ],
        [
          39.186,
          36.596
        ],
        [
          38.398,
          36.181
        ],
        [
          38.341,
          36.036
        ],
        [
          38.395,
          35.716
        ],
        [
          38.599,
          35.3
        ],
        [
          39.102,
          34.854
        ],
        [
          39.521,
          34.686
        ],
        [
          39.919,
          34.595
        ],
        [
          40.867,
          34.502
        ],
        [
          41.272,
          34.405
        ],
        [
          41.9,
          34.335
        ],
        [
          42.534,
          34.308
        ],
        [
          43.682,
          34.348
        ],
        [
          43.945,
          34.481
        ],
        [
          44.08,
          34.634
        ],
        [
          44.285,
          35.045
        ],
        [
          44.32,
          35.563
        ],
        [
          44.281,
          35.851
        ],
        [
          44.137,
          36.029
        ],
        [
          43.327,
          36.48
        ]
      ]
    ],
    "anchor": [
      41.15,
      35.7
    ],
    "labelAt": [
      40.4,
      36.15
    ],
    "blurb": "God uses the Assyrians to exile the northern 10 tribes, aka Israel, in 722 BC. We will read about Assyrians in the books of Isaiah and Kings.",
    "capitalId": "nineveh",
    "z": 3,
    "date": "722 BC"
  },
  {
    "id": "babylon",
    "unit": "nations",
    "kind": "nation",
    "name": "Babylon",
    "quiz": true,
    "fill": "rgba(214, 122, 96, 0.46)",
    "stroke": "rgba(255, 226, 214, 0.95)",
    "polygons": [
      [
        [
          45.228,
          32.465
        ],
        [
          44.962,
          32.654
        ],
        [
          44.654,
          33.075
        ],
        [
          44.479,
          33.233
        ],
        [
          43.9,
          33.39
        ],
        [
          42.453,
          33.436
        ],
        [
          42.199,
          33.246
        ],
        [
          42.04,
          32.929
        ],
        [
          42.06,
          32.564
        ],
        [
          42.138,
          32.337
        ],
        [
          42.222,
          32.254
        ],
        [
          42.502,
          32.091
        ],
        [
          43.522,
          31.703
        ],
        [
          43.762,
          31.474
        ],
        [
          43.983,
          31.136
        ],
        [
          44.304,
          30.962
        ],
        [
          44.731,
          30.478
        ],
        [
          45.208,
          30.466
        ],
        [
          45.687,
          30.793
        ],
        [
          45.818,
          31.07
        ],
        [
          45.882,
          31.488
        ],
        [
          45.85,
          31.994
        ],
        [
          45.786,
          32.225
        ],
        [
          45.508,
          32.422
        ],
        [
          45.328,
          32.488
        ],
        [
          45.238,
          32.468
        ]
      ]
    ],
    "anchor": [
      43.55,
      31.7
    ],
    "labelAt": [
      43.15,
      31.55
    ],
    "blurb": "Babylon destroys Jerusalem and exiles the two southern tribes in 586 BC. We encounter Babylonians in the books of Kings, Jeremiah, Daniel, and Habakkuk.",
    "capitalId": "babylon-city",
    "z": 5,
    "date": "586 BC"
  },
  {
    "id": "persia",
    "unit": "nations",
    "kind": "nation",
    "name": "Persia",
    "quiz": true,
    "fill": "rgba(122, 82, 158, 0.46)",
    "stroke": "rgba(236, 220, 244, 0.95)",
    "polygons": [
      [
        [
          48.13,
          32.505
        ],
        [
          47.396,
          32.754
        ],
        [
          46.967,
          32.984
        ],
        [
          46.743,
          33.043
        ],
        [
          46.105,
          33.047
        ],
        [
          45.882,
          32.969
        ],
        [
          45.675,
          32.491
        ],
        [
          45.722,
          31.837
        ],
        [
          45.904,
          31.578
        ],
        [
          46.344,
          31.367
        ],
        [
          46.579,
          31.319
        ],
        [
          47.827,
          31.299
        ],
        [
          48.45,
          31.338
        ],
        [
          48.587,
          31.386
        ],
        [
          48.736,
          31.488
        ],
        [
          48.848,
          31.756
        ],
        [
          48.819,
          32.14
        ],
        [
          48.634,
          32.308
        ],
        [
          48.257,
          32.478
        ]
      ]
    ],
    "anchor": [
      47.25,
      32.35
    ],
    "labelAt": [
      47.35,
      32.7
    ],
    "blurb": "Persia plays only a small role in the OT, but it is where Esther lives after the exile is over.",
    "capitalId": "susa",
    "z": 6
  },
  {
    "id": "jerusalem",
    "unit": "capitals",
    "kind": "capital",
    "name": "Jerusalem",
    "quiz": true,
    "point": [
      35.21,
      31.77
    ],
    "anchor": [
      35.21,
      31.77
    ],
    "labelAt": [
      34.35,
      31.55
    ],
    "radiusKm": 30,
    "blurb": "Capital of Israel.",
    "nation": "Israel",
    "fill": "#f4efe4",
    "stroke": "#1a140e"
  },
  {
    "id": "damascus",
    "unit": "capitals",
    "kind": "capital",
    "name": "Damascus",
    "quiz": true,
    "point": [
      36.29,
      33.51
    ],
    "anchor": [
      36.29,
      33.51
    ],
    "labelAt": [
      35.35,
      33.95
    ],
    "radiusKm": 36,
    "blurb": "Capital of Syria (Aram).",
    "nation": "Syria",
    "fill": "#f4efe4",
    "stroke": "#1a140e"
  },
  {
    "id": "nineveh",
    "unit": "capitals",
    "kind": "capital",
    "name": "Nineveh",
    "quiz": true,
    "point": [
      43.15,
      36.36
    ],
    "anchor": [
      43.15,
      36.36
    ],
    "labelAt": [
      43.95,
      36.75
    ],
    "radiusKm": 40,
    "blurb": "Capital of Assyria.",
    "nation": "Assyria",
    "fill": "#f4efe4",
    "stroke": "#1a140e"
  },
  {
    "id": "babylon-city",
    "unit": "capitals",
    "kind": "capital",
    "name": "Babylon",
    "quiz": true,
    "point": [
      44.42,
      32.54
    ],
    "anchor": [
      44.42,
      32.54
    ],
    "labelAt": [
      45.15,
      32.95
    ],
    "radiusKm": 36,
    "blurb": "Capital of Babylon, at the ancient city. The Euphrates has shifted since antiquity, so the dot sits just beside today's channel.",
    "nation": "Babylon",
    "fill": "#f4efe4",
    "stroke": "#1a140e"
  },
  {
    "id": "susa",
    "unit": "capitals",
    "kind": "capital",
    "name": "Susa",
    "quiz": true,
    "point": [
      48.24,
      32.19
    ],
    "anchor": [
      48.24,
      32.19
    ],
    "labelAt": [
      49.05,
      32.55
    ],
    "radiusKm": 40,
    "blurb": "Capital of Persia.",
    "nation": "Persia",
    "fill": "#f4efe4",
    "stroke": "#1a140e"
  },
  {
    "id": "mediterranean-sea",
    "unit": "waters",
    "kind": "water",
    "name": "Mediterranean Sea",
    "short": "Mediterranean",
    "biblical": "the Great Sea",
    "quiz": true,
    "fill": "rgba(36, 104, 158, 0.38)",
    "stroke": "rgba(214, 232, 242, 0.9)",
    "polygons": [
      [
        [
          25.0081,
          39.5938
        ],
        [
          25.0081,
          38.5282
        ],
        [
          26.1383,
          38.465
        ],
        [
          25.0081,
          38.4018
        ],
        [
          25.0081,
          37.1898
        ],
        [
          25.5732,
          37.1254
        ],
        [
          25.0081,
          36.9966
        ],
        [
          25.0081,
          36.284
        ],
        [
          28.0758,
          36.2189
        ],
        [
          25.0081,
          36.0886
        ],
        [
          25.0081,
          35.3677
        ],
        [
          26.2997,
          35.17
        ],
        [
          25.0081,
          34.9717
        ],
        [
          25.0081,
          31.8044
        ],
        [
          25.0888,
          31.6671
        ],
        [
          26.7841,
          31.4607
        ],
        [
          28.9638,
          30.8389
        ],
        [
          29.206,
          30.8389
        ],
        [
          29.8518,
          31.1849
        ],
        [
          31.0628,
          31.5296
        ],
        [
          34.4534,
          31.5984
        ],
        [
          34.7763,
          32.1468
        ],
        [
          34.857,
          32.692
        ],
        [
          35.5836,
          33.9735
        ],
        [
          35.5836,
          34.2408
        ],
        [
          35.9872,
          34.6403
        ],
        [
          32.4352,
          34.773
        ],
        [
          32.2737,
          35.0379
        ],
        [
          32.9195,
          35.3018
        ],
        [
          35.9065,
          35.4335
        ],
        [
          35.7451,
          35.5649
        ],
        [
          35.9065,
          36.0886
        ],
        [
          27.8336,
          36.284
        ],
        [
          29.1253,
          36.4141
        ],
        [
          29.0445,
          36.6735
        ],
        [
          27.4299,
          36.7382
        ],
        [
          28.5602,
          36.8029
        ],
        [
          27.9951,
          36.8675
        ],
        [
          28.2372,
          36.9966
        ],
        [
          27.4299,
          37.061
        ],
        [
          27.5914,
          37.3183
        ],
        [
          27.1878,
          37.5106
        ],
        [
          27.107,
          37.7025
        ],
        [
          26.5419,
          37.7663
        ],
        [
          27.1878,
          37.8301
        ],
        [
          27.1878,
          38.0212
        ],
        [
          26.7841,
          38.2117
        ],
        [
          25.8154,
          38.2751
        ],
        [
          27.107,
          38.465
        ],
        [
          25.8154,
          38.5282
        ],
        [
          26.7841,
          38.6544
        ],
        [
          26.7034,
          38.7174
        ],
        [
          27.0263,
          38.9061
        ],
        [
          25.8154,
          39.2195
        ],
        [
          26.7841,
          39.4069
        ],
        [
          26.8648,
          39.5315
        ],
        [
          26.0576,
          39.5938
        ]
      ]
    ],
    "anchor": [
      31.4,
      34.0
    ],
    "labelAt": [
      30.2,
      34.7
    ],
    "blurb": "The Great Sea. The same sea that hems in the west side of the Fertile Crescent."
  },
  {
    "id": "red-sea",
    "unit": "waters",
    "kind": "water",
    "name": "Red Sea",
    "biblical": "Yam Suph (Sea of Reeds)",
    "quiz": true,
    "fill": "rgba(32, 128, 168, 0.42)",
    "stroke": "rgba(210, 236, 242, 0.9)",
    "polygons": [
      [
        [
          32.8227,
          28.6098
        ],
        [
          33.2102,
          28.1552
        ],
        [
          34.4372,
          28.0983
        ],
        [
          34.2435,
          27.8701
        ],
        [
          33.4685,
          27.813
        ],
        [
          33.4685,
          27.6415
        ],
        [
          33.7914,
          27.2403
        ],
        [
          33.9852,
          26.8953
        ],
        [
          33.9206,
          26.6646
        ],
        [
          34.9539,
          24.9788
        ],
        [
          37.2789,
          24.9788
        ],
        [
          37.2143,
          25.2128
        ],
        [
          36.956,
          25.6211
        ],
        [
          36.6331,
          25.8538
        ],
        [
          36.6977,
          26.028
        ],
        [
          36.4393,
          26.202
        ],
        [
          36.181,
          26.7223
        ],
        [
          36.0518,
          26.78
        ],
        [
          35.1477,
          28.0983
        ],
        [
          33.6622,
          28.1552
        ],
        [
          33.2102,
          28.6098
        ]
      ],
      [
        [
          32.4997,
          29.9616
        ],
        [
          32.3383,
          29.5973
        ],
        [
          32.5966,
          29.3443
        ],
        [
          32.6612,
          29.147
        ],
        [
          32.6289,
          28.9777
        ],
        [
          32.8227,
          28.7514
        ],
        [
          32.8549,
          28.5814
        ],
        [
          33.2102,
          28.2121
        ],
        [
          33.5977,
          28.2406
        ],
        [
          33.2424,
          28.5531
        ],
        [
          33.1456,
          28.8646
        ],
        [
          33.1779,
          29.0059
        ],
        [
          32.8549,
          29.2598
        ],
        [
          32.6935,
          29.513
        ],
        [
          32.6935,
          29.7376
        ],
        [
          32.5643,
          29.9616
        ]
      ],
      [
        [
          34.9216,
          29.5411
        ],
        [
          34.7279,
          29.3161
        ],
        [
          34.631,
          28.7514
        ],
        [
          34.4049,
          28.3543
        ],
        [
          34.4372,
          28.0128
        ],
        [
          35.2122,
          28.0413
        ],
        [
          35.0831,
          28.0983
        ],
        [
          34.5664,
          28.1267
        ],
        [
          34.7924,
          28.5247
        ],
        [
          34.7602,
          28.6948
        ],
        [
          34.9862,
          29.5411
        ]
      ]
    ],
    "anchor": [
      35.6,
      26.4
    ],
    "labelAt": [
      36.35,
      26.15
    ],
    "blurb": "Yam Suph, the Sea of Reeds. The gulfs of Suez and Aqaba are the two northern arms."
  },
  {
    "id": "persian-gulf",
    "unit": "waters",
    "kind": "water",
    "name": "Persian Gulf",
    "quiz": true,
    "fill": "rgba(28, 96, 168, 0.4)",
    "stroke": "rgba(210, 230, 244, 0.9)",
    "polygons": [
      [
        [
          48.8393,
          30.4082
        ],
        [
          48.9039,
          30.0735
        ],
        [
          47.9352,
          29.9616
        ],
        [
          48.2581,
          29.8497
        ],
        [
          48.3227,
          29.7376
        ],
        [
          48.0643,
          29.6815
        ],
        [
          48.1289,
          29.6253
        ],
        [
          47.8706,
          29.5692
        ],
        [
          47.6768,
          29.4005
        ],
        [
          48.0643,
          29.3443
        ],
        [
          48.1289,
          29.0059
        ],
        [
          48.5164,
          28.4395
        ],
        [
          48.581,
          28.0983
        ],
        [
          48.8393,
          27.8701
        ],
        [
          48.7747,
          27.6987
        ],
        [
          48.9039,
          27.5843
        ],
        [
          49.2268,
          27.527
        ],
        [
          49.0977,
          27.4698
        ],
        [
          49.2914,
          27.2403
        ],
        [
          50.0018,
          26.78
        ],
        [
          50.0018,
          26.4914
        ],
        [
          50.1956,
          26.3757
        ],
        [
          50.1956,
          26.2599
        ],
        [
          49.9372,
          26.144
        ],
        [
          51.3581,
          26.086
        ],
        [
          51.3581,
          25.97
        ],
        [
          51.5518,
          25.9119
        ],
        [
          51.5518,
          24.9788
        ],
        [
          54.9747,
          24.9788
        ],
        [
          55.6206,
          25.6211
        ],
        [
          55.9435,
          25.7956
        ],
        [
          55.9435,
          26.5491
        ],
        [
          54.5227,
          26.6069
        ],
        [
          54.3289,
          26.7223
        ],
        [
          53.6831,
          26.78
        ],
        [
          53.4247,
          27.0104
        ],
        [
          52.6497,
          27.3551
        ],
        [
          52.6497,
          27.4698
        ],
        [
          52.456,
          27.6415
        ],
        [
          52.0039,
          27.8701
        ],
        [
          51.4872,
          27.9272
        ],
        [
          51.0352,
          28.5531
        ],
        [
          51.0352,
          28.7797
        ],
        [
          50.8414,
          28.8929
        ],
        [
          50.8414,
          29.1752
        ],
        [
          50.6477,
          29.2316
        ],
        [
          50.6477,
          29.4568
        ],
        [
          50.2602,
          29.7936
        ],
        [
          50.131,
          30.0735
        ],
        [
          49.4852,
          30.1293
        ],
        [
          48.9039,
          30.4082
        ]
      ]
    ],
    "anchor": [
      50.6,
      27.6
    ],
    "labelAt": [
      51.3,
      27.15
    ],
    "blurb": "The Persian Gulf, where the Tigris and Euphrates reach the sea."
  },
  {
    "id": "sea-of-galilee",
    "unit": "waters",
    "kind": "water",
    "name": "Sea of Galilee",
    "short": "Galilee",
    "biblical": "Sea of Chinnereth",
    "quiz": true,
    "fill": "rgba(186, 230, 120, 0.55)",
    "stroke": "rgba(255, 255, 255, 0.95)",
    "polygons": [
      [
        [
          35.5997,
          32.8956
        ],
        [
          35.519,
          32.8278
        ],
        [
          35.5836,
          32.7328
        ],
        [
          35.5674,
          32.7056
        ],
        [
          35.632,
          32.7599
        ],
        [
          35.6159,
          32.8956
        ]
      ]
    ],
    "bufferKm": 16,
    "anchor": [
      35.588,
      32.811
    ],
    "labelAt": [
      36.45,
      32.95
    ],
    "blurb": "The Sea of Chinnereth, a small lake on the Jordan. Zoom in — it is easy to miss."
  },
  {
    "id": "dead-sea",
    "unit": "waters",
    "kind": "water",
    "name": "Dead Sea",
    "biblical": "Salt Sea",
    "quiz": true,
    "fill": "rgba(232, 120, 72, 0.55)",
    "stroke": "rgba(255, 236, 220, 0.95)",
    "polygons": [
      [
        [
          35.5513,
          31.7632
        ],
        [
          35.4544,
          31.6946
        ],
        [
          35.3898,
          31.5158
        ],
        [
          35.406,
          31.3505
        ],
        [
          35.519,
          31.3091
        ],
        [
          35.4544,
          31.3367
        ],
        [
          35.5352,
          31.3643
        ],
        [
          35.5674,
          31.447
        ],
        [
          35.5674,
          31.7632
        ]
      ]
    ],
    "bufferKm": 14,
    "anchor": [
      35.49,
      31.53
    ],
    "labelAt": [
      36.35,
      31.35
    ],
    "blurb": "The Salt Sea. The Jordan River ends here."
  },
  {
    "id": "jordan",
    "unit": "waters",
    "kind": "river",
    "name": "Jordan River",
    "short": "Jordan",
    "quiz": true,
    "stroke": "#7ee0c8",
    "halo": "rgba(8, 28, 32, 0.85)",
    "lines": [
      [
        [
          35.588,
          32.72
        ],
        [
          35.57,
          32.55
        ],
        [
          35.56,
          32.35
        ],
        [
          35.55,
          32.15
        ],
        [
          35.54,
          31.95
        ],
        [
          35.52,
          31.78
        ],
        [
          35.5,
          31.75
        ]
      ]
    ],
    "corridorKm": 14,
    "loseTo": [
      "sea-of-galilee",
      "dead-sea"
    ],
    "anchor": [
      35.55,
      32.2
    ],
    "labelAt": [
      36.25,
      32.15
    ],
    "blurb": "The Jordan runs from the Sea of Galilee south to the Dead Sea."
  },
  {
    "id": "nile",
    "unit": "waters",
    "kind": "river",
    "name": "Nile River",
    "short": "Nile",
    "quiz": true,
    "stroke": "#5ddea0",
    "halo": "rgba(8, 28, 24, 0.85)",
    "lines": [
      [
        [
          32.7581,
          25.1397
        ],
        [
          32.5805,
          25.2712
        ],
        [
          32.4997,
          25.5191
        ],
        [
          32.6935,
          25.7811
        ],
        [
          32.7742,
          25.999
        ],
        [
          32.7258,
          26.1295
        ],
        [
          32.3221,
          26.086
        ],
        [
          32.1768,
          26.144
        ],
        [
          31.6924,
          26.5491
        ],
        [
          31.2888,
          27.1254
        ],
        [
          30.8852,
          27.4268
        ],
        [
          30.8529,
          27.9985
        ],
        [
          30.7398,
          28.2833
        ],
        [
          30.9174,
          28.8222
        ],
        [
          31.2081,
          29.2598
        ],
        [
          31.2888,
          29.8076
        ],
        [
          31.2404,
          30.0595
        ]
      ],
      [
        [
          31.2404,
          30.0595
        ],
        [
          31.0628,
          30.227
        ],
        [
          31.0951,
          30.3386
        ],
        [
          30.869,
          30.3804
        ],
        [
          30.756,
          30.9636
        ],
        [
          30.5138,
          31.2125
        ],
        [
          30.4008,
          31.447
        ]
      ],
      [
        [
          31.2404,
          30.0595
        ],
        [
          31.1112,
          30.3246
        ],
        [
          31.2565,
          30.5474
        ],
        [
          31.2565,
          30.9221
        ],
        [
          31.9508,
          31.5433
        ]
      ]
    ],
    "corridorKm": 28,
    "anchor": [
      31.15,
      28.2
    ],
    "labelAt": [
      29.55,
      27.9
    ],
    "blurb": "The Nile, the river of Egypt, from the valley up through the delta."
  },
  {
    "id": "euphrates",
    "unit": "waters",
    "kind": "river",
    "name": "Euphrates River",
    "short": "Euphrates",
    "quiz": true,
    "prominent": true,
    "stroke": "#ff5a4a",
    "halo": "rgba(40, 8, 6, 0.75)",
    "lines": [
      [
        [
          38.506,
          38.7552
        ],
        [
          38.3607,
          38.5913
        ],
        [
          38.4414,
          38.4903
        ],
        [
          38.7805,
          38.4271
        ],
        [
          38.9581,
          38.3131
        ],
        [
          39.1034,
          38.3258
        ],
        [
          39.1034,
          38.2117
        ],
        [
          39.2326,
          38.1229
        ],
        [
          38.9742,
          37.9066
        ],
        [
          38.9742,
          37.7536
        ],
        [
          38.8289,
          37.6386
        ],
        [
          38.6513,
          37.6002
        ],
        [
          38.4414,
          37.4722
        ],
        [
          38.1831,
          37.4081
        ],
        [
          38.0216,
          37.4338
        ],
        [
          37.8763,
          37.2926
        ],
        [
          37.8924,
          37.061
        ],
        [
          38.0055,
          36.9708
        ],
        [
          38.0216,
          36.7641
        ],
        [
          38.2315,
          36.5698
        ],
        [
          38.2154,
          36.284
        ],
        [
          38.0862,
          36.1668
        ],
        [
          38.1023,
          36.0625
        ],
        [
          38.4414,
          35.8926
        ],
        [
          38.6997,
          35.8665
        ],
        [
          39.0388,
          35.9188
        ],
        [
          39.2971,
          35.8141
        ],
        [
          39.7008,
          35.7486
        ],
        [
          39.8138,
          35.6831
        ],
        [
          39.9107,
          35.5124
        ],
        [
          40.3951,
          35.17
        ],
        [
          40.6534,
          34.8128
        ],
        [
          40.8956,
          34.627
        ],
        [
          40.9763,
          34.4541
        ],
        [
          41.1216,
          34.3875
        ],
        [
          41.6221,
          34.4674
        ],
        [
          41.9289,
          34.4541
        ],
        [
          42.1227,
          34.2942
        ],
        [
          42.2518,
          34.3076
        ],
        [
          42.3164,
          34.2542
        ],
        [
          42.3648,
          34.0805
        ],
        [
          42.6232,
          33.8663
        ],
        [
          42.6878,
          33.8797
        ],
        [
          42.9299,
          33.5574
        ],
        [
          43.6565,
          33.3688
        ],
        [
          43.8987,
          33.1663
        ],
        [
          44.0279,
          33.1258
        ],
        [
          44.2701,
          32.7871
        ],
        [
          44.2378,
          32.5016
        ],
        [
          44.3346,
          32.3244
        ],
        [
          44.3508,
          32.1195
        ],
        [
          44.4638,
          31.9963
        ],
        [
          44.5122,
          31.6808
        ],
        [
          44.7221,
          31.5158
        ],
        [
          45.0451,
          31.3919
        ],
        [
          45.1419,
          31.4056
        ],
        [
          45.7232,
          31.1573
        ],
        [
          45.9977,
          31.1296
        ],
        [
          46.482,
          30.9082
        ],
        [
          47.3216,
          30.9359
        ],
        [
          47.4023,
          30.9775
        ],
        [
          47.7414,
          30.7002
        ],
        [
          47.8544,
          30.5196
        ],
        [
          48.1128,
          30.4361
        ],
        [
          48.3388,
          30.2549
        ],
        [
          48.468,
          30.0315
        ]
      ]
    ],
    "corridorKm": 26,
    "anchor": [
      40.6,
      35.15
    ],
    "labelAt": [
      40.15,
      35.85
    ],
    "blurb": "The Euphrates is the western of the two great rivers. With the Tigris, it watered the Fertile Crescent. Babylon sat on its ancient course."
  },
  {
    "id": "tigris",
    "unit": "waters",
    "kind": "river",
    "name": "Tigris River",
    "short": "Tigris",
    "quiz": true,
    "prominent": true,
    "stroke": "#ffe14a",
    "halo": "rgba(40, 28, 4, 0.75)",
    "lines": [
      [
        [
          42.7523,
          39.5191
        ],
        [
          42.5586,
          39.3445
        ],
        [
          42.5263,
          39.157
        ],
        [
          42.1872,
          39.157
        ],
        [
          41.7352,
          39.0191
        ],
        [
          41.5898,
          39.0442
        ],
        [
          41.5253,
          39.0066
        ],
        [
          41.5414,
          38.8558
        ],
        [
          41.3477,
          38.8558
        ],
        [
          41.1378,
          38.7678
        ],
        [
          40.2659,
          38.0847
        ],
        [
          40.2497,
          37.8811
        ],
        [
          40.4112,
          37.8174
        ],
        [
          40.9924,
          37.8046
        ],
        [
          41.3799,
          37.7025
        ],
        [
          41.7513,
          37.7153
        ],
        [
          41.8966,
          37.3953
        ],
        [
          41.9935,
          37.4209
        ],
        [
          42.3003,
          37.2412
        ],
        [
          42.3971,
          36.9966
        ],
        [
          42.607,
          36.777
        ],
        [
          42.8008,
          36.6994
        ],
        [
          42.7846,
          36.5569
        ],
        [
          43.0753,
          36.3881
        ],
        [
          43.3174,
          36.1277
        ],
        [
          43.3497,
          35.8534
        ],
        [
          43.269,
          35.6306
        ],
        [
          43.2852,
          35.4335
        ],
        [
          43.5758,
          35.0511
        ],
        [
          43.5596,
          34.8658
        ],
        [
          43.7857,
          34.4941
        ],
        [
          43.8987,
          34.134
        ],
        [
          44.157,
          34.0805
        ],
        [
          44.4154,
          33.9333
        ],
        [
          44.3992,
          33.5977
        ],
        [
          44.3185,
          33.4901
        ],
        [
          44.3992,
          33.3418
        ],
        [
          44.5284,
          33.3149
        ],
        [
          44.5122,
          33.2068
        ],
        [
          44.5768,
          33.1258
        ],
        [
          45.3195,
          32.624
        ],
        [
          45.4971,
          32.5968
        ],
        [
          45.594,
          32.5152
        ],
        [
          45.8362,
          32.4743
        ],
        [
          45.9977,
          32.5968
        ],
        [
          46.1591,
          32.624
        ],
        [
          46.3367,
          32.5152
        ],
        [
          46.6435,
          32.4743
        ],
        [
          46.7242,
          32.3789
        ],
        [
          46.7081,
          32.1195
        ],
        [
          47.0148,
          31.8593
        ],
        [
          47.0956,
          31.8593
        ],
        [
          47.144,
          31.6946
        ],
        [
          47.3701,
          31.447
        ],
        [
          47.4185,
          31.1296
        ],
        [
          47.5638,
          30.8389
        ],
        [
          47.7253,
          30.728
        ],
        [
          47.8867,
          30.5057
        ],
        [
          48.0966,
          30.4639
        ],
        [
          48.3872,
          30.241
        ],
        [
          48.468,
          30.0315
        ]
      ]
    ],
    "corridorKm": 26,
    "anchor": [
      44.0,
      34.85
    ],
    "labelAt": [
      45.15,
      34.55
    ],
    "blurb": "The Tigris is the eastern river. It passes Nineveh and, with the Euphrates, reaches the Persian Gulf."
  }
];

export const lesson = [
  {
    "id": "regions-roadmap",
    "unit": "regions",
    "title": "The major regions",
    "body": "First, we'll look at the **major regions** of the Ancient Middle East and then progress to the geographical features and the nations and boundaries.",
    "shapes": [
      "mediterranean-region",
      "arabian-desert",
      "mountains",
      "fertile-crescent"
    ],
    "labels": [],
    "emphasis": [],
    "ghosts": [],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": false
  },
  {
    "id": "regions-med",
    "unit": "regions",
    "title": "Mediterranean Sea",
    "body": "The Sea represents a huge barrier for travel in the ancient world. Even 2,000 years later, during the NT era, Paul was shipwrecked frequently!",
    "shapes": [
      "mediterranean-region",
      "arabian-desert",
      "mountains",
      "fertile-crescent"
    ],
    "labels": [
      "mediterranean-region"
    ],
    "emphasis": [
      "mediterranean-region"
    ],
    "ghosts": [],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": false,
    "biblical": "the Great Sea"
  },
  {
    "id": "regions-desert",
    "unit": "regions",
    "title": "Arabian Desert",
    "body": "The Arabian Desert, like the Sea, prohibited travel, forcing movement through the more hospitable corridor of the fertile crescent.",
    "shapes": [
      "mediterranean-region",
      "arabian-desert",
      "mountains",
      "fertile-crescent"
    ],
    "labels": [
      "mediterranean-region",
      "arabian-desert"
    ],
    "emphasis": [
      "arabian-desert"
    ],
    "ghosts": [],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": false
  },
  {
    "id": "regions-mountains",
    "unit": "regions",
    "title": "Mountains",
    "body": "The Mountains, like the Sea and Desert, prohibit any kind of robust travel or movement.",
    "shapes": [
      "mediterranean-region",
      "arabian-desert",
      "mountains",
      "fertile-crescent"
    ],
    "labels": [
      "mediterranean-region",
      "arabian-desert",
      "mountains"
    ],
    "emphasis": [
      "mountains"
    ],
    "ghosts": [],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": false
  },
  {
    "id": "regions-crescent",
    "unit": "regions",
    "title": "Fertile Crescent",
    "body": "The Fertile Crescent was the only pathway suitable for travel and living. It was watered on the west (Israel) by the prevailing moisture from the Mediterranean, and in the north and east by the Tigris and Euphrates rivers.\n\nThe sea, the desert, and the mountains funnel travel through that crescent. It was the corridor for trade, armies, and the patriarchs.",
    "shapes": [
      "mediterranean-region",
      "arabian-desert",
      "mountains",
      "fertile-crescent"
    ],
    "labels": [
      "mediterranean-region",
      "arabian-desert",
      "mountains",
      "fertile-crescent"
    ],
    "emphasis": [
      "fertile-crescent"
    ],
    "ghosts": [],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": true
  },
  {
    "id": "nations-roadmap",
    "unit": "nations",
    "title": "Nations come and go",
    "body": "Second, we'll look at where the **major nations** of the OT are located. Remember that since we're covering 1,500 years of history from Genesis to Malachi, nations come and go. So the Assyrians, Egyptians, and Babylonians are not all formidable, world-dominating powers at the same time, but this map shows the areas they covered in their prime.\n\nThese outlines are the heartlands used in this lesson, not the fullest reach of each empire.",
    "shapes": [],
    "labels": [],
    "emphasis": [],
    "ghosts": [
      "mediterranean-region",
      "arabian-desert",
      "mountains",
      "fertile-crescent"
    ],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": false
  },
  {
    "id": "nations-egypt",
    "unit": "nations",
    "title": "Egypt",
    "body": "Egypt figures into Israel's history from the very beginning stories of Abraham in Genesis 12 down to her escape from slavery in the book of Exodus.",
    "shapes": [
      "egypt"
    ],
    "labels": [
      "egypt"
    ],
    "emphasis": [
      "egypt"
    ],
    "ghosts": [],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": false
  },
  {
    "id": "nations-israel",
    "unit": "nations",
    "title": "Israel",
    "body": "Israel is the land at the center of the Old Testament story, on the western end of the Fertile Crescent, between Egypt and the powers to the north and east.",
    "shapes": [
      "egypt",
      "israel"
    ],
    "labels": [
      "egypt",
      "israel"
    ],
    "emphasis": [
      "israel"
    ],
    "ghosts": [],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": false
  },
  {
    "id": "nations-syria",
    "unit": "nations",
    "title": "Syria",
    "body": "Syria plays a small role around the time of the exile of the northern 10 tribes, approximately 730 BC.",
    "shapes": [
      "egypt",
      "israel",
      "syria"
    ],
    "labels": [
      "egypt",
      "israel",
      "syria"
    ],
    "emphasis": [
      "syria"
    ],
    "ghosts": [],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": false,
    "biblical": "Aram"
  },
  {
    "id": "nations-assyria",
    "unit": "nations",
    "title": "Assyria",
    "body": "God uses the Assyrians to exile the northern 10 tribes, aka Israel, in 722 BC. We will read about Assyrians in the books of Isaiah and Kings.",
    "shapes": [
      "egypt",
      "israel",
      "syria",
      "assyria"
    ],
    "labels": [
      "egypt",
      "israel",
      "syria",
      "assyria"
    ],
    "emphasis": [
      "assyria"
    ],
    "ghosts": [],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": false
  },
  {
    "id": "nations-babylon",
    "unit": "nations",
    "title": "Babylon",
    "body": "Babylon destroys Jerusalem and exiles the two southern tribes in 586 BC. We encounter Babylonians in the books of Kings, Jeremiah, Daniel, and Habakkuk.",
    "shapes": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon"
    ],
    "labels": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon"
    ],
    "emphasis": [
      "babylon"
    ],
    "ghosts": [],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": false
  },
  {
    "id": "nations-persia",
    "unit": "nations",
    "title": "Persia",
    "body": "Persia plays only a small role in the OT, but it is where Esther lives after the exile is over.",
    "shapes": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "labels": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "emphasis": [
      "persia"
    ],
    "ghosts": [],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": true
  },
  {
    "id": "capitals-intro",
    "unit": "capitals",
    "title": "Capital cities",
    "body": "On this map, I've simply added important names of capital cities. Egypt is on the map, but this lesson does not quiz an Egyptian capital.",
    "shapes": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "labels": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "emphasis": [],
    "ghosts": [],
    "pins": [
      "jerusalem",
      "damascus",
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [],
    "quizPrompt": false
  },
  {
    "id": "cap-jerusalem",
    "unit": "capitals",
    "title": "Jerusalem",
    "body": "Jerusalem, capital of Israel.",
    "shapes": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "labels": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "emphasis": [
      "jerusalem"
    ],
    "ghosts": [],
    "pins": [
      "jerusalem",
      "damascus",
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [
      "jerusalem"
    ],
    "quizPrompt": false
  },
  {
    "id": "cap-damascus",
    "unit": "capitals",
    "title": "Damascus",
    "body": "Damascus, capital of Syria (Aram).",
    "shapes": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "labels": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "emphasis": [
      "damascus"
    ],
    "ghosts": [],
    "pins": [
      "jerusalem",
      "damascus",
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [
      "jerusalem",
      "damascus"
    ],
    "quizPrompt": false,
    "biblical": "Aram"
  },
  {
    "id": "cap-nineveh",
    "unit": "capitals",
    "title": "Nineveh",
    "body": "Nineveh, capital of Assyria.",
    "shapes": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "labels": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "emphasis": [
      "nineveh"
    ],
    "ghosts": [],
    "pins": [
      "jerusalem",
      "damascus",
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [
      "jerusalem",
      "damascus",
      "nineveh"
    ],
    "quizPrompt": false
  },
  {
    "id": "cap-babylon",
    "unit": "capitals",
    "title": "Babylon",
    "body": "Babylon, capital of Babylon. The dot is the ancient city (32.54°N, 44.42°E). The Euphrates has shifted since antiquity, so it sits just beside today's channel.",
    "shapes": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "labels": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "emphasis": [
      "babylon-city"
    ],
    "ghosts": [],
    "pins": [
      "jerusalem",
      "damascus",
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [
      "jerusalem",
      "damascus",
      "nineveh",
      "babylon-city"
    ],
    "quizPrompt": false
  },
  {
    "id": "cap-susa",
    "unit": "capitals",
    "title": "Susa",
    "body": "Susa, capital of Persia.",
    "shapes": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "labels": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "emphasis": [
      "susa"
    ],
    "ghosts": [],
    "pins": [
      "jerusalem",
      "damascus",
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [
      "jerusalem",
      "damascus",
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "quizPrompt": true
  },
  {
    "id": "waters-intro",
    "unit": "waters",
    "title": "Waters and rivers",
    "body": "Finally, we'll look at where the **major bodies of water and rivers** of the OT are located.",
    "shapes": [],
    "labels": [],
    "emphasis": [],
    "ghosts": [],
    "pins": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "quizPrompt": false
  },
  {
    "id": "w-med",
    "unit": "waters",
    "title": "Mediterranean Sea",
    "body": "The Great Sea of the biblical writers — the same barrier you met in the regions lesson.",
    "shapes": [
      "mediterranean-sea"
    ],
    "labels": [
      "mediterranean-sea"
    ],
    "emphasis": [
      "mediterranean-sea"
    ],
    "ghosts": [],
    "pins": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [],
    "quizPrompt": false,
    "biblical": "the Great Sea"
  },
  {
    "id": "w-nile",
    "unit": "waters",
    "title": "Nile River",
    "body": "The Nile, the river of Egypt.",
    "shapes": [
      "mediterranean-sea",
      "nile"
    ],
    "labels": [
      "mediterranean-sea",
      "nile"
    ],
    "emphasis": [
      "nile"
    ],
    "ghosts": [],
    "pins": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [],
    "quizPrompt": false
  },
  {
    "id": "w-red",
    "unit": "waters",
    "title": "Red Sea",
    "body": "Yam Suph, the Sea of Reeds, with the gulfs of Suez and Aqaba at its north end.",
    "shapes": [
      "mediterranean-sea",
      "nile",
      "red-sea"
    ],
    "labels": [
      "mediterranean-sea",
      "nile",
      "red-sea"
    ],
    "emphasis": [
      "red-sea"
    ],
    "ghosts": [],
    "pins": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [],
    "quizPrompt": false,
    "biblical": "Yam Suph (Sea of Reeds)"
  },
  {
    "id": "w-galilee",
    "unit": "waters",
    "title": "Sea of Galilee",
    "body": "The Sea of Chinnereth. It is small — use the zoom controls if you need a closer look.",
    "shapes": [
      "mediterranean-sea",
      "nile",
      "red-sea",
      "sea-of-galilee"
    ],
    "labels": [
      "mediterranean-sea",
      "nile",
      "red-sea",
      "sea-of-galilee"
    ],
    "emphasis": [
      "sea-of-galilee"
    ],
    "ghosts": [],
    "pins": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [],
    "quizPrompt": false,
    "biblical": "Sea of Chinnereth"
  },
  {
    "id": "w-jordan",
    "unit": "waters",
    "title": "Jordan River",
    "body": "The Jordan River runs from the Sea of Galilee to the Dead Sea.",
    "shapes": [
      "mediterranean-sea",
      "nile",
      "red-sea",
      "sea-of-galilee",
      "jordan"
    ],
    "labels": [
      "mediterranean-sea",
      "nile",
      "red-sea",
      "sea-of-galilee",
      "jordan"
    ],
    "emphasis": [
      "jordan"
    ],
    "ghosts": [],
    "pins": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [],
    "quizPrompt": false
  },
  {
    "id": "w-dead",
    "unit": "waters",
    "title": "Dead Sea",
    "body": "The Salt Sea. The Jordan ends here.",
    "shapes": [
      "mediterranean-sea",
      "nile",
      "red-sea",
      "sea-of-galilee",
      "jordan",
      "dead-sea"
    ],
    "labels": [
      "mediterranean-sea",
      "nile",
      "red-sea",
      "sea-of-galilee",
      "jordan",
      "dead-sea"
    ],
    "emphasis": [
      "dead-sea"
    ],
    "ghosts": [],
    "pins": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [],
    "quizPrompt": false,
    "biblical": "Salt Sea"
  },
  {
    "id": "w-euphrates",
    "unit": "waters",
    "title": "Euphrates River",
    "body": "The Euphrates is the western of the two great rivers that water the Fertile Crescent. Babylon's ancient site is on its old course.",
    "shapes": [
      "mediterranean-sea",
      "nile",
      "red-sea",
      "sea-of-galilee",
      "jordan",
      "dead-sea",
      "euphrates"
    ],
    "labels": [
      "mediterranean-sea",
      "nile",
      "red-sea",
      "sea-of-galilee",
      "jordan",
      "dead-sea",
      "euphrates"
    ],
    "emphasis": [
      "euphrates"
    ],
    "ghosts": [],
    "pins": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "quizPrompt": false
  },
  {
    "id": "w-tigris",
    "unit": "waters",
    "title": "Tigris River",
    "body": "The Tigris is the eastern river. It flows past Nineveh, then south to meet the Euphrates on the way to the gulf. These two rivers are the highways of Assyria and Babylon.",
    "shapes": [
      "mediterranean-sea",
      "nile",
      "red-sea",
      "sea-of-galilee",
      "jordan",
      "dead-sea",
      "euphrates",
      "tigris"
    ],
    "labels": [
      "mediterranean-sea",
      "nile",
      "red-sea",
      "sea-of-galilee",
      "jordan",
      "dead-sea",
      "euphrates",
      "tigris"
    ],
    "emphasis": [
      "tigris"
    ],
    "ghosts": [],
    "pins": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "quizPrompt": false
  },
  {
    "id": "w-gulf",
    "unit": "waters",
    "title": "Persian Gulf",
    "body": "The Persian Gulf receives the Tigris and the Euphrates.",
    "shapes": [
      "mediterranean-sea",
      "nile",
      "red-sea",
      "sea-of-galilee",
      "jordan",
      "dead-sea",
      "euphrates",
      "tigris",
      "persian-gulf"
    ],
    "labels": [
      "mediterranean-sea",
      "nile",
      "red-sea",
      "sea-of-galilee",
      "jordan",
      "dead-sea",
      "euphrates",
      "tigris",
      "persian-gulf"
    ],
    "emphasis": [
      "persian-gulf"
    ],
    "ghosts": [],
    "pins": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [],
    "quizPrompt": true
  },
  {
    "id": "end",
    "unit": "end",
    "title": "Nice work! You finished …",
    "body": "Part 1: The Fertile Crescent, Major nations, and Cities.\n\nYou can now name the four regions and say why the sea, the desert, and the mountains funnel travel through the crescent. You can place Egypt, Israel, Syria (Aram), Assyria, Babylon, and Persia — and you know they did not all peak at once (730, 722, and 586 BC). You can find Jerusalem, Damascus, Nineveh, Babylon, and Susa. And you can trace the seas and the four rivers, including the biblical names: the Great Sea, the Sea of Chinnereth, the Salt Sea, and Yam Suph.",
    "shapes": [
      "mediterranean-region",
      "arabian-desert",
      "mountains",
      "fertile-crescent",
      "euphrates",
      "tigris",
      "nile",
      "jordan",
      "sea-of-galilee",
      "dead-sea"
    ],
    "labels": [
      "fertile-crescent",
      "euphrates",
      "tigris"
    ],
    "emphasis": [],
    "ghosts": [],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": false,
    "end": true
  }
];

export const credits = [
  "Base map: NASA Blue Marble, SRTM / AWS Terrain, HydroSHEDS, Natural Earth.",
  "Modern borders on the Then & Now overlay: Natural Earth.",
  "Region and nation outlines follow the teaching shapes from the Old Testament Literature lesson, converted to latitude and longitude.",
  "Prepared for Old Testament Literature, Cedarville University."
];
