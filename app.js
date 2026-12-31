/* ==========================================================================
   Rádio Cyndi Lauper 24H — Transmissão Sincronizada Ao Vivo
   Canal oficial: https://www.youtube.com/channel/UC8vzbjthwDMK8dAHEte6eMQ
   Todos os IDs validados via YouTube oEmbed + capas 600x600 iTunes Search API
   ========================================================================== */

const PLAYLIST = [
  {
    "youtubeId": "PIb6AZdTr-A",
    "title": "Girls Just Want to Have Fun",
    "artist": "Cyndi Lauper",
    "album": "She's So Unusual",
    "year": 1983,
    "genre": "Pop",
    "duration": 267,
    "trackNumber": 2,
    "trackCount": 10,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/8a/8c/13/8a8c13e0-06af-1710-7b7d-ebec65fb8361/074643893022.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "VdQY7BusJNU",
    "title": "Time After Time",
    "artist": "Cyndi Lauper",
    "album": "She's So Unusual",
    "year": 1983,
    "genre": "Pop",
    "duration": 297,
    "trackNumber": 4,
    "trackCount": 10,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/8a/8c/13/8a8c13e0-06af-1710-7b7d-ebec65fb8361/074643893022.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "VGF95YnQQHk",
    "title": "True Colors",
    "artist": "Cyndi Lauper",
    "album": "True Colors",
    "year": 1986,
    "genre": "Pop",
    "duration": 229,
    "trackNumber": 4,
    "trackCount": 10,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/71/17/43/7117438f-1691-db1b-0127-1af49dd59851/mzi.qnpikgfg.jpg/600x600bb.jpg",
    "isMusicVideo": false
  },
  {
    "youtubeId": "LPn0KFlbqX8",
    "title": "True Colors",
    "artist": "Cyndi Lauper",
    "album": "True Colors",
    "year": 1986,
    "genre": "Pop",
    "duration": 247,
    "trackNumber": 4,
    "trackCount": 10,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/71/17/43/7117438f-1691-db1b-0127-1af49dd59851/mzi.qnpikgfg.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "ZONKoKIQ9RY",
    "title": "All Through the Night",
    "artist": "Cyndi Lauper",
    "album": "She's So Unusual",
    "year": 1983,
    "genre": "Pop",
    "duration": 276,
    "trackNumber": 6,
    "trackCount": 10,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/8a/8c/13/8a8c13e0-06af-1710-7b7d-ebec65fb8361/074643893022.jpg/600x600bb.jpg",
    "isMusicVideo": false
  },
  {
    "youtubeId": "KFq4E9XTueY",
    "title": "She Bop",
    "artist": "Cyndi Lauper",
    "album": "She's So Unusual",
    "year": 1983,
    "genre": "Pop",
    "duration": 278,
    "trackNumber": 5,
    "trackCount": 10,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/8a/8c/13/8a8c13e0-06af-1710-7b7d-ebec65fb8361/074643893022.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "EWhfH8-ipQo",
    "title": "All Through the Night",
    "artist": "Cyndi Lauper",
    "album": "She's So Unusual",
    "year": 1983,
    "genre": "Pop",
    "duration": 265,
    "trackNumber": 6,
    "trackCount": 10,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/8a/8c/13/8a8c13e0-06af-1710-7b7d-ebec65fb8361/074643893022.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "2xZX8gjCfXs",
    "title": "I'll Kiss You",
    "artist": "Cyndi Lauper",
    "album": "She's So Unusual",
    "year": 1983,
    "genre": "Pop",
    "duration": 255,
    "trackNumber": 8,
    "trackCount": 10,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/8a/8c/13/8a8c13e0-06af-1710-7b7d-ebec65fb8361/074643893022.jpg/600x600bb.jpg",
    "isMusicVideo": false
  },
  {
    "youtubeId": "2y1TZXc5DiY",
    "title": "I Drove All Night",
    "artist": "Cyndi Lauper",
    "album": "A Night to Remember",
    "year": 1989,
    "genre": "Pop",
    "duration": 278,
    "trackNumber": 2,
    "trackCount": 12,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/16/19/17/161917e6-7f3c-fcfa-54de-30d17ef2d5e7/mzi.tfbdeyxx.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "z1_feObZRu0",
    "title": "Witness",
    "artist": "Cyndi Lauper",
    "album": "She's So Unusual",
    "year": 1983,
    "genre": "Pop",
    "duration": 222,
    "trackNumber": 7,
    "trackCount": 10,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/8a/8c/13/8a8c13e0-06af-1710-7b7d-ebec65fb8361/074643893022.jpg/600x600bb.jpg",
    "isMusicVideo": false
  },
  {
    "youtubeId": "yAezt_J-FVA",
    "title": "Change of Heart",
    "artist": "Cyndi Lauper",
    "album": "True Colors",
    "year": 1986,
    "genre": "Pop",
    "duration": 265,
    "trackNumber": 1,
    "trackCount": 10,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/71/17/43/7117438f-1691-db1b-0127-1af49dd59851/mzi.qnpikgfg.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "LxLhytQ67fs",
    "title": "The Goonies 'R' Good Enough",
    "artist": "Cyndi Lauper",
    "album": "The Goonies (Original Soundtrack)",
    "year": 1985,
    "genre": "Soundtrack",
    "duration": 440,
    "trackNumber": 1,
    "trackCount": 12,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music/a7/b9/3f/mzi.onqtzxrs.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "C62wbSxVrr8",
    "title": "Yeah Yeah",
    "artist": "Cyndi Lauper",
    "album": "She's So Unusual",
    "year": 1983,
    "genre": "Pop",
    "duration": 198,
    "trackNumber": 10,
    "trackCount": 10,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/8a/8c/13/8a8c13e0-06af-1710-7b7d-ebec65fb8361/074643893022.jpg/600x600bb.jpg",
    "isMusicVideo": false
  },
  {
    "youtubeId": "BdXklYUJCxI",
    "title": "What's Going On",
    "artist": "Cyndi Lauper",
    "album": "True Colors",
    "year": 1986,
    "genre": "Pop",
    "duration": 265,
    "trackNumber": 6,
    "trackCount": 10,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/71/17/43/7117438f-1691-db1b-0127-1af49dd59851/mzi.qnpikgfg.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "oOPHcEePEC8",
    "title": "Maybe He'll Know",
    "artist": "Cyndi Lauper",
    "album": "True Colors",
    "year": 1986,
    "genre": "Pop",
    "duration": 269,
    "trackNumber": 2,
    "trackCount": 10,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/71/17/43/7117438f-1691-db1b-0127-1af49dd59851/mzi.qnpikgfg.jpg/600x600bb.jpg",
    "isMusicVideo": false
  },
  {
    "youtubeId": "rbLdomO4iZg",
    "title": "Boy Blue",
    "artist": "Cyndi Lauper",
    "album": "True Colors",
    "year": 1986,
    "genre": "Pop",
    "duration": 349,
    "trackNumber": 3,
    "trackCount": 10,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/71/17/43/7117438f-1691-db1b-0127-1af49dd59851/mzi.qnpikgfg.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "6ZrSV99EKWU",
    "title": "A Night to Remember",
    "artist": "Cyndi Lauper",
    "album": "A Night to Remember",
    "year": 1989,
    "genre": "Pop",
    "duration": 222,
    "trackNumber": 7,
    "trackCount": 12,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/16/19/17/161917e6-7f3c-fcfa-54de-30d17ef2d5e7/mzi.tfbdeyxx.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "y4x_PQKhm-Y",
    "title": "Calm Inside the Storm",
    "artist": "Cyndi Lauper",
    "album": "True Colors",
    "year": 1986,
    "genre": "Pop",
    "duration": 237,
    "trackNumber": 5,
    "trackCount": 10,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/71/17/43/7117438f-1691-db1b-0127-1af49dd59851/mzi.qnpikgfg.jpg/600x600bb.jpg",
    "isMusicVideo": false
  },
  {
    "youtubeId": "OY5oh9h3YTw",
    "title": "My First Night Without You",
    "artist": "Cyndi Lauper",
    "album": "A Night to Remember",
    "year": 1989,
    "genre": "Pop",
    "duration": 181,
    "trackNumber": 4,
    "trackCount": 12,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/16/19/17/161917e6-7f3c-fcfa-54de-30d17ef2d5e7/mzi.tfbdeyxx.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "By8TagPPuj8",
    "title": "911",
    "artist": "Cyndi Lauper",
    "album": "True Colors",
    "year": 1986,
    "genre": "Pop",
    "duration": 198,
    "trackNumber": 9,
    "trackCount": 10,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/71/17/43/7117438f-1691-db1b-0127-1af49dd59851/mzi.qnpikgfg.jpg/600x600bb.jpg",
    "isMusicVideo": false
  },
  {
    "youtubeId": "qtdkugGBO3o",
    "title": "Heading West",
    "artist": "Cyndi Lauper",
    "album": "A Night to Remember",
    "year": 1989,
    "genre": "Pop",
    "duration": 234,
    "trackNumber": 6,
    "trackCount": 12,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/16/19/17/161917e6-7f3c-fcfa-54de-30d17ef2d5e7/mzi.tfbdeyxx.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "qwc85qWFoqU",
    "title": "The World Is Stone",
    "artist": "Cyndi Lauper",
    "album": "Let The Canary Sing",
    "year": 1992,
    "genre": "Pop",
    "duration": 262,
    "trackNumber": 15,
    "trackCount": 22,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/65/3a/cb/653acb54-1ddf-680b-a16d-d966001e7a0c/196871243001.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "8eVd5m8ObV4",
    "title": "One Track Mind",
    "artist": "Cyndi Lauper",
    "album": "True Colors",
    "year": 1986,
    "genre": "Pop",
    "duration": 225,
    "trackNumber": 10,
    "trackCount": 10,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/71/17/43/7117438f-1691-db1b-0127-1af49dd59851/mzi.qnpikgfg.jpg/600x600bb.jpg",
    "isMusicVideo": false
  },
  {
    "youtubeId": "8uCkK0Eoudw",
    "title": "Who Let In the Rain",
    "artist": "Cyndi Lauper",
    "album": "Hat Full Of Stars",
    "year": 1993,
    "genre": "Alternative",
    "duration": 274,
    "trackNumber": 3,
    "trackCount": 12,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music/d7/d5/be/mzi.xphkboeh.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "m7lyS7M93YA",
    "title": "I Don't Want to Be Your Friend",
    "artist": "Cyndi Lauper",
    "album": "A Night to Remember",
    "year": 1989,
    "genre": "Pop",
    "duration": 264,
    "trackNumber": 11,
    "trackCount": 12,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/16/19/17/161917e6-7f3c-fcfa-54de-30d17ef2d5e7/mzi.tfbdeyxx.jpg/600x600bb.jpg",
    "isMusicVideo": false
  },
  {
    "youtubeId": "KxwDnypJw3Y",
    "title": "Sally's Pigeons",
    "artist": "Cyndi Lauper",
    "album": "Hat Full Of Stars",
    "year": 1993,
    "genre": "Alternative",
    "duration": 225,
    "trackNumber": 6,
    "trackCount": 12,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music/d7/d5/be/mzi.xphkboeh.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "pOx2U3M7eWg",
    "title": "That's What I Think",
    "artist": "Cyndi Lauper",
    "album": "Hat Full Of Stars",
    "year": 1993,
    "genre": "Alternative",
    "duration": 281,
    "trackNumber": 1,
    "trackCount": 12,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music/d7/d5/be/mzi.xphkboeh.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "FLZCD4RyVPw",
    "title": "Primitive",
    "artist": "Cyndi Lauper",
    "album": "A Night to Remember",
    "year": 1989,
    "genre": "Pop",
    "duration": 230,
    "trackNumber": 3,
    "trackCount": 12,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/16/19/17/161917e6-7f3c-fcfa-54de-30d17ef2d5e7/mzi.tfbdeyxx.jpg/600x600bb.jpg",
    "isMusicVideo": false
  },
  {
    "youtubeId": "CaqeAABlH3Q",
    "title": "Hey Now (Girls Just Want to Have Fun)",
    "artist": "Cyndi Lauper",
    "album": "She's So Unusual",
    "year": 1983,
    "genre": "Pop",
    "duration": 236,
    "trackNumber": 2,
    "trackCount": 10,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/8a/8c/13/8a8c13e0-06af-1710-7b7d-ebec65fb8361/074643893022.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "B_cp9_yiIwA",
    "title": "Like a Cat",
    "artist": "Cyndi Lauper",
    "album": "A Night to Remember",
    "year": 1989,
    "genre": "Pop",
    "duration": 205,
    "trackNumber": 5,
    "trackCount": 12,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/16/19/17/161917e6-7f3c-fcfa-54de-30d17ef2d5e7/mzi.tfbdeyxx.jpg/600x600bb.jpg",
    "isMusicVideo": false
  },
  {
    "youtubeId": "hIL5RiCfxko",
    "title": "Sisters of Avalon",
    "artist": "Cyndi Lauper",
    "album": "Sisters of Avalon",
    "year": 1996,
    "genre": "Pop",
    "duration": 228,
    "trackNumber": 1,
    "trackCount": 13,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/8f/8f/cb/8f8fcb4c-7f37-3a01-ff3b-6ab2fea97690/mzi.cqrqpbjx.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "iDe2TKH5PGQ",
    "title": "You Don't Know",
    "artist": "Cyndi Lauper",
    "album": "Sisters of Avalon",
    "year": 1996,
    "genre": "Pop",
    "duration": 248,
    "trackNumber": 4,
    "trackCount": 13,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/8f/8f/cb/8f8fcb4c-7f37-3a01-ff3b-6ab2fea97690/mzi.cqrqpbjx.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "ljrgF55gTWc",
    "title": "Unconditional Love",
    "artist": "Cyndi Lauper",
    "album": "A Night to Remember",
    "year": 1989,
    "genre": "Pop",
    "duration": 238,
    "trackNumber": 8,
    "trackCount": 12,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/16/19/17/161917e6-7f3c-fcfa-54de-30d17ef2d5e7/mzi.tfbdeyxx.jpg/600x600bb.jpg",
    "isMusicVideo": false
  },
  {
    "youtubeId": "ybx6x8EiP4o",
    "title": "Ballad of Cleo & Joe",
    "artist": "Cyndi Lauper",
    "album": "Sisters of Avalon",
    "year": 1996,
    "genre": "Pop",
    "duration": 234,
    "trackNumber": 2,
    "trackCount": 13,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/8f/8f/cb/8f8fcb4c-7f37-3a01-ff3b-6ab2fea97690/mzi.cqrqpbjx.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "aFiTtg_4yXA",
    "title": "Hat Full of Stars",
    "artist": "Cyndi Lauper",
    "album": "Hat Full Of Stars",
    "year": 1993,
    "genre": "Alternative",
    "duration": 270,
    "trackNumber": 12,
    "trackCount": 12,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music/d7/d5/be/mzi.xphkboeh.jpg/600x600bb.jpg",
    "isMusicVideo": false
  },
  {
    "youtubeId": "rbx7ss4F7JE",
    "title": "I'm Gonna Be Strong",
    "artist": "Cyndi Lauper",
    "album": "Twelve Deadly Cyns",
    "year": 1994,
    "genre": "Pop",
    "duration": 226,
    "trackNumber": 1,
    "trackCount": 14,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music/02/a7/e4/mzi.jvgpgugi.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "hP9b4zlO2cU",
    "title": "Hole in My Heart (All the Way to China)",
    "artist": "Cyndi Lauper",
    "album": "Vibes (Single)",
    "year": 1988,
    "genre": "Pop",
    "duration": 352,
    "trackNumber": 1,
    "trackCount": 1,
    "cover": "https://i.ytimg.com/vi/hP9b4zlO2cU/hqdefault.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "l3RKKPmguqU",
    "title": "Fearless",
    "artist": "Cyndi Lauper",
    "album": "The Body Acoustic",
    "year": 2005,
    "genre": "Pop",
    "duration": 221,
    "trackNumber": 11,
    "trackCount": 12,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/78/1a/1a/781a1ad3-d4ba-cb39-289a-54fc2407ef93/mzi.ulhrvvtr.jpg/600x600bb.jpg",
    "isMusicVideo": false
  },
  {
    "youtubeId": "O5UCUusl9jo",
    "title": "Into the Nightlife",
    "artist": "Cyndi Lauper",
    "album": "Bring Ya to the Brink",
    "year": 2008,
    "genre": "Pop",
    "duration": 241,
    "trackNumber": 2,
    "trackCount": 12,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Features/83/9b/3f/dj.tbsvpkgx.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "zXRCY8dWvxw",
    "title": "High and Mighty",
    "artist": "Cyndi Lauper",
    "album": "Bring Ya to the Brink",
    "year": 2008,
    "genre": "Pop",
    "duration": 286,
    "trackNumber": 1,
    "trackCount": 12,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Features/83/9b/3f/dj.tbsvpkgx.jpg/600x600bb.jpg",
    "isMusicVideo": false
  },
  {
    "youtubeId": "ZhRTUbv5J_Q",
    "title": "At Last",
    "artist": "Cyndi Lauper",
    "album": "At Last",
    "year": 2003,
    "genre": "Pop",
    "duration": 160,
    "trackNumber": 1,
    "trackCount": 13,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Features114/v4/87/2b/37/872b3765-6839-2233-099d-d72867bd759c/dj.qetdrute.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "QetLDJRDVq0",
    "title": "Funnel of Love",
    "artist": "Cyndi Lauper",
    "album": "Detour",
    "year": 2016,
    "genre": "Country",
    "duration": 197,
    "trackNumber": 1,
    "trackCount": 12,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music49/v4/cb/6d/7c/cb6d7c16-5fdd-4fff-74a3-11d7716cc19f/dj.vncftvdp.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "Itgkmj8BvSk",
    "title": "Searching",
    "artist": "Cyndi Lauper",
    "album": "Sisters of Avalon",
    "year": 1996,
    "genre": "Pop",
    "duration": 278,
    "trackNumber": 8,
    "trackCount": 13,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/8f/8f/cb/8f8fcb4c-7f37-3a01-ff3b-6ab2fea97690/mzi.cqrqpbjx.jpg/600x600bb.jpg",
    "isMusicVideo": false
  },
  {
    "youtubeId": "mQeQAJzTxfM",
    "title": "Set Your Heart",
    "artist": "Cyndi Lauper",
    "album": "Bring Ya to the Brink",
    "year": 2008,
    "genre": "Pop",
    "duration": 205,
    "trackNumber": 10,
    "trackCount": 12,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Features/83/9b/3f/dj.tbsvpkgx.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "uIbuG90Y0LE",
    "title": "Come on Home",
    "artist": "Cyndi Lauper",
    "album": "Twelve Deadly Cyns",
    "year": 1994,
    "genre": "Pop",
    "duration": 275,
    "trackNumber": 14,
    "trackCount": 14,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music/02/a7/e4/mzi.jvgpgugi.jpg/600x600bb.jpg",
    "isMusicVideo": false
  },
  {
    "youtubeId": "d5aU3Gqs6Hk",
    "title": "Heart & Soul",
    "artist": "Cyndi Lauper",
    "album": "Cyndi Lauper Official",
    "year": 2010,
    "genre": "Pop",
    "duration": 284,
    "trackNumber": 1,
    "trackCount": 1,
    "cover": "https://i.ytimg.com/vi/d5aU3Gqs6Hk/hqdefault.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "yPSFERlqPfo",
    "title": "Money Changes Everything (Live)",
    "artist": "Cyndi Lauper",
    "album": "She's So Unusual",
    "year": 1983,
    "genre": "Pop",
    "duration": 274,
    "trackNumber": 1,
    "trackCount": 10,
    "cover": "https://i.ytimg.com/vi/yPSFERlqPfo/hqdefault.jpg",
    "isMusicVideo": true,
    "isLive": true
  },
  {
    "youtubeId": "HC974aTNUeg",
    "title": "Same Ol' Story",
    "artist": "Cyndi Lauper",
    "album": "Bring Ya to the Brink",
    "year": 2008,
    "genre": "Pop",
    "duration": 357,
    "trackNumber": 6,
    "trackCount": 12,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music/0a/82/aa/mzi.ddyyopnc.jpg/600x600bb.jpg",
    "isMusicVideo": false
  },
  {
    "youtubeId": "8I_Z3TcxQ24",
    "title": "When You Were Mine (Live)",
    "artist": "Cyndi Lauper",
    "album": "She's So Unusual",
    "year": 1983,
    "genre": "Pop",
    "duration": 334,
    "trackNumber": 3,
    "trackCount": 10,
    "cover": "https://i.ytimg.com/vi/8I_Z3TcxQ24/hqdefault.jpg",
    "isMusicVideo": true,
    "isLive": true
  },
  {
    "youtubeId": "Z5nBnIVqYSI",
    "title": "Walkin' After Midnight",
    "artist": "Cyndi Lauper",
    "album": "Detour",
    "year": 2016,
    "genre": "Country",
    "duration": 137,
    "trackNumber": 4,
    "trackCount": 12,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music49/v4/cb/6d/7c/cb6d7c16-5fdd-4fff-74a3-11d7716cc19f/dj.vncftvdp.jpg/600x600bb.jpg",
    "isMusicVideo": false
  },
  {
    "youtubeId": "KeH7byAGoFI",
    "title": "Iko Iko (Live in Paris)",
    "artist": "Cyndi Lauper",
    "album": "True Colors",
    "year": 1986,
    "genre": "Pop",
    "duration": 233,
    "trackNumber": 7,
    "trackCount": 10,
    "cover": "https://i.ytimg.com/vi/KeH7byAGoFI/hqdefault.jpg",
    "isMusicVideo": true,
    "isLive": true
  },
  {
    "youtubeId": "WKayiRVyKbw",
    "title": "Shattered Dreams (Live in Memphis)",
    "artist": "Cyndi Lauper",
    "album": "Memphis Blues",
    "year": 2010,
    "genre": "Pop",
    "duration": 241,
    "trackNumber": 2,
    "trackCount": 11,
    "cover": "https://i.ytimg.com/vi/WKayiRVyKbw/hqdefault.jpg",
    "isMusicVideo": true,
    "isLive": true
  },
  {
    "youtubeId": "_ELrvEkXSuk",
    "title": "Heartaches by the Number",
    "artist": "Cyndi Lauper",
    "album": "Detour",
    "year": 2016,
    "genre": "Country",
    "duration": 191,
    "trackNumber": 5,
    "trackCount": 12,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music49/v4/cb/6d/7c/cb6d7c16-5fdd-4fff-74a3-11d7716cc19f/dj.vncftvdp.jpg/600x600bb.jpg",
    "isMusicVideo": false
  },
  {
    "youtubeId": "A5pyJy9zAfs",
    "title": "Just Your Fool (Live in Memphis)",
    "artist": "Cyndi Lauper",
    "album": "Memphis Blues",
    "year": 2010,
    "genre": "Pop",
    "duration": 201,
    "trackNumber": 1,
    "trackCount": 11,
    "cover": "https://i.ytimg.com/vi/A5pyJy9zAfs/hqdefault.jpg",
    "isMusicVideo": true,
    "isLive": true
  },
  {
    "youtubeId": "AlIEXppriM8",
    "title": "The River Cried",
    "artist": "Cyndi Lauper",
    "album": "True Colors (40th Anniversary)",
    "year": 2026,
    "genre": "Rock",
    "duration": 252,
    "trackNumber": 11,
    "trackCount": 12,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e1/91/83/e1918381-270f-dde1-bd1c-da3ef9946dc5/196874698914.jpg/600x600bb.jpg",
    "isMusicVideo": false
  },
  {
    "youtubeId": "Wsp0UL_A42k",
    "title": "Hope (Live)",
    "artist": "Cyndi Lauper",
    "album": "Hope (Single)",
    "year": 2020,
    "genre": "Pop",
    "duration": 193,
    "trackNumber": 3,
    "trackCount": 3,
    "cover": "https://i.ytimg.com/vi/Wsp0UL_A42k/hqdefault.jpg",
    "isMusicVideo": true,
    "isLive": true
  },
  {
    "youtubeId": "KTtR4juD-vo",
    "title": "Let's Call the Whole Thing Off (feat. Willie Nelson)",
    "artist": "Cyndi Lauper",
    "album": "Summertime: Willie Nelson Sings Gershwin",
    "year": 2016,
    "genre": "Jazz",
    "duration": 213,
    "trackNumber": 4,
    "trackCount": 10,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/fa/c9/71/fac97190-8a92-6918-438f-d2369c49d686/886445631883.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "4MDJC6KRCSU",
    "title": "Heading for the Moon",
    "artist": "Cyndi Lauper",
    "album": "True Colors (35th Anniversary)",
    "year": 1986,
    "genre": "Pop",
    "duration": 199,
    "trackNumber": 11,
    "trackCount": 12,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/88/8f/7e/888f7ef3-0eb3-7c7e-6c0b-80e3f7ba3a60/886449605590.jpg/600x600bb.jpg",
    "isMusicVideo": false
  },
  {
    "youtubeId": "p8aAplQzTrk",
    "title": "Hard Candy Christmas (feat. Alison Krauss)",
    "artist": "Cyndi Lauper",
    "album": "Detour",
    "year": 2015,
    "genre": "Holiday",
    "duration": 235,
    "trackNumber": 12,
    "trackCount": 12,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music49/v4/cb/6d/7c/cb6d7c16-5fdd-4fff-74a3-11d7716cc19f/dj.vncftvdp.jpg/600x600bb.jpg",
    "isMusicVideo": false
  },
  {
    "youtubeId": "iS61LkCObFc",
    "title": "Girls Just Want to Have Fun (Live in Paris)",
    "artist": "Cyndi Lauper",
    "album": "Live at Le Zénith, Paris (1987)",
    "year": 1987,
    "genre": "Pop",
    "duration": 429,
    "trackNumber": 16,
    "trackCount": 17,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Video221/v4/f8/db/b4/f8dbb4b3-899d-a64a-26f5-d9408fb3a2d0/CyndiLauper_CyndiLauperInParis_G010005109251F_2000x3000_RGB_Poster.jpg/1200x675.jpg",
    "isMusicVideo": true,
    "isLive": true
  },
  {
    "youtubeId": "aNL1d6hFmH4",
    "title": "She Bop (Live in Paris)",
    "artist": "Cyndi Lauper",
    "album": "Live at Le Zénith, Paris (1987)",
    "year": 1987,
    "genre": "Pop",
    "duration": 302,
    "trackNumber": 7,
    "trackCount": 17,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Video221/v4/f8/db/b4/f8dbb4b3-899d-a64a-26f5-d9408fb3a2d0/CyndiLauper_CyndiLauperInParis_G010005109251F_2000x3000_RGB_Poster.jpg/1200x675.jpg",
    "isMusicVideo": true,
    "isLive": true
  },
  {
    "youtubeId": "HXaJ1sAnLs8",
    "title": "The Goonies 'R' Good Enough (Live in Paris)",
    "artist": "Cyndi Lauper",
    "album": "Live at Le Zénith, Paris (1987)",
    "year": 1987,
    "genre": "Pop",
    "duration": 215,
    "trackNumber": 2,
    "trackCount": 17,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Video221/v4/f8/db/b4/f8dbb4b3-899d-a64a-26f5-d9408fb3a2d0/CyndiLauper_CyndiLauperInParis_G010005109251F_2000x3000_RGB_Poster.jpg/1200x675.jpg",
    "isMusicVideo": true,
    "isLive": true
  },
  {
    "youtubeId": "wdqDfzUUyTE",
    "title": "Time After Time (Live in Paris)",
    "artist": "Cyndi Lauper",
    "album": "Live at Le Zénith, Paris (1987)",
    "year": 1987,
    "genre": "Pop",
    "duration": 265,
    "trackNumber": 13,
    "trackCount": 17,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Video221/v4/f8/db/b4/f8dbb4b3-899d-a64a-26f5-d9408fb3a2d0/CyndiLauper_CyndiLauperInParis_G010005109251F_2000x3000_RGB_Poster.jpg/1200x675.jpg",
    "isMusicVideo": true,
    "isLive": true
  },
  {
    "youtubeId": "3MARhec-E4g",
    "title": "True Colors (Live in Paris)",
    "artist": "Cyndi Lauper",
    "album": "Live at Le Zénith, Paris (1987)",
    "year": 1987,
    "genre": "Pop",
    "duration": 246,
    "trackNumber": 11,
    "trackCount": 17,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Video221/v4/f8/db/b4/f8dbb4b3-899d-a64a-26f5-d9408fb3a2d0/CyndiLauper_CyndiLauperInParis_G010005109251F_2000x3000_RGB_Poster.jpg/1200x675.jpg",
    "isMusicVideo": true,
    "isLive": true
  },
  {
    "youtubeId": "rCIkYzMKeN4",
    "title": "911 (Live in Paris)",
    "artist": "Cyndi Lauper",
    "album": "Live at Le Zénith, Paris (1987)",
    "year": 1987,
    "genre": "Pop",
    "duration": 174,
    "trackNumber": 9,
    "trackCount": 17,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Video221/v4/f8/db/b4/f8dbb4b3-899d-a64a-26f5-d9408fb3a2d0/CyndiLauper_CyndiLauperInParis_G010005109251F_2000x3000_RGB_Poster.jpg/1200x675.jpg",
    "isMusicVideo": true,
    "isLive": true
  },
  {
    "youtubeId": "U8NXe-SgnEk",
    "title": "What's Going On (Live in Paris)",
    "artist": "Cyndi Lauper",
    "album": "Live at Le Zénith, Paris (1987)",
    "year": 1987,
    "genre": "Pop",
    "duration": 296,
    "trackNumber": 5,
    "trackCount": 17,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Video221/v4/f8/db/b4/f8dbb4b3-899d-a64a-26f5-d9408fb3a2d0/CyndiLauper_CyndiLauperInParis_G010005109251F_2000x3000_RGB_Poster.jpg/1200x675.jpg",
    "isMusicVideo": true,
    "isLive": true
  },
  {
    "youtubeId": "bxVIdzbuaxE",
    "title": "Maybe He'll Know (Live in Paris)",
    "artist": "Cyndi Lauper",
    "album": "Live at Le Zénith, Paris (1987)",
    "year": 1987,
    "genre": "Pop",
    "duration": 299,
    "trackNumber": 12,
    "trackCount": 17,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Video221/v4/f8/db/b4/f8dbb4b3-899d-a64a-26f5-d9408fb3a2d0/CyndiLauper_CyndiLauperInParis_G010005109251F_2000x3000_RGB_Poster.jpg/1200x675.jpg",
    "isMusicVideo": true,
    "isLive": true
  },
  {
    "youtubeId": "TRsPIQrFV-E",
    "title": "Romance in the Dark",
    "artist": "Cyndi Lauper",
    "album": "Memphis Blues",
    "year": 2010,
    "genre": "Blues",
    "duration": 344,
    "trackNumber": 4,
    "trackCount": 13,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/a4/1f/84/a41f84f7-b95e-d2fd-4554-479f217c30ae/5400863138325_cover.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "bpNF2GB_ctc",
    "title": "How Blue Can You Get?",
    "artist": "Cyndi Lauper",
    "album": "Memphis Blues",
    "year": 2010,
    "genre": "Blues",
    "duration": 323,
    "trackNumber": 5,
    "trackCount": 13,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/a4/1f/84/a41f84f7-b95e-d2fd-4554-479f217c30ae/5400863138325_cover.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "4zSXDiyoHAc",
    "title": "Rollin' and Tumblin'",
    "artist": "Cyndi Lauper",
    "album": "Memphis Blues",
    "year": 2010,
    "genre": "Blues",
    "duration": 209,
    "trackNumber": 8,
    "trackCount": 13,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/a4/1f/84/a41f84f7-b95e-d2fd-4554-479f217c30ae/5400863138325_cover.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "_7W165gehEI",
    "title": "Mother Earth",
    "artist": "Cyndi Lauper",
    "album": "Memphis Blues",
    "year": 2010,
    "genre": "Blues",
    "duration": 319,
    "trackNumber": 10,
    "trackCount": 13,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/a4/1f/84/a41f84f7-b95e-d2fd-4554-479f217c30ae/5400863138325_cover.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "8XI_wISPjlc",
    "title": "Down So Low",
    "artist": "Cyndi Lauper",
    "album": "Memphis Blues",
    "year": 2010,
    "genre": "Blues",
    "duration": 235,
    "trackNumber": 9,
    "trackCount": 13,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/a4/1f/84/a41f84f7-b95e-d2fd-4554-479f217c30ae/5400863138325_cover.jpg/600x600bb.jpg",
    "isMusicVideo": true
  },
  {
    "youtubeId": "QD6ZRJOvxXw",
    "title": "One Track Mind (Live at Le Zénith, Paris)",
    "artist": "Cyndi Lauper",
    "album": "Live at Le Zénith, Paris (1987)",
    "year": 1987,
    "genre": "Pop",
    "duration": 234,
    "trackNumber": 10,
    "trackCount": 17,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Video221/v4/f8/db/b4/f8dbb4b3-899d-a64a-26f5-d9408fb3a2d0/CyndiLauper_CyndiLauperInParis_G010005109251F_2000x3000_RGB_Poster.jpg/1200x675.jpg",
    "isMusicVideo": true,
    "isLive": true
  },
  {
    "youtubeId": "VfKr9-k0cAE",
    "title": "Money Changes Everything (Live at Le Zénith, Paris)",
    "artist": "Cyndi Lauper",
    "album": "Live at Le Zénith, Paris (1987)",
    "year": 1987,
    "genre": "Pop",
    "duration": 355,
    "trackNumber": 14,
    "trackCount": 17,
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Video221/v4/f8/db/b4/f8dbb4b3-899d-a64a-26f5-d9408fb3a2d0/CyndiLauper_CyndiLauperInParis_G010005109251F_2000x3000_RGB_Poster.jpg/1200x675.jpg",
    "isMusicVideo": true,
    "isLive": true
  },
  {
    "youtubeId": "8mVbIdKmj3g",
    "title": "Time After Time (Live Performance)",
    "artist": "Cyndi Lauper",
    "album": "Live on The Tonight Show (1984)",
    "year": 1984,
    "genre": "Pop",
    "duration": 257,
    "trackNumber": 4,
    "trackCount": 10,
    "cover": "https://i.ytimg.com/vi/8mVbIdKmj3g/hqdefault.jpg",
    "isMusicVideo": true,
    "isLive": true
  },
  {
    "youtubeId": "q7j6CAgcEgE",
    "title": "I Drove All Night (Live Performance)",
    "artist": "Cyndi Lauper",
    "album": "Live on Austin City Limits",
    "year": 2022,
    "genre": "Pop",
    "duration": 246,
    "trackNumber": 2,
    "trackCount": 12,
    "cover": "https://i.ytimg.com/vi/q7j6CAgcEgE/hqdefault.jpg",
    "isMusicVideo": true,
    "isLive": true
  },
  {
    "youtubeId": "puSS2KsnQ-k",
    "title": "Live...At Last (concerto completo)",
    "artist": "Cyndi Lauper",
    "album": "Live...At Last",
    "year": 2004,
    "genre": "Ao vivo",
    "duration": 6300,
    "trackNumber": 1,
    "trackCount": 1,
    "cover": "https://i.ytimg.com/vi/puSS2KsnQ-k/hqdefault.jpg",
    "isMusicVideo": true,
    "isLive": true,
    "fullConcert": true
  },
  {
    "youtubeId": "-8GNLqU7Jt8",
    "title": "Live at Rock in Rio Lisboa 2026 (concerto completo)",
    "artist": "Cyndi Lauper",
    "album": "Rock in Rio Lisboa 2026",
    "year": 2026,
    "genre": "Ao vivo",
    "duration": 3728,
    "trackNumber": 1,
    "trackCount": 1,
    "cover": "https://i.ytimg.com/vi/-8GNLqU7Jt8/hqdefault.jpg",
    "isMusicVideo": true,
    "isLive": true,
    "fullConcert": true,
    "sourceChannel": "Sound Clips (canal de terceiros)"
  },
  {
    "youtubeId": "TY8yjFbkJy4",
    "title": "Front And Center 2015 (concerto completo)",
    "artist": "Cyndi Lauper",
    "album": "Front And Center 2015",
    "year": 2015,
    "genre": "Ao vivo",
    "duration": 3279,
    "trackNumber": 1,
    "trackCount": 1,
    "cover": "https://i.ytimg.com/vi/TY8yjFbkJy4/hqdefault.jpg",
    "isMusicVideo": true,
    "isLive": true,
    "fullConcert": true,
    "sourceChannel": "Alexandre Cabral (canal de terceiros)"
  },
  {
    "youtubeId": "pp4suZ4jNXg",
    "title": "Money Changes Everything (Live)",
    "artist": "Cyndi Lauper",
    "album": "Performance ao vivo",
    "year": 2014,
    "genre": "Ao vivo",
    "duration": 411,
    "trackNumber": 1,
    "trackCount": 1,
    "cover": "https://i.ytimg.com/vi/pp4suZ4jNXg/hqdefault.jpg",
    "isMusicVideo": true,
    "isLive": true,
    "sourceChannel": "CyndiLauperVEVO"
  }
];

