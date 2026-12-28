import type { ArticleMeta } from "@/data/articleTypes";
import { getArticleMeta as getArticle, getArticleMetasByPillar as getArticlesByPillar, getTopicSlugs } from "@/data/articleCatalog";
import { PILLAR_TOPICS } from "@/data/pillarTopics";
import type { PillarId } from "@/lib/pillars";

/** Curated “read next” graph per article (same pillar). */
const RELATED_SLUGS: Partial<Record<string, string[]>> = {
  // Wave 3: biographies.
  "protestantism/philip-melanchthon-biography": ["martin-luther-biography", "augsburg-confession", "john-calvin-biography", "reformed-vs-lutheran"],
  "protestantism/thomas-cranmer-biography": ["english-reformation", "thirty-nine-articles", "william-tyndale-biography", "is-the-anglican-church-protestant"],
  "protestantism/john-bunyan-biography": ["john-owen-biography", "who-were-the-puritans", "london-baptist-confession-1689", "charles-spurgeon-biography"],
  "protestantism/john-owen-biography": ["john-bunyan-biography", "who-were-the-puritans", "westminster-confession-of-faith", "martyn-lloyd-jones-biography"],
  "protestantism/nicolaus-zinzendorf-biography": ["moravian-church-unitas-fratrum", "john-wesley-biography", "pietist-tradition-evangelical-protestantism", "charles-wesley-biography"],
  "protestantism/charles-wesley-biography": ["john-wesley-biography", "isaac-watts-biography", "george-whitefield-biography", "methodist-wesleyan-tradition-explained"],
  "protestantism/isaac-watts-biography": ["charles-wesley-biography", "jonathan-edwards-biography", "john-owen-biography", "great-awakening"],
  "protestantism/abraham-kuyper-biography": ["francis-schaeffer-biography", "reformed-calvinist-tradition-explained", "belgic-confession", "john-calvin-biography"],
  "protestantism/martyn-lloyd-jones-biography": ["john-stott-biography", "john-owen-biography", "charles-spurgeon-biography", "francis-schaeffer-biography"],
  "protestantism/francis-schaeffer-biography": ["c-s-lewis-biography", "abraham-kuyper-biography", "martyn-lloyd-jones-biography", "john-stott-biography"],
  "protestantism/john-stott-biography": ["martyn-lloyd-jones-biography", "billy-graham-biography", "c-s-lewis-biography", "evangelical-vs-protestant"],
  "protestantism/corrie-ten-boom-biography": ["dietrich-bonhoeffer-biography", "amy-carmichael-biography", "billy-graham-biography", "c-s-lewis-biography"],
  "protestantism/amy-carmichael-biography": ["hudson-taylor-biography", "william-carey-biography", "corrie-ten-boom-biography", "charles-spurgeon-biography"],
  // Wave 2: confessions, events, Solas, doctrines.
  "protestantism/westminster-confession-of-faith": ["heidelberg-catechism", "london-baptist-confession-1689", "who-were-the-puritans", "presbyterian-church-tradition-explained"],
  "protestantism/heidelberg-catechism": ["belgic-confession", "canons-of-dort", "westminster-confession-of-faith", "reformed-calvinist-tradition-explained"],
  "protestantism/belgic-confession": ["heidelberg-catechism", "canons-of-dort", "westminster-confession-of-faith", "reformed-vs-lutheran"],
  "protestantism/canons-of-dort": ["calvinism-vs-arminianism", "predestination-protestant-views", "eternal-security", "belgic-confession"],
  "protestantism/london-baptist-confession-1689": ["westminster-confession-of-faith", "baptist-church-tradition-explained", "baptist-vs-presbyterian", "infant-baptism-vs-believers-baptism"],
  "protestantism/augsburg-confession": ["lutheran-church-tradition-explained", "peace-of-augsburg", "sola-fide", "lutheran-vs-catholic"],
  "protestantism/thirty-nine-articles": ["english-reformation", "is-the-anglican-church-protestant", "anglican-vs-catholic", "anglican-episcopal-tradition-explained"],
  "protestantism/why-did-god-become-man": ["is-christmas-in-the-bible", "nicene-creed-meaning", "what-is-the-trinity", "solus-christus"],
  "protestantism/apostles-creed-meaning": ["nicene-creed-meaning", "core-protestant-doctrines", "what-is-the-trinity", "what-is-the-gospel"],
  "protestantism/nicene-creed-meaning": ["apostles-creed-meaning", "why-did-god-become-man", "what-is-the-trinity", "protestant-vs-orthodox", "who-is-the-holy-spirit"],
  "protestantism/ninety-five-theses": ["diet-of-worms", "reformation-day", "martin-luther-biography", "do-protestants-believe-in-purgatory"],
  "protestantism/diet-of-worms": ["ninety-five-theses", "martin-luther-biography", "peace-of-augsburg", "martin-luther-reformation-timeline"],
  "protestantism/reformation-day": ["ninety-five-theses", "martin-luther-biography", "five-solas-explained", "protestant-reformation-history-guide"],
  "protestantism/peace-of-augsburg": ["augsburg-confession", "diet-of-worms", "huguenots", "counter-reformation-council-of-trent"],
  "protestantism/english-reformation": ["thirty-nine-articles", "who-were-the-puritans", "william-tyndale-biography", "is-the-anglican-church-protestant"],
  "protestantism/who-were-the-puritans": ["english-reformation", "westminster-confession-of-faith", "great-awakening", "jonathan-edwards-biography"],
  "protestantism/great-awakening": ["jonathan-edwards-biography", "george-whitefield-biography", "john-wesley-biography", "who-were-the-puritans"],
  "protestantism/huguenots": ["john-calvin-biography", "peace-of-augsburg", "belgic-confession", "reformed-calvinist-tradition-explained"],
  "protestantism/sola-fide": ["sola-gratia", "solus-christus", "soli-deo-gloria", "five-solas-explained", "lutheran-vs-catholic"],
  "protestantism/sola-gratia": ["sola-fide", "solus-christus", "predestination-protestant-views", "five-solas-explained"],
  "protestantism/solus-christus": ["why-did-god-become-man", "sola-fide", "sola-gratia", "priesthood-of-all-believers", "do-protestants-pray-to-saints"],
  "protestantism/soli-deo-gloria": ["solus-christus", "sola-fide", "westminster-confession-of-faith", "five-solas-explained"],
  "protestantism/priesthood-of-all-believers": ["solus-christus", "martin-luther-biography", "do-protestants-go-to-confession", "core-protestant-doctrines"],
  "protestantism/covenant-theology-vs-dispensationalism": ["rapture-and-end-times", "westminster-confession-of-faith", "reformed-calvinist-tradition-explained", "infant-baptism-vs-believers-baptism"],
  "protestantism/eternal-security": ["calvinism-vs-arminianism", "canons-of-dort", "predestination-protestant-views", "methodist-vs-baptist"],
  "protestantism/predestination-protestant-views": ["calvinism-vs-arminianism", "canons-of-dort", "sola-gratia", "eternal-security"],
  // Wave 1: Protestant questions and comparisons.
  "protestantism/martin-luther-biography": ["martin-luther-reformation-timeline", "jan-hus-biography", "ulrich-zwingli-biography", "john-calvin-biography", "lutheran-vs-catholic"],
  "protestantism/are-lutherans-protestant": ["lutheran-church-tradition-explained", "lutheran-vs-catholic", "martin-luther-biography", "reformed-vs-lutheran"],
  "protestantism/is-the-anglican-church-protestant": ["anglican-episcopal-tradition-explained", "anglican-vs-catholic", "why-is-it-called-protestant", "are-lutherans-protestant"],
  "protestantism/are-baptists-protestant": ["baptist-vs-protestant", "baptist-church-tradition-explained", "baptist-vs-presbyterian", "methodist-vs-baptist"],
  "protestantism/baptist-vs-protestant": ["are-baptists-protestant", "infant-baptism-vs-believers-baptism", "baptist-vs-presbyterian", "lords-supper-views-compared"],
  "protestantism/is-nondenominational-protestant": ["independent-nondenominational-churches", "how-many-protestant-denominations", "evangelical-vs-protestant", "what-is-protestantism"],
  "protestantism/why-is-it-called-protestant": ["what-is-protestantism", "who-founded-protestantism", "martin-luther-biography", "how-many-protestant-denominations"],
  "protestantism/how-many-protestant-denominations": ["main-protestant-denominations-explained", "is-nondenominational-protestant", "why-is-it-called-protestant", "evangelical-vs-protestant"],
  "protestantism/what-bible-do-protestants-use": ["why-protestant-bibles-have-66-books", "five-solas-explained", "william-tyndale-biography", "casiodoro-de-reina-biography"],
  "protestantism/why-protestant-bibles-have-66-books": ["what-bible-do-protestants-use", "counter-reformation-council-of-trent", "five-solas-explained", "protestant-vs-catholic-key-differences"],
  "protestantism/do-protestants-believe-in-mary": ["do-protestants-pray-to-saints", "do-protestants-pray-the-rosary", "protestant-vs-catholic-key-differences", "lutheran-vs-catholic"],
  "protestantism/do-protestants-pray-to-saints": ["do-protestants-believe-in-mary", "do-protestants-pray-the-rosary", "do-protestants-believe-in-purgatory", "protestant-vs-catholic-key-differences"],
  "protestantism/do-protestants-believe-in-purgatory": ["what-is-heaven", "martin-luther-biography", "do-protestants-pray-to-saints", "five-solas-explained"],
  "protestantism/do-protestants-go-to-confession": ["lutheran-vs-catholic", "anglican-vs-catholic", "can-protestants-take-catholic-communion", "core-protestant-doctrines"],
  "protestantism/do-protestants-pray-the-rosary": ["do-protestants-believe-in-mary", "do-protestants-pray-to-saints", "do-protestants-celebrate-lent", "anglican-vs-catholic"],
  "protestantism/do-protestants-celebrate-lent": ["is-christmas-in-the-bible", "do-protestants-pray-the-rosary", "lutheran-church-tradition-explained", "anglican-episcopal-tradition-explained", "do-protestants-go-to-confession"],
  "protestantism/can-protestants-take-catholic-communion": ["lords-supper-views-compared", "lutheran-vs-catholic", "protestant-vs-catholic-key-differences", "do-protestants-go-to-confession"],
  "protestantism/lutheran-vs-catholic": ["are-lutherans-protestant", "martin-luther-biography", "lords-supper-views-compared", "protestant-vs-catholic-key-differences", "reformed-vs-lutheran"],
  "protestantism/anglican-vs-catholic": ["is-the-anglican-church-protestant", "anglican-episcopal-tradition-explained", "lutheran-vs-catholic", "protestant-vs-orthodox"],
  "protestantism/protestant-vs-orthodox": ["protestant-vs-catholic-key-differences", "anglican-vs-catholic", "why-protestant-bibles-have-66-books", "what-is-protestantism"],
  "protestantism/reformed-vs-lutheran": ["lords-supper-views-compared", "reformed-calvinist-tradition-explained", "lutheran-church-tradition-explained", "calvinism-vs-arminianism"],
  "protestantism/evangelical-vs-protestant": ["how-many-protestant-denominations", "is-nondenominational-protestant", "what-is-protestantism", "pentecostal-vs-baptist"],
  "protestantism/baptist-vs-presbyterian": ["infant-baptism-vs-believers-baptism", "presbyterian-church-tradition-explained", "are-baptists-protestant", "methodist-vs-baptist"],
  "protestantism/methodist-vs-baptist": ["baptist-methodist-lutheran-differences", "methodist-wesleyan-tradition-explained", "baptist-vs-presbyterian", "infant-baptism-vs-believers-baptism"],
  "protestantism/pentecostal-vs-baptist": ["pentecostal-church-tradition-explained", "who-is-the-holy-spirit", "are-baptists-protestant", "evangelical-vs-protestant"],
  "protestantism/lords-supper-views-compared": ["reformed-vs-lutheran", "lutheran-vs-catholic", "can-protestants-take-catholic-communion", "ulrich-zwingli-biography"],
  "protestantism/infant-baptism-vs-believers-baptism": ["what-is-baptism", "baptist-vs-presbyterian", "methodist-vs-baptist", "anabaptist-mennonite-tradition-explained"],
  // Biographies: chronological neighbors plus a context guide.
  "protestantism/john-wycliffe-biography": ["jan-hus-biography", "ulrich-zwingli-biography", "key-reformation-leaders-beyond-luther"],
  "protestantism/jan-hus-biography": ["john-wycliffe-biography", "ulrich-zwingli-biography", "william-tyndale-biography", "key-reformation-leaders-beyond-luther"],
  "protestantism/ulrich-zwingli-biography": ["jan-hus-biography", "william-tyndale-biography", "john-wycliffe-biography", "john-calvin-biography", "key-reformation-leaders-beyond-luther"],
  "protestantism/william-tyndale-biography": ["ulrich-zwingli-biography", "john-calvin-biography", "jan-hus-biography", "john-knox-biography", "key-reformation-leaders-beyond-luther"],
  "protestantism/john-calvin-biography": ["william-tyndale-biography", "john-knox-biography", "ulrich-zwingli-biography", "casiodoro-de-reina-biography", "key-reformation-leaders-beyond-luther"],
  "protestantism/john-knox-biography": ["john-calvin-biography", "casiodoro-de-reina-biography", "william-tyndale-biography", "cipriano-de-valera-biography", "key-reformation-leaders-beyond-luther"],
  "protestantism/casiodoro-de-reina-biography": ["john-knox-biography", "cipriano-de-valera-biography", "john-calvin-biography", "jonathan-edwards-biography", "key-reformation-leaders-beyond-luther"],
  "protestantism/cipriano-de-valera-biography": ["casiodoro-de-reina-biography", "jonathan-edwards-biography", "john-knox-biography", "john-wesley-biography", "key-reformation-leaders-beyond-luther"],
  "protestantism/jonathan-edwards-biography": ["cipriano-de-valera-biography", "john-wesley-biography", "casiodoro-de-reina-biography", "george-whitefield-biography", "what-is-the-gospel"],
  "protestantism/john-wesley-biography": ["jonathan-edwards-biography", "george-whitefield-biography", "cipriano-de-valera-biography", "william-carey-biography", "what-is-the-gospel"],
  "protestantism/george-whitefield-biography": ["john-wesley-biography", "william-carey-biography", "jonathan-edwards-biography", "charles-spurgeon-biography", "what-is-the-gospel"],
  "protestantism/william-carey-biography": ["george-whitefield-biography", "charles-spurgeon-biography", "john-wesley-biography", "hudson-taylor-biography", "what-is-the-gospel"],
  "protestantism/charles-spurgeon-biography": ["william-carey-biography", "hudson-taylor-biography", "george-whitefield-biography", "dwight-l-moody-biography", "what-is-the-gospel"],
  "protestantism/hudson-taylor-biography": ["charles-spurgeon-biography", "dwight-l-moody-biography", "william-carey-biography", "dietrich-bonhoeffer-biography", "what-is-the-gospel"],
  "protestantism/dwight-l-moody-biography": ["hudson-taylor-biography", "dietrich-bonhoeffer-biography", "charles-spurgeon-biography", "c-s-lewis-biography", "what-is-the-gospel"],
  "protestantism/dietrich-bonhoeffer-biography": ["dwight-l-moody-biography", "c-s-lewis-biography", "hudson-taylor-biography", "billy-graham-biography", "what-is-the-gospel"],
  "protestantism/c-s-lewis-biography": ["dietrich-bonhoeffer-biography", "billy-graham-biography", "dwight-l-moody-biography", "what-is-the-gospel"],
  "protestantism/billy-graham-biography": ["c-s-lewis-biography", "dietrich-bonhoeffer-biography", "what-is-the-gospel"],
  "protestantism/protestant-reformation-history-guide": [
    "counter-reformation-council-of-trent",
    "martin-luther-reformation-timeline",
    "key-reformation-leaders-beyond-luther",
    "five-solas-explained",
    "what-is-protestantism",
    "protestant-vs-catholic-key-differences",
  ],
  "protestantism/counter-reformation-council-of-trent": [
    "protestant-reformation-history-guide",
    "martin-luther-reformation-timeline",
    "protestant-vs-catholic-key-differences",
    "five-solas-explained",
    "what-is-protestantism",
  ],
  "protestantism/martin-luther-reformation-timeline": [
    "who-founded-protestantism",
    "protestant-reformation-history-guide",
    "counter-reformation-council-of-trent",
    "key-reformation-leaders-beyond-luther",
    "five-solas-explained",
    "what-is-the-gospel",
  ],
  "protestantism/who-founded-protestantism": [
    "martin-luther-reformation-timeline",
    "what-is-protestantism",
    "protestant-reformation-history-guide",
    "key-reformation-leaders-beyond-luther",
    "protestant-vs-catholic-key-differences",
  ],
  "protestantism/key-reformation-leaders-beyond-luther": [
    "martin-luther-reformation-timeline",
    "protestant-reformation-history-guide",
    "main-protestant-denominations-explained",
    "five-solas-explained",
  ],
  "protestantism/what-is-protestantism": [
    "who-founded-protestantism",
    "five-solas-explained",
    "what-is-the-gospel",
    "protestant-vs-catholic-key-differences",
    "main-protestant-denominations-explained",
    "core-protestant-doctrines",
  ],
  "protestantism/five-solas-explained": [
    "what-is-the-gospel",
    "core-protestant-doctrines",
    "protestant-vs-catholic-key-differences",
    "what-is-protestantism",
  ],
  "protestantism/calvinism-vs-arminianism": [
    "reformed-calvinist-tradition-explained",
    "methodist-wesleyan-tradition-explained",
    "five-solas-explained",
    "what-is-the-gospel",
    "baptist-methodist-lutheran-differences",
  ],
  "protestantism/reformed-calvinist-tradition-explained": [
    "calvinism-vs-arminianism",
    "presbyterian-church-tradition-explained",
    "key-reformation-leaders-beyond-luther",
    "five-solas-explained",
  ],
  "protestantism/methodist-wesleyan-tradition-explained": [
    "calvinism-vs-arminianism",
    "holiness-movement-nazarene-wesleyan",
    "baptist-methodist-lutheran-differences",
    "main-protestant-denominations-explained",
  ],
  "protestantism/core-protestant-doctrines": [
    "what-is-the-gospel",
    "five-solas-explained",
    "protestant-vs-catholic-key-differences",
    "main-protestant-denominations-explained",
  ],
  "protestantism/main-protestant-denominations-explained": [
    "lutheran-church-tradition-explained",
    "reformed-calvinist-tradition-explained",
    "baptist-church-tradition-explained",
    "pentecostal-church-tradition-explained",
    "who-founded-protestantism",
    "baptist-methodist-lutheran-differences",
    "what-is-protestantism",
  ],
  "protestantism/baptist-methodist-lutheran-differences": [
    "calvinism-vs-arminianism",
    "main-protestant-denominations-explained",
    "what-is-protestantism",
    "what-is-the-gospel",
    "core-protestant-doctrines",
  ],
  "protestantism/what-is-the-gospel": [
    "five-solas-explained",
    "core-protestant-doctrines",
    "what-is-protestantism",
    "baptist-methodist-lutheran-differences",
  ],
  "protestantism/protestant-vs-catholic-key-differences": [
    "what-is-protestantism",
    "counter-reformation-council-of-trent",
    "five-solas-explained",
    "what-is-the-gospel",
    "core-protestant-doctrines",
    "protestant-reformation-history-guide",
  ],
  "bible-guides/66-books-of-the-bible": [
    "how-to-read-the-bible-for-beginners",
    "bible-verses-about-gods-promises",
    "psalm-23-meaning",
    "bible-verses-about-strength",
  ],
  "bible-guides/where-is-the-christmas-story-in-the-bible": [
    "christmas-bible-verses",
    "prophecies-of-jesus-birth",
    "bible-verses-for-christmas-cards",
    "isaiah-53-meaning",
  ],
  "bible-guides/prophecies-of-jesus-birth": [
    "where-is-the-christmas-story-in-the-bible",
    "christmas-bible-verses",
    "isaiah-53-meaning",
    "john-3-16-meaning",
  ],
  "bible-guides/unequally-yoked-meaning": [
    "turn-the-other-cheek-meaning",
    "1-thessalonians-5-18-meaning",
    "bible-verses-about-love",
    "romans-12-2-meaning",
  ],
  "bible-guides/turn-the-other-cheek-meaning": [
    "unequally-yoked-meaning",
    "1-thessalonians-5-18-meaning",
    "bible-verses-about-peace",
    "romans-12-2-meaning",
  ],
  "bible-guides/1-thessalonians-5-18-meaning": [
    "bible-verses-about-thankfulness",
    "philippians-4-6-7-meaning",
    "romans-8-28-meaning",
    "turn-the-other-cheek-meaning",
  ],
  "devotionals/daniel-fast-21-days": [
    "bible-reading-plan",
    "one-year-bible-reading-plan",
    "advent-bible-reading-plan",
    "daily-bible-verse-habit",
  ],
  "prayers/new-year-prayer": [
    "prayer-of-gratitude-and-thanksgiving",
    "morning-prayer-to-start-the-day",
    "prayer-for-family-unity",
    "prayers-to-strengthen-faith",
  ],
  "christian-living/what-does-the-bible-say-about-fasting": [
    "what-does-the-bible-say-about-tithing",
    "everyday-discipleship-christian-life",
    "growing-faith-in-hard-seasons",
    "what-does-the-bible-say-about-alcohol",
  ],
  "bible-guides/christmas-bible-verses": [
    "bible-verses-for-christmas-cards",
    "bible-verses-for-grief-at-christmas",
    "john-3-16-meaning",
    "isaiah-41-10-meaning",
    "bible-verses-about-love",
    "bible-verses-about-hope",
  ],
  "devotionals/advent-bible-reading-plan": [
    "bible-reading-plan",
    "new-testament-reading-plan",
    "one-year-bible-reading-plan",
    "evening-devotional-reflection",
  ],
  "devotionals/bible-reading-plan": [
    "chronological-bible-reading-plan",
    "new-testament-reading-plan",
    "one-year-bible-reading-plan",
    "advent-bible-reading-plan",
  ],
  "devotionals/chronological-bible-reading-plan": [
    "bible-reading-plan",
    "new-testament-reading-plan",
    "one-year-bible-reading-plan",
    "daily-bible-verse-habit",
  ],
  "devotionals/new-testament-reading-plan": [
    "bible-reading-plan",
    "90-day-new-testament-devotional",
    "chronological-bible-reading-plan",
    "daily-bible-verse-habit",
  ],
  "bible-guides/what-is-the-bible": [
    "66-books-of-the-bible",
    "is-the-bible-reliable",
    "how-to-read-the-bible-for-beginners",
    "john-3-16-meaning",
  ],
  "bible-guides/is-the-bible-reliable": [
    "what-is-the-bible",
    "66-books-of-the-bible",
    "how-to-read-the-bible-for-beginners",
    "john-3-16-meaning",
  ],
  "bible-study/does-god-exist": [
    "is-jesus-god",
    "what-is-sola-scriptura",
    "book-of-john-study-guide",
    "psalm-23-meaning",
  ],
  "bible-study/is-jesus-god": [
    "does-god-exist",
    "book-of-john-study-guide",
    "what-is-sola-scriptura",
    "how-to-study-a-bible-passage",
  ],
  "christian-living/why-does-god-allow-suffering": [
    "growing-faith-in-hard-seasons",
    "faith-and-mental-health",
    "everyday-discipleship-christian-life",
    "biblical-wisdom-for-relationships",
  ],
  "bible-guides/john-3-16-meaning": [
    "bible-verses-about-love",
    "john-10-10-meaning",
    "bible-verses-about-gods-promises",
    "jeremiah-29-11-meaning",
  ],
  "bible-guides/jeremiah-29-11-meaning": [
    "bible-verses-about-hope",
    "bible-verses-about-gods-promises",
    "isaiah-41-10-meaning",
    "john-3-16-meaning",
  ],
  "bible-guides/isaiah-41-10-meaning": [
    "bible-verses-about-anxiety-and-worry",
    "philippians-4-6-7-meaning",
    "psalm-91-meaning",
    "bible-verses-about-strength",
  ],
  "bible-guides/philippians-4-6-7-meaning": [
    "bible-verses-about-anxiety-and-worry",
    "isaiah-41-10-meaning",
    "psalm-121-meaning",
    "jeremiah-29-11-meaning",
  ],
  "bible-guides/john-10-10-meaning": [
    "john-3-16-meaning",
    "psalm-91-meaning",
    "bible-verses-about-gods-promises",
    "bible-verses-about-hope",
  ],
  "bible-guides/bible-verses-about-love": [
    "bible-verses-about-gods-promises",
    "bible-verses-about-hope",
    "psalm-91-meaning",
    "bible-verses-about-anxiety-and-worry",
  ],
  "bible-guides/how-to-read-the-bible-for-beginners": [
    "66-books-of-the-bible",
    "bible-verses-about-hope",
    "bible-verses-about-anxiety-and-worry",
    "bible-verses-for-healing",
  ],
  "prayers/lords-prayer-meaning": [
    "morning-prayer-to-start-the-day",
    "prayer-for-anxiety-and-peace",
    "prayer-of-gratitude-and-thanksgiving",
    "prayers-to-strengthen-faith",
  ],
  "prayers/prayer-for-anxiety-and-peace": [
    "prayer-for-peace-and-sleep",
    "prayers-to-strengthen-faith",
    "morning-prayer-to-start-the-day",
    "lords-prayer-meaning",
  ],
  "devotionals/one-year-bible-reading-plan": [
    "daily-bible-verse-habit",
    "90-day-new-testament-devotional",
    "evening-devotional-reflection",
    "weekly-biblical-messages-for-life",
  ],
  "devotionals/random-vs-daily-bible-verse": [
    "daily-bible-verse-habit",
    "one-year-bible-reading-plan",
  ],
  "devotionals/daily-bible-verse-habit": [
    "random-vs-daily-bible-verse",
    "one-year-bible-reading-plan",
  ],
  "bible-study/how-to-study-bible-by-book": [
    "chapter-by-chapter-bible-study-method",
    "book-of-john-study-guide",
    "how-to-study-a-bible-passage",
    "what-is-sola-scriptura",
  ],
  "bible-study/book-of-john-study-guide": [
    "how-to-study-bible-by-book",
    "what-is-sola-scriptura",
    "fruit-of-the-spirit-study",
    "how-to-study-a-bible-passage",
  ],
  "christian-living/christian-marriage-biblical-principles": [
    "bible-verses-about-marriage-and-love",
    "christian-family-life-biblical-guide",
    "biblical-wisdom-for-relationships",
    "bible-verses-about-forgiveness",
  ],
  "christian-living/faith-and-mental-health": [
    "growing-faith-in-hard-seasons",
    "biblical-wisdom-for-relationships",
    "everyday-discipleship-christian-life",
    "bible-verses-for-grief",
  ],
};

