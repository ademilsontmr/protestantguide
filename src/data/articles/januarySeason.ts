import type { ProtestantArticle } from "../articleTypes";

/**
 * January season (Google Trends, Dec 2026): biblical fasting, the Daniel Fast / 21 days of prayer
 * and fasting, and New Year prayers. Written from a confessional Protestant standpoint: fasting is a
 * voluntary means of grace, never merit; justification is by faith alone.
 */

const WEB_SOURCE = {
  label: "World English Bible (public domain) — eBible.org",
  url: "https://ebible.org/web/",
};

export const januarySeasonArticles: ProtestantArticle[] = [
  {
    pillar: "christian-living",
    slug: "what-does-the-bible-say-about-fasting",
    title: "What Does the Bible Say About Fasting? Types and Purpose",
    description:
      "Biblical fasting explained from Scripture: the types of fasts in the Bible, why Jesus expected his people to fast, and how Protestants fast without earning merit.",
    keywords:
      "what does the bible say about fasting, biblical fasting, types of fasting in the bible, fasting scriptures, christian fasting and prayer",
    published: "2026-12-14",
    readMinutes: 10,
    faq: [
      {
        q: "Does the Bible command Christians to fast?",
        a: "The New Testament gives no fixed fasting calendar, but Jesus assumes his followers will fast. He says \"when you fast,\" not \"if you fast\" (Matthew 6:16), and he says that after the bridegroom is taken away \"then they will fast\" (Matthew 9:15). Protestants therefore treat fasting as an expected, voluntary discipline rather than a church law binding the conscience.",
      },
      {
        q: "What are the main types of fasting in the Bible?",
        a: "Scripture shows a normal fast (no food, but water, as with Jesus in Matthew 4:2), an absolute fast (no food or water, as with Esther in Esther 4:16, always short), a partial fast (restricted diet, as with Daniel in Daniel 10:3), and public or corporate fasts called by leaders for a whole community (Joel 2:15; Ezra 8:21).",
      },
      {
        q: "Does fasting make God more likely to answer my prayers?",
        a: "Fasting does not purchase answers or add to Christ's finished work. It humbles us and sharpens our attention in prayer. God answers prayer because of his grace in Christ, not because of our hunger. Isaiah 58 shows God refusing fasts used as leverage while injustice continued.",
      },
      {
        q: "Is fasting safe for everyone?",
        a: "No. People who are pregnant or nursing, have diabetes or another medical condition, take medication that must be taken with food, or have a history of eating disorders should not go without food without medical advice. They can still fast from something else, such as media or a hobby, and give that time to prayer.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "John Calvin, Institutes of the Christian Religion, Book 4, ch. 12 (on fasting) — CCEL",
        url: "https://ccel.org/ccel/calvin/institutes",
      },
      {
        label: "Martin Luther, Small Catechism (the Sacrament of the Altar) — Book of Concord",
        url: "https://bookofconcord.org/small-catechism/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Every January, searches for fasting climb as churches begin the year with prayer. Some people want to know whether fasting is still for Christians at all; others want a plan they can start next week. This guide answers the first question from Scripture before it gets practical: what fasting is, the kinds of fasts the Bible describes, why people fasted, what Jesus taught about it, and how Protestant Christians have practiced it without turning it into a way of earning God's favor. Bible quotations come from the public-domain World English Bible (WEB).",
      },
      {
        type: "h2",
        text: "What biblical fasting is (and is not)",
      },
      {
        type: "p",
        text: "In Scripture, fasting means going without food for a set time in order to seek God. It is almost always joined to prayer. Nehemiah heard that Jerusalem's walls lay in ruins and says, \"I fasted and prayed before the God of heaven\" (Nehemiah 1:4). Daniel \"set my face to the Lord God, to seek by prayer and petitions, with fasting\" (Daniel 9:3). The hunger is not the point; it is a way of saying with the body what the heart is saying in prayer: I need God more than bread.",
      },
      {
        type: "p",
        text: "Fasting is not a diet with a spiritual label, and it is not a hunger strike aimed at God. It does not pay for sin, which Christ has fully paid, and it does not make a believer more justified than one who has never fasted. Protestants hold that we are declared righteous by grace alone through faith alone in Christ alone. Fasting sits on the other side of that truth: it is one of the ways forgiven people humble themselves, repent of sin they still find in their hearts, and seek the Lord with focused attention.",
      },
      {
        type: "h2",
        text: "Types of fasting in the Bible",
      },
      {
        type: "p",
        text: "The Bible does not give a fixed menu of fasts, but its examples fall into a few recognizable patterns.",
      },
      {
        type: "ul",
        items: [
          "A normal fast: no food, but water. After his baptism Jesus \"fasted forty days and forty nights\" and \"was hungry afterward\" (Matthew 4:2). Hunger, not thirst, is mentioned.",
          "An absolute fast: no food and no water, kept only briefly. Facing the king, Esther asked the Jews of Susa to \"neither eat nor drink three days, night or day\" (Esther 4:16). Going without water is dangerous and the Bible never presents it as a long-term practice.",
          "A partial fast: a restricted diet rather than none. Daniel mourned three weeks and says, \"I ate no pleasant bread. No meat or wine came into my mouth\" (Daniel 10:3). This is the basis of the modern Daniel Fast.",
          "A corporate fast: a whole community called to fast together. Joel summons Judah to \"turn to me with all your heart, and with fasting\" (Joel 2:12); Ezra proclaimed a fast at the river Ahava before a dangerous journey (Ezra 8:21); even pagan Nineveh \"proclaimed a fast\" when Jonah preached (Jonah 3:5).",
          "A regular or appointed fast: Israel's Day of Atonement, when the people were to \"afflict your souls\" (Leviticus 16:29), is the only fast the Law of Moses required. Later Judaism added others, and by Jesus' day a Pharisee could boast, \"I fast twice a week\" (Luke 18:12).",
        ],
      },
      {
        type: "h2",
        text: "Why God's people fasted",
      },
      {
        type: "p",
        text: "Reading the fasts of the Bible side by side, a handful of purposes appear again and again. They help a modern believer ask, before starting, \"Why am I doing this?\"",
      },
      {
        type: "ul",
        items: [
          "Repentance: Israel at Mizpah, Nineveh under Jonah's preaching, and Joel's call to \"tear your heart, and not your garments\" (Joel 2:13).",
          "Grief: David and his men mourned and fasted for Saul and Jonathan (2 Samuel 1:12).",
          "Seeking guidance and protection: Ezra's company \"fasted and begged our God for this: and he granted our request\" (Ezra 8:23).",
          "Intercession in a crisis: Esther before the king; Nehemiah for Jerusalem; Daniel for his exiled people.",
          "Commissioning for ministry: in Antioch the church \"fasted and prayed and laid their hands on\" Barnabas and Saul before sending them out (Acts 13:3), and Paul and Barnabas appointed elders \"with fasting\" (Acts 14:23).",
          "Waiting on God: the widow Anna served in the temple \"with fastings and petitions night and day\" while she waited for the Messiah (Luke 2:37).",
        ],
      },
      {
        type: "h2",
        text: "What Jesus taught about fasting",
      },
      {
        type: "p",
        text: "In the Sermon on the Mount Jesus places fasting beside giving and prayer as ordinary parts of devotion, and in each case he warns against doing it for an audience: \"when you fast, don't be like the hypocrites, with sad faces... But you, when you fast, anoint your head, and wash your face; so that you are not seen by men to be fasting, but by your Father who is in secret\" (Matthew 6:16–18). The hidden fast is the real one. Telling people about your fast so they think well of you, Jesus says, is a reward already collected.",
      },
      {
        type: "p",
        text: "When John's disciples asked why Jesus' followers did not fast, he answered with a wedding picture: friends of the bridegroom do not mourn while he is with them, \"But the days will come when the bridegroom will be taken away from them, and then they will fast\" (Matthew 9:15). The church now lives in those days, between Christ's ascension and his return. Christian fasting is therefore shaped by longing: we fast because the Bridegroom is not yet visibly with us, and we want him more than we want our comforts.",
      },
      {
        type: "h2",
        text: "Warnings the Bible attaches to fasting",
      },
      {
        type: "p",
        text: "Scripture is as honest about bad fasting as about good. Through Isaiah, God rebukes people who complained, \"Why have we fasted... and you don't see?\" while they oppressed their workers and quarreled (Isaiah 58:3–4). The fast God chooses is \"to release the bonds of wickedness\" and \"to distribute your bread to the hungry\" (Isaiah 58:6–7). Paul warns that self-imposed severity to the body can \"appear like wisdom\" yet have no value against the flesh (Colossians 2:23). And Jesus' parable of the Pharisee and the tax collector shows a man whose twice-weekly fasting fed his pride rather than his humility (Luke 18:9–14).",
      },
      {
        type: "p",
        text: "That is why the Reformers rejected compulsory fasting rules that bound consciences and treated abstaining from meat on certain days as meritorious. They did not reject fasting itself. John Calvin devoted a section of his Institutes to holy fasting, commending it for disciplining the flesh, preparing for prayer, and expressing humility and repentance, while warning against superstition and the idea of merit. Martin Luther's Small Catechism calls fasting and bodily preparation \"a fine outward training\" while insisting that faith in Christ's words is what truly prepares a person to receive the Lord's Supper.",
      },
      {
        type: "h2",
        text: "Fasting in Protestant history",
      },
      {
        type: "p",
        text: "English and American Puritans regularly called days of public \"humiliation and fasting\" in times of war, disease, or drought, and days of thanksgiving when relief came. John Wesley fasted most Wednesdays and Fridays and urged early Methodists to do the same, calling fasting one of the ordinary means of grace alongside prayer, Scripture, and the Lord's Supper. In many churches today, especially evangelical and Pentecostal congregations, January begins with 21 days of prayer and fasting, often following a Daniel-style partial fast. Lutheran and Anglican Protestants who keep Lent also encourage voluntary fasting in that season, as our article on [whether Protestants celebrate Lent](/protestantism/do-protestants-celebrate-lent) explains.",
      },
      {
        type: "h2",
        text: "How to begin fasting as a Protestant Christian",
      },
      {
        type: "ul",
        items: [
          "Start with a clear purpose and a passage. Write one sentence about why you are fasting and choose a Scripture to pray, such as Psalm 51 for repentance or Psalm 25 for guidance.",
          "Start small. Skip one meal and use the time you would have spent eating to read and pray. Then try a sunset-to-sunset fast of about 24 hours, drinking water.",
          "Replace, don't just remove. The hunger pang is a reminder to pray, not a test of willpower. Keep a short list of people and needs to bring to God whenever you feel it.",
          "Keep it quiet. Tell your spouse or household so meals can be planned, but otherwise follow Jesus' instruction to fast before your Father in secret.",
          "Be wise with your body. Drink water, end a longer fast gently with light food, and do not attempt long or waterless fasts without medical advice. If food fasting is unwise for you, fast from screens, social media, or entertainment instead.",
          "Join your church. When your congregation calls a season of prayer and fasting, join in. Corporate fasting is one of the clearest biblical patterns.",
        ],
      },
      {
        type: "p",
        text: "If you are planning a longer partial fast this month, our [Daniel Fast guide](/devotionals/daniel-fast-21-days) gives the biblical basis, a food list, and a 21-day reading plan. For the prayer side of the discipline, see [how to pray](/prayers/how-to-pray) and our [New Year prayers](/prayers/new-year-prayer).",
      },
      {
        type: "h2",
        text: "A prayer to begin a fast",
      },
      {
        type: "p",
        text: "Father, I come to you hungry on purpose, not to earn your love but because I already have it in Jesus Christ. Show me the sin I have excused and give me true repentance. Make me hungry for your Word more than for bread. Guard me from pride and from making a show of this. Teach me to give what I save to those in need, and let every pang turn me back to you in prayer. In the name of Jesus, who fasted in the wilderness and overcame for me, amen.",
      },
    ],
  },
  {
    pillar: "devotionals",
    slug: "daniel-fast-21-days",
    title: "Daniel Fast: Bible Basis, Food List, and 21-Day Plan",
    description:
      "A Protestant guide to the Daniel Fast: what Daniel 1 and 10 say, what to eat and avoid, a 21-day prayer and Bible reading plan, and how to fast without legalism.",
    keywords:
      "daniel fast, daniel fast food list, 21 days of prayer and fasting, daniel fast rules, daniel fast bible verses",
    published: "2026-12-14",
    readMinutes: 11,
    faq: [
      {
        q: "What can you eat on the Daniel Fast?",
        a: "Most Daniel Fast guides allow vegetables, fruits, whole grains, beans and lentils, nuts and seeds, and plant oils, with water as the main drink. They usually leave out meat, dairy, eggs, sugar and other sweeteners, leavened bread, processed and fried food, caffeine, and alcohol. These details are a modern application, not a list found word for word in the Bible.",
      },
      {
        q: "Why is the Daniel Fast 21 days?",
        a: "Daniel 10:2–3 says Daniel mourned \"three whole weeks\" and ate \"no pleasant bread\" and no meat or wine until the three weeks were fulfilled. Many churches use that 21-day length, often in January, to begin the year with prayer.",
      },
      {
        q: "Is the Daniel Fast a biblical command?",
        a: "No. Daniel's restricted diet was a personal response to his situation, first to avoid defilement in Babylon (Daniel 1:8) and later in mourning and prayer (Daniel 10:2–3). Christians are free to use the pattern, but no one should be told they must keep it or that keeping it earns God's favor.",
      },
      {
        q: "Can I drink coffee on the Daniel Fast?",
        a: "Most published Daniel Fast guidelines leave out coffee and other caffeinated drinks, because Daniel avoided \"pleasant\" food and drink. Because the specific list is a modern application, some churches allow it. If cutting caffeine abruptly would make you ill, reduce it gradually before you start.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Bible Gateway — Daniel 1 (WEB)",
        url: "https://www.biblegateway.com/passage/?search=Daniel+1&version=WEB",
      },
      {
        label: "Bible Gateway — Daniel 10 (WEB)",
        url: "https://www.biblegateway.com/passage/?search=Daniel+10&version=WEB",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "The Daniel Fast is a partial fast: instead of going without food, you eat a simple, plant-based diet for a set period, usually 21 days, and give the time and attention you would have spent on richer food to prayer and Scripture. It has become the most common way Protestant churches keep a January season of prayer and fasting. This guide explains what the Bible actually says about Daniel's fast, what most people eat and avoid, a 21-day plan of readings, and how to keep the fast in a way that honors the gospel of grace. Bible quotations use the World English Bible (WEB).",
      },
      {
        type: "h2",
        text: "Where the Daniel Fast comes from in the Bible",
      },
      {
        type: "p",
        text: "Two passages in Daniel stand behind the practice. In chapter 1, Daniel and his friends have been carried off to Babylon and assigned food from the king's table. \"Daniel purposed in his heart that he would not defile himself with the king's dainties, nor with the wine which he drank\" (Daniel 1:8). He asks for a ten-day test: \"let them give us vegetables to eat, and water to drink\" (Daniel 1:12). At the end, the four young men look healthier than the rest, and God gives them wisdom and understanding (Daniel 1:15–17).",
      },
      {
        type: "p",
        text: "In chapter 10, decades later, Daniel is an old man. \"In those days I, Daniel, was mourning three whole weeks. I ate no pleasant bread. No meat or wine came into my mouth. I didn't anoint myself at all, until three whole weeks were fulfilled\" (Daniel 10:2–3). At the end of those 21 days an angel tells him, \"from the first day that you set your heart to understand, and to humble yourself before your God, your words were heard\" (Daniel 10:12).",
      },
      {
        type: "p",
        text: "Notice what the text does and does not say. Daniel's first fast was about faithfulness in a pagan court; his second was about mourning and seeking understanding. Neither passage gives a recipe list, and neither promises that eating vegetables produces spiritual power. What they show is a man who chose simplicity and self-denial in order to stay loyal to God and to humble himself in prayer. And verse 12 makes clear that his words were heard from the first day, not because he had completed the 21 days.",
      },
      {
        type: "h2",
        text: "What to eat and what to avoid",
      },
      {
        type: "p",
        text: "The modern Daniel Fast food list is an application of those passages: vegetables and water from Daniel 1, no \"pleasant bread,\" meat, or wine from Daniel 10. Churches differ in the details, so follow your congregation's guidelines if you are fasting together. A typical list looks like this.",
      },
      {
        type: "ul",
        items: [
          "Eat: all vegetables and fruits (fresh, frozen, or dried without added sugar).",
          "Eat: whole grains such as brown rice, oats, quinoa, barley, and whole-wheat pasta, plus unleavened whole-grain bread or tortillas.",
          "Eat: beans, lentils, chickpeas, and other legumes; nuts, seeds, and natural nut butters.",
          "Eat: olive oil and other plant oils in moderation; herbs, spices, and salt.",
          "Drink: water as the main drink; many also allow unsweetened plant milk.",
          "Avoid: meat, poultry, fish, dairy, and eggs.",
          "Avoid: sugar, honey, syrups, and artificial sweeteners; desserts and sweet snacks.",
          "Avoid: leavened bread, processed and packaged food, fried food.",
          "Avoid: coffee, energy drinks, soda, alcohol, and juice with added sugar.",
        ],
      },
      {
        type: "p",
        text: "A word of caution: if you are pregnant or nursing, diabetic, on medication that must be taken with particular foods, recovering from an eating disorder, or have any other health condition, talk to your doctor before changing your diet for three weeks. A Daniel Fast can be adjusted, for example by keeping eggs or fish for protein, without losing its purpose.",
      },
      {
        type: "h2",
        text: "Fasting from grace, not for grace",
      },
      {
        type: "p",
        text: "The danger of any fast with rules is that the rules quietly become the point. You can finish 21 days with a spotless food log and a proud heart. Jesus warned that fasting done to be seen has already received its reward (Matthew 6:16), and Paul warned that rules of \"Don't handle, nor taste, nor touch\" can look wise while doing nothing against the flesh (Colossians 2:21–23).",
      },
      {
        type: "p",
        text: "Protestant Christians keep the Daniel Fast as people already accepted in Christ. Nothing you give up for three weeks makes you more justified, and nothing you slip on makes you less forgiven. If you eat something on the \"avoid\" list, you have not broken a covenant with God; just pick the fast up again at the next meal. The aim is a heart turned toward God, a sharper appetite for his Word, and practical love for others, especially by giving away what you save (Isaiah 58:6–7).",
      },
      {
        type: "h2",
        text: "A 21-day prayer and Bible reading plan",
      },
      {
        type: "p",
        text: "Each week has a focus drawn from the fasts of Scripture. Read the passage, pray through it, and keep a short list of requests you bring to God whenever you feel hungry.",
      },
      {
        type: "h3",
        text: "Week 1: Return to the Lord (repentance)",
      },
      {
        type: "ul",
        items: [
          "Day 1: Daniel 1 — faithfulness in Babylon.",
          "Day 2: Joel 2:12–17 — \"turn to me with all your heart.\"",
          "Day 3: Psalm 51 — a clean heart.",
          "Day 4: Isaiah 58 — the fast God chooses.",
          "Day 5: Matthew 6:1–18 — giving, prayer, and fasting in secret.",
          "Day 6: Luke 18:9–14 — the Pharisee and the tax collector.",
          "Day 7: 1 John 1:5–2:2 — confession and Christ our advocate.",
        ],
      },
      {
        type: "h3",
        text: "Week 2: Seek his face (guidance and dependence)",
      },
      {
        type: "ul",
        items: [
          "Day 8: Ezra 8:21–23 — a fast before a dangerous journey.",
          "Day 9: Nehemiah 1 — prayer for a broken city.",
          "Day 10: Matthew 4:1–11 — \"Man shall not live by bread alone.\"",
          "Day 11: Psalm 25 — \"Show me your ways.\"",
          "Day 12: Proverbs 3:1–12 — trust and direction.",
          "Day 13: John 6:25–51 — Jesus the bread of life.",
          "Day 14: Acts 13:1–3 — the church fasting and sending.",
        ],
      },
      {
        type: "h3",
        text: "Week 3: Stand in the gap (intercession and hope)",
      },
      {
        type: "ul",
        items: [
          "Day 15: Esther 4 — \"if I perish, I perish.\"",
          "Day 16: Daniel 9:1–19 — praying for God's people.",
          "Day 17: Daniel 10 — heard from the first day.",
          "Day 18: Ephesians 6:10–20 — praying in the Spirit for all the saints.",
          "Day 19: Luke 2:36–38 — Anna waiting with fasting and prayer.",
          "Day 20: Romans 8:18–39 — nothing can separate us.",
          "Day 21: Revelation 21:1–7 — the feast still to come.",
        ],
      },
      {
        type: "p",
        text: "If you want to keep reading after the fast ends, roll straight into one of our [2027 Bible reading plans](/devotionals/bible-reading-plan-2027).",
      },
      {
        type: "h2",
        text: "Practical tips for the three weeks",
      },
      {
        type: "ul",
        items: [
          "Prepare the week before: plan simple meals, shop ahead, and taper caffeine and sugar to avoid headaches on day one.",
          "Keep meals plain. A Daniel Fast is not a challenge to recreate rich food with substitutes; simplicity is part of the point.",
          "Guard the time you gain. Put a Bible and a notebook where you usually reach for your phone.",
          "Fast with others when you can. Share requests with a friend or small group, and meet to pray at least once a week.",
          "Give. Set aside what you would have spent on coffee, meat, or eating out and give it to your church's benevolence fund or a local food pantry.",
          "End well. On day 22, return to regular food gently and give thanks. Write down what God taught you before you forget.",
        ],
      },
      {
        type: "p",
        text: "For a wider look at fasting in Scripture, including full fasts and corporate fasts, read [what the Bible says about fasting](/christian-living/what-does-the-bible-say-about-fasting).",
      },
      {
        type: "h2",
        text: "A prayer for the Daniel Fast",
      },
      {
        type: "p",
        text: "Lord God, as Daniel set his heart to understand and to humble himself before you, I set apart these days for you. Thank you that I am heard because of Jesus, not because of my discipline. Use these simple meals to remind me that I do not live by bread alone. Search my heart, lead me in your ways, and make me generous with what I save. Keep me from pride if the fast goes well and from despair if I stumble. Let me end these days loving you more and serving my neighbor better. Through Jesus Christ, the bread of life, amen.",
      },
    ],
  },
  {
    pillar: "prayers",
    slug: "new-year-prayer",
    title: "New Year Prayer: Prayers for New Year's Eve and 2027",
    description:
      "New Year prayers rooted in Scripture: thanksgiving for the past year, a prayer for 2027, a Watch Night prayer, a family blessing, and a prayer after a hard year.",
    keywords:
      "new year prayer, prayer for new year 2027, new years eve prayer, watch night prayer, christian prayer for the new year",
    published: "2026-12-14",
    readMinutes: 9,
    faq: [
      {
        q: "What is a good short prayer for the New Year?",
        a: "A simple one: \"Lord, thank you for your faithfulness in the year behind me. Forgive my sins, guide my steps in the year ahead, and help me love you and my neighbor. Whatever this year holds, keep me in Christ. Amen.\" It follows Lamentations 3:22–23 and Proverbs 16:9.",
      },
      {
        q: "What is a Watch Night service?",
        a: "A Watch Night service is a late-night gathering on December 31 for prayer, Scripture, singing, and often the Lord's Supper, ending as the new year begins. Moravians and early Methodists held them in the 1700s, and many Black churches in the United States keep Watch Night in memory of December 31, 1862, when believers waited and prayed for the Emancipation Proclamation to take effect.",
      },
      {
        q: "What is the Wesley Covenant Prayer?",
        a: "It is a prayer of total surrender used in the Methodist Covenant Renewal Service, traditionally held on the first Sunday of the year. Its well-known opening, \"I am no longer my own, but thine,\" expresses a believer giving every part of life back to God.",
      },
      {
        q: "Is it biblical to make New Year's resolutions?",
        a: "Planning is wise as long as it stays humble. Proverbs 16:9 says, \"A man's heart plans his course, but Yahweh directs his steps,\" and James 4:15 teaches us to say, \"If the Lord wills.\" Resolutions are best made as prayers rather than as promises to improve ourselves by willpower.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Bible Gateway — Psalm 90 (WEB)",
        url: "https://www.biblegateway.com/passage/?search=Psalm+90&version=WEB",
      },
      {
        label: "Bible Gateway — Lamentations 3 (WEB)",
        url: "https://www.biblegateway.com/passage/?search=Lamentations+3&version=WEB",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "The turn of the year has always drawn Christians to prayer. It is a natural moment to look back with thanks, confess what went wrong, and ask God to lead the months ahead. Below are New Year prayers you can pray alone, read aloud at a Watch Night service, or say around the table with family: a prayer of thanksgiving for the year behind, a prayer for 2027, a prayer of surrender, a family blessing, and a prayer for anyone leaving a painful year. Each one is shaped by Scripture, quoted from the World English Bible (WEB).",
      },
      {
        type: "h2",
        text: "Why Christians pray at the New Year",
      },
      {
        type: "p",
        text: "The calendar new year is not a holy day in Scripture, but the Bible gives plenty of reasons to mark the passing of time before God. Moses prayed, \"So teach us to count our days, that we may gain a heart of wisdom\" (Psalm 90:12). Another psalm praises God because \"You crown the year with your bounty\" (Psalm 65:11). And the prophet who watched Jerusalem fall still confessed that the Lord's compassions \"are new every morning. Great is your faithfulness\" (Lamentations 3:23). A New Year prayer simply takes those words and applies them to the twelve months behind and ahead of us.",
      },
      {
        type: "p",
        text: "Protestant Christians pray with confidence at the New Year not because a fresh calendar wipes the slate clean, but because Christ already has. \"If anyone is in Christ, he is a new creation. The old things have passed away. Behold, all things have become new\" (2 Corinthians 5:17). Our hope for 2027 rests on what God has done in his Son, not on how well we keep our resolutions.",
      },
      {
        type: "h2",
        text: "A prayer of thanksgiving for the past year",
      },
      {
        type: "p",
        text: "Faithful God, before I ask you for anything new, I thank you for this year. Thank you for every meal, every morning, every friend, and every answered prayer. Thank you for the mercies I noticed and the many I never saw. Thank you that your compassion did not fail even when my faith did. Where I was blessed, I give you the glory. Where I was carried through hard days, I give you thanks. You have been good to me in Jesus Christ, and I want to begin the new year remembering it. Amen.",
      },
      {
        type: "h2",
        text: "A prayer of confession as the year ends",
      },
      {
        type: "p",
        text: "Lord, you know this year better than I do. I confess the sins I remember and the ones I have hidden from myself: words I should not have said, kindness I withheld, time I wasted, and the many days I lived as if I did not need you. I do not ask you to overlook them; I ask you to forgive them for the sake of Jesus, who bore them on the cross. Thank you that \"there is therefore now no condemnation to those who are in Christ Jesus\" (Romans 8:1). Wash me, renew me, and let me enter the new year clean. Amen.",
      },
      {
        type: "h2",
        text: "A New Year prayer for 2027",
      },
      {
        type: "p",
        text: "Lord of every year, I place 2027 in your hands. I do not know what it holds, but you do. My heart has made its plans; please direct my steps (Proverbs 16:9). Give me daily bread and a daily hunger for your Word. Make me faithful at home and at work, patient with the people closest to me, and generous to those in need. Keep me from anxiety about tomorrow, since each day has enough trouble of its own (Matthew 6:34). Protect the people I love. Use my life to make Christ known. And whatever this year brings, joy or sorrow, keep me close to you. In Jesus' name, amen.",
      },
      {
        type: "h2",
        text: "A Watch Night prayer for New Year's Eve",
      },
      {
        type: "p",
        text: "Watch Night services began among the Moravians and were taken up by John Wesley's early Methodists, who spent the last hours of the year in prayer, singing, and Scripture. In the United States, many Black churches keep Watch Night in memory of December 31, 1862, when enslaved and free believers gathered to pray as the Emancipation Proclamation was about to take effect. This prayer fits the final minutes of the year.",
      },
      {
        type: "p",
        text: "God our help in ages past, as this year passes we watch and pray. You have kept our going out and our coming in, and you promise to keep them \"from this time forward, and forever more\" (Psalm 121:8). We remember with thanks every deliverance you have given, and we bring to you the chains that still bind people in this world: sin, injustice, addiction, and despair. Set the captives free through the gospel of your Son. As the clock turns, turn our hearts to you. Let us enter this year as watchmen waiting for the morning, and as a people waiting for Christ's return. Amen.",
      },
      {
        type: "h2",
        text: "A prayer of surrender for the New Year",
      },
      {
        type: "p",
        text: "Methodists have long renewed their covenant with God at the start of the year using John Wesley's Covenant Prayer, which begins, \"I am no longer my own, but thine.\" This prayer is written in the same spirit.",
      },
      {
        type: "p",
        text: "Lord Jesus, I belong to you, bought with your blood. I give this year back to you: my plans and my calendar, my work and my rest, my health and my money, my successes and my disappointments. Use me where you want me. If you lift me up, keep me humble; if you lay me low, keep me trusting. Let me have much or little, as long as I have you. You are mine and I am yours. Let this be true in heaven and in my daily life. Amen.",
      },
      {
        type: "h2",
        text: "A New Year blessing for family and friends",
      },
      {
        type: "p",
        text: "For New Year's Day dinner or a midnight toast, the priestly blessing from Numbers 6:24–26 is hard to improve on. Read it aloud over the people at your table:",
      },
      {
        type: "p",
        text: "\"Yahweh bless you, and keep you. Yahweh make his face to shine on you, and be gracious to you. Yahweh lift up his face toward you, and give you peace.\"",
      },
      {
        type: "p",
        text: "Then add a short family prayer: Father, thank you for this family and these friends. Bless every home represented here. Keep our children safe and growing in faith. Heal the sick, comfort the grieving, and draw back to you anyone who has wandered. Let our homes be places where Christ is honored this year. Amen.",
      },
      {
        type: "h2",
        text: "A prayer after a hard year",
      },
      {
        type: "p",
        text: "Not everyone is glad to see a new year. If the last one brought grief, illness, divorce, job loss, or loneliness, it is honest to pray that way. The Psalms are full of lament, and God invites it.",
      },
      {
        type: "p",
        text: "Lord, this year hurt. You saw every tear, and you know the losses I still carry into the next one. I do not feel brave, but I want to trust you. You said, \"Behold, I will do a new thing\" (Isaiah 43:19). Make a way in my wilderness and rivers in my desert. Give me grace for one day at a time. Surround me with your people. And remind me that the One on the throne is \"making all things new\" (Revelation 21:5), so that this sorrow will not have the last word. Amen.",
      },
      {
        type: "h2",
        text: "Turning resolutions into prayers",
      },
      {
        type: "p",
        text: "James warns against boasting about next year's plans, \"whereas you don't know what your life will be like tomorrow\" (James 4:14), and teaches us to say, \"If the Lord wills, we will both live, and do this or that\" (James 4:15). That does not forbid goals; it puts them under God. Try writing each resolution as a request: instead of \"I will read the Bible every day,\" pray, \"Lord, give me a hunger for your Word and help me read it daily.\" Then pair the prayer with a plan, such as one of our [2027 Bible reading plans](/devotionals/bible-reading-plan-2027) or a season of [prayer and fasting](/christian-living/what-does-the-bible-say-about-fasting).",
      },
      {
        type: "p",
        text: "For Scripture to read alongside these prayers, see our collection of [Bible verses for the New Year](/bible-guides/bible-verses-for-new-year), and for thanksgiving that lasts beyond January 1, our [prayer of gratitude](/prayers/prayer-of-gratitude-and-thanksgiving).",
      },
    ],
  },
];
