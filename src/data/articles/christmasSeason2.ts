import type { ProtestantArticle } from "../articleTypes";

/**
 * Christmas 2026 cluster, wave 2: prayers, the December 25 question, card verses, and grief at Christmas.
 * Christmas Eve 2026 is Thursday, December 24; the longest night falls on Monday, December 21.
 * Scripture quotations: World English Bible (public domain).
 */

const WEB_SOURCE = {
  label: "World English Bible (public domain) — eBible.org",
  url: "https://ebible.org/web/",
};

export const christmasSeasonArticles2: ProtestantArticle[] = [
  {
    pillar: "prayers",
    slug: "christmas-prayers",
    title: "Christmas Prayers for Christmas Eve, Dinner, and Family",
    description:
      "Christmas prayers you can pray aloud: a Christmas Eve prayer, a short Christmas dinner prayer, prayers for family and for those who are alone, and a blessing.",
    keywords:
      "christmas prayers, christmas dinner prayer, christmas eve prayer, short christmas prayer for family, christmas blessing prayer",
    published: "2026-12-11",
    readMinutes: 8,
    faq: [
      {
        q: "What is a short prayer for Christmas dinner?",
        a: "Try this one: \"Lord Jesus, on the day we remember your birth, thank you for this food, for the hands that made it, and for the people around this table. You came to us as a gift; help us to receive one another the same way. Amen.\" It takes about fifteen seconds and works for any age group.",
      },
      {
        q: "Who should pray at Christmas dinner?",
        a: "There is no rule. Many families ask the host or the eldest guest, while others invite a child to pray or read Luke 2:14 together. If guests do not share your faith, keep the prayer short, thankful, and free of jargon so everyone feels welcome.",
      },
      {
        q: "What do you pray on Christmas Eve?",
        a: "Christmas Eve prayers usually do three things: thank God for sending his Son, ask that the news of the angels would be fresh in our hearts, and pray for peace and for people who are suffering. Reading Luke 2:1–20 first gives the prayer its shape.",
      },
      {
        q: "Is there a Bible prayer for Christmas?",
        a: "Yes. Mary's song in Luke 1:46–55 (the Magnificat), Zechariah's song in Luke 1:68–79, and Simeon's prayer in Luke 2:29–32 are the prayers of the first Christmas. Many churches pray or sing them during Advent and Christmas.",
      },
    ],
    sources: [
      WEB_SOURCE,
      { label: "Bible Gateway — Luke 1–2", url: "https://www.biblegateway.com/passage/?search=Luke+1-2&version=WEB" },
    ],
    blocks: [
      {
        type: "p",
        text: "Christmas is the one day of the year when many families who never pray together bow their heads before a meal. That can feel awkward if you are the one asked to pray. The prayers below are written to be read aloud as they stand or adapted in your own words: one for Christmas Eve, one for the dinner table, one for Christmas morning, and others for family, for people who are hurting, and for sending guests home with a blessing. Each one draws on the Christmas story in Luke and Matthew, quoted from the public-domain World English Bible.",
      },
      {
        type: "h2",
        text: "A Christmas Eve prayer",
      },
      {
        type: "p",
        text: "Read [Luke 2](/bible/luke/2):1–20 aloud first, then pray. Heavenly Father, on this holy night we remember that you did not stay far from us. You sent your Son as a baby in a borrowed manger, and the angels told frightened shepherds, \"Don't be afraid, for behold, I bring you good news of great joy which will be to all the people.\" Let that news be new to us tonight. Quiet the noise of shopping and schedules, and help us to wonder again that the Word became flesh. Be near to everyone who will spend this night alone, in a hospital, in uniform far from home, or in grief. Let the light that shone around the shepherds shine into our homes and our hearts. In the name of Jesus, born for us, amen.",
      },
      {
        type: "h2",
        text: "Christmas dinner prayers",
      },
      {
        type: "p",
        text: "A Christmas dinner prayer should be short enough that the food stays warm and simple enough that a guest who rarely goes to church can say amen with you. Choose the one that fits your table.",
      },
      {
        type: "ul",
        items: [
          "Short: Lord Jesus, on the day we remember your birth, thank you for this food, for the hands that made it, and for the people around this table. You came to us as a gift; help us to receive one another the same way. Amen.",
          "For a family table: Father, thank you for bringing us together again this year. Thank you for the meal, for the stories we will tell, and for the people we miss who are not here. Above all, thank you for Jesus, your unspeakable gift. Bless this food and our time together. Amen.",
          "For a table with children: Dear God, thank you for Christmas, for presents and food and family. Thank you most of all for baby Jesus, who came to be our Savior. Help us to share and to be kind today. Amen.",
          "With mixed company: God of all good gifts, thank you for this meal and for each person here. Give us joy in one another's company and peace in our hearts this Christmas. Amen.",
          "Sung or said together: \"Glory to God in the highest, on earth peace, good will toward men.\" (Luke 2:14)",
        ],
      },
      {
        type: "p",
        text: "For more mealtime prayers you can use the rest of the year, see our [prayers before meals](/prayers/prayer-before-meals).",
      },
      {
        type: "h2",
        text: "A Christmas morning prayer",
      },
      {
        type: "p",
        text: "Before the wrapping paper flies, take one minute. Lord, this morning we celebrate the greatest gift ever given. As we open presents, remind us that \"God so loved the world, that he gave his one and only Son\" (John 3:16). Make us grateful rather than greedy, generous rather than distracted, and glad in the people you have given us. Let this day be full of laughter and full of you. Amen.",
      },
      {
        type: "h2",
        text: "A prayer for family at Christmas",
      },
      {
        type: "p",
        text: "Family gatherings bring joy and, often, old tensions. Pray this before guests arrive or quietly to yourself. Prince of Peace, you know every person who will walk through our door today: their joys, their wounds, and the history between us. Give us patience with one another and soft answers when conversations turn hard. Where there is distance, bring us closer; where there is hurt, begin your healing. Let our home reflect the welcome you gave us when you came to a world that had no room for you. Amen. If your family is carrying division, our [prayer for family unity](/prayers/prayer-for-family-unity) goes further.",
      },
      {
        type: "h2",
        text: "A prayer for those who are alone or hurting at Christmas",
      },
      {
        type: "p",
        text: "Lord Jesus, you were born among the poor and laid in a feeding trough because there was no room for your parents in the inn. You know what it is to be overlooked. We pray for everyone this Christmas who feels left out of the celebration: the widow eating alone, the family with an empty chair, the soldier far from home, the person without a home at all, and the one hiding sadness behind a smile. Be Immanuel, God with them. Send someone to knock on their door, and make us willing to be that someone. Amen. For Scripture to share with someone in mourning, see our [Bible verses for grief at Christmas](/bible-guides/bible-verses-for-grief-at-christmas).",
      },
      {
        type: "h2",
        text: "Praying with the songs of the first Christmas",
      },
      {
        type: "p",
        text: "The Gospel of Luke records three prayers spoken around Jesus' birth, and Christians have prayed them ever since. They make a good pattern for your own prayers this week: praise like Mary, thanksgiving for God's faithfulness like Zechariah, and peaceful trust like Simeon.",
      },
      {
        type: "ul",
        items: [
          "Mary's song, [Luke 1](/bible/luke/1):46–47 — \"My soul magnifies the Lord. My spirit has rejoiced in God my Savior.\"",
          "Zechariah's song, Luke 1:78–79 — \"the dawn from on high will visit us, to shine on those who sit in darkness and the shadow of death; to guide our feet into the way of peace.\"",
          "Simeon's prayer, Luke 2:30–32 — \"for my eyes have seen your salvation, which you have prepared before the face of all peoples; a light for revelation to the nations, and the glory of your people Israel.\"",
        ],
      },
      {
        type: "h2",
        text: "A Christmas blessing to send guests home",
      },
      {
        type: "p",
        text: "End the day by speaking a blessing over your family and friends as they leave. You can use the ancient words of Numbers 6:24–26 or this one: May the God who came near at Christmas stay near to you. May the joy the angels announced fill your home, the peace Christ brings guard your heart, and the love of the Father go with you into the new year. Amen.",
      },
      {
        type: "p",
        text: "Looking for the readings behind these prayers? Our [Christmas Bible verses](/bible-guides/christmas-bible-verses) set out the whole story in order, and our [Christmas card verses](/bible-guides/bible-verses-for-christmas-cards) suggest short lines to write to the people you prayed for.",
      },
    ],
  },
  {
    pillar: "protestantism",
    slug: "is-christmas-in-the-bible",
    title: "Is Christmas in the Bible? Was Jesus Born on December 25?",
    description:
      "Is Christmas in the Bible, was Jesus born on December 25, and is Christmas pagan? What Scripture and history say, and why some Protestants once banned it.",
    keywords:
      "is christmas in the bible, was jesus born on december 25, is christmas pagan, why do christians celebrate christmas, puritans banned christmas",
    published: "2026-12-11",
    readMinutes: 9,
    faq: [
      {
        q: "Does the Bible command Christians to celebrate Christmas?",
        a: "No. The Bible records the birth of Jesus in Matthew and Luke but never commands an annual celebration of it. Most Protestants treat Christmas as a matter of Christian freedom: Romans 14:5–6 allows believers to observe a day to the Lord or not, without judging one another.",
      },
      {
        q: "When was Jesus actually born?",
        a: "Scripture does not give a date. Matthew 2:1 places the birth during the reign of Herod the Great, who died around 4 BC, so most historians date Jesus' birth between about 6 and 4 BC. The season is unknown.",
      },
      {
        q: "Why is Christmas on December 25?",
        a: "The earliest firm record is a Roman calendar from AD 354 that lists Christ's birth on December 25. Scholars give two explanations: the church chose the date to replace a Roman sun festival, or early Christians calculated it from the date they believed Jesus was conceived, March 25. Both theories have defenders.",
      },
      {
        q: "Is Christmas a pagan holiday?",
        a: "Christmas celebrates the birth of Jesus, which is a biblical event, so it is not pagan at its core. Some customs and possibly the date have disputed links to older winter festivals. Most Protestants hold that a date or custom becomes Christian or pagan by what it is used to worship.",
      },
      {
        q: "Did the Puritans ban Christmas?",
        a: "Yes. The English Parliament, led by Puritans, abolished Christmas and other feast days in 1647, and the Massachusetts Bay Colony fined anyone caught celebrating Christmas from 1659 to 1681. They objected that Scripture did not command the feast and that it had become an excuse for drunkenness.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Biblical Archaeology Society — How December 25 Became Christmas (Andrew McGowan)",
        url: "https://www.biblicalarchaeology.org/daily/people-cultures-in-the-bible/jesus-historical-jesus/how-december-25-became-christmas/",
      },
      {
        label: "Britannica — Christmas",
        url: "https://www.britannica.com/topic/Christmas",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Every December the same questions come up at dinner tables and in search bars: Is Christmas actually in the Bible? Was Jesus really born on December 25? Isn't the whole thing borrowed from pagans? Some Christians hear these questions as an attack, while others wonder privately whether they should celebrate at all. The short answer is that the birth of Jesus is firmly in the Bible, the date of December 25 is not, and Protestants have disagreed sharply about what to do with that gap. Here is what Scripture says, what history can tell us, and how Protestant traditions have answered.",
      },
      {
        type: "h2",
        text: "What the Bible says about Jesus' birth",
      },
      {
        type: "p",
        text: "Two Gospels describe the birth. Matthew 1–2 tells it from Joseph's side: the angel's message in a dream, the birth in Bethlehem, the visit of the wise men, and the escape to Egypt. Luke 1–2 tells it from Mary's: Gabriel's announcement, the journey for the census, the manger, and the shepherds. John 1:14 states its meaning in one line: \"The Word became flesh, and lived among us.\" Paul adds that \"when the fullness of the time came, God sent out his Son, born to a woman\" (Galatians 4:4). The event at the heart of Christmas is not a later legend; it is the hinge of the New Testament. For a chapter-by-chapter map of both accounts, see [where the Christmas story is in the Bible](/bible-guides/where-is-the-christmas-story-in-the-bible).",
      },
      {
        type: "p",
        text: "What the Bible does not contain is the holiday. No apostle tells the churches to keep an annual feast of the Nativity, and there is no sign the first Christians did. Their great weekly celebration was the Lord's Day, the day of the resurrection, and their great annual one was Easter.",
      },
      {
        type: "h2",
        text: "Was Jesus born on December 25?",
      },
      {
        type: "p",
        text: "Nobody knows. The Gospels give the reign of Herod the Great (Matthew 2:1) and a Roman census (Luke 2:1–2), but no month or day. Because Herod died around 4 BC, most historians place the birth somewhere between 6 and 4 BC. Some argue that shepherds \"staying in the field\" at night (Luke 2:8) points away from winter, while others reply that flocks near Bethlehem were sometimes kept outdoors year-round. The text simply does not settle it.",
      },
      {
        type: "p",
        text: "The earliest firm evidence for December 25 is a Roman church calendar from AD 354, known as the Chronograph of 354, which lists Christ's birth on that date. A commentary on Daniel attributed to Hippolytus of Rome, from the early 200s, also names December 25, though some scholars think that line was added later. Churches in the East originally celebrated the birth on January 6, a date many Orthodox and Armenian Christians still keep in some form.",
      },
      {
        type: "h2",
        text: "Is Christmas pagan? The two theories",
      },
      {
        type: "p",
        text: "Historians offer two main explanations for the date, and both deserve a fair hearing.",
      },
      {
        type: "ul",
        items: [
          "The substitution theory: In AD 274 Emperor Aurelian promoted the cult of Sol Invictus, the Unconquered Sun, and the same calendar of 354 marks December 25 as the sun's birthday. On this view the church placed Christ's birth there to draw Christians away from a pagan feast, honoring Jesus as the true \"sun of righteousness\" (Malachi 4:2).",
          "The calculation theory: Some early Christians believed Jesus died on March 25 and that great prophets died on the date of their conception. Counting nine months from March 25 gives December 25. Eastern Christians, using April 6, arrived at January 6 the same way. On this view the date came from Christian reasoning, possibly before any sun festival was fixed.",
        ],
      },
      {
        type: "p",
        text: "Whichever theory is right, the date does not make the celebration pagan. The Roman festival of Saturnalia, often blamed for Christmas, ran in mid-December and did not fall on the 25th. Many winter customs, from evergreens to gift-giving, grew up over centuries in Christian Europe and carry no single origin. Christians have always reused the calendar and the culture around them; the question is what they are used to honor.",
      },
      {
        type: "h2",
        text: "Why some Protestants banned Christmas",
      },
      {
        type: "p",
        text: "The Reformation did not abolish Christmas. Martin Luther preached Christmas sermons every year and wrote the hymn \"From Heaven Above to Earth I Come\" for his children, and Lutheran and Anglican churches kept the church calendar. Reformed churches, however, applied what came to be called the regulative principle: worship should include only what Scripture commands. Since no text commands a Christmas feast, many Reformed and Presbyterian churches stopped observing it.",
      },
      {
        type: "p",
        text: "In 1647 the Puritan-led English Parliament abolished Christmas, Easter, and other holy days, and there were riots in several towns in response. In New England the Massachusetts Bay Colony fined anyone caught keeping Christmas five shillings between 1659 and 1681. The Puritans objected less to remembering Christ's birth than to a feast Scripture did not require, and to the drinking and disorder that marked the holiday at the time. In Scotland, shaped by Presbyterian worship, Christmas did not become a public holiday until 1958. You can read more about this movement in our guide to [who the Puritans were](/protestantism/who-were-the-puritans).",
      },
      {
        type: "h2",
        text: "How Protestants approach Christmas today",
      },
      {
        type: "p",
        text: "Today the great majority of Protestant churches, from Baptists to Presbyterians, hold Christmas Eve services, sing carols, and read the Nativity story. A minority of conservative Reformed and Presbyterian congregations still decline to observe it as a church holy day while allowing families to enjoy the season at home. Both groups appeal to the same principle of Christian liberty in Romans 14:5–6: \"One man esteems one day as more important. Another esteems every day alike. Let each man be fully assured in his own mind. He who observes the day, observes it to the Lord.\" Paul also warns against letting anyone judge you \"with respect to a feast day\" (Colossians 2:16).",
      },
      {
        type: "p",
        text: "That leaves room for conviction without contempt. If you celebrate, celebrate Christ rather than the calendar. If you do not, do not condemn the believer who does. Either way, the birth of Jesus belongs to every day of the year, not one.",
      },
      {
        type: "h2",
        text: "Keeping Christmas centered on Christ",
      },
      {
        type: "p",
        text: "If you want this Christmas to be about the event and not just the date, read the story itself. Our [Christmas Bible verses](/bible-guides/christmas-bible-verses) set the passages in order, the [Advent Bible reading plan](/devotionals/advent-bible-reading-plan) walks through the prophecies day by day, and our chapter guides to [Luke 1](/bible/luke/1) and [John 1](/bible/john/1) explain the two great Christmas chapters. To pray as a family on the day, try our [Christmas prayers](/prayers/christmas-prayers).",
      },
    ],
  },
  {
    pillar: "bible-guides",
    slug: "bible-verses-for-christmas-cards",
    title: "Bible Verses for Christmas Cards: Short Messages to Write",
    description:
      "Short Bible verses for Christmas cards with sample messages to write for family, friends, coworkers, and someone grieving, all quoted from the WEB.",
    keywords:
      "bible verses for christmas cards, christmas card scripture messages, short christmas verses for cards, religious christmas card sayings, what to write in a christian christmas card",
    published: "2026-12-11",
    readMinutes: 7,
    faq: [
      {
        q: "What is a good Bible verse for a Christmas card?",
        a: "Luke 2:14 is the classic: \"Glory to God in the highest, on earth peace, good will toward men.\" Isaiah 9:6, Matthew 1:23 (\"God with us\"), and John 3:16 are also popular because they are short and say clearly why Christmas matters.",
      },
      {
        q: "How do you write a religious Christmas card message?",
        a: "Put the verse first, then add one or two personal sentences that connect it to the reader: a memory from the year, a prayer for them, or a hope for the year ahead. Sign off warmly. A verse with no personal line can feel like a sermon; a personal line rooted in a verse feels like a gift.",
      },
      {
        q: "Is it appropriate to put a Bible verse in a work Christmas card?",
        a: "It depends on your workplace and your relationship with the person. With colleagues who may not share your faith, choose a gentle verse about peace or joy, such as Romans 15:13 or Numbers 6:24, and keep the message warm rather than preachy.",
      },
      {
        q: "Which translation should I quote in a Christmas card?",
        a: "Use the one your recipient knows best or the one you love. This page quotes the World English Bible because it is public domain and free to print. Many people prefer the familiar King James wording of Luke 2, which is also public domain in the United States.",
      },
    ],
    sources: [
      WEB_SOURCE,
      { label: "Bible Gateway — Luke 2", url: "https://www.biblegateway.com/passage/?search=Luke+2&version=WEB" },
    ],
    blocks: [
      {
        type: "p",
        text: "A Christmas card has room for a sentence or two, and a well-chosen Bible verse can say more in that space than a paragraph of good wishes. The trouble is choosing one that fits the person holding the card. Below are short verses grouped by who you are writing to, each followed by a sample message you can copy or reword. Every quotation is from the World English Bible, which is public domain, so you can print it on cards, tags, or church bulletins without asking permission.",
      },
      {
        type: "h2",
        text: "The best short Christmas verses",
      },
      {
        type: "p",
        text: "These six verses fit on almost any card. They are short, they come straight from the Christmas story or its meaning, and most people will recognize them.",
      },
      {
        type: "ul",
        items: [
          "\"Glory to God in the highest, on earth peace, good will toward men.\" — Luke 2:14",
          "\"They shall call his name Immanuel; which is, being interpreted, 'God with us.'\" — Matthew 1:23",
          "\"For a child is born to us. A son is given to us.\" — Isaiah 9:6",
          "\"Now thanks be to God for his unspeakable gift!\" — 2 Corinthians 9:15",
          "\"The Word became flesh, and lived among us.\" — John 1:14",
          "\"For there is born to you today, in David's city, a Savior, who is Christ the Lord.\" — Luke 2:11",
        ],
      },
      {
        type: "h2",
        text: "Verses and messages for family",
      },
      {
        type: "p",
        text: "With family you can be personal and more openly faith-filled. Pair a verse about God's gift with a line about the gifts they have been to you.",
      },
      {
        type: "ul",
        items: [
          "\"For God so loved the world, that he gave his one and only Son.\" (John 3:16) — Message: Of all God's gifts this year, our family is near the top of the list. Merry Christmas, with love.",
          "\"Yahweh has done great things for us, and we are glad.\" (Psalm 126:3) — Message: Looking back on this year, we can only say this verse with you. So grateful to celebrate his birth together.",
          "\"But Mary kept all these sayings, pondering them in her heart.\" (Luke 2:19) — Message: For the new parents: may you treasure every small moment of this first Christmas, just as Mary did.",
        ],
      },
      {
        type: "h2",
        text: "Verses and messages for friends",
      },
      {
        type: "ul",
        items: [
          "\"Now may the God of hope fill you with all joy and peace in believing.\" (Romans 15:13) — Message: Praying this over you as the year ends. Thank you for your friendship. Merry Christmas!",
          "\"In him was life, and the life was the light of men.\" (John 1:4) — Message: Your friendship has been a light this year. Wishing you the joy of the One who is the true Light.",
          "\"Rejoice in the Lord always! Again I will say, 'Rejoice!'\" (Philippians 4:4) — Message: Here's to more laughter and more of God's goodness in the year ahead.",
        ],
      },
      {
        type: "h2",
        text: "Gentle verses for coworkers and neighbors",
      },
      {
        type: "p",
        text: "When you are not sure where someone stands on faith, choose a verse that blesses rather than argues. These are warm, brief, and hard to take the wrong way.",
      },
      {
        type: "ul",
        items: [
          "\"Yahweh bless you, and keep you. Yahweh make his face to shine on you.\" (Numbers 6:24–25) — Message: Wishing you and your family a peaceful Christmas and a happy new year.",
          "\"Peace I leave with you. My peace I give to you.\" (John 14:27) — Message: Thank you for a great year working together. Merry Christmas!",
          "\"The light shines in the darkness, and the darkness hasn't overcome it.\" (John 1:5) — Message: Wishing you a bright and restful holiday season.",
        ],
      },
      {
        type: "h2",
        text: "Verses for someone grieving this Christmas",
      },
      {
        type: "p",
        text: "A Christmas card to someone in mourning should not tell them to be merry. Acknowledge the loss, name the person if you can, and offer a verse of comfort rather than celebration. For more passages, see our [Bible verses for grief at Christmas](/bible-guides/bible-verses-for-grief-at-christmas).",
      },
      {
        type: "ul",
        items: [
          "\"Yahweh is near to those who have a broken heart.\" (Psalm 34:18) — Message: Thinking of you and missing [name] with you this Christmas. Praying the Lord feels very near.",
          "\"The people who walked in darkness have seen a great light.\" (Isaiah 9:2) — Message: I know this season is hard. Holding you close in prayer and hoping you see glimpses of his light.",
          "\"He will wipe away every tear from their eyes.\" (Revelation 21:4) — Message: We are grieving with you and clinging with you to this promise.",
        ],
      },
      {
        type: "h2",
        text: "Verses for your pastor or church family",
      },
      {
        type: "ul",
        items: [
          "\"How beautiful on the mountains are the feet of him who brings good news.\" (Isaiah 52:7) — Message: Thank you for bringing us the good news week after week. Merry Christmas to you and your family.",
          "\"From his fullness we all received grace upon grace.\" (John 1:16) — Message: We have received so much grace through this church this year. Grateful for you all.",
        ],
      },
      {
        type: "h2",
        text: "How to write a Christmas card message with Scripture",
      },
      {
        type: "p",
        text: "Write the verse first and the reference after it, so the reader meets God's word before yours. Then add one sentence that ties the verse to the person: a memory from the year, a prayer, or a hope. Keep it to three lines or fewer, and sign with your name rather than \"The Smith Family\" if you know the reader well. If you are sending dozens of cards, pick three verses and match each to a group instead of using one verse for everybody. The full story behind these lines is in our [Christmas Bible verses](/bible-guides/christmas-bible-verses), and once Christmas is past our [Bible verses for the New Year](/bible-guides/bible-verses-for-new-year) work well for January notes.",
      },
    ],
  },
  {
    pillar: "bible-guides",
    slug: "bible-verses-for-grief-at-christmas",
    title: "Bible Verses for Grief at Christmas: Comfort in a Hard Season",
    description:
      "Bible verses for grief at Christmas, the first Christmas after a loss, and Blue Christmas services, with practical ways to carry sorrow through the holidays.",
    keywords:
      "bible verses for grief at christmas, first christmas after losing a loved one, blue christmas service, comfort scripture for the holidays, missing someone at christmas",
    published: "2026-12-11",
    readMinutes: 8,
    faq: [
      {
        q: "Is it wrong to feel sad at Christmas as a Christian?",
        a: "No. Jesus wept at the grave of his friend Lazarus (John 11:35), and Scripture says \"Blessed are those who mourn, for they shall be comforted\" (Matthew 5:4). Christian hope does not cancel grief; it changes what grief looks forward to (1 Thessalonians 4:13).",
      },
      {
        q: "What is a Blue Christmas service?",
        a: "A Blue Christmas or Longest Night service is a quiet worship gathering for people who find the season painful because of loss, illness, divorce, or loneliness. Many churches hold it on or near December 21, the longest night of the year, with Scripture, candles, prayer, and space for lament.",
      },
      {
        q: "How do you get through the first Christmas after a death?",
        a: "Plan ahead and lower expectations. Decide which traditions to keep, change, or skip; include the person you lost by name; let others help; and give yourself permission to leave a gathering early. Bring your grief to God honestly in prayer and the Psalms, and talk with your pastor or a grief counselor if the weight is heavy.",
      },
      {
        q: "What Bible verse comforts someone missing a loved one at Christmas?",
        a: "Psalm 34:18 (\"Yahweh is near to those who have a broken heart\") and 1 Thessalonians 4:13–14, which promises that God will bring with Jesus those who have fallen asleep in him, are among the most comforting. Revelation 21:4 looks ahead to the day when God will wipe away every tear.",
      },
    ],
    sources: [
      WEB_SOURCE,
      { label: "988 Suicide & Crisis Lifeline", url: "https://988lifeline.org/" },
    ],
    blocks: [
      {
        type: "p",
        text: "For many people Christmas is the hardest week of the year. The carols, the family photos, and the empty place at the table all press on a fresh wound. If this is your first Christmas without someone you love, or the season simply hurts, you are not failing at faith. The first Christmas itself was full of hardship: a long journey, no room, a murderous king, and a family who fled by night. The verses below, quoted from the World English Bible, are for anyone carrying grief into December, and for anyone wanting to comfort them.",
      },
      {
        type: "h2",
        text: "Christmas was born into a dark world",
      },
      {
        type: "p",
        text: "Isaiah's great Christmas prophecy is addressed to people in deep darkness, not people who already have it together: \"The people who walked in darkness have seen a great light. The light has shined on those who lived in the land of the shadow of death\" (Isaiah 9:2). Zechariah sang that the dawn from on high would \"shine on those who sit in darkness and the shadow of death\" (Luke 1:79). Christmas is good news for grieving people precisely because Jesus came into the shadow, not around it.",
      },
      {
        type: "ul",
        items: [
          "Isaiah 9:2 — \"The people who walked in darkness have seen a great light.\"",
          "John 1:5 — \"The light shines in the darkness, and the darkness hasn't overcome it.\"",
          "Matthew 1:23 — \"They shall call his name Immanuel; which is, being interpreted, 'God with us.'\"",
          "John 8:12 — \"I am the light of the world. He who follows me will not walk in the darkness, but will have the light of life.\"",
        ],
      },
      {
        type: "h2",
        text: "Verses for a broken heart this Christmas",
      },
      {
        type: "ul",
        items: [
          "Psalm 34:18 — \"Yahweh is near to those who have a broken heart, and saves those who have a crushed spirit.\"",
          "Psalm 147:3 — \"He heals the broken in heart, and binds up their wounds.\"",
          "Matthew 5:4 — \"Blessed are those who mourn, for they shall be comforted.\"",
          "Psalm 23:4 — \"Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me.\"",
          "2 Corinthians 1:3–4 — \"the Father of mercies and God of all comfort; who comforts us in all our affliction, that we may be able to comfort those who are in any affliction.\"",
          "Matthew 11:28 — \"Come to me, all you who labor and are heavily burdened, and I will give you rest.\"",
        ],
      },
      {
        type: "h2",
        text: "Jesus knows sorrow",
      },
      {
        type: "p",
        text: "The baby in the manger grew into a man who stood at his friend's tomb and wept (John 11:35), even though he was about to raise him. He did not scold Mary and Martha for their tears. That means your grief this Christmas is not a lack of faith that Jesus frowns on; it is a sorrow he shares. Isaiah 61, the passage Jesus read in the synagogue at Nazareth, says the Messiah was sent \"to bind up the broken hearted\" and \"to comfort all who mourn,\" giving \"a garland for ashes, the oil of joy for mourning.\"",
      },
      {
        type: "h2",
        text: "Verses of hope for those who died in Christ",
      },
      {
        type: "p",
        text: "If the person you are missing trusted in Jesus, the Christmas promise reaches all the way to them. The child born in Bethlehem is the one who said, \"I am the resurrection and the life.\" Paul does not tell believers not to grieve, but not to grieve \"like the rest, who have no hope.\"",
      },
      {
        type: "ul",
        items: [
          "1 Thessalonians 4:13–14 — \"we don't want you to be ignorant, brothers, concerning those who have fallen asleep, so that you don't grieve like the rest, who have no hope. For if we believe that Jesus died and rose again, even so God will bring with him those who have fallen asleep in Jesus.\"",
          "John 11:25–26 — \"I am the resurrection and the life. He who believes in me will still live, even if he dies.\"",
          "Revelation 21:4 — \"He will wipe away every tear from their eyes. Death will be no more; neither will there be mourning, nor crying, nor pain, any more.\"",
          "Psalm 30:5 — \"Weeping may stay for the night, but joy comes in the morning.\"",
        ],
      },
      {
        type: "h2",
        text: "Blue Christmas and Longest Night services",
      },
      {
        type: "p",
        text: "Many Protestant churches, especially Methodist, Lutheran, and Presbyterian congregations, hold a Blue Christmas or Longest Night service for people who are struggling. It is often scheduled on or near December 21, the longest night of the year, which in 2026 falls on a Monday. The service is quiet: Scripture readings like the ones above, candles lit for those who have died, honest prayers of lament, and no pressure to feel cheerful. If your own church does not offer one, look for one nearby, or read these passages by candlelight at home with a friend.",
      },
      {
        type: "h2",
        text: "Practical ways to carry grief through the holidays",
      },
      {
        type: "ul",
        items: [
          "Decide in advance which traditions to keep, which to change, and which to skip this year. You do not have to do everything.",
          "Say your loved one's name. Light a candle for them, hang their ornament, or share a story at dinner.",
          "Let people help with cooking, shopping, or hosting, and accept invitations with permission to leave early.",
          "Pray the Psalms of lament, such as Psalm 13 or Psalm 42, when you cannot find your own words.",
          "Reach out to someone else who is alone. Comforting others is one way God comforts us (2 Corinthians 1:4).",
          "Talk with your pastor or a grief counselor if sorrow feels overwhelming. In the United States, if you have thoughts of harming yourself, call or text 988 to reach the Suicide & Crisis Lifeline at any hour.",
        ],
      },
      {
        type: "h2",
        text: "A prayer for a grieving heart at Christmas",
      },
      {
        type: "p",
        text: "Lord Jesus, everyone around me seems to be celebrating, and I am missing someone I love. You know this ache; you wept at your friend's grave. Be Immanuel to me now: God with me in the empty chair, the quiet house, and the songs I cannot sing. Hold the one I have lost in your keeping, and hold me until the morning when every tear is wiped away. Give me enough light for today. Amen. For more Scripture on loss through the rest of the year, see our [Bible verses for grief](/christian-living/bible-verses-for-grief) and [Bible verses about death and heaven](/bible-guides/bible-verses-about-death-and-heaven). For prayers to pray with family, see our [Christmas prayers](/prayers/christmas-prayers).",
      },
    ],
  },
];