/** Flagship slugs when topic clusters are thin (same pillar only). */
const PILLAR_HUB_SLUGS: Record<PillarId, string[]> = {
  bible: [],
  "bible-guides": [
    "christmas-bible-verses",
    "short-bible-verses",
    "1-corinthians-13-meaning",
    "psalm-139-meaning",
    "bible-verses-for-encouragement",
    "proverbs-3-5-6-meaning",
    "what-is-the-bible",
    "is-the-bible-reliable",
    "66-books-of-the-bible",
    "how-to-read-the-bible-for-beginners",
    "bible-verses-about-anxiety-and-worry",
    "bible-verses-about-love",
    "john-3-16-meaning",
    "jeremiah-29-11-meaning",
    "isaiah-41-10-meaning",
    "bible-verses-for-healing",
    "bible-verses-about-hope",
    "psalm-91-meaning",
    "psalm-23-meaning",
    "bible-verses-about-gods-promises",
  ],
  prayers: [
    "how-to-pray",
    "serenity-prayer",
    "lords-prayer-meaning",
    "morning-prayer-to-start-the-day",
    "prayer-for-anxiety-and-peace",
    "prayer-for-healing-and-strength",
    "prayer-for-family-unity",
    "prayer-of-gratitude-and-thanksgiving",
    "prayers-to-strengthen-faith",
    "prayer-for-peace-and-sleep",
  ],
  devotionals: [
    "advent-bible-reading-plan",
    "bible-reading-plan",
    "random-vs-daily-bible-verse",
    "one-year-bible-reading-plan",
    "daily-bible-verse-habit",
    "90-day-new-testament-devotional",
    "evening-devotional-reflection",
    "daily-reflection-messages-scripture",
    "weekly-biblical-messages-for-life",
  ],
  "bible-study": [
    "ten-commandments",
    "the-beatitudes",
    "does-god-exist",
    "is-jesus-god",
    "how-to-study-bible-by-book",
    "book-of-john-study-guide",
    "what-is-sola-scriptura",
    "chapter-by-chapter-bible-study-method",
    "armor-of-god-ephesians-6",
    "psalm-23-meaning",
    "fruit-of-the-spirit-study",
  ],
  protestantism: [
    "romans-road-to-salvation",
    "what-is-the-trinity",
    "what-is-baptism",
    "who-founded-protestantism",
    "what-is-protestantism",
    "martin-luther-reformation-timeline",
    "protestant-vs-catholic-key-differences",
    "five-solas-explained",
    "what-is-the-gospel",
    "calvinism-vs-arminianism",
    "protestant-reformation-history-guide",
    "core-protestant-doctrines",
  ],
  "christian-living": [
    "why-does-god-allow-suffering",
    "what-does-the-bible-say-about-divorce",
    "christian-marriage-biblical-principles",
    "christian-family-life-biblical-guide",
    "faith-and-mental-health",
    "growing-faith-in-hard-seasons",
    "teaching-kids-the-bible-at-home",
    "everyday-discipleship-christian-life",
    "biblical-wisdom-for-relationships",
  ],
};