// A ordem muda por ciclo e usa a mesma semente em todos os dispositivos.
const PLAYLIST_SOURCE = PLAYLIST.slice();
let activePlaylistCycle = null;

function shufflePlaylist(items, seed) {
  const shuffled = items.slice();
  let state = seed >>> 0;
  const nextRandom = () => {
    state += 0x6D2B79F5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const otherIndex = Math.floor(nextRandom() * (index + 1));
    [shuffled[index], shuffled[otherIndex]] = [shuffled[otherIndex], shuffled[index]];
  }

  return shuffled;
}

const EPOCH = new Date('2026-01-01T00:00:00Z').getTime();
const TOTAL_DURATION = PLAYLIST_SOURCE.reduce((sum, track) => sum + track.duration, 0);
const SHUFFLE_SEED = 0x20261229;
const AUTO_HIDE_DELAY_MS = 3000;
const STORAGE_VOLUME_KEY = 'cyndi_radio_volume';

// DOM References
const dom = {
  stage: document.getElementById('stage'),
  bootOverlay: document.getElementById('boot-overlay'),
  audioBg: document.getElementById('audio-bg'),
  audioCover: document.getElementById('audio-cover'),
  audioTitle: document.getElementById('audio-title'),
  audioMeta: document.getElementById('audio-meta'),
  audioTrackPos: document.getElementById('audio-track-pos'),
  audioNext: document.getElementById('audio-next'),
  miniCover: document.getElementById('mini-cover'),
  miniTitle: document.getElementById('mini-title'),
  miniAlbum: document.getElementById('mini-album'),
  miniTime: document.getElementById('mini-time'),
  progressFill: document.getElementById('progress-fill'),
  topHud: document.getElementById('top-hud'),
  bottomHud: document.getElementById('bottom-hud'),
  muteBtn: document.getElementById('mute-btn'),
  muteLabel: document.getElementById('mute-label'),
  iconVolOn: document.getElementById('icon-vol-on'),
  iconVolOff: document.getElementById('icon-vol-off'),
  volumeSlider: document.getElementById('volume-slider'),
  syncBtn: document.getElementById('sync-btn'),
  unmutePrompt: document.getElementById('unmute-prompt'),
  scheduleBtn: document.getElementById('schedule-btn'),
  scheduleDrawer: document.getElementById('schedule-drawer'),
  drawerBackdrop: document.getElementById('drawer-backdrop'),
  drawerClose: document.getElementById('drawer-close'),
  drawerNowPlaying: document.getElementById('drawer-now-playing'),
  drawerUpcoming: document.getElementById('drawer-upcoming'),
  drawerHistory: document.getElementById('drawer-history'),
  statusToast: document.getElementById('status-toast'),
};

