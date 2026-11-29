import type { ProtestantArticle } from "../articleTypes";

/**
 * Seasonal cluster: Christmas verses, Advent 2026 reading plan, and the 2027 Bible reading plan.
 * Advent 2026 begins Sunday, November 29; Christmas Day 2026 is a Friday; January 1, 2027 is a Friday.
 * Scripture quotations: World English Bible (public domain).
 */

const WEB_SOURCE = {
  label: "World English Bible (public domain) — eBible.org",
  url: "https://ebible.org/web/",
};

export const christmasSeasonArticles: ProtestantArticle[] = [
  {
    pillar: "bible",
    slug: "christmas-bible-verses",
    title: "Christmas Bible Verses: The Story of Jesus' Birth",
    description:
      "Christmas Bible verses from Isaiah 9:6 and Micah 5:2 to Matthew 1 and Luke 2, quoted in the WEB with brief notes for cards, devotions, and church services.",
    keywords:
      "christmas bible verses, scripture about jesus being born, nativity story verses, christmas card bible verses, old testament prophecies of christmas",
    published: "2026-11-24",
    updated: "2026-11-29",
    updateNote: "Rewritten with fresh explanations, topic-specific sources, and new internal links.",
    readMinutes: 9,
    faq: [
      {
        q: "What is the best-known Christmas Bible verse?",
        a: "The passage read most often is the angel’s message in Luke 2:10–11: \"Don't be afraid, for behold, I bring you good news of great joy which will be to all the people. For there is born to you today, in David's city, a Savior, who is Christ the Lord.\" Isaiah 9:6 and John 3:16 are close behind in popularity.",
      },
      {
        q: "Where in the Bible is the Christmas story found?",
        a: "Two Gospels narrate the birth: Matthew 1:18–2:12 and Luke 1:26–2:20. John 1:1–14 then explains what it means, that the eternal Word took on flesh.",
      },
      {
        q: "Which Old Testament passages foretell the birth of Jesus?",
        a: "The central prophecies are Isaiah 7:14, where the virgin conceives; Isaiah 9:6, where a child is born and a son given; and Micah 5:2, which names Bethlehem as the ruler’s birthplace. Matthew cites both Isaiah 7:14 and Micah 5:2 word for word.",
      },
      {
        q: "What short Christmas verse works well in a card?",
        a: "Three favorites fit easily: Matthew 1:23 (\"God with us\"), Luke 2:14 (\"Glory to God in the highest, on earth peace, good will toward men\"), and 2 Corinthians 9:15 (\"thanks be to God for his unspeakable gift!\").",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Baptist Press — Most popular Bible verses during Christmas (YouVersion data)",
        url: "https://www.baptistpress.com/resource-library/bptoolbox/most-popular-bible-verses-during-christmas/",
      },
      {
        label: "Bible Gateway — Luke 2",
        url: "https://www.biblegateway.com/passage/?search=Luke+2&version=WEB",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "As December arrives, more people open the Bible, and search for it, than at almost any other time of year, wanting the words that stand behind the carols, the greeting cards, and the candlelight services. According to YouVersion’s seasonal data, the same passages from Matthew and Luke rise to the top every Christmas. Below you will find the best-loved Christmas Bible verses, quoted from the public-domain World English Bible and set out in the order of the story itself: the ancient promises first, then the angel’s news, the night in Bethlehem, and finally what it all means. They work equally well for family devotions, slides at church, a social media post, or a handwritten card.",
      },
      {
        type: "h2",
        text: "Promises before the manger",
      },
      {
        type: "p",
        text: "The Christmas story starts long before Bethlehem. Its first hint comes in Genesis 3:15, where God says the woman’s offspring will crush the serpent’s head, and the thread runs on through centuries of prophets. When the earliest Christians looked at Jesus’ birth, they saw these particular promises coming true.",
      },
      {
        type: "ul",
        items: [
          "Isaiah 9:6 — \"For a child is born to us. A son is given to us; and the government will be on his shoulders. His name will be called Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace.\"",
          "Isaiah 9:2 — \"The people who walked in darkness have seen a great light. The light has shined on those who lived in the land of the shadow of death.\"",
          "Isaiah 7:14 — \"Therefore the Lord himself will give you a sign. Behold, the virgin will conceive, and bear a son, and shall call his name Immanuel.\"",
          "Micah 5:2 — \"But you, Bethlehem Ephrathah, being small among the clans of Judah, out of you one will come out to me that is to be ruler in Israel; whose goings out are from of old, from ancient times.\"",
          "Isaiah 60:1 — \"Arise, shine; for your light has come, and Yahweh's glory has risen on you.\"",
        ],
      },
      {
        type: "h3",
        text: "Isaiah 9:6 — one child, four names",
      },
      {
        type: "p",
        text: "Roughly seven centuries before Jesus, as Assyria was overrunning Israel’s northern tribes, Isaiah announced a child who would carry four names. He would be Wonderful Counselor, a king of flawless wisdom; Mighty God, the very title Isaiah gives to God in 10:21; Everlasting Father, a ruler who never stops caring for his people; and Prince of Peace, the one who puts an end to war and restores shalom. Those names are too large for any merely human king. Christians find them fulfilled in Jesus, truly God and truly man. Handel’s Messiah set the verse to music, and it remains one of the most quoted lines of the season.",
      },
      {
        type: "h2",
        text: "The angel’s announcements",
      },
      {
        type: "ul",
        items: [
          "Luke 1:30–31 — \"Don't be afraid, Mary, for you have found favor with God. Behold, you will conceive in your womb and give birth to a son, and shall name him 'Jesus.'\"",
          "Luke 1:32–33 — \"He will be great and will be called the Son of the Most High... There will be no end to his Kingdom.\"",
          "Matthew 1:21 — \"She shall give birth to a son. You shall name him Jesus, for it is he who shall save his people from their sins.\"",
          "Matthew 1:23 — \"Behold, the virgin shall be with child, and shall give birth to a son. They shall call his name Immanuel; which is, being interpreted, 'God with us.'\"",
          "Luke 1:46–47 — Mary said, \"My soul magnifies the Lord. My spirit has rejoiced in God my Savior.\"",
        ],
      },
      {
        type: "p",
        text: "“Jesus” comes to us through Greek from the Hebrew name Joshua, meaning “Yahweh saves,” and the angel spells out its meaning for Joseph: this child will save his people from their sins. So at its heart Christmas celebrates a rescuer, not simply a gentle baby. In the Magnificat, her song in Luke 1:46–55, Mary praises a God who raises up the lowly and fills hungry people with good things.",
      },
      {
        type: "h2",
        text: "The night in Bethlehem",
      },
      {
        type: "ul",
        items: [
          "Luke 2:7 — \"She gave birth to her firstborn son. She wrapped him in bands of cloth, and laid him in a feeding trough, because there was no room for them in the inn.\"",
          "Luke 2:10–11 — \"Don't be afraid, for behold, I bring you good news of great joy which will be to all the people. For there is born to you today, in David's city, a Savior, who is Christ the Lord.\"",
          "Luke 2:12 — \"This is the sign to you: you will find a baby wrapped in strips of cloth, lying in a feeding trough.\"",
          "Luke 2:14 — \"Glory to God in the highest, on earth peace, good will toward men.\"",
          "Luke 2:19 — \"But Mary kept all these sayings, pondering them in her heart.\"",
        ],
      },
      {
        type: "h3",
        text: "Luke 2:10–11 — news for the night shift",
      },
      {
        type: "p",
        text: "God sent the news first to shepherds keeping watch through the night, men of such low standing that some courts would not even accept their testimony. In a single sentence the angel calls the baby Savior, Christ (the long-promised Messiah), and Lord (the word the Greek Old Testament uses for God). And the proof he offers is surprisingly ordinary: an infant lying in a feeding trough meant for animals. The King of glory came in a way that put him within reach of everyone, poor or rich.",
      },
      {
        type: "h2",
        text: "The wise men",
      },
      {
        type: "p",
        text: "In Matthew 2, magi from the east follow a star first to Jerusalem and then on to Bethlehem. \"When they saw the star, they rejoiced with exceedingly great joy. They came into the house and saw the young child with Mary, his mother, and they fell down and worshiped him\" (Matthew 2:10–11). Christians have long seen in their gold, frankincense, and myrrh a picture of Jesus as king, as God, and as the one who would die. The church remembers their visit at Epiphany on January 6, a reminder that the child born in Israel came for every nation.",
      },
      {
        type: "h2",
        text: "What Christmas means",
      },
      {
        type: "ul",
        items: [
          "John 1:14 — \"The Word became flesh, and lived among us. We saw his glory, such glory as of the one and only Son of the Father, full of grace and truth.\"",
          "Galatians 4:4–5 — \"When the fullness of the time came, God sent out his Son, born to a woman, born under the law, that he might redeem those who were under the law, that we might receive the adoption of children.\"",
          "1 Timothy 1:15 — \"Christ Jesus came into the world to save sinners, of whom I am chief.\"",
          "Titus 2:11 — \"For the grace of God has appeared, bringing salvation to all men.\"",
          "2 Corinthians 9:15 — \"Now thanks be to God for his unspeakable gift!\"",
        ],
      },
      {
        type: "p",
        text: "Here the Bible tells us why the birth matters so much. In the incarnation, God’s eternal Son took on genuine human flesh so that he could live the obedient life we never managed and die the death our sins had earned. The manger leads to the cross, and the cross to the empty tomb. That is also why John 3:16, searched more than any other verse in the world, belongs among the Christmas verses: God loved the world so much that he gave his Son.",
      },
      {
        type: "h2",
        text: "Short Christmas verses for cards and posts",
      },
      {
        type: "ul",
        items: [
          "\"God with us.\" — Matthew 1:23",
          "\"Glory to God in the highest, on earth peace, good will toward men.\" — Luke 2:14",
          "\"Thanks be to God for his unspeakable gift!\" — 2 Corinthians 9:15",
          "\"The true light that enlightens everyone was coming into the world.\" — John 1:9",
          "\"For a child is born to us. A son is given to us.\" — Isaiah 9:6",
          "\"They rejoiced with exceedingly great joy.\" — Matthew 2:10",
        ],
      },
      {
        type: "p",
        text: "Every quotation here is taken from the World English Bible, which is public domain, so you are free to print, copy, and share them. If you want a daily pattern for the weeks before December 25, try our Advent Bible reading plan, and open the complete chapters of [Luke 2](/bible/luke/2) and [Matthew 1](/bible/matthew/1) in the Holy Bible reader.",
      },
      {
        type: "h2",
        text: "A Christmas prayer",
      },
      {
        type: "p",
        text: "Faithful Father, you kept every promise when you sent your Son to be born in Bethlehem, and we thank you. Lord Jesus, Immanuel, you drew near to rescue us from our sins. Holy Spirit, fill our homes with the joy the angels proclaimed and the peace no one but Christ can give. Make us quick, like the shepherds, to come and worship, and teach us, like Mary, to treasure these things in our hearts. Amen.",
      },
    ],
  },
  {
    pillar: "devotionals",
    slug: "advent-bible-reading-plan",
    title: "Advent Bible Reading Plan 2026: Daily Readings",
    description:
      "Free Advent 2026 Bible reading plan with one passage a day from November 29 through Christmas, grouped under weekly themes of hope, peace, joy, and love.",
    keywords:
      "advent bible reading plan, advent 2026 daily scripture, advent readings for families, advent devotional plan, scripture for advent wreath",
    published: "2026-11-24",
    updated: "2026-11-29",
    updateNote: "Rewritten with fresh explanations, topic-specific sources, and new internal links.",
    readMinutes: 9,
    faq: [
      {
        q: "What date does Advent begin in 2026?",
        a: "Advent starts on Sunday, November 29, 2026, the fourth Sunday before Christmas. With Christmas Day on Friday, December 25, the season runs 26 days before Christmas itself.",
      },
      {
        q: "What do the four weeks of Advent stand for?",
        a: "In many Protestant churches the four Sundays carry the themes of hope, peace, joy, and love, with a new candle lit each week. Other traditions arrange the themes in a different order or name them prophecy, Bethlehem, shepherds, and angels.",
      },
      {
        q: "Is Advent a Protestant practice?",
        a: "It is. Lutheran, Anglican, Methodist, and Presbyterian churches keep Advent, as do many Baptist and nondenominational congregations, as a time of getting ready for Christmas. Scripture does not command it, but many find it helpful.",
      },
      {
        q: "How much time does each day’s reading take?",
        a: "Most days need only five to ten minutes, which makes them easy to read aloud with kids at the dinner table or before bed.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Encyclopaedia Britannica — Advent",
        url: "https://www.britannica.com/topic/Advent",
      },
      {
        label: "Revised Common Lectionary — Vanderbilt Divinity Library",
        url: "https://lectionary.library.vanderbilt.edu/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "The word Advent comes from the Latin adventus, “coming” or “arrival.” For many centuries the church has used the four weeks leading up to Christmas to recall the long wait of God’s people for the Messiah and to get ready, in heart and habit, for his return. This year Advent opens on Sunday, November 29, 2026, and Christmas lands on a Friday. The free plan below assigns one brief passage to every day from November 29 to Christmas Day, grouped under the four themes common in Protestant churches: hope, peace, joy, and love. Expect each reading to take five to ten minutes.",
      },
      {
        type: "h2",
        text: "How to use this plan",
      },
      {
        type: "p",
        text: "Each day, read the passage, talk through a question or two, and close with a short prayer. With children, try reading at dinner and asking everyone to name one word or image that stood out. Families with an Advent wreath can light that week’s candle first. If you miss a day, don’t try to make it up; just start again with today’s reading. What matters is not an unbroken streak but a heart prepared to rejoice in Christ.",
      },
      {
        type: "ul",
        items: [
          "What promise of God appears in today’s reading?",
          "What do I learn here about the King who is coming?",
          "How can I wait for Christ’s return well this week?",
        ],
      },
      {
        type: "h2",
        text: "Week 1 — Hope (November 29 – December 5)",
      },
      {
        type: "p",
        text: "Week one goes back to the very first promises that a Savior would come. Biblical hope is not a vague wish; it is settled confidence that God will do what he has said.",
      },
      {
        type: "ul",
        items: [
          "Sun, Nov 29 — Genesis 3:8–15: God’s first promise that the woman’s offspring will crush the serpent.",
          "Mon, Nov 30 — Genesis 12:1–3: every nation will be blessed through Abraham’s family.",
          "Tue, Dec 1 — Isaiah 9:1–7: light dawns, and a child is named Prince of Peace.",
          "Wed, Dec 2 — Isaiah 11:1–10: a shoot springs from Jesse’s stump and brings a righteous kingdom.",
          "Thu, Dec 3 — Jeremiah 33:14–16: God will raise up a righteous Branch for David.",
          "Fri, Dec 4 — Micah 5:2–5: a ruler will come from small Bethlehem.",
          "Sat, Dec 5 — Romans 15:4–13: the God of hope fills believers with joy and peace.",
        ],
      },
      {
        type: "h2",
        text: "Week 2 — Peace (December 6 – 12)",
      },
      {
        type: "p",
        text: "In week two the focus shifts to the messengers sent to prepare the way. The peace God gives starts with comfort for those who have been far from him.",
      },
      {
        type: "ul",
        items: [
          "Sun, Dec 6 — Isaiah 40:1–11: \"Comfort, comfort my people,\" and a voice crying in the wilderness.",
          "Mon, Dec 7 — Malachi 3:1–4: God promises a messenger to prepare the Lord’s way.",
          "Tue, Dec 8 — Luke 1:5–25: an angel brings Zechariah and Elizabeth a promise.",
          "Wed, Dec 9 — Luke 1:57–80: John the Baptist is born, and Zechariah sings of salvation.",
          "Thu, Dec 10 — Mark 1:1–8: John prepares the way out in the wilderness.",
          "Fri, Dec 11 — John 1:1–14: the Word who was with God becomes flesh.",
          "Sat, Dec 12 — Philippians 4:4–7: God’s peace stands guard over our hearts.",
        ],
      },
      {
        type: "h2",
        text: "Week 3 — Joy (December 13 – 19)",
      },
      {
        type: "p",
        text: "Week three, often marked by a pink or rose candle, rejoices that salvation is drawing close, seen above all in the faith of Mary and Joseph.",
      },
      {
        type: "ul",
        items: [
          "Sun, Dec 13 — Isaiah 35: the desert bursts into bloom and the redeemed come home singing.",
          "Mon, Dec 14 — Zephaniah 3:14–20: the Lord sings with delight over his people.",
          "Tue, Dec 15 — Luke 1:26–38: Gabriel brings his message to Mary.",
          "Wed, Dec 16 — Luke 1:39–56: Mary goes to Elizabeth, and her song of praise, the Magnificat.",
          "Thu, Dec 17 — Matthew 1:18–25: Joseph dreams, and the child is called Immanuel.",
          "Fri, Dec 18 — Psalm 98: sing a new song to the Lord, who has done marvelous things.",
          "Sat, Dec 19 — Isaiah 61:1–3: good news for the poor and healing for the brokenhearted.",
        ],
      },
      {
        type: "h2",
        text: "Week 4 — Love (December 20 – 24)",
      },
      {
        type: "p",
        text: "In the final days before Christmas, the readings dwell on [the love that led the Father to send his Son](/bible/john-3-16-meaning) and on the humility of the Son in coming.",
      },
      {
        type: "ul",
        items: [
          "Sun, Dec 20 — 1 John 4:7–16: God revealed his love by sending his only Son.",
          "Mon, Dec 21 — Galatians 4:4–7: when the time was full, God sent his Son so we could become his children.",
          "Tue, Dec 22 — Philippians 2:5–11: Christ emptied himself, taking a servant’s form.",
          "Wed, Dec 23 — Titus 2:11–14: God’s grace has appeared and brings salvation.",
          "Thu, Dec 24 (Christmas Eve) — Isaiah 52:7–10: beautiful are the feet of those who announce good news.",
        ],
      },
      {
        type: "h2",
        text: "Christmas Day — Friday, December 25",
      },
      {
        type: "p",
        text: "Gather your family or congregation and read Luke 2:1–20 out loud: the trip to Bethlehem, the baby laid in a feeding trough, the song of the angels, and the shepherds coming to worship. Add John 3:16–17 if time allows, and turn to our guide to [Christmas Bible verses](/bible/christmas-bible-verses) for more passages to share. Twelve days later, on January 6, read Matthew 2:1–12 to mark Epiphany and the coming of the wise men.",
      },
      {
        type: "h2",
        text: "Advent is also about the second coming",
      },
      {
        type: "p",
        text: "Advent faces both backward and forward. It recalls Jesus’ first coming in lowliness, and it anticipates his return in glory. In fact, the closing prayer of the whole Bible is an Advent prayer: \"Yes, come, Lord Jesus\" (Revelation 22:20). Let Israel’s long waiting train you to wait faithfully for the day Christ makes everything new. That hope reshapes December itself, with less rushing, more worship, and open-handed generosity toward those for whom this season is hard.",
      },
      {
        type: "h2",
        text: "After Christmas: keep reading",
      },
      {
        type: "p",
        text: "A month of daily Advent readings often leaves people with a habit they don’t want to lose. In January, you can carry it forward with our [2027 Bible reading plan](/devotionals/bible-reading-plan-2027), which covers the entire Bible in twelve months, or, if you want something lighter, with the daily Bible verse habit guide.",
      },
    ],
  },
  {
    pillar: "devotionals",
    slug: "bible-reading-plan-2027",
    title: "Bible Reading Plan 2027: Month-by-Month Schedule",
    description:
      "Read the whole Bible in 2027 with this free plan: a month-by-month schedule pairing Old and New Testament readings from January 1 to December 31.",
    keywords:
      "bible reading plan 2027, 2027 read through the bible schedule, one year bible plan 2027, old and new testament daily readings, new year bible reading plan",
    published: "2026-11-24",
    updated: "2026-11-29",
    updateNote: "Rewritten with fresh explanations, topic-specific sources, and new internal links.",
    readMinutes: 8,
    faq: [
      {
        q: "How many chapters per day do I need to read the Bible in 2027?",
        a: "There are 1,189 chapters in the Protestant Bible. At about three and a quarter chapters a day, roughly two and a half from the Old Testament and one from the New, you will finish on December 31, 2027.",
      },
      {
        q: "When is the best day to start the 2027 plan?",
        a: "The obvious starting point is Friday, January 1, 2027. If you join later, begin with the readings for the current month and add a few chapters on weekends, or just let the plan run into early 2028.",
      },
      {
        q: "Does this plan follow chronological or canonical order?",
        a: "Canonical order. It moves through the books as they appear in a Protestant Bible, with an Old Testament track and a New Testament track read in parallel.",
      },
      {
        q: "What should I do if I get behind?",
        a: "Jump to today’s reading rather than trying to cram everything you missed. You can make up the gaps later or let the plan spill into another year. Steady reading counts for more than speed.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Logos — Free Bible reading plans",
        url: "https://www.logos.com/grow/68-free-bible-reading-plans/",
      },
      {
        label: "Center for Bible Engagement — Bible reading and spiritual growth research",
        url: "https://www.centerforbibleengagement.org/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Each December brings a wave of searches for a new year’s Bible reading plan from people resolving that this will finally be the year they read Scripture cover to cover. This free 2027 plan aims to make that resolution achievable. It divides the 1,189 chapters of the Protestant Bible into twelve monthly portions of nearly equal size and runs two tracks in parallel, one through the Old Testament and one through the New. Because January 1, 2027 falls on a Friday, you get a gentle opening weekend before the weekly rhythm sets in.",
      },
      {
        type: "h2",
        text: "How the 2027 plan works",
      },
      {
        type: "ul",
        items: [
          "Old Testament: around 77 chapters each month, which is two or three a day.",
          "New Testament: around 22 chapters each month, about one a day on most days.",
          "Combined: roughly three and a quarter chapters a day, or 15 to 20 minutes for most people.",
          "Sequence: canonical, matching your Bible’s table of contents, so the next reading is never a mystery.",
          "Built-in grace: every month is self-contained, so one rough week cannot derail the whole year.",
        ],
      },
      {
        type: "h2",
        text: "Month-by-month schedule",
      },
      {
        type: "p",
        text: "On each line the Old Testament portion comes first and the New Testament portion second. Split each portion across the days of the month, or front-load weekends if weekdays are crowded.",
      },
      {
        type: "ul",
        items: [
          "January — Genesis 1 to Exodus 27 · Matthew 1–22",
          "February — Exodus 28 to Deuteronomy 2 · Matthew 23 to Mark 15",
          "March — Deuteronomy 3 to Judges 21 · Mark 16 to Luke 21",
          "April — Ruth 1 to 1 Kings 19 · Luke 22 to John 19",
          "May — 1 Kings 20 to 2 Chronicles 20 · John 20 to Acts 19",
          "June — 2 Chronicles 21 to Job 29 · Acts 20 to Romans 13",
          "July — Job 30 to Psalm 64 · Romans 14 to 2 Corinthians 3",
          "August — Psalms 65–141 · 2 Corinthians 4 to Ephesians 5",
          "September — Psalm 142 to Isaiah 18 · Ephesians 6 to 1 Timothy 5",
          "October — Isaiah 19 to Jeremiah 29 · 1 Timothy 6 to Hebrews 13",
          "November — Jeremiah 30 to Daniel 2 · James 1 to Jude",
          "December — Daniel 3 to Malachi 4 · Revelation 1–22",
        ],
      },
      {
        type: "h2",
        text: "What you will read each season",
      },
      {
        type: "p",
        text: "In winter you cover the foundations: creation, the patriarchs, the Exodus, and the giving of the law, with Matthew and Mark telling the story of Jesus alongside. Spring brings Israel’s life in the promised land and the Gospels of Luke and John; Easter falls on March 28, 2027, just as you finish Mark and head toward Luke’s account of the passion. Summer carries you through the later kings, Job, and the Psalms, while the New Testament side follows Paul’s missionary travels and his letter to the Romans. Autumn is the season of Isaiah, Jeremiah, and the shorter epistles, and December wraps up with Daniel, the minor prophets, and Revelation, closing on the promise of a new creation right as Christmas approaches.",
      },
      {
        type: "h2",
        text: "Tips for finishing the year",
      },
      {
        type: "ul",
        items: [
          "Set a regular time and spot, perhaps before breakfast or over lunch.",
          "On hectic days, read the New Testament chapter first so you stay connected to the story of Jesus.",
          "Write one line a day noting something you learned about God.",
          "Find a reading partner or a small group and touch base weekly.",
          "Before tackling demanding books like Leviticus or Chronicles, read a short introduction and watch for how they point to Christ.",
          "Tick off each completed month on a calendar and celebrate the small wins.",
        ],
      },
      {
        type: "h2",
        text: "Getting ready in December",
      },
      {
        type: "p",
        text: "The month before a reading year begins is the ideal time to prepare. Choose your Bible, either a printed copy you are happy to write in or the free online reader. Settle on how you will track progress, whether a paper checklist tucked inside the cover or a note on your phone. Share your goal with a friend or relative and ask them to follow up in February, when plenty of readers bog down in the laws of Leviticus. And if you are already using our Advent plan, the daily rhythm you form in December will lead you right into January 1.",
      },
      {
        type: "h2",
        text: "Other ways to read in 2027",
      },
      {
        type: "p",
        text: "Reading the entire Bible in a year is one good path, not the only one. If three chapters a day feels like too much for this season of life, start with our 90-day New Testament devotional, or take one chapter a day through the Gospels and the Psalms. Our one-year Bible reading plan guide explains other approaches in more depth, including chronological and topical plans. Every chapter on this schedule opens in the free Holy Bible reader, so you can begin with [Genesis 1](/bible/genesis/1) today.",
      },
      {
        type: "h2",
        text: "A prayer for a year in God's Word",
      },
      {
        type: "p",
        text: "Lord, at the start of this new year, make me hungry for your Word. Open my eyes to the wonderful things in your law. On days when I am weary or distracted, keep me reading, and when I fall behind, remind me that your mercies are new every morning. Use these months in Scripture to draw me nearer to Jesus and to reshape how I love you and the people around me. Amen.",
      },
    ],
  },
];
