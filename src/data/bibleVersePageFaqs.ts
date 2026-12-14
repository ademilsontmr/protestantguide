import type { ArticleFaqItem } from "@/lib/articleEeat";

/** Shared by the React page and the static prerender of /daily-verse. */
export const DAILY_VERSE_PAGE_TITLE = "Bible Verse of the Day: Today's Daily Bible Verse";
export const DAILY_VERSE_PAGE_DESCRIPTION =
  "Today's Bible verse of the day from the Protestant Bible (WEB), with a five-minute guide to read, pray, and meditate on it, plus journal prompts.";

/** Visible FAQ + FAQPage schema for the Bible Verses discovery tools. */
export const DAILY_VERSE_PAGE_FAQS: ArticleFaqItem[] = [
  {
    question: "What is the Verse of the Day on Protestant Guide?",
    answer:
      "It is one passage from the Protestant Bible, shown in the World English Bible (WEB), chosen for the current calendar date. The page prints the quotation, the reference, and a link into the full chapter so prayer starts with Scripture instead of a paraphrase.",
  },
  {
    question: "When does today's Bible verse change?",
    answer:
      "The verse follows the day of the year on your device. After midnight local time, the next date in the 365-day pool appears. Refresh the page if you left it open overnight.",
  },
  {
    question: "Does everyone see the same daily verse?",
    answer:
      "Yes, for the same calendar date. Churches, families, and small groups can read one shared text, then discuss it without hunting for a new quote each morning.",
  },
  {
    question: "Which Bible translation is used?",
    answer:
      "The Verse of the Day quotes the World English Bible, a public-domain Protestant translation of the 66-book canon. Chapter links open that same WEB text in the Holy Bible reader.",
  },
  {
    question: "How is the daily verse chosen?",
    answer:
      "Protestant Guide keeps a fixed pool of 365 passages, one for each day of the year, drawn from across the Old and New Testaments. It is a reading rhythm, not a private revelation or a verse assigned to your name.",
  },
  {
    question: "How should I pray with today's verse?",
    answer:
      "Read the line aloud, name what it says about God, ask for help to obey it, and thank him for Christ. Then open the chapter so the sentence is not cut off from its story. The four-step guide on this page (read, reflect, respond, rest) walks through that pattern in about five minutes.",
  },
  {
    question: "Is one verse enough Bible reading for the day?",
    answer:
      "It is a faithful start, not the whole meal. Use it to begin, then read the paragraph or chapter around it. When a month of daily verses has built the habit, read one book straight through or follow the [one-year Bible reading plan](/devotionals/one-year-bible-reading-plan).",
  },
  {
    question: "Is meditating on a Bible verse biblical for Protestants?",
    answer:
      "Yes. In Scripture, meditating means filling your mind with what God has said (Joshua 1:8; Psalm 1:2), not emptying it. The aim is to chew on the text until it shapes prayer and obedience, not to reach a blank inner state.",
  },
  {
    question: "How is this different from a random Bible verse?",
    answer:
      "The daily verse stays put for the whole date so you can return to the same words. The [random Bible verse](/random-bible-verse) tool draws a new passage when you ask for one. Both live in the [Bible Verses hub](/bible-verses).",
  },
];

export const RANDOM_VERSE_PAGE_FAQS: ArticleFaqItem[] = [
  {
    question: "What does the random Bible verse tool do?",
    answer:
      "It shows one passage from Protestant Guide's Protestant Scripture pool and lets you request another. Each result includes the WEB wording, the reference, and a button to open that chapter in the Holy Bible.",
  },
  {
    question: "Is a random verse a way to get a personal prophecy?",
    answer:
      "No. Scripture is God's Word for the church, not a coin flip about your afternoon. Read the verse in its chapter, and do not treat a surprise text as a secret message about a decision. Compare this with the [random versus daily verse guide](/devotionals/random-vs-daily-bible-verse).",
  },
  {
    question: "Which books can appear?",
    answer:
      "Draws come from the 66-book Protestant canon—Law, Prophets, Writings, Gospels, and Epistles—using the same curated WEB pool as the Verse of the Day. The tool does not pull from apocryphal books.",
  },
  {
    question: "Can I get another verse right away?",
    answer:
      "Yes. Use New random verse. The page stays in place and replaces the quotation. If a line is hard, stay with it and open the chapter instead of skipping until a softer sentence appears.",
  },
  {
    question: "Will the same verse show up twice?",
    answer:
      "It can. The pool is large, but a new draw is independent. Repeats are a chance to slow down, not a sign that the tool failed.",
  },
  {
    question: "How should I use a surprise passage?",
    answer:
      "Read it twice, write the reference, and ask what the nearby verses are doing. Memorize a short line only after you have seen its context. Then pray in your own words about what the text actually says.",
  },
  {
    question: "Where do I read the rest of the chapter?",
    answer:
      "Select the reference or Read this chapter. That opens the WEB chapter in the [Holy Bible](/bible) so the verse is not stranded as a slogan.",
  },
  {
    question: "When is the Verse of the Day a better choice?",
    answer:
      "Use today's verse when you want one shared text for the date—family breakfast, a group chat, or a journal you can revisit tonight. Use random verse when you want a fresh prompt. Start from the [Bible Verses hub](/bible-verses) if you are unsure.",
  },
];

export const BIBLE_VERSES_HUB_FAQS: ArticleFaqItem[] = [
  {
    question: "What is the Bible Verses section?",
    answer:
      "It is Protestant Guide's front door for Scripture discovery: [Verse of the Day](/daily-verse), a [random Bible verse](/random-bible-verse), topical verse guides, and short Psalm studies. Every path points back to the Protestant canon rather than loose quotations.",
  },
  {
    question: "Which topics have their own verse guides?",
    answer:
      "Hope, strength, anxiety and worry, healing, God's promises, forgiveness, grief, and love and marriage. Each guide collects passages with context so a topic search does not collapse into a poster of single lines.",
  },
  {
    question: "Are these pages full Bible studies?",
    answer:
      "The hub itself is a map. Topic and Psalm links open longer articles with explanations you can read slowly. The daily and random tools are short on purpose: they hand you a text and send you into the chapter.",
  },
  {
    question: "Which Psalms have dedicated guides here?",
    answer:
      "Psalm 23 (the shepherd study), Psalm 91 (protection), and Psalm 121 (help on the road) are listed on this page. Other Psalms are read chapter by chapter in the Holy Bible.",
  },
  {
    question: "What translation do the verse tools use?",
    answer:
      "Verse of the Day and Random Bible Verse quote the World English Bible (WEB). Topic articles may discuss familiar English wording and still link you to the chapter reader.",
  },
  {
    question: "Where should a new Bible reader start?",
    answer:
      "Open today's verse, read the chapter it comes from, and pick one topic that matches a real question—anxiety, hope, or grief. Then keep a book going, such as Mark or Psalms, in the [Holy Bible](/bible).",
  },
  {
    question: "How do these guides relate to the online Bible?",
    answer:
      "Guides explain and gather texts. The Holy Bible reader is where you read whole chapters in order. Use both: a topic page to find a trail, the reader to walk it.",
  },
  {
    question: "Who prepares Protestant Guide verse pages?",
    answer:
      "The Protestant Guide editorial team writes and reviews guides for Scripture accuracy and plain English. The daily pool is a published reading list, not an unsigned feed of trending quotes.",
  },
];