// Station State
let player = null;
let playerReady = false;
let currentIndex = -1;
let currentTrack = null;
let currentTrackCycle = null;
let targetVolume = loadSavedVolume();
let isMuted = false;
let waitingForGestureUnmute = false;
let userExplicitlyMuted = false;
let isDrawerOpen = false;
let isHoveringHud = false;
let hudHideTimer = null;
let toastTimer = null;
let autoplayWatchdog = null;
let errorSkippedIds = new Set();
let lastLoadedAt = 0;

/* ==========================================================================
   HELPERS
   ========================================================================== */
function loadSavedVolume() {
  try {
    const raw = localStorage.getItem(STORAGE_VOLUME_KEY);
    if (raw !== null) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 100) {
        return Math.round(parsed);
      }
    }
  } catch (_) {}
  return 80;
}

function saveVolume(val) {
  try {
    localStorage.setItem(STORAGE_VOLUME_KEY, String(Math.round(val)));
  } catch (_) {}
}

function formatDuration(seconds) {
  const s = Math.max(0, Math.floor(seconds || 0));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function getFallbackCover(track) {
  return `https://i.ytimg.com/vi/${track.youtubeId}/hqdefault.jpg`;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message, durationMs = 2400) {
  dom.statusToast.textContent = message;
  dom.statusToast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    dom.statusToast.classList.remove('is-visible');
  }, durationMs);
}

