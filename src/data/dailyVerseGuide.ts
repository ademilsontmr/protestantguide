import type { ContentBlock } from "@/data/articleTypes";

/**
 * Guide shown under today's verse on /daily-verse.
 * Consolidates the former /devotionals/daily-bible-verse-guide and
 * /devotionals/bible-verse-of-the-day articles (both now 301 to /daily-verse/),
 * so one page owns "bible verse of the day" / "daily bible verse" searches.
 */
export const DAILY_VERSE_GUIDE_BLOCKS: ContentBlock[] = [
  {
    type: "h2",
    text: "What a daily Bible verse is (and is not)",
  },
  {
    type: "p",
    text: "A daily Bible verse is one passage set aside for a given date, for prayer, memorizing, or sharing. Many people look one up each morning to hear from God before the inbox and the news take over, and the instinct runs deep in Protestant history: Luther told households to read Scripture and the catechism at the table, and Puritan homes kept a verse by the bed. The verse above comes from the sixty-six books of the Protestant Bible, quoted in the public-domain World English Bible (WEB).",
  },
  {
    type: "p",
    text: "The Protestant difference lies in how the verse is read: as God-breathed Word (2 Timothy 3:16), understood inside its passage rather than plucked out like a fortune-cookie slip. A healthy habit keeps asking who wrote this, who first received it, and how it points to Christ. That is why every verse here links to its full chapter.",
  },
  {
    type: "h2",
    text: "Why the habit still matters",
  },
  {
    type: "ul",
    items: [
      "Attention: a single verse fits into a bus ride, a hospital shift, or the school run.",
      "Memory: a year of repetition stores God's words in the heart (Psalm 119:11).",
      "Unity: everyone sees the same verse on the same date, so a family or small group can talk through one passage.",
      "Witness: a verse shared with a line of context does more good than a vague inspirational graphic.",
      "Care: topical studies on grief, hope, or anxiety work well alongside one steady anchor verse.",
    ],
  },
  {
    type: "h2",
    text: "How to pray with the verse of the day",
  },
  {
    type: "p",
    text: "A lock-screen verse that is never prayed is just décor. Protestant meditation has always been full of words: the Puritans turned a text over until it warmed into love and then action. Sit upright, put the phone face-down unless it shows the text, and ask the Spirit who inspired Scripture to open your eyes (Psalm 119:18). Then work through four short steps.",
  },
  {
    type: "h3",
    text: "1. Read",
  },
  {
    type: "p",
    text: "Read today's verse silently, then out loud. Open the chapter with the button under the verse and read what comes just before and after, because you should never meditate on a sentence before you have seen where it lives.",
  },
  {
    type: "h3",
    text: "2. Reflect",
  },
  {
    type: "ul",
    items: [
      "Which word or phrase stands out?",
      "What does the passage show you about God, sin, or grace?",
      "Which fear or sin does it bring to light, and which promise can you hold on to?",
      "Where does it sit in the larger story of the gospel?",
    ],
  },
  {
    type: "h3",
    text: "3. Respond",
  },
  {
    type: "p",
    text: "Talk to God in ordinary words. If the verse convicts you, confess; if it comforts you, give thanks; if it brings someone to mind, pray for them. When you cannot find words, lean on the phrases of [the Lord's Prayer](/prayers/lords-prayer-meaning). Then choose one act of obedience to do before lunch, such as an apology, a gift, or a word of encouragement.",
  },
  {
    type: "h3",
    text: "4. Rest",
  },
  {
    type: "p",
    text: "Spend thirty silent seconds enjoying who God is, not producing a feeling but letting truth settle. Come back to the same verse over lunch and again at bedtime; hearing the same words repeatedly is how the sheep learn to know the Shepherd's voice.",
  },
  {
    type: "h2",
    text: "A five-minute example with Philippians 4:6–7",
  },
  {
    type: "p",
    text: "Say the verse is Paul's charge to be anxious about nothing. Read it twice, then open Philippians 4 and recall that Paul wrote as a prisoner, so the promise is not naive. Reflecting, “with thanksgiving” may catch you, exposing how often your requests come with no thanks. Respond by naming three worries aloud and pairing each with something concrete from this week to thank God for. Rest by picturing God's peace standing guard over heart and mind, a soldier's image Paul chose on purpose.",
  },
  {
    type: "ul",
    items: [
      "First minute: read the verse slowly and scan the paragraph around it.",
      "Second and third minutes: write out answers to the reflection questions instead of only thinking them.",
      "Fourth minute: pray the verse back to God in terms of your own situation.",
      "Fifth minute: be still, then note one step to take and one person to pray for.",
    ],
  },
  {
    type: "h2",
    text: "Journal prompts for today's verse",
  },
  {
    type: "ul",
    items: [
      "The phrase that stuck with me today…",
      "Today God is showing me that He is…",
      "I need to turn away from…",
      "I am grateful to God for…",
      "I will help or serve…",
    ],
  },
  {
    type: "h2",
    text: "Prayers that fit common themes",
  },
  {
    type: "p",
    text: "If the verse speaks of peace, follow it with the [prayer for anxiety and peace](/prayers/prayer-for-anxiety-and-peace). If it points to God's provision, turn it into a [prayer of gratitude](/prayers/prayer-of-gratitude-and-thanksgiving). In the morning, pair it with a [morning prayer](/prayers/morning-prayer-to-start-the-day); at night, move into an [evening devotional reflection](/devotionals/evening-devotional-reflection) rather than scrolling through bad news.",
  },
  {
    type: "h2",
    text: "Sharing the verse with family and friends",
  },
  {
    type: "p",
    text: "Parents can read the verse at breakfast and let younger children draw it. In a group chat, one person restates it in their own words, another prays it, and a third suggests a way to live it out. Text a friend the verse with a sentence of context, as invitation rather than argument. Teens bored by routine may prefer the [random Bible verse](/random-bible-verse) tool, and new Christians should pair short daily readings with a [90-day New Testament plan](/devotionals/90-day-new-testament-devotional).",
  },
  {
    type: "h2",
    text: "From one verse to a whole chapter",
  },
  {
    type: "p",
    text: "Once you have used the daily verse for a month, choose a single book, such as Mark, Philippians, or Psalms, and read it straight through in the [Holy Bible](/bible). On Saturdays, work through the questions from the [chapter-by-chapter Bible study](/bible-study/chapter-by-chapter-bible-study-method) guide, and when single verses no longer feel like enough, move to the [one-year Bible reading plan](/devotionals/one-year-bible-reading-plan).",
  },
  {
    type: "h2",
    text: "When the verse feels dry, and other cautions",
  },
  {
    type: "p",
    text: "Flat days train faithfulness. Stay with the passage, or try a random verse for a change and return tomorrow; if dryness lasts for weeks, bring the verse to your small group or pastor. Out of context, a verse can be bent into prosperity hype or quiet legalism, so Protestants tie private devotion to preaching, the sacraments or ordinances, and church accountability. If the habit has begun replacing Sunday worship, rebalance. If it never leads to repentance, ask whether you are collecting stickers instead of meeting Christ.",
  },
  {
    type: "h2",
    text: "Keep going",
  },
  {
    type: "ul",
    items: [
      "[How to build a daily Bible reading habit](/devotionals/daily-bible-verse-habit): help with consistency and missed days.",
      "[Random vs daily verse](/devotionals/random-vs-daily-bible-verse): when each tool helps most.",
      "[Bible Verses hub](/bible-verses): topical collections such as [hope](/bible-guides/bible-verses-about-hope) and [anxiety and worry](/bible-guides/bible-verses-about-anxiety-and-worry).",
      "[Psalm 23 study](/bible-study/psalm-23-meaning): for days you long for the Shepherd psalm.",
    ],
  },
];
