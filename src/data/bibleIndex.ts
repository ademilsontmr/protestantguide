/** Protestant canon (66 books) — chapter counts; the text is data/web-bible-chapters.json.gz (WEB, from eBible.org). */
export type BibleTestament = "old" | "new";

export type BibleBookMeta = {
  slug: string;
  name: string;
  testament: BibleTestament;
  chapters: number;
};

export const BIBLE_BOOK_ORDER: string[] = [
  "genesis",
  "exodus",
  "leviticus",
  "numbers",
  "deuteronomy",
  "joshua",
  "judges",
  "ruth",
  "1-samuel",
  "2-samuel",
  "1-kings",
  "2-kings",
  "1-chronicles",
  "2-chronicles",
  "ezra",
  "nehemiah",
  "esther",
  "job",
  "psalms",
  "proverbs",
  "ecclesiastes",
  "song-of-solomon",
  "isaiah",
  "jeremiah",
  "lamentations",
  "ezekiel",
  "daniel",
  "hosea",
  "joel",
  "amos",
  "obadiah",
  "jonah",
  "micah",
  "nahum",
  "habakkuk",
  "zephaniah",
  "haggai",
  "zechariah",
  "malachi",
  "matthew",
  "mark",
  "luke",
  "john",
  "acts",
  "romans",
  "1-corinthians",
  "2-corinthians",
  "galatians",
  "ephesians",
  "philippians",
  "colossians",
  "1-thessalonians",
  "2-thessalonians",
  "1-timothy",
  "2-timothy",
  "titus",
  "philemon",
  "hebrews",
  "james",
  "1-peter",
  "2-peter",
  "1-john",
  "2-john",
  "3-john",
  "jude",
  "revelation"
];