/* ==========================================================================
   REAL-TIME LIVE SYNCHRONIZATION (Date.now() + Fixed EPOCH)
   ========================================================================== */
function playlistForCycle(cycle) {
  const shuffled = shufflePlaylist(PLAYLIST_SOURCE, SHUFFLE_SEED + cycle);
  const previous = shufflePlaylist(PLAYLIST_SOURCE, SHUFFLE_SEED + cycle - 1);
  if (shuffled.every((track, index) => track.youtubeId === previous[index].youtubeId)) {
    [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
  }
  return shuffled;
}

function getLiveState() {
  const elapsed = (Date.now() - EPOCH) / 1000;
  const cycle = Math.floor(elapsed / TOTAL_DURATION);
  if (cycle !== activePlaylistCycle) {
    PLAYLIST.splice(0, PLAYLIST.length, ...playlistForCycle(cycle));
    activePlaylistCycle = cycle;
  }

  const tempoAtual = ((elapsed % TOTAL_DURATION) + TOTAL_DURATION) % TOTAL_DURATION;
  let acumulado = 0;

  for (let i = 0; i < PLAYLIST.length; i += 1) {
    const track = PLAYLIST[i];
    if (tempoAtual < acumulado + track.duration) {
      return {
        index: i,
        track,
        offset: Math.max(0, Math.floor(tempoAtual - acumulado)),
      };
    }
    acumulado += track.duration;
  }

  return { index: 0, track: PLAYLIST[0], offset: 0 };
}

function findNextPlayableIndex(fromIndex) {
  for (let step = 1; step <= PLAYLIST.length; step += 1) {
    const candidate = (fromIndex + step) % PLAYLIST.length;
    if (!errorSkippedIds.has(PLAYLIST[candidate].youtubeId)) {
      return candidate;
    }
  }
  // Reset skips if everything was marked failed
  errorSkippedIds.clear();
  return (fromIndex + 1) % PLAYLIST.length;
}

/* ==========================================================================
   UI RENDERING (Video Mode, Clean Audio Mode, Mini Bar & Schedule Drawer)
   ========================================================================== */
function applyTrackUI(index) {
  currentIndex = index;
  currentTrack = PLAYLIST[index];
  currentTrackCycle = activePlaylistCycle;
  const nextTrack = PLAYLIST[(index + 1) % PLAYLIST.length];
  const coverUrl = currentTrack.cover || getFallbackCover(currentTrack);

  // Switch Mode
  if (currentTrack.isMusicVideo) {
    dom.stage.classList.add('mode-video');
    dom.stage.classList.remove('mode-audio');
    scheduleHudAutoHide();
  } else {
    dom.stage.classList.add('mode-audio');
    dom.stage.classList.remove('mode-video', 'hud-hidden');
    clearTimeout(hudHideTimer);
  }

  // Clean Audio Mode Info
  dom.audioBg.style.backgroundImage = `url("${coverUrl}")`;
  dom.audioCover.onerror = () => {
    dom.audioCover.onerror = null;
    dom.audioCover.src = getFallbackCover(currentTrack);
    dom.audioBg.style.backgroundImage = `url("${getFallbackCover(currentTrack)}")`;
  };
  dom.audioCover.src = coverUrl;
  dom.audioCover.alt = `Capa de ${currentTrack.album}`;
  dom.audioTitle.textContent = currentTrack.title;
  dom.audioMeta.textContent = `${currentTrack.album} • ${currentTrack.year} • ${currentTrack.genre} • ${formatDuration(currentTrack.duration)}`;
  dom.audioTrackPos.textContent = currentTrack.fullConcert ? 'Show completo' : `Faixa ${currentTrack.trackNumber} de ${currentTrack.trackCount}`;
  dom.audioNext.textContent = nextTrack.title;

  // Bottom Mini Player
  dom.miniCover.onerror = () => {
    dom.miniCover.onerror = null;
    dom.miniCover.src = getFallbackCover(currentTrack);
  };
  dom.miniCover.src = coverUrl;
  dom.miniTitle.textContent = currentTrack.title;
  dom.miniAlbum.textContent = currentTrack.album;
  updateMediaMetadata(currentTrack);

  // Update Drawer
  renderScheduleDrawer();
}

function renderDrawerRow(track, opts = {}) {
  const cover = escapeHtml(track.cover || getFallbackCover(track));
  const title = escapeHtml(track.title);
  const meta = `${escapeHtml(track.album)} • ${escapeHtml(track.year)}`;
  const dur = formatDuration(track.duration);
  const badgeClass = track.isMusicVideo ? 'mode-badge is-video' : 'mode-badge';
  const badgeText = track.isLive ? 'Ao vivo' : (track.isMusicVideo ? 'Clipe' : 'Áudio');
  const nowClass = opts.isNow ? 'track-item is-now' : 'track-item';

  return `
    <li class="${nowClass}">
      <img
        src="${cover}"
        alt=""
        class="track-item-cover"
        loading="lazy"
        onerror="this.onerror=null;this.src='${escapeHtml(getFallbackCover(track))}';"
      />
      <div class="track-item-info">
        <div class="track-item-title">${title}</div>
        <div class="track-item-meta">${meta}</div>
      </div>
      <div class="track-item-side">
        <span class="track-item-dur">${opts.startTime ? escapeHtml(opts.startTime) : dur}</span>
        <span class="${badgeClass}">${badgeText}</span>
      </div>
    </li>
  `;
}

function renderScheduleDrawer() {
  if (currentIndex < 0) return;

  // Now Playing
  dom.drawerNowPlaying.innerHTML = `<ul class="track-list">${renderDrawerRow(PLAYLIST[currentIndex], { isNow: true })}</ul>`;

  // Next 5
  const upcomingHtml = [];
  let startSeconds = EPOCH / 1000 + currentTrackCycle * TOTAL_DURATION
    + PLAYLIST.slice(0, currentIndex + 1).reduce((sum, track) => sum + track.duration, 0);
  let scheduleCycle = currentTrackCycle;
  let scheduleList = PLAYLIST;
  const clockFormat = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  for (let i = 1; i <= 5; i += 1) {
    const idx = (currentIndex + i) % PLAYLIST.length;
    if (idx === 0) scheduleList = playlistForCycle(++scheduleCycle);
    const track = scheduleList[idx];
    upcomingHtml.push(renderDrawerRow(track, { startTime: clockFormat.format(new Date(startSeconds * 1000)) }));
    startSeconds += track.duration;
  }
  dom.drawerUpcoming.innerHTML = upcomingHtml.join('');

  // Previous 5 (most recent first)
  const historyHtml = [];
  let historyList = PLAYLIST;
  let historyCycle = currentTrackCycle;
  for (let i = 1; i <= 5; i += 1) {
    const idx = (currentIndex - i + PLAYLIST.length) % PLAYLIST.length;
    if (idx === PLAYLIST.length - 1) historyList = playlistForCycle(--historyCycle);
    historyHtml.push(renderDrawerRow(historyList[idx]));
  }
  dom.drawerHistory.innerHTML = historyHtml.join('');
}

function updateVolumeUI() {
  const effectivelyMuted = isMuted || targetVolume === 0;
  dom.iconVolOn.classList.toggle('hidden', effectivelyMuted);
  dom.iconVolOff.classList.toggle('hidden', !effectivelyMuted);
  dom.muteLabel.textContent = effectivelyMuted ? 'Ouvir' : 'Mutar';
  dom.volumeSlider.value = String(effectivelyMuted ? 0 : targetVolume);
  dom.unmutePrompt.classList.toggle('is-visible', waitingForGestureUnmute && isMuted);
}

function updateProgressUI() {
  if (!currentTrack) return;
  let elapsed = 0;

  if (playerReady && player && typeof player.getCurrentTime === 'function') {
    const ytTime = player.getCurrentTime();
    if (Number.isFinite(ytTime) && ytTime > 0) {
      elapsed = Math.min(currentTrack.duration, ytTime);
    } else {
      const live = getLiveState();
      elapsed = live.index === currentIndex ? live.offset : 0;
    }
  } else {
    const live = getLiveState();
    elapsed = live.index === currentIndex ? live.offset : 0;
  }

  const pct = Math.max(0, Math.min(100, (elapsed / currentTrack.duration) * 100));
  dom.progressFill.style.width = `${pct.toFixed(2)}%`;
  dom.miniTime.textContent = `${formatDuration(elapsed)} / ${formatDuration(currentTrack.duration)}`;
}

/* ==========================================================================
   AUTO-HIDE HUD (3s inactivity in Video Mode)
   ========================================================================== */
function showHud() {
  dom.stage.classList.remove('hud-hidden');
  scheduleHudAutoHide();
}

function scheduleHudAutoHide() {
  clearTimeout(hudHideTimer);
  if (!currentTrack || !currentTrack.isMusicVideo) return;
  if (isDrawerOpen || isHoveringHud) return;

  hudHideTimer = setTimeout(() => {
    if (currentTrack && currentTrack.isMusicVideo && !isDrawerOpen && !isHoveringHud) {
      dom.stage.classList.add('hud-hidden');
    }
  }, AUTO_HIDE_DELAY_MS);
}

/* ==========================================================================
   YOUTUBE IFRAME API & SMART AUTOPLAY
   ========================================================================== */
function loadYouTubeApi() {
  if (window.YT && window.YT.Player) {
    initYouTubePlayer();
    return;
  }
  const tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  tag.async = true;
  document.head.appendChild(tag);
}

window.onYouTubeIframeAPIReady = function onYouTubeIframeAPIReady() {
  initYouTubePlayer();
};

function initYouTubePlayer() {
  const live = getLiveState();
  applyTrackUI(live.index);

  player = new YT.Player('yt-player', {
    videoId: live.track.youtubeId,
    playerVars: {
      autoplay: 1,
      controls: 0,
      modestbranding: 1,
      rel: 0,
      iv_load_policy: 3,
      playsinline: 1,
      disablekb: 1,
      fs: 0,
      cc_load_policy: 0,
      enablejsapi: 1,
      start: live.offset,
      origin: window.location.origin,
    },
    events: {
      onReady: handlePlayerReady,
      onStateChange: handlePlayerStateChange,
      onError: handlePlayerError,
    },
  });
}

function hideBootOverlay() {
  dom.bootOverlay.classList.add('is-hidden');
}

function handlePlayerReady() {
  playerReady = true;
  hideBootOverlay();

  // Always sync cleanly to the exact live offset on startup
  const live = getLiveState();
  if (live.index !== currentIndex) {
    loadTrack(live.index, live.offset);
  } else {
    player.seekTo(live.offset, true);
  }

  // Smart Autoplay: attempt sound first; fallback to muted autoplay immediately if blocked
  try {
    player.unMute();
    player.setVolume(targetVolume);
    player.playVideo();
    isMuted = false;
  } catch (_) {
    fallbackToMutedAutoplay();
  }

  updateVolumeUI();
  startAutoplayWatchdog();
}

function startAutoplayWatchdog() {
  clearTimeout(autoplayWatchdog);
  autoplayWatchdog = setTimeout(() => {
    if (!playerReady || !player) return;
    const state = player.getPlayerState();
    // If browser blocked autoplay with sound (UNSTARTED / CUED / PAUSED)
    if (state !== YT.PlayerState.PLAYING && state !== YT.PlayerState.BUFFERING) {
      fallbackToMutedAutoplay();
    } else if (state === YT.PlayerState.BUFFERING) {
      // Give buffering one extra moment before falling back
      autoplayWatchdog = setTimeout(() => {
        const s2 = player.getPlayerState();
        if (s2 !== YT.PlayerState.PLAYING) {
          fallbackToMutedAutoplay();
        } else if (player.isMuted() && !userExplicitlyMuted) {
          isMuted = true;
          waitingForGestureUnmute = true;
          updateVolumeUI();
        }
      }, 1400);
    } else if (player.isMuted() && !userExplicitlyMuted) {
      isMuted = true;
      waitingForGestureUnmute = true;
      updateVolumeUI();
    }
  }, 950);
}

function fallbackToMutedAutoplay() {
  if (!playerReady || !player) return;
  try {
    player.mute();
    player.playVideo();
  } catch (_) {}
  isMuted = true;
  waitingForGestureUnmute = true;
  updateVolumeUI();
}

function loadTrack(index, offset = 0) {
  stationPaused = false;
  applyTrackUI(index);
  lastLoadedAt = Date.now();

  if (!playerReady || !player) return;
  const track = PLAYLIST[index];
  try {
    player.loadVideoById({
      videoId: track.youtubeId,
      startSeconds: Math.max(0, Math.floor(offset)),
    });
    if (isMuted) {
      player.mute();
    } else {
      player.unMute();
      player.setVolume(targetVolume);
    }
    player.playVideo();
  } catch (_) {
    setTimeout(() => advanceAfterErrorOrEnd(true), 600);
  }
  updateProgressUI();
}

function syncToLive(showFeedback = false) {
  errorSkippedIds.clear();
  const live = getLiveState();
  loadTrack(live.index, live.offset);
  if (showFeedback) {
    showToast('Sincronizado com a transmissão AO VIVO');
  }
}

function advanceAfterErrorOrEnd(wasError = false) {
  const live = getLiveState();
  if (currentTrackCycle !== activePlaylistCycle) {
    errorSkippedIds.clear();
    loadTrack(live.index, live.offset);
    return;
  }

  if (wasError && currentTrack) {
    errorSkippedIds.add(currentTrack.youtubeId);
    const nextIdx = findNextPlayableIndex(currentIndex);
    loadTrack(nextIdx, 0);
    return;
  }

  // On normal track end, recalculate by the real-time live clock
  if (live.index === currentIndex && live.offset >= currentTrack.duration - 4) {
    // Tiny drift at very end of song -> move cleanly into the next track
    loadTrack((currentIndex + 1) % PLAYLIST.length, 0);
  } else if (live.index === currentIndex && Date.now() - lastLoadedAt > 15000) {
    loadTrack((currentIndex + 1) % PLAYLIST.length, 0);
  } else {
    loadTrack(live.index, live.offset);
  }
}

function handlePlayerStateChange(event) {
  const playbackButton = document.getElementById('playback-btn');
  if (playbackButton && (event.data === YT.PlayerState.PLAYING || event.data === YT.PlayerState.PAUSED)) {
    const paused = event.data === YT.PlayerState.PAUSED;
    playbackButton.textContent = paused ? '▶' : '⏸';
    playbackButton.title = paused ? 'Retomar ao vivo' : 'Pausar';
    playbackButton.setAttribute('aria-label', playbackButton.title);
    stationPaused = paused;
  }
  if (navigator.mediaSession) {
    navigator.mediaSession.playbackState = event.data === YT.PlayerState.PLAYING ? 'playing'
      : event.data === YT.PlayerState.PAUSED ? 'paused' : 'none';
  }
  if (event.data === YT.PlayerState.PLAYING) {
    clearTimeout(autoplayWatchdog);
    hideBootOverlay();
    if (player.isMuted() && !userExplicitlyMuted) {
      isMuted = true;
      waitingForGestureUnmute = true;
    } else if (!player.isMuted()) {
      isMuted = false;
      waitingForGestureUnmute = false;
    }
    updateVolumeUI();
  } else if (event.data === YT.PlayerState.ENDED) {
    advanceAfterErrorOrEnd(false);
  }
}

function handlePlayerError() {
  // Never freeze on embed/availability error -> skip smoothly to next playable track
  advanceAfterErrorOrEnd(true);
}

/* ==========================================================================
   USER CONTROLS (Unmute on First Click, Volume, Sync, Schedule Drawer)
   ========================================================================== */
function unmuteWithVolume() {
  waitingForGestureUnmute = false;
  userExplicitlyMuted = false;
  if (targetVolume === 0) targetVolume = 80;
  isMuted = false;
  if (playerReady && player) {
    player.unMute();
    player.setVolume(targetVolume);
    player.playVideo();
  }
  updateVolumeUI();
  saveVolume(targetVolume);
}

function toggleMute() {
  if (!playerReady || !player) return;
  if (isMuted || targetVolume === 0) {
    unmuteWithVolume();
  } else {
    isMuted = true;
    userExplicitlyMuted = true;
    waitingForGestureUnmute = false;
    player.mute();
    updateVolumeUI();
  }
}

function openDrawer() {
  isDrawerOpen = true;
  renderScheduleDrawer();
  dom.scheduleDrawer.classList.add('is-open');
  dom.drawerBackdrop.classList.add('is-open');
  dom.scheduleDrawer.setAttribute('aria-hidden', 'false');
  dom.scheduleBtn.setAttribute('aria-expanded', 'true');
  showHud();
}

function closeDrawer() {
  isDrawerOpen = false;
  dom.scheduleDrawer.classList.remove('is-open');
  dom.drawerBackdrop.classList.remove('is-open');
  dom.scheduleDrawer.setAttribute('aria-hidden', 'true');
  dom.scheduleBtn.setAttribute('aria-expanded', 'false');
  scheduleHudAutoHide();
}

function bindEvents() {
  // First click anywhere on screen activates sound if browser muted autoplay
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (waitingForGestureUnmute && isMuted) {
        // Avoid double-toggling if the user clicked the mute button directly
        if (!e.target.closest('#mute-btn') && !e.target.closest('#volume-slider')) {
          unmuteWithVolume();
          showToast('Som ativado');
        }
      }
      showHud();
    },
    { passive: true }
  );

  // Auto-hide listeners
  ['mousemove', 'touchstart', 'pointermove'].forEach((evt) => {
    document.addEventListener(evt, showHud, { passive: true });
  });

  [dom.topHud, dom.bottomHud].forEach((el) => {
    el.addEventListener('mouseenter', () => {
      isHoveringHud = true;
      clearTimeout(hudHideTimer);
      dom.stage.classList.remove('hud-hidden');
    });
    el.addEventListener('mouseleave', () => {
      isHoveringHud = false;
      scheduleHudAutoHide();
    });
  });

  // Controls
  dom.muteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMute();
  });

  dom.volumeSlider.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    targetVolume = val;
    saveVolume(val);
    if (playerReady && player) {
      if (val === 0) {
        isMuted = true;
        userExplicitlyMuted = true;
        player.mute();
      } else {
        isMuted = false;
        userExplicitlyMuted = false;
        waitingForGestureUnmute = false;
        player.unMute();
        player.setVolume(val);
      }
    }
    updateVolumeUI();
  });

  dom.syncBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    syncToLive(true);
  });

  // Schedule drawer
  dom.scheduleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isDrawerOpen) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  dom.drawerClose.addEventListener('click', closeDrawer);
  dom.drawerBackdrop.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    showHud();
    if (e.key === 'Escape' && isDrawerOpen) {
      closeDrawer();
      return;
    }
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input, textarea, select, button, a, [contenteditable]')) return;
    if (e.key.toLowerCase() === 'm') { e.preventDefault(); toggleMute(); }
    else if (e.key.toLowerCase() === 'p') { e.preventDefault(); isDrawerOpen ? closeDrawer() : openDrawer(); }
    else if (e.key === ' ') { e.preventDefault(); stationPaused ? resumeStation() : pauseStation(); }
  });
}