function slugListToArticles(pillar: string, slugs: string[], excludeSlug: string): ArticleMeta[] {
  return slugs
    .filter((s) => s !== excludeSlug)
    .map((s) => getArticle(pillar, s))
    .filter((a): a is ArticleMeta => Boolean(a));
}

function mergeArticles(
  target: ArticleMeta[],
  incoming: ArticleMeta[],
  limit: number
): ArticleMeta[] {
  const seen = new Set(target.map((a) => a.slug));
  for (const a of incoming) {
    if (target.length >= limit) break;
    if (seen.has(a.slug)) continue;
    seen.add(a.slug);
    target.push(a);
  }
  return target;
}

function relatedFromPillarTopic(article: Pick<ArticleMeta, "pillar" | "slug">, limit: number): ArticleMeta[] {
  const topics = PILLAR_TOPICS[article.pillar as PillarId] ?? [];
  const topic = topics.find((t) => getTopicSlugs(article.pillar, t).includes(article.slug));
  if (!topic) return [];
  return slugListToArticles(article.pillar, getTopicSlugs(article.pillar, topic), article.slug).slice(0, limit);
}

function relatedFromPillarHub(article: Pick<ArticleMeta, "pillar" | "slug">, limit: number): ArticleMeta[] {
  const hubs = PILLAR_HUB_SLUGS[article.pillar as PillarId] ?? [];
  if (!hubs.length) return [];
  return slugListToArticles(article.pillar, hubs, article.slug).slice(0, limit);
}

export function getRelatedArticles(article: Pick<ArticleMeta, "pillar" | "slug">, limit = 5): ArticleMeta[] {
  const key = `${article.pillar}/${article.slug}`;
  let related: ArticleMeta[] = [];

  const curated = RELATED_SLUGS[key] ?? getArticle(article.pillar, article.slug)?.related;
  if (curated?.length) {
    related = mergeArticles(related, slugListToArticles(article.pillar, curated, article.slug), limit);
  }

  if (related.length < limit) {
    related = mergeArticles(related, relatedFromPillarTopic(article, limit), limit);
  }

  if (related.length < limit) {
    related = mergeArticles(related, relatedFromPillarHub(article, limit), limit);
  }

  if (related.length < limit) {
    const rest = getArticlesByPillar(article.pillar).filter((a) => a.slug !== article.slug);
    related = mergeArticles(related, rest, limit);
  }

  return related.slice(0, limit);
}