export const BIBLE_BOOKS: Record<string, BibleBookMeta> = {
  "genesis": {
    "slug": "genesis",
    "name": "Genesis",
    "testament": "old",
    "chapters": 50
  },
  "exodus": {
    "slug": "exodus",
    "name": "Exodus",
    "testament": "old",
    "chapters": 40
  },
  "leviticus": {
    "slug": "leviticus",
    "name": "Leviticus",
    "testament": "old",
    "chapters": 27
  },
  "numbers": {
    "slug": "numbers",
    "name": "Numbers",
    "testament": "old",
    "chapters": 36
  },
  "deuteronomy": {
    "slug": "deuteronomy",
    "name": "Deuteronomy",
    "testament": "old",
    "chapters": 34
  },
  "joshua": {
    "slug": "joshua",
    "name": "Joshua",
    "testament": "old",
    "chapters": 24
  },
  "judges": {
    "slug": "judges",
    "name": "Judges",
    "testament": "old",
    "chapters": 21
  },
  "ruth": {
    "slug": "ruth",
    "name": "Ruth",
    "testament": "old",
    "chapters": 4
  },
  "1-samuel": {
    "slug": "1-samuel",
    "name": "1 Samuel",
    "testament": "old",
    "chapters": 31
  },
  "2-samuel": {
    "slug": "2-samuel",
    "name": "2 Samuel",
    "testament": "old",
    "chapters": 24
  },
  "1-kings": {
    "slug": "1-kings",
    "name": "1 Kings",
    "testament": "old",
    "chapters": 22
  },
  "2-kings": {
    "slug": "2-kings",
    "name": "2 Kings",
    "testament": "old",
    "chapters": 25
  },
  "1-chronicles": {
    "slug": "1-chronicles",
    "name": "1 Chronicles",
    "testament": "old",
    "chapters": 29
  },
  "2-chronicles": {
    "slug": "2-chronicles",
    "name": "2 Chronicles",
    "testament": "old",
    "chapters": 36
  },
  "ezra": {
    "slug": "ezra",
    "name": "Ezra",
    "testament": "old",
    "chapters": 10
  },
  "nehemiah": {
    "slug": "nehemiah",
    "name": "Nehemiah",
    "testament": "old",
    "chapters": 13
  },
  "esther": {
    "slug": "esther",
    "name": "Esther",
    "testament": "old",
    "chapters": 10
  },
  "job": {
    "slug": "job",
    "name": "Job",
    "testament": "old",
    "chapters": 42
  },
  "psalms": {
    "slug": "psalms",
    "name": "Psalms",
    "testament": "old",
    "chapters": 150
  },
  "proverbs": {
    "slug": "proverbs",
    "name": "Proverbs",
    "testament": "old",
    "chapters": 31
  },
  "ecclesiastes": {
    "slug": "ecclesiastes",
    "name": "Ecclesiastes",
    "testament": "old",
    "chapters": 12
  },
  "song-of-solomon": {
    "slug": "song-of-solomon",
    "name": "Song of Solomon",
    "testament": "old",
    "chapters": 8
  },
  "isaiah": {
    "slug": "isaiah",
    "name": "Isaiah",
    "testament": "old",
    "chapters": 66
  },
  "jeremiah": {
    "slug": "jeremiah",
    "name": "Jeremiah",
    "testament": "old",
    "chapters": 52
  },
  "lamentations": {
    "slug": "lamentations",
    "name": "Lamentations",
    "testament": "old",
    "chapters": 5
  },
  "ezekiel": {
    "slug": "ezekiel",
    "name": "Ezekiel",
    "testament": "old",
    "chapters": 48
  },
  "daniel": {
    "slug": "daniel",
    "name": "Daniel",
    "testament": "old",
    "chapters": 12
  },
  "hosea": {
    "slug": "hosea",
    "name": "Hosea",
    "testament": "old",
    "chapters": 14
  },
  "joel": {
    "slug": "joel",
    "name": "Joel",
    "testament": "old",
    "chapters": 3
  },
  "amos": {
    "slug": "amos",
    "name": "Amos",
    "testament": "old",
    "chapters": 9
  },
  "obadiah": {
    "slug": "obadiah",
    "name": "Obadiah",
    "testament": "old",
    "chapters": 1
  },
  "jonah": {
    "slug": "jonah",
    "name": "Jonah",
    "testament": "old",
    "chapters": 4
  },
  "micah": {
    "slug": "micah",
    "name": "Micah",
    "testament": "old",
    "chapters": 7
  },
  "nahum": {
    "slug": "nahum",
    "name": "Nahum",
    "testament": "old",
    "chapters": 3
  },
  "habakkuk": {
    "slug": "habakkuk",
    "name": "Habakkuk",
    "testament": "old",
    "chapters": 3
  },
  "zephaniah": {
    "slug": "zephaniah",
    "name": "Zephaniah",
    "testament": "old",
    "chapters": 3
  },
  "haggai": {
    "slug": "haggai",
    "name": "Haggai",
    "testament": "old",
    "chapters": 2
  },
  "zechariah": {
    "slug": "zechariah",
    "name": "Zechariah",
    "testament": "old",
    "chapters": 14
  },
  "malachi": {
    "slug": "malachi",
    "name": "Malachi",
    "testament": "old",
    "chapters": 4
  },
  "matthew": {
    "slug": "matthew",
    "name": "Matthew",
    "testament": "new",
    "chapters": 28
  },
  "mark": {
    "slug": "mark",
    "name": "Mark",
    "testament": "new",
    "chapters": 16
  },
  "luke": {
    "slug": "luke",
    "name": "Luke",
    "testament": "new",
    "chapters": 24
  },
  "john": {
    "slug": "john",
    "name": "John",
    "testament": "new",
    "chapters": 21
  },
  "acts": {
    "slug": "acts",
    "name": "Acts",
    "testament": "new",
    "chapters": 28
  },
  "romans": {
    "slug": "romans",
    "name": "Romans",
    "testament": "new",
    "chapters": 16
  },
  "1-corinthians": {
    "slug": "1-corinthians",
    "name": "1 Corinthians",
    "testament": "new",
    "chapters": 16
  },
  "2-corinthians": {
    "slug": "2-corinthians",
    "name": "2 Corinthians",
    "testament": "new",
    "chapters": 13
  },
  "galatians": {
    "slug": "galatians",
    "name": "Galatians",
    "testament": "new",
    "chapters": 6
  },
  "ephesians": {
    "slug": "ephesians",
    "name": "Ephesians",
    "testament": "new",
    "chapters": 6
  },
  "philippians": {
    "slug": "philippians",
    "name": "Philippians",
    "testament": "new",
    "chapters": 4
  },
  "colossians": {
    "slug": "colossians",
    "name": "Colossians",
    "testament": "new",
    "chapters": 4
  },
  "1-thessalonians": {
    "slug": "1-thessalonians",
    "name": "1 Thessalonians",
    "testament": "new",
    "chapters": 5
  },
  "2-thessalonians": {
    "slug": "2-thessalonians",
    "name": "2 Thessalonians",
    "testament": "new",
    "chapters": 3
  },
  "1-timothy": {
    "slug": "1-timothy",
    "name": "1 Timothy",
    "testament": "new",
    "chapters": 6
  },
  "2-timothy": {
    "slug": "2-timothy",
    "name": "2 Timothy",
    "testament": "new",
    "chapters": 4
  },
  "titus": {
    "slug": "titus",
    "name": "Titus",
    "testament": "new",
    "chapters": 3
  },
  "philemon": {
    "slug": "philemon",
    "name": "Philemon",
    "testament": "new",
    "chapters": 1
  },
  "hebrews": {
    "slug": "hebrews",
    "name": "Hebrews",
    "testament": "new",
    "chapters": 13
  },
  "james": {
    "slug": "james",
    "name": "James",
    "testament": "new",
    "chapters": 5
  },
  "1-peter": {
    "slug": "1-peter",
    "name": "1 Peter",
    "testament": "new",
    "chapters": 5
  },
  "2-peter": {
    "slug": "2-peter",
    "name": "2 Peter",
    "testament": "new",
    "chapters": 3
  },
  "1-john": {
    "slug": "1-john",
    "name": "1 John",
    "testament": "new",
    "chapters": 5
  },
  "2-john": {
    "slug": "2-john",
    "name": "2 John",
    "testament": "new",
    "chapters": 1
  },
  "3-john": {
    "slug": "3-john",
    "name": "3 John",
    "testament": "new",
    "chapters": 1
  },
  "jude": {
    "slug": "jude",
    "name": "Jude",
    "testament": "new",
    "chapters": 1
  },
  "revelation": {
    "slug": "revelation",
    "name": "Revelation",
    "testament": "new",
    "chapters": 22
  }
};

export const BIBLE_TRANSLATION_LABEL = "WEB";
