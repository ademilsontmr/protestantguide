import type { ProtestantArticle } from "../articleTypes";

/**
 * Gaps found in Google Trends (Dec 2026): where the Christmas story is in the Bible, Old Testament
 * prophecies of Jesus' birth, and three verse meanings people search all year (unequally yoked,
 * turn the other cheek, in everything give thanks). Confessional Protestant reading throughout.
 */

const WEB_SOURCE = {
  label: "World English Bible (public domain) — eBible.org",
  url: "https://ebible.org/web/",
};

export const trendingVerseGuideArticles: ProtestantArticle[] = [
  {
    pillar: "bible-guides",
    slug: "where-is-the-christmas-story-in-the-bible",
    title: "Where Is the Christmas Story in the Bible? Luke 2 and Matthew 1–2",
    description:
      "The Christmas story is in Luke 1–2 and Matthew 1–2. See what each Gospel tells, how the accounts fit together, and which familiar details are not in the Bible.",
    keywords:
      "where is the christmas story in the bible, christmas story luke 2, christmas story in matthew, christmas passages in the bible, nativity story in the gospels",
    published: "2026-12-14",
    readMinutes: 10,
    faq: [
      {
        q: "What chapter of the Bible is the Christmas story?",
        a: "The best-known telling is Luke 2:1–20: the census, the birth in Bethlehem, the manger, the angels, and the shepherds. Matthew 1:18–2:23 gives Joseph's side of the story, the wise men, and the flight to Egypt. Luke 1 tells of the announcements to Zechariah and Mary.",
      },
      {
        q: "Which Gospels tell the story of Jesus' birth?",
        a: "Only Matthew and Luke narrate the birth. Mark begins with John the Baptist and Jesus as an adult. John does not narrate the birth but explains its meaning: \"The Word became flesh and lived among us\" (John 1:14).",
      },
      {
        q: "Were there three wise men?",
        a: "Matthew never gives a number. He mentions three gifts, \"gold, frankincense, and myrrh\" (Matthew 2:11), and later tradition assumed one gift per visitor. Matthew also says they found the child in a \"house,\" which suggests they arrived some time after the birth.",
      },
      {
        q: "Does the Bible say Jesus was born in a stable?",
        a: "Luke says Mary laid Jesus \"in a feeding trough, because there was no room for them in the inn\" (Luke 2:7). The feeding trough implies a place where animals were kept, but the word \"stable\" is not used, and the Greek word translated \"inn\" is the same word Luke later uses for a \"guest room\" (Luke 22:11).",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Bible Gateway — Luke 2 (WEB)",
        url: "https://www.biblegateway.com/passage/?search=Luke+2&version=WEB",
      },
      {
        label: "Bible Gateway — Matthew 1–2 (WEB)",
        url: "https://www.biblegateway.com/passage/?search=Matthew+1-2&version=WEB",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "If you want to read the Christmas story straight from the Bible, you need two books: the Gospel of Luke, chapters 1 and 2, and the Gospel of Matthew, chapters 1 and 2. Luke tells the story largely from Mary's side, with angels, shepherds, and a manger. Matthew tells it from Joseph's side, with dreams, wise men, and a dangerous king. Together they give the full account that Christians read every Advent and Christmas. This guide shows exactly where each part is found, what each Gospel includes, how the two fit together, and which well-loved details come from tradition rather than Scripture. Quotations are from the World English Bible (WEB).",
      },
      {
        type: "h2",
        text: "The quick answer: chapter and verse",
      },
      {
        type: "ul",
        items: [
          "Luke 1:5–25 — the angel Gabriel announces the birth of John the Baptist to Zechariah.",
          "Luke 1:26–38 — Gabriel announces to Mary that she will bear the Son of God.",
          "Luke 1:39–56 — Mary visits Elizabeth and sings the Magnificat.",
          "Matthew 1:1–17 — the genealogy of Jesus, \"the son of David, the son of Abraham.\"",
          "Matthew 1:18–25 — Joseph's dream and the name Immanuel.",
          "Luke 2:1–7 — the census, the journey to Bethlehem, and the birth.",
          "Luke 2:8–20 — the angels and the shepherds.",
          "Luke 2:21–40 — Jesus is named, presented at the temple, and recognized by Simeon and Anna.",
          "Matthew 2:1–12 — the wise men follow the star and worship the child.",
          "Matthew 2:13–23 — the flight to Egypt, Herod's massacre, and the return to Nazareth.",
        ],
      },
      {
        type: "p",
        text: "If you only have time for one reading, Luke 2:1–20 is the classic Christmas Eve passage. You can read it now in our [Luke 2](/bible/luke/2) chapter page, then [Matthew 1](/bible/matthew/1) and [Matthew 2](/bible/matthew/2).",
      },
      {
        type: "h2",
        text: "Luke's account: the shepherds' Christmas",
      },
      {
        type: "p",
        text: "Luke writes as a careful historian (Luke 1:1–4), so he anchors the birth in world events: \"a decree went out from Caesar Augustus that all the world should be enrolled\" (Luke 2:1). Joseph, \"of the house and family of David,\" travels from Nazareth to Bethlehem with Mary, \"who was pledged to be married to him as wife, being pregnant\" (Luke 2:4–5). There \"she gave birth to her firstborn son. She wrapped him in bands of cloth and laid him in a feeding trough, because there was no room for them in the inn\" (Luke 2:7).",
      },
      {
        type: "p",
        text: "The first people told are not rulers but shepherds keeping watch at night. The angel says, \"Don't be afraid, for behold, I bring you good news of great joy which will be to all the people. For there is born to you today, in David's city, a Savior, who is Christ the Lord\" (Luke 2:10–11). Then a heavenly army praises God: \"Glory to God in the highest, on earth peace, good will toward men\" (Luke 2:14). The shepherds hurry to Bethlehem, find the baby exactly as described, and go home \"glorifying and praising God\" (Luke 2:20), while \"Mary kept all these sayings, pondering them in her heart\" (Luke 2:19).",
      },
      {
        type: "p",
        text: "Luke's emphasis is on grace to the lowly: a poor couple, a borrowed feeding trough, shepherds on the night shift, an elderly widow in the temple. The Savior of the world arrives in humility, and the news is announced first to people the world overlooks.",
      },
      {
        type: "h2",
        text: "Matthew's account: the King's Christmas",
      },
      {
        type: "p",
        text: "Matthew opens with a genealogy that traces Jesus through David back to Abraham, presenting him as the promised King and the offspring through whom all nations would be blessed. Then he tells of Joseph, a righteous man who planned to end his engagement quietly until an angel appeared in a dream: \"Joseph, son of David, don't be afraid to take to yourself Mary as your wife, for that which is conceived in her is of the Holy Spirit. She shall give birth to a son. You shall name him Jesus, for it is he who shall save his people from their sins\" (Matthew 1:20–21). Matthew adds that this fulfilled Isaiah's word: \"They shall call his name Immanuel, which is, being interpreted, 'God with us'\" (Matthew 1:23).",
      },
      {
        type: "p",
        text: "In chapter 2, wise men from the east arrive in Jerusalem asking, \"Where is he who is born King of the Jews?\" (Matthew 2:2). King Herod is troubled, the scribes point to Micah's prophecy of Bethlehem, and the star leads the visitors to \"the house\" where they \"saw the young child with Mary, his mother, and they fell down and worshiped him\" (Matthew 2:11). Herod's jealousy turns murderous; Joseph is warned in another dream and flees with the family to Egypt, returning later to settle in Nazareth (Matthew 2:13–23).",
      },
      {
        type: "p",
        text: "Matthew's emphasis is on kingship and fulfillment. Again and again he writes that events happened \"that it might be fulfilled\" what the prophets said. Gentile scholars worship the true King while Israel's own king tries to kill him, a preview of the whole Gospel. We trace those prophecies in detail in our guide to the [Old Testament prophecies of Jesus' birth](/bible-guides/prophecies-of-jesus-birth).",
      },
      {
        type: "h2",
        text: "How the two accounts fit together",
      },
      {
        type: "p",
        text: "Matthew and Luke tell different parts of the story, not competing versions. A simple combined order looks like this: Gabriel visits Mary in Nazareth (Luke 1); Joseph is told in a dream (Matthew 1); the census takes them to Bethlehem and Jesus is born (Luke 2:1–7); the shepherds visit that night (Luke 2:8–20); Jesus is circumcised on the eighth day and presented at the temple forty days after birth (Luke 2:21–38); the wise men arrive later at a house in Bethlehem (Matthew 2:1–12); the family flees to Egypt and, after Herod's death, settles in Nazareth (Matthew 2:13–23; Luke 2:39).",
      },
      {
        type: "p",
        text: "Herod killed the boys of Bethlehem \"from two years old and under, according to the exact time which he had learned from the wise men\" (Matthew 2:16). That detail suggests the wise men came months, perhaps up to two years, after the birth. Nativity scenes that put shepherds and wise men side by side are a lovely way to show the whole story, but they compress the timeline.",
      },
      {
        type: "h2",
        text: "Familiar details that are not in the Bible",
      },
      {
        type: "ul",
        items: [
          "The number three: Matthew lists three gifts but never says how many wise men came. Their traditional names come from much later legend.",
          "Kings: Matthew calls them \"wise men\" (magi), probably astrologer-scholars from Persia or Babylon, not kings.",
          "The donkey: no donkey is mentioned in Luke's journey to Bethlehem.",
          "The rude innkeeper: Luke mentions no innkeeper. The word translated \"inn\" (kataluma) is the same word used for the \"guest room\" in Luke 22:11, so the family may have been in a crowded relative's house with the baby laid in the animals' feeding trough.",
          "December 25: the Bible gives no date for the birth. Our article [Is Christmas in the Bible?](/protestantism/is-christmas-in-the-bible) explains where the date came from and how Protestants have viewed it.",
        ],
      },
      {
        type: "p",
        text: "None of this weakens the story. Removing the additions actually lets the biblical details stand out more clearly: real places, real rulers, a real census, and a real child born in poverty who is \"Christ the Lord.\"",
      },
      {
        type: "h2",
        text: "What Mark and John add",
      },
      {
        type: "p",
        text: "Mark skips the birth and begins with John the Baptist. John's Gospel does not narrate the night in Bethlehem but tells us who was born: \"In the beginning was the Word, and the Word was with God, and the Word was God\" (John 1:1), and \"The Word became flesh and lived among us\" (John 1:14). Paul gives the same truth in one sentence: \"when the fullness of the time came, God sent out his Son, born to a woman, born under the law, that he might redeem those who were under the law\" (Galatians 4:4–5). Christmas is not only the story of a baby; it is the incarnation of the eternal Son, who came to save sinners.",
      },
      {
        type: "h2",
        text: "Reading the Christmas story with family",
      },
      {
        type: "ul",
        items: [
          "Christmas Eve: read Luke 2:1–20 aloud, then sing a carol that retells it.",
          "Christmas Day: read Matthew 1:18–25 and John 1:1–14 before opening gifts.",
          "The days after Christmas: read Luke 2:21–40, then Matthew 2 on Epiphany (January 6), traditionally the day the church remembers the wise men.",
          "With children: let them act out the scenes, and ask who heard the news first and why that matters.",
        ],
      },
      {
        type: "p",
        text: "For more readings in order, our [Christmas Bible verses](/bible-guides/christmas-bible-verses) collect the key passages, and our [Christmas prayers](/prayers/christmas-prayers) are written for Christmas Eve, dinner, and morning. If you want to read through the season day by day, try the [Advent Bible reading plan](/devotionals/advent-bible-reading-plan).",
      },
    ],
  },
  {
    pillar: "bible-guides",
    slug: "prophecies-of-jesus-birth",
    title: "Old Testament Prophecies of Jesus' Birth and Their Fulfillment",
    description:
      "The Old Testament prophecies of Jesus' birth, from Genesis 3:15 to Micah 5:2: the virgin and Immanuel, Bethlehem, the Branch of David, and how each was fulfilled.",
    keywords:
      "prophecies of jesus birth, old testament prophecies of jesus birth, messianic prophecies fulfilled at christmas, isaiah 7:14 virgin birth prophecy, micah 5:2 bethlehem prophecy",
    published: "2026-12-14",
    readMinutes: 11,
    faq: [
      {
        q: "What Old Testament verse predicts that Jesus would be born in Bethlehem?",
        a: "Micah 5:2: \"But you, Bethlehem Ephrathah, being small among the clans of Judah, out of you one will come out to me who is to be ruler in Israel; whose goings out are from of old, from ancient times.\" The chief priests quoted it to Herod in Matthew 2:5–6.",
      },
      {
        q: "Does Isaiah 7:14 really predict a virgin birth?",
        a: "The Hebrew word almah means a young woman of marriageable age, and the Greek Old Testament used centuries before Christ translated it parthenos, \"virgin.\" Matthew quotes that Greek text (Matthew 1:23), and both Matthew and Luke state plainly that Mary conceived by the Holy Spirit as a virgin (Luke 1:34–35). Protestant confessions affirm the virgin birth as a biblical doctrine.",
      },
      {
        q: "How many prophecies did Jesus fulfill at his birth?",
        a: "Counts vary because some passages are direct predictions and others are patterns (types) that Christ completes. The core birth prophecies are usually listed as Genesis 3:15, Genesis 12:3, Genesis 49:10, Numbers 24:17, 2 Samuel 7:12–13, Isaiah 7:14, Isaiah 9:6–7, Isaiah 11:1, Jeremiah 23:5, and Micah 5:2.",
      },
      {
        q: "What does Isaiah 9:6 say about Jesus?",
        a: "\"For a child is born to us. A son is given to us; and the government will be on his shoulders. His name will be called Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace.\" The child is also called \"Mighty God,\" which Christians see fulfilled in the incarnation of the eternal Son.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Bible Gateway — Isaiah 9 (WEB)",
        url: "https://www.biblegateway.com/passage/?search=Isaiah+9&version=WEB",
      },
      {
        label: "Bible Gateway — Micah 5 (WEB)",
        url: "https://www.biblegateway.com/passage/?search=Micah+5&version=WEB",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "On the road to Emmaus, the risen Jesus began \"from Moses and from all the prophets\" and \"explained to them in all the Scriptures the things concerning himself\" (Luke 24:27). Christmas is where that thread first becomes visible in the Gospels. Matthew and Luke tell the birth of Jesus with the Old Testament open, showing that the child in Bethlehem is the one God had promised for centuries. This guide walks through the main prophecies of Jesus' birth, from Genesis to Micah, quotes each from the World English Bible (WEB), and shows where the New Testament says it was fulfilled.",
      },
      {
        type: "h2",
        text: "Two kinds of fulfillment",
      },
      {
        type: "p",
        text: "Before listing the passages, it helps to see that \"fulfilled\" works in two ways in the Gospels. Some texts are direct predictions: Micah names Bethlehem as the birthplace of Israel's ruler, and Jesus is born there. Others are patterns, or types: events in Israel's history that point beyond themselves and reach their full meaning in Christ. When Matthew applies Hosea 11:1 to Jesus, \"Out of Egypt I called my son\" (Matthew 2:15), he knows Hosea was speaking of Israel's exodus. His point is that Jesus relives Israel's story faithfully as the true Son. Both kinds of fulfillment rest on the same conviction: \"however many are the promises of God, in him is the 'Yes'\" (2 Corinthians 1:20).",
      },
      {
        type: "h2",
        text: "The first promise: the offspring of the woman (Genesis 3:15)",
      },
      {
        type: "p",
        text: "Right after the fall, God speaks to the serpent: \"I will put hostility between you and the woman, and between your offspring and her offspring. He will bruise your head, and you will bruise his heel\" (Genesis 3:15). Protestant interpreters since Luther have called this the protoevangelium, the first announcement of the gospel. A human descendant of the woman will be wounded but will crush the enemy. Paul echoes it when he promises that \"the God of peace will quickly crush Satan under your feet\" (Romans 16:20), and Galatians 4:4 notes that God's Son came \"born to a woman.\"",
      },
      {
        type: "h2",
        text: "The family line narrows: Abraham, Judah, and David",
      },
      {
        type: "ul",
        items: [
          "Abraham (Genesis 12:3): \"All the families of the earth will be blessed through you.\" Paul says the promised offspring is ultimately one person, \"which is Christ\" (Galatians 3:16), and Matthew opens by calling Jesus \"the son of Abraham\" (Matthew 1:1).",
          "Judah (Genesis 49:10): \"The scepter will not depart from Judah... until he comes to whom it belongs. The obedience of the peoples will be to him.\" Jesus is born of the tribe of Judah (Hebrews 7:14; Revelation 5:5).",
          "A star and a scepter (Numbers 24:17): \"A star will come out of Jacob. A scepter will rise out of Israel.\" The image of a royal star stands behind the wise men's question about the newborn King (Matthew 2:2).",
          "David (2 Samuel 7:12–13): God promised David an offspring whose kingdom he would establish, \"and I will establish the throne of his kingdom forever.\" Gabriel told Mary, \"The Lord God will give him the throne of his father David... There will be no end to his Kingdom\" (Luke 1:32–33).",
        ],
      },
      {
        type: "h2",
        text: "The virgin and Immanuel (Isaiah 7:14)",
      },
      {
        type: "p",
        text: "When King Ahaz of Judah refused to trust God against invading armies, Isaiah gave him a sign anyway: \"Behold, the virgin will conceive, and bear a son, and shall call his name Immanuel\" (Isaiah 7:14). The sign had meaning for Ahaz's day, but its language reaches further than any ordinary birth, and Isaiah keeps developing the child's identity in chapters 8, 9, and 11. Matthew quotes the verse after telling of Joseph's dream: \"Now all this has happened that it might be fulfilled which was spoken by the Lord through the prophet\" (Matthew 1:22–23).",
      },
      {
        type: "p",
        text: "Some readers object that the Hebrew word almah simply means \"young woman.\" It does refer to a young woman of marriageable age, normally assumed to be a virgin, and Jewish translators of the Greek Old Testament rendered it parthenos, \"virgin,\" long before Jesus was born. More importantly, the Gospels do not rest the virgin birth on one word. Luke records Mary's question, \"How can this be, seeing I am a virgin?\" and the angel's answer, \"The Holy Spirit will come on you, and the power of the Most High will overshadow you\" (Luke 1:34–35). The Apostles' Creed, received by Lutheran, Reformed, Anglican, Baptist, and other Protestant churches, confesses that Christ was \"conceived by the Holy Spirit, born of the virgin Mary.\" Protestants honor Mary as a faithful servant of God without praying to her, as our article on [what Protestants believe about Mary](/protestantism/do-protestants-believe-in-mary) explains.",
      },
      {
        type: "h2",
        text: "The child who is Mighty God (Isaiah 9:6–7)",
      },
      {
        type: "p",
        text: "Two chapters later Isaiah looks past darkness and war to a coming light: \"For a child is born to us. A son is given to us; and the government will be on his shoulders. His name will be called Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace. Of the increase of his government and of peace there shall be no end, on David's throne, and on his kingdom\" (Isaiah 9:6–7). A child is born, so he is truly human; a Son is given, so he comes from God; and he is called \"Mighty God,\" a title Isaiah uses of the Lord himself in 10:21. Here, centuries early, is the mystery of the incarnation: one person who is both God and man. Our article [Is Jesus God?](/bible-study/is-jesus-god) follows that thread through the New Testament.",
      },
      {
        type: "h2",
        text: "A shoot from Jesse and a righteous Branch (Isaiah 11; Jeremiah 23)",
      },
      {
        type: "p",
        text: "By the time of the exile, David's royal family looked like a felled tree. Isaiah promised new life from the stump: \"A shoot will come out of the stock of Jesse, and a branch out of his roots will bear fruit. Yahweh's Spirit will rest on him\" (Isaiah 11:1–2). Jeremiah repeated the hope: \"I will raise to David a righteous Branch; and he will reign as king and deal wisely\" (Jeremiah 23:5). The genealogies in Matthew 1 and Luke 3 exist to show that Jesus is that Branch, descended from Jesse and David, born when the family had sunk into obscurity in a small town in Galilee.",
      },
      {
        type: "h2",
        text: "Born in Bethlehem (Micah 5:2)",
      },
      {
        type: "p",
        text: "Micah 5:2 is the clearest geographical prophecy: \"But you, Bethlehem Ephrathah, being small among the clans of Judah, out of you one will come out to me who is to be ruler in Israel; whose goings out are from of old, from ancient times.\" When Herod asked where the Messiah would be born, the chief priests answered without hesitation: \"In Bethlehem of Judea, for this is written through the prophet\" (Matthew 2:5–6). Luke shows how God brought it about through a Roman census that moved a couple from Nazareth to David's town (Luke 2:1–4). Micah's last line also matters: the ruler's \"goings out are from of old.\" The child born in Bethlehem did not begin to exist there.",
      },
      {
        type: "h2",
        text: "Patterns completed: Egypt, Ramah, and the forerunner",
      },
      {
        type: "ul",
        items: [
          "Out of Egypt (Hosea 11:1; Matthew 2:15): Jesus goes down to Egypt and comes out again, retracing Israel's story as the faithful Son who succeeds where Israel failed.",
          "Rachel weeping (Jeremiah 31:15; Matthew 2:17–18): Jeremiah pictured Rachel mourning her children carried into exile; Matthew hears that grief again in Bethlehem's mothers after Herod's massacre. In Jeremiah the very next verses promise restoration, and Matthew's point is that the true restoration has arrived in Jesus.",
          "The messenger (Isaiah 40:3; Malachi 3:1): \"Prepare the way of Yahweh in the wilderness!\" Luke's Christmas story begins with the birth of John the Baptist, whose father prophesied, \"you will go before the face of the Lord to prepare his ways\" (Luke 1:76).",
        ],
      },
      {
        type: "h2",
        text: "Why these prophecies matter at Christmas",
      },
      {
        type: "p",
        text: "The prophecies do more than prove a point; they show the faithfulness of God. Through centuries of sin, exile, and silence, he kept every promise he had made to Eve, Abraham, Judah, and David. For Protestant Christians, who hold Scripture as the final authority, this unity of the Old and New Testaments is one of the strongest reasons to trust the Bible. The same God who kept his word at Bethlehem will keep his word about the cross, the empty tomb, and Christ's return. If you would like to see the prophecy of the suffering Servant that completes the Christmas picture, read our guide to [Isaiah 53](/bible-guides/isaiah-53-meaning).",
      },
      {
        type: "p",
        text: "For Christmas readings that put these prophecies in order with the Gospel accounts, see our [Christmas Bible verses](/bible-guides/christmas-bible-verses) and our guide to [where the Christmas story is in the Bible](/bible-guides/where-is-the-christmas-story-in-the-bible).",
      },
    ],
  },
  {
    pillar: "bible-guides",
    slug: "unequally-yoked-meaning",
    title: "Unequally Yoked Meaning: 2 Corinthians 6:14 Explained",
    description:
      "What \"unequally yoked\" means in 2 Corinthians 6:14, the Old Testament picture behind it, and how it applies to marriage, dating, business, and friendship.",
    keywords:
      "unequally yoked meaning, 2 corinthians 6:14 meaning, unequally yoked bible verse, should a christian marry an unbeliever, unequally yoked dating",
    published: "2026-12-14",
    readMinutes: 9,
    faq: [
      {
        q: "What does unequally yoked mean in the Bible?",
        a: "A yoke is a wooden beam joining two animals to pull together. Paul's phrase in 2 Corinthians 6:14 pictures a believer bound in a close partnership with an unbeliever, pulling in different directions because they serve different masters. It draws on Deuteronomy 22:10, which forbade plowing with an ox and a donkey together.",
      },
      {
        q: "Does unequally yoked only apply to marriage?",
        a: "No. In context Paul was warning the Corinthian church against partnership with idolatry and false teachers. The principle applies to any binding partnership that would pull a believer away from Christ, but marriage is the clearest and most lasting example, which is why Paul elsewhere says a widow may remarry \"only in the Lord\" (1 Corinthians 7:39).",
      },
      {
        q: "I am already married to an unbeliever. Should I leave?",
        a: "No. Paul answers this directly: if an unbelieving spouse is content to stay, the believer should not leave (1 Corinthians 7:12–13). The believer's presence is a blessing to the home, and 1 Peter 3:1–2 encourages believing spouses to win their partners by godly conduct. 2 Corinthians 6:14 is guidance about entering a yoke, not permission to break a marriage.",
      },
      {
        q: "Can a Christian be friends with non-Christians?",
        a: "Yes. Paul says that avoiding all contact with unbelievers would mean you \"would have to leave the world\" (1 Corinthians 5:10). Jesus ate with tax collectors and sinners. Friendship and kindness toward unbelievers are part of Christian witness; being yoked means a binding partnership that steers your life.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Bible Gateway — 2 Corinthians 6 (WEB)",
        url: "https://www.biblegateway.com/passage/?search=2+Corinthians+6&version=WEB",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "\"Don't be unequally yoked with unbelievers\" is one of the most quoted verses in Christian conversations about dating and marriage, and also one of the most misunderstood. Some use it to forbid all friendships with non-Christians; others dismiss it as old-fashioned. This guide reads 2 Corinthians 6:14 in its setting, explains the farming image behind it, and applies it carefully to marriage, dating, business, friendship, and marriages that already exist. Quotations come from the World English Bible (WEB).",
      },
      {
        type: "h2",
        text: "The verse and its immediate context",
      },
      {
        type: "p",
        text: "The WEB reads: \"Don't be unequally yoked with unbelievers, for what fellowship do righteousness and iniquity have? Or what fellowship does light have with darkness? What agreement does Christ have with Belial? Or what portion does a believer have with an unbeliever? What agreement does a temple of God have with idols? For you are a temple of the living God\" (2 Corinthians 6:14–16).",
      },
      {
        type: "p",
        text: "Paul piles up five contrasts: righteousness and iniquity, light and darkness, Christ and Belial (a name for Satan), believer and unbeliever, God's temple and idols. Then he quotes several Old Testament promises: \"I will dwell in them and walk in them. I will be their God and they will be my people... Come out from among them, and be separate... I will be to you a Father\" (2 Corinthians 6:16–18). He concludes, \"Having therefore these promises, beloved, let's cleanse ourselves from all defilement of flesh and spirit, perfecting holiness in the fear of God\" (2 Corinthians 7:1).",
      },
      {
        type: "p",
        text: "The church in Corinth lived in a city full of temples, trade guilds with pagan feasts, and teachers who were pulling believers away from Paul's gospel. His warning is not primarily about wedding plans; it is about the church's identity. Believers are God's temple, a people he lives among. They cannot share binding partnerships that require them to honor what God opposes.",
      },
      {
        type: "h2",
        text: "The farming picture behind the phrase",
      },
      {
        type: "p",
        text: "A yoke is the wooden crossbar that joins two animals so they pull a plow or cart together. Paul's word for \"unequally yoked\" recalls the Law of Moses: \"You shall not plow with an ox and a donkey together\" (Deuteronomy 22:10). An ox and a donkey differ in size, strength, and gait; yoked together, they would strain against each other and neither could work well. The prophet Amos asked the same kind of question: \"Do two walk together, unless they have agreed?\" (Amos 3:3).",
      },
      {
        type: "p",
        text: "The point is not that unbelievers are inferior people. It is that a believer and an unbeliever are headed in different directions, serving different masters. A yoke binds them so that one will inevitably pull the other off course.",
      },
      {
        type: "h2",
        text: "Unequally yoked in marriage and dating",
      },
      {
        type: "p",
        text: "Marriage is the closest yoke two people can share, a one-flesh union meant to last for life. Paul applies the same principle directly when he says a widow is free to marry whomever she wishes, \"only in the Lord\" (1 Corinthians 7:39). For that reason Protestant churches have consistently taught that a Christian should marry only another believer. Shared faith is not a guarantee of a happy marriage, but a marriage with different gods at its center has a crack in its foundation: different answers about worship, Sunday, money, sexual ethics, raising children, and what life is for.",
      },
      {
        type: "p",
        text: "Dating is the road toward marriage, so the wise place to apply this verse is before the heart is fully attached. Many believers have dated an unbeliever hoping he or she would come to faith, and sometimes God graciously works that way, but Scripture never tells us to marry in order to evangelize. A better question is, \"Does this person already love Christ, and would marrying them help me follow him?\" Our guides to [Christian marriage](/christian-living/christian-marriage-biblical-principles) and [biblical wisdom for relationships](/christian-living/biblical-wisdom-for-relationships) say more.",
      },
      {
        type: "h2",
        text: "If you are already married to an unbeliever",
      },
      {
        type: "p",
        text: "Many people come to faith after they are married, or realize their spouse's faith was never real. 2 Corinthians 6:14 is not a command to leave. Paul addresses this exact situation: \"if any brother has an unbelieving wife, and she is content to live with him, let him not leave her. The woman who has an unbelieving husband, and he is content to live with her, let her not leave her husband\" (1 Corinthians 7:12–13). He even says the unbelieving spouse is \"sanctified\" by the believer, meaning the home is set apart for God's blessing, and the children are \"holy\" (1 Corinthians 7:14).",
      },
      {
        type: "p",
        text: "Peter adds that believing wives may see their husbands \"won by the behavior of their wives without a word\" (1 Peter 3:1). Faithful love, patience, and prayer are the believer's calling here. If the unbelieving spouse insists on leaving, Paul says, \"let there be separation. The brother or the sister is not under bondage in such cases\" (1 Corinthians 7:15). Our article on [what the Bible says about divorce](/christian-living/what-does-the-bible-say-about-divorce) explains how Protestant churches apply that verse.",
      },
      {
        type: "h2",
        text: "Business partnerships and other yokes",
      },
      {
        type: "p",
        text: "Because the principle is broader than marriage, Christians have rightly asked how it applies to business. A job for a non-Christian employer is not a yoke; you can work honestly for anyone, as Paul told slaves and servants to do (Colossians 3:22–24). A binding partnership is different: co-owning a company, signing a joint venture, or entering any arrangement where you share responsibility for decisions and cannot easily walk away. If that partner's values would require you to cut ethical corners or compromise your conscience, you are yoked to someone pulling the other way. The same wisdom applies to joining organizations that require you to affirm beliefs or practices contrary to Christ.",
      },
      {
        type: "h2",
        text: "What the verse does not mean",
      },
      {
        type: "ul",
        items: [
          "It does not forbid friendship. Avoiding all unbelievers, Paul says, would mean you \"would have to leave the world\" (1 Corinthians 5:10). Jesus was called a friend of tax collectors and sinners.",
          "It does not make Christians superior. Believers are saved by grace alone, not because they were better than their neighbors (Ephesians 2:8–9).",
          "It does not require ending an existing marriage, as 1 Corinthians 7 makes clear.",
          "It does not mean only marrying someone from your own denomination. Two believers from different Protestant traditions share the same Lord, though they should talk honestly about church, baptism, and worship before they marry.",
        ],
      },
      {
        type: "h2",
        text: "A prayer about relationships",
      },
      {
        type: "p",
        text: "Lord Jesus, you have made me your temple and promised to walk with me. Give me wisdom in the relationships that shape my life. Keep me from binding myself to anyone or anything that would pull me away from you. Make me a faithful friend and a kind neighbor to those who do not yet know you. If I am married to someone who does not believe, help me love them with patience and hope, and draw them to yourself. And let every yoke I carry be light because I carry it with you. Amen.",
      },
    ],
  },
  {
    pillar: "bible-guides",
    slug: "turn-the-other-cheek-meaning",
    title: "Turn the Other Cheek Meaning: Matthew 5:39 Explained",
    description:
      "What Jesus meant by \"turn the other cheek\" in Matthew 5:39: the eye-for-an-eye law, personal insult versus abuse, self-defense, justice, and loving enemies.",
    keywords:
      "turn the other cheek meaning, matthew 5:39 meaning, turn the other cheek bible verse, eye for an eye and turn the other cheek, does turn the other cheek mean accepting abuse",
    published: "2026-12-14",
    readMinutes: 9,
    faq: [
      {
        q: "Where is \"turn the other cheek\" in the Bible?",
        a: "Matthew 5:39, in the Sermon on the Mount: \"But I tell you, don't resist him who is evil; but whoever strikes you on your right cheek, turn to him the other also.\" Luke 6:29 has a parallel saying.",
      },
      {
        q: "Does turning the other cheek mean I have to stay in an abusive situation?",
        a: "No. Jesus is teaching his followers not to take personal revenge for insults. He is not telling victims to remain in danger or to protect abusers. Jesus himself challenged an officer who struck him (John 18:23), and Paul appealed to the law when he was mistreated (Acts 16:37). Seeking safety and reporting crimes to authorities is consistent with Scripture (Romans 13:4).",
      },
      {
        q: "Did Jesus abolish \"an eye for an eye\"?",
        a: "\"Eye for eye\" (Exodus 21:24) was a rule for judges, limiting punishment so it fit the crime. Jesus does not abolish justice; he forbids his followers from using that principle to justify personal revenge. Justice belongs to God and the authorities he appoints (Romans 12:19; 13:4).",
      },
      {
        q: "Are Christians required to be pacifists?",
        a: "Protestants have disagreed. Anabaptist traditions such as Mennonites read Matthew 5 as requiring nonviolence, while Lutheran, Reformed, Anglican, and most Baptist traditions hold that Christians may serve as soldiers and police under just authority. Both agree that believers must never take personal revenge.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Bible Gateway — Matthew 5 (WEB)",
        url: "https://www.biblegateway.com/passage/?search=Matthew+5&version=WEB",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "\"Turn the other cheek\" has become a common phrase even outside the church, usually meaning \"don't retaliate.\" That is close to what Jesus meant, but the saying is often stretched in two wrong directions: either dismissed as impossible idealism or used to tell victims they must accept abuse. This guide reads Matthew 5:39 in its setting in the Sermon on the Mount, explains the Old Testament law Jesus was addressing, and shows how the rest of Scripture keeps the command from being twisted. Quotations are from the World English Bible (WEB).",
      },
      {
        type: "h2",
        text: "The verse in context",
      },
      {
        type: "p",
        text: "Jesus says: \"You have heard that it was said, 'An eye for an eye, and a tooth for a tooth.' But I tell you, don't resist him who is evil; but whoever strikes you on your right cheek, turn to him the other also. If anyone sues you to take away your coat, let him have your cloak also. Whoever compels you to go one mile, go with him two. Give to him who asks you, and don't turn away him who desires to borrow from you\" (Matthew 5:38–42).",
      },
      {
        type: "p",
        text: "This is the fifth of six contrasts in Matthew 5 that begin \"You have heard that it was said... But I tell you.\" In each one Jesus goes beneath the outward rule to the heart: not only murder but anger, not only adultery but lust. The very next contrast reaches the peak: \"love your enemies, bless those who curse you, do good to those who hate you, and pray for those who mistreat you and persecute you, that you may be children of your Father who is in heaven\" (Matthew 5:44–45). Turning the other cheek is part of that larger call to love like the Father, who sends rain on the just and the unjust.",
      },
      {
        type: "h2",
        text: "What \"an eye for an eye\" meant",
      },
      {
        type: "p",
        text: "The law of retaliation appears three times in the Law of Moses (Exodus 21:23–25; Leviticus 24:19–20; Deuteronomy 19:21). It was given to judges, not to individuals settling scores. Its purpose was to limit punishment: the penalty must fit the crime and go no further. In a world where one insult could start a blood feud, that was a merciful boundary. By Jesus' day, however, some were using the principle as personal permission: if you hurt me, I am entitled to hurt you back. Jesus forbids his followers from that use of the law.",
      },
      {
        type: "h2",
        text: "Why the right cheek?",
      },
      {
        type: "p",
        text: "Jesus specifies \"your right cheek.\" For a right-handed person, striking someone's right cheek usually means a backhanded slap, which in the ancient world was a deliberate insult more than a violent attack. Jesus' examples continue in the same vein: being sued for your coat, being pressed by a Roman soldier to carry his pack a mile, being asked for a loan. These are the ordinary humiliations and impositions of life under others' power. Jesus tells his disciples not to answer insult with insult or to cling to their rights, but to respond with surprising generosity that leaves revenge to God.",
      },
      {
        type: "h2",
        text: "What turning the other cheek does not mean",
      },
      {
        type: "p",
        text: "Reading the whole Bible together guards against harmful readings of this verse. When an officer slapped Jesus during his trial, Jesus did not literally offer the other cheek; he said, \"If I have spoken evil, testify of the evil; but if well, why do you beat me?\" (John 18:23). He refused to retaliate, but he named the injustice. Paul, beaten illegally in Philippi, insisted that the magistrates come and release him publicly (Acts 16:37), and in Jerusalem he asked, \"Is it lawful for you to scourge a man who is a Roman, and not found guilty?\" (Acts 22:25).",
      },
      {
        type: "ul",
        items: [
          "It does not mean staying in danger. Victims of abuse or domestic violence may and should seek safety, and churches should help them do so.",
          "It does not mean ignoring crime. God gives governing authorities the sword to punish wrongdoing (Romans 13:4); reporting abuse to police is not revenge.",
          "It does not mean failing to protect others. Loving your neighbor includes defending the weak (Proverbs 24:11; Psalm 82:3–4).",
          "It does not mean pretending wrong is right. Jesus and Paul both named injustice plainly.",
          "It does mean refusing personal revenge, refusing to return insult for insult, and being ready to lose something for the sake of peace and witness.",
        ],
      },
      {
        type: "h2",
        text: "Leaving vengeance to God",
      },
      {
        type: "p",
        text: "Paul gives the best commentary on Jesus' words: \"Repay no one evil for evil... Don't seek revenge yourselves, beloved, but give place to God's wrath. For it is written, 'Vengeance belongs to me; I will repay, says the Lord.' Therefore 'If your enemy is hungry, feed him. If he is thirsty, give him a drink'... Don't be overcome by evil, but overcome evil with good\" (Romans 12:17–21). Turning the other cheek is not passivity; it is trust. You can let go of revenge because God will judge justly, and you are free to do good even to people who have wronged you.",
      },
      {
        type: "p",
        text: "Peter points to Jesus as the pattern: \"When he was cursed, he didn't curse back. When he suffered, he didn't threaten, but committed himself to him who judges righteously\" (1 Peter 2:23). At the cross, Jesus absorbed the world's hatred and prayed for those who crucified him. Christians turn the other cheek because Christ first bore our sins without retaliating, and because his Spirit now lives in us.",
      },
      {
        type: "h2",
        text: "Protestant views on self-defense and nonviolence",
      },
      {
        type: "p",
        text: "Protestants have read Matthew 5 in two main ways. Anabaptist churches, including Mennonites, Amish, and many Brethren, hold that Jesus' teaching rules out violence for his followers, including military service. Lutheran, Reformed, Anglican, Methodist, and most Baptist churches distinguish between the believer's personal ethic and the calling of public office: a Christian may never take personal revenge, but may serve as a police officer or soldier under lawful authority, and may defend the innocent. Martin Luther made this distinction in his treatise on temporal authority. Both traditions agree on the heart of the command: no Christian may nurse a grudge or repay evil for evil.",
      },
      {
        type: "h2",
        text: "Living it out this week",
      },
      {
        type: "ul",
        items: [
          "When you are insulted online or at work, decide in advance not to answer in kind. Silence or a gentle word is often the strongest reply.",
          "Pray by name for someone who has wronged you, asking God to bless them (Matthew 5:44).",
          "Look for one costly kindness toward a difficult person: the \"second mile.\"",
          "Forgive from the heart, even if trust takes longer to rebuild. Our collection of [Bible verses about forgiveness](/christian-living/bible-verses-about-forgiveness) can help.",
          "If you are being harmed, tell a trusted pastor or friend and get to safety. That is not a failure to turn the other cheek.",
        ],
      },
      {
        type: "p",
        text: "These sayings belong to the Sermon on the Mount, which begins with the blessing on the meek and the peacemakers; see our study of [the Beatitudes](/bible-study/the-beatitudes) to read them together.",
      },
    ],
  },
  {
    pillar: "bible-guides",
    slug: "1-thessalonians-5-18-meaning",
    title: "1 Thessalonians 5:18 Meaning: In Everything Give Thanks",
    description:
      "1 Thessalonians 5:18 explained: why Paul says \"in everything give thanks,\" the difference between in and for, thanks in suffering, and how to practice it daily.",
    keywords:
      "1 thessalonians 5:18 meaning, in everything give thanks bible verse, give thanks in all circumstances, rejoice always pray without ceasing give thanks, thanks is the will of god",
    published: "2026-12-14",
    readMinutes: 8,
    faq: [
      {
        q: "What does 1 Thessalonians 5:18 say?",
        a: "In the World English Bible: \"In everything give thanks, for this is the will of God in Christ Jesus toward you.\" It follows \"Always rejoice. Pray without ceasing\" (1 Thessalonians 5:16–17).",
      },
      {
        q: "Does \"in everything give thanks\" mean I should thank God for evil?",
        a: "No. Paul says to give thanks in every situation, not to call evil good. A believer can grieve a loss and still thank God for his presence, his promises, and his ability to bring good out of it (Romans 8:28). Lament and thanksgiving often stand side by side in the Psalms.",
      },
      {
        q: "What is God's will for my life according to 1 Thessalonians 5:18?",
        a: "Many people searching for God's will are looking for a specific direction. This verse gives a clear one that applies every day: rejoicing, praying, and giving thanks are \"the will of God in Christ Jesus toward you.\" Obeying that revealed will is the best way to discern the rest.",
      },
      {
        q: "Is \"give thanks in all circumstances\" the same verse?",
        a: "Yes. Some translations render 1 Thessalonians 5:18 as \"give thanks in all circumstances.\" The World English Bible says \"In everything give thanks.\"",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Bible Gateway — 1 Thessalonians 5 (WEB)",
        url: "https://www.biblegateway.com/passage/?search=1+Thessalonians+5&version=WEB",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "\"In everything give thanks, for this is the will of God in Christ Jesus toward you\" (1 Thessalonians 5:18). The verse is short enough to fit on a kitchen sign, and around Thanksgiving and the New Year it becomes one of the most searched Bible verses. It is also one of the hardest to live, because \"everything\" includes the hospital waiting room and the layoff notice. This guide explains what Paul meant, who first received the letter, why thanks is called God's will, and how believers can give thanks honestly in hard seasons. Quotations use the World English Bible (WEB).",
      },
      {
        type: "h2",
        text: "Three short commands that belong together",
      },
      {
        type: "p",
        text: "Verse 18 is the last of three brief commands: \"Always rejoice. Pray without ceasing. In everything give thanks, for this is the will of God in Christ Jesus toward you\" (1 Thessalonians 5:16–18). They form one picture of a heart turned toward God at all times. Rejoicing looks at who God is, prayer brings our needs to him, and thanksgiving remembers what he has done. Paul ties all three to God's will, so the phrase \"this is the will of God\" most naturally covers the whole set.",
      },
      {
        type: "p",
        text: "These commands sit inside a longer list of instructions for church life: respect your leaders, be at peace, help the weak, be patient, do not repay evil for evil (5:12–15), and then \"Don't quench the Spirit. Don't despise prophecies. Test all things, and hold firmly that which is good\" (5:19–21). Thanksgiving is not a private mood but part of the shared life of a congregation.",
      },
      {
        type: "h2",
        text: "Written to a suffering church",
      },
      {
        type: "p",
        text: "Paul had been driven out of Thessalonica after only a few weeks (Acts 17:1–10). The young believers he left behind had \"received the word in much affliction, with joy of the Holy Spirit\" (1 Thessalonians 1:6), and they \"suffered the same things from your own countrymen\" as the churches in Judea (2:14). Some of their members had also died, and they were grieving (4:13). So \"in everything give thanks\" was not written to comfortable people. It was written to persecuted, grieving Christians, which is exactly why it can speak to us in our own hard seasons.",
      },
      {
        type: "h2",
        text: "\"In everything,\" not \"for everything\"",
      },
      {
        type: "p",
        text: "Paul's wording matters. He says to give thanks in everything, meaning in every situation. He does not ask believers to call cancer, abuse, or betrayal good. A Christian can stand beside a grave and weep, as Jesus did, and still give thanks: for the hope of the resurrection, for the presence of God, for the people who are carrying them, and for the promise that \"all things work together for good for those who love God\" (Romans 8:28).",
      },
      {
        type: "p",
        text: "Ephesians 5:20 goes further, speaking of \"giving thanks always concerning all things in the name of our Lord Jesus Christ.\" Even there, the thanks is offered \"in the name of\" Jesus, through the One who turns the worst evil, the cross, into the greatest good. Christians give thanks concerning all things not because everything is good, but because God is good and sovereign over all of it.",
      },
      {
        type: "h2",
        text: "Why thanksgiving is \"the will of God\"",
      },
      {
        type: "p",
        text: "People often ask what God's will is for their lives, meaning which job to take or whom to marry. Scripture rarely answers those questions directly, but it is very clear about God's will for our hearts. Here it is in one line. Ingratitude, by contrast, sits near the root of human rebellion: \"knowing God, they didn't glorify him as God, and didn't give thanks\" (Romans 1:21). Thanksgiving reverses that. It confesses that every good thing is a gift, that we are creatures and not self-made, and that we depend on God for everything.",
      },
      {
        type: "p",
        text: "Notice also the phrase \"in Christ Jesus.\" Gratitude is God's will for those who are in Christ, people who have received the greatest gift, forgiveness and new life by grace alone. For Protestants this is the foundation of all thanksgiving. The Heidelberg Catechism organizes the whole Christian life under three headings: our misery, our deliverance, and our gratitude. Good works and obedience are not the price of salvation; they are thanks for it.",
      },
      {
        type: "h2",
        text: "Thanks in hard seasons: biblical examples",
      },
      {
        type: "ul",
        items: [
          "Job, after losing everything: \"Yahweh gave, and Yahweh has taken away. Blessed be Yahweh's name\" (Job 1:21).",
          "Habakkuk, facing famine and invasion: \"though the fig tree doesn't flourish... yet I will rejoice in Yahweh. I will be joyful in the God of my salvation!\" (Habakkuk 3:17–18).",
          "Daniel, when prayer was outlawed: \"he kneeled on his knees three times a day, and prayed, and gave thanks before his God, as he did before\" (Daniel 6:10).",
          "Paul and Silas, beaten and chained: \"about midnight Paul and Silas were praying and singing hymns to God\" (Acts 16:25).",
          "Jesus, on the night he was betrayed, took bread and gave thanks (1 Corinthians 11:23–24).",
        ],
      },
      {
        type: "h2",
        text: "How to practice 1 Thessalonians 5:18",
      },
      {
        type: "ul",
        items: [
          "Name three specific gifts at the end of each day. Specific thanks (\"the call from my sister\") trains the eye better than general thanks.",
          "Pair every request with a thanksgiving, following Philippians 4:6: \"in everything, by prayer and petition with thanksgiving, let your requests be made known to God.\"",
          "Use the Psalms. Psalm 100, 103, 107, and 136 give you words when your own run dry.",
          "In a hard season, pray honestly first, then look for one thing to thank God for, even if it is only his presence.",
          "Give thanks out loud with others: at meals, in family worship, and in church.",
        ],
      },
      {
        type: "p",
        text: "For more Scripture on gratitude see our [Bible verses about thankfulness](/bible-guides/bible-verses-about-thankfulness), and for a ready-made prayer, the [prayer of gratitude and thanksgiving](/prayers/prayer-of-gratitude-and-thanksgiving). The companion verse Philippians 4:6–7 is explained in our [guide to Philippians 4:6–7](/bible-guides/philippians-4-6-7-meaning).",
      },
      {
        type: "h2",
        text: "Praying 1 Thessalonians 5:18",
      },
      {
        type: "p",
        text: "Father, you have told me plainly what your will is: to rejoice, to pray, and to give thanks. I confess how often I complain instead. Thank you for Jesus, for forgiveness, for daily bread, and for the people you have put around me. In the situations I would never have chosen, help me thank you for your presence and your promises, even while I grieve. Make my heart grateful and my words full of thanks, so that others see your goodness. In Christ Jesus, amen.",
      },
    ],
  },
];