/* ==========================================================================
   BOOT
   ========================================================================== */
function init() {
  // Immediately render current live track so the UI never hangs on loading
  const live = getLiveState();
  applyTrackUI(live.index);
  updateVolumeUI();
  updateProgressUI();

  bindEvents();
  loadYouTubeApi();
  startViewerCount();

  // Safety fallback: ensure boot curtain always fades away promptly
  setTimeout(hideBootOverlay, 1200);

  // Smooth progress & timer tick
  setInterval(updateProgressUI, 500);
}

function startViewerCount() {
  const pill = document.getElementById('viewer-pill');
  const count = document.getElementById('viewer-count');
  if (!pill || !count || !globalThis.crypto?.randomUUID) return;
  // Each open tab gets its own temporary identifier, held only in memory.
  const id = crypto.randomUUID();
  let pending = false;
  async function refresh() {
    if (document.visibilityState !== 'visible' || pending) return;
    pending = true;
    try {
      const response = await fetch('/api/viewers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      if (!response.ok) throw new Error('Contador indisponível');
      const data = await response.json();
      if (!Number.isInteger(data.count) || data.count < 1) throw new Error('Contagem inválida');
      count.textContent = new Intl.NumberFormat('pt-BR').format(data.count);
      const label = data.count === 1 ? '1 pessoa na estação' : `${count.textContent} pessoas na estação`;
      pill.title = label;
      pill.setAttribute('aria-label', label);
      pill.hidden = document.visibilityState !== 'visible';
    } catch {
      pill.hidden = true;
    } finally {
      pending = false;
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') refresh();
    else pill.hidden = true;
  });
  refresh();
  setInterval(refresh, 20000);
}

document.addEventListener('DOMContentLoaded', init);
