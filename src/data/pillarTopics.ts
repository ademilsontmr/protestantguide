import type { PillarId } from "@/lib/pillars";

export type PillarTopic = {
  id: string;
  title: string;
  description: string;
  /** Article slugs within this pillar */
  articleSlugs: string[];
};

export const PILLAR_TOPICS: Record<PillarId, PillarTopic[]> = {
  bible: [
    {
      id: "canon-reading",
      title: "Canon & how to read",
      description: "The 66-book Protestant Bible, translations, and habits for new readers.",
      articleSlugs: [
        "66-books-of-the-bible",
        "how-to-read-the-bible-for-beginners",
        "bible-verses-about-strength",
        "psalm-91-meaning",
        "psalm-121-meaning",
        "bible-verses-about-gods-promises",
        "bible-verses-about-love",
        "bible-verses-about-hope",
        "bible-verses-about-anxiety-and-worry",
        "bible-verses-for-healing",
      ],
    },
    {
      id: "famous-verses",
      title: "Most searched verses explained",
      description: "The best-known single verses read in context: John 3:16, Jeremiah 29:11, Isaiah 41:10, and more.",
      articleSlugs: [
        "john-3-16-meaning",
        "jeremiah-29-11-meaning",
        "isaiah-41-10-meaning",
        "philippians-4-6-7-meaning",
        "john-10-10-meaning",
        "psalm-91-meaning",
        "proverbs-3-5-6-meaning",
        "joshua-1-9-meaning",
        "romans-8-28-meaning",
        "isaiah-40-31-meaning",
        "matthew-6-33-meaning",
        "psalm-46-10-meaning",
        "john-14-6-meaning",
        "2-timothy-1-7-meaning",
        "matthew-11-28-30-meaning",
        "hebrews-11-1-meaning",
        "romans-12-2-meaning",
        "philippians-4-19-meaning",
      ],
    },
    {
      id: "great-chapters",
      title: "Great chapters of the Bible",
      description: "The love chapter, the Proverbs 31 woman, a time for everything, Psalm 139, Psalm 27, and Isaiah 53.",
      articleSlugs: [
        "1-corinthians-13-meaning",
        "proverbs-31-woman",
        "ecclesiastes-3-meaning",
        "psalm-139-meaning",
        "psalm-27-meaning",
        "isaiah-53-meaning",
      ],
    },
    {
      id: "verses-by-topic",
      title: "Bible verses by topic",
      description: "Encouragement, peace, faith, friendship, comfort in death, and easy verses for kids.",
      articleSlugs: [
        "bible-verses-for-encouragement",
        "bible-verses-about-peace",
        "bible-verses-about-faith",
        "bible-verses-about-friendship",
        "bible-verses-about-death-and-heaven",
        "bible-verses-for-kids",
        "short-bible-verses",
        "bible-verses-about-thankfulness",
        "bible-verses-about-fear",
        "bible-verses-for-women",
      ],
    },
    {
      id: "occasions",
      title: "Verses for special occasions",
      description: "Scripture for birthdays, weddings, graduations, and every morning—free to print and share.",
      articleSlugs: ["birthday-bible-verses", "wedding-bible-verses", "good-morning-bible-verses", "bible-verses-for-graduation"],
    },
    {
      id: "trusting-scripture",
      title: "What the Bible is & why trust it",
      description: "Plain answers for newcomers and skeptics: what Scripture is and how we know it is reliable.",
      articleSlugs: ["what-is-the-bible", "is-the-bible-reliable", "66-books-of-the-bible"],
    },
    {
      id: "christmas",
      title: "Christmas & Advent",
      description: "The prophecies and Gospel accounts of Christ's birth, with a daily Advent reading plan.",
      articleSlugs: ["christmas-bible-verses", "john-3-16-meaning", "isaiah-41-10-meaning"],
    },
  ],
  prayers: [
    {
      id: "learn-to-pray",
      title: "Learning to pray",
      description: "How to pray, the Serenity Prayer, and short prayers for meals and bedtime.",
      articleSlugs: ["how-to-pray", "serenity-prayer", "prayer-before-meals", "bedtime-prayer", "lords-prayer-meaning"],
    },
    {
      id: "healing",
      title: "Prayers for healing",
      description: "Scripture-shaped prayers when body, mind, or community needs God's restoring hand.",
      articleSlugs: [
        "prayer-for-healing-and-strength",
        "lords-prayer-meaning",
        "prayers-to-strengthen-faith",
        "prayer-for-peace-and-sleep",
      ],
    },
    {
      id: "protection",
      title: "Prayers for protection",
      description: "Ask God for refuge, wisdom, and spiritual armor for you and your household.",
      articleSlugs: [
        "prayer-for-protection-and-safety",
        "lords-prayer-meaning",
        "prayer-for-peace-and-sleep",
      ],
    },
    {
      id: "family",
      title: "Prayers for family",
      description: "Intercede for spouse, children, parents, and unity in Christ-centered homes.",
      articleSlugs: [
        "prayer-for-family-unity",
        "morning-prayer-to-start-the-day",
        "prayer-for-protection-and-safety",
        "lords-prayer-meaning",
      ],
    },
    {
      id: "anxiety",
      title: "Prayers for anxiety & peace",
      description: "Biblical patterns for worry, panic, and sleepless nights—truth over fear.",
      articleSlugs: [
        "prayer-for-anxiety-and-peace",
        "prayer-for-peace-and-sleep",
        "morning-prayer-to-start-the-day",
        "prayers-to-strengthen-faith",
      ],
    },
    {
      id: "stewardship",
      title: "Stewardship & daily needs",
      description: "Money, work, and contentment—prayers shaped by Matthew 6 and Proverbs.",
      articleSlugs: [
        "prayer-for-finances",
        "prayer-of-gratitude-and-thanksgiving",
        "morning-prayer-to-start-the-day",
      ],
    },
    {
      id: "gratitude",
      title: "Prayers of gratitude",
      description: "Thanksgiving prayers that fight entitlement and deepen joy in Christ.",
      articleSlugs: [
        "prayer-of-gratitude-and-thanksgiving",
        "lords-prayer-meaning",
        "morning-prayer-to-start-the-day",
        "prayer-for-family-unity",
      ],
    },
    {
      id: "faith",
      title: "Strengthening faith",
      description: "When belief feels thin—petitions rooted in God's promises, not performance.",
      articleSlugs: [
        "prayers-to-strengthen-faith",
        "lords-prayer-meaning",
        "prayer-for-healing-and-strength",
        "prayer-for-anxiety-and-peace",
      ],
    },
  ],
  devotionals: [
    {
      id: "daily",
      title: "Daily reflections",
      description: "Short, repeatable rhythms: one passage, one prayer, one step of obedience.",
      articleSlugs: [
        "daily-bible-verse-guide",
        "bible-verse-of-the-day",
        "random-vs-daily-bible-verse",
        "daily-bible-verse-habit",
        "evening-devotional-reflection",
        "daily-reflection-messages-scripture",
        "weekly-biblical-messages-for-life",
      ],
    },
    {
      id: "plans",
      title: "Reading plans",
      description: "Year-long and seasonal Scripture schedules for whole-Bible literacy.",
      articleSlugs: [
        "advent-bible-reading-plan",
        "bible-reading-plan-2027",
        "one-year-bible-reading-plan",
        "90-day-new-testament-devotional",
        "daily-bible-verse-habit",
        "evening-devotional-reflection",
      ],
    },
    {
      id: "messages",
      title: "Biblical messages",
      description: "Gospel-centered themes for weekdays—hope, holiness, and the fruit of the Spirit.",
      articleSlugs: ["weekly-biblical-messages-for-life"],
    },
  ],
  "bible-study": [
    {
      id: "book",
      title: "Study by book",
      description: "Outlines, context, and themes for entire biblical books.",
      articleSlugs: [
        "book-of-john-study-guide",
        "how-to-study-bible-by-book",
        "chapter-by-chapter-bible-study-method",
        "major-bible-characters-study-guide",
      ],
    },
    {
      id: "chapter",
      title: "Study by chapter",
      description: "Observation, interpretation, and application one chapter at a time.",
      articleSlugs: [
        "chapter-by-chapter-bible-study-method",
        "how-to-study-a-bible-passage",
        "how-to-study-bible-by-book",
      ],
    },
    {
      id: "character",
      title: "Bible characters",
      description: "Faith and failure in the lives God used across redemptive history.",
      articleSlugs: [
        "major-bible-characters-study-guide",
        "book-of-john-study-guide",
        "topical-bible-study-themes",
      ],
    },
    {
      id: "passage",
      title: "Passage studies",
      description: "Dig into a single paragraph with context, cross-references, and Christ-centered focus.",
      articleSlugs: [
        "how-to-study-a-bible-passage",
        "what-is-sola-scriptura",
        "philippians-4-13-meaning",
        "psalm-23-meaning",
        "armor-of-god-ephesians-6",
      ],
    },
    {
      id: "theme",
      title: "Topical & thematic",
      description: "Trace one doctrine or virtue across the Protestant canon.",
      articleSlugs: [
        "fruit-of-the-spirit-study",
        "topical-bible-study-themes",
        "what-is-sola-scriptura",
        "philippians-4-13-meaning",
      ],
    },
    {
      id: "big-questions",
      title: "Big questions about God",
      description: "The most searched faith questions—God's existence and the deity of Christ—answered from Scripture.",
      articleSlugs: ["does-god-exist", "is-jesus-god"],
    },
    {
      id: "great-passages",
      title: "Great passages",
      description: "The Ten Commandments and the Beatitudes explained line by line.",
      articleSlugs: ["ten-commandments", "the-beatitudes", "the-great-commission"],
    },
  ],
  protestantism: [
    {
      id: "basic-doctrines",
      title: "Basic Christian doctrines",
      description: "The Trinity, the Holy Spirit, baptism, heaven, and the end times from a Protestant view.",
      articleSlugs: ["romans-road-to-salvation", "what-is-the-trinity", "who-is-the-holy-spirit", "what-is-baptism", "what-is-heaven", "rapture-and-end-times"],
    },
    {
      id: "reformation",
      title: "Reformation history",
      description: "From Wittenberg to the modern church—why Protestants still say Sola Scriptura.",
      articleSlugs: [
        "who-founded-protestantism",
        "martin-luther-reformation-timeline",
        "protestant-reformation-history-guide",
      ],
    },
    {
      id: "denominations",
      title: "Denominations",
      description: "Lutheran, Reformed, Baptist, Anglican, Pentecostal—family resemblances and distinctives.",
      articleSlugs: [
        "main-protestant-denominations-explained",
        "lutheran-church-tradition-explained",
        "baptist-church-tradition-explained",
        "pentecostal-church-tradition-explained",
        "baptist-methodist-lutheran-differences",
      ],
    },
    {
      id: "doctrine",
      title: "Core doctrines",
      description: "Scripture, grace, faith, Christ, church, and last things in Protestant confession.",
      articleSlugs: [
        "five-solas-explained",
        "core-protestant-doctrines",
        "what-is-protestantism",
        "what-is-the-gospel",
        "calvinism-vs-arminianism",
        "protestant-vs-catholic-key-differences",
      ],
    },
    {
      id: "reformers",
      title: "Reformers & leaders",
      description: "Luther, Calvin, Zwingli, Knox, and the women and laypeople who spread Reformation fire.",
      articleSlugs: ["who-founded-protestantism", "key-reformation-leaders-beyond-luther", "martin-luther-reformation-timeline"],
    },
    {
      id: "reformer-biographies",
      title: "Biographies: Reformers & Bible translators",
      description: "Wycliffe, Hus, Tyndale, Zwingli, Calvin, Knox, and the translators of the Reina-Valera Bible.",
      articleSlugs: [
        "john-wycliffe-biography",
        "jan-hus-biography",
        "ulrich-zwingli-biography",
        "william-tyndale-biography",
        "john-calvin-biography",
        "john-knox-biography",
        "casiodoro-de-reina-biography",
        "cipriano-de-valera-biography",
      ],
    },
    {
      id: "revival-biographies",
      title: "Biographies: Revival preachers & missionaries",
      description: "Edwards, Whitefield, Wesley, Carey, Spurgeon, Hudson Taylor, and Moody—awakening and the gospel to the nations.",
      articleSlugs: [
        "jonathan-edwards-biography",
        "george-whitefield-biography",
        "john-wesley-biography",
        "william-carey-biography",
        "charles-spurgeon-biography",
        "hudson-taylor-biography",
        "dwight-l-moody-biography",
      ],
    },
    {
      id: "modern-biographies",
      title: "Biographies: Twentieth-century voices",
      description: "Bonhoeffer, C. S. Lewis, and Billy Graham—costly discipleship, reasoned faith, and mass evangelism.",
      articleSlugs: ["dietrich-bonhoeffer-biography", "c-s-lewis-biography", "billy-graham-biography"],
    },
  ],
  "christian-living": [
    {
      id: "what-bible-says",
      title: "What does the Bible say about…",
      description: "Tattoos, divorce, alcohol, and tithing—what Scripture teaches and where Protestants differ.",
      articleSlugs: [
        "what-does-the-bible-say-about-tattoos",
        "what-does-the-bible-say-about-divorce",
        "what-does-the-bible-say-about-alcohol",
        "what-does-the-bible-say-about-tithing",
      ],
    },
    {
      id: "family",
      title: "Family life",
      description: "Household worship, boundaries, and generational faithfulness.",
      articleSlugs: [
        "christian-family-life-biblical-guide",
        "teaching-kids-the-bible-at-home",
        "christian-marriage-biblical-principles",
        "everyday-discipleship-christian-life",
      ],
    },
    {
      id: "marriage",
      title: "Marriage",
      description: "Covenant love, forgiveness, and roles under Christ—not culture's mood.",
      articleSlugs: ["christian-marriage-biblical-principles", "bible-verses-about-marriage-and-love"],
    },
    {
      id: "faith",
      title: "Growing faith",
      description: "Doubts, dry seasons, and habits that keep you near the means of grace.",
      articleSlugs: ["growing-faith-in-hard-seasons", "faith-and-mental-health", "why-does-god-allow-suffering"],
    },
    {
      id: "relationships",
      title: "Relationships",
      description: "Friendship, forgiveness, boundaries, and speaking truth in love.",
      articleSlugs: [
        "biblical-wisdom-for-relationships",
        "bible-verses-about-forgiveness",
        "bible-verses-for-grief",
      ],
    },
    {
      id: "teaching",
      title: "Teaching & discipleship",
      description: "Mentoring others and being mentored in local church life.",
      articleSlugs: ["everyday-discipleship-christian-life"],
    },
    {
      id: "life",
      title: "Everyday Christian life",
      description: "Work, money, rest, and ordinary holiness in a distracted age.",
      articleSlugs: ["everyday-discipleship-christian-life", "faith-and-mental-health"],
    },
  ],
};

export function topicForArticle(pillar: PillarId, slug: string): PillarTopic | undefined {
  return PILLAR_TOPICS[pillar]?.find((t) => t.articleSlugs.includes(slug));
}
