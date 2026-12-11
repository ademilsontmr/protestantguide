import type { ProtestantArticle } from "../articleTypes";

/**
 * Practical prayer guides: the Serenity Prayer, how to pray, mealtime grace,
 * and bedtime prayers for families.
 * Scripture quotations: World English Bible (public domain).
 * Traditional prayers quoted here ("Come, Lord Jesus, be our guest";
 * "Now I lay me down to sleep") are centuries old and in the public domain.
 */

const WEB_SOURCE = {
  label: "World English Bible (public domain) — eBible.org",
  url: "https://ebible.org/web/",
};

export const prayerGuideArticles2: ProtestantArticle[] = [
  // ───────────────────────────────────────────── Serenity Prayer
  {
    pillar: "prayers",
    slug: "serenity-prayer",
    title: "The Serenity Prayer: Full Text, Origins, and Meaning",
    description:
      "Read the Serenity Prayer in its short and long forms, learn how Reinhold Niebuhr and AA shaped its story, and see the Scripture behind each of its requests.",
    keywords:
      "serenity prayer, serenity prayer long version, niebuhr serenity prayer origin, god grant me the serenity to accept, serenity prayer bible verses",
    published: "2026-11-24",
    updated: "2026-11-29",
    updateNote: "Rewritten with fresh explanations, topic-specific sources, and new internal links.",
    readMinutes: 8,
    faq: [
      {
        q: "What are the exact words of the Serenity Prayer?",
        a: "The familiar short form says: \"God, grant me the serenity to accept the things I cannot change, courage to change the things I can, and wisdom to know the difference.\"",
      },
      {
        q: "Who wrote the Serenity Prayer?",
        a: "Most historians credit Reinhold Niebuhr, the American theologian who prayed a version of it in sermons and services during the 1930s and early 1940s. Some researchers have pointed to possible earlier sources, but Niebuhr is still the author most widely recognized for the core text.",
      },
      {
        q: "Is the Serenity Prayer found in the Bible?",
        a: "No. It is a twentieth-century Christian prayer rather than a passage of Scripture. Its requests for acceptance, courage, and wisdom reflect biblical teaching, including James 1:5 and Joshua 1:9, yet none of its sentences is a Bible verse.",
      },
      {
        q: "Why do AA meetings recite the Serenity Prayer?",
        a: "In the early 1940s the first generation of Alcoholics Anonymous members discovered the prayer and saw in it the core of recovery: letting go of what lies beyond your control while owning what does not. It has been printed on cards and said at meetings ever since.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Encyclopaedia Britannica — Reinhold Niebuhr",
        url: "https://www.britannica.com/biography/Reinhold-Niebuhr",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Outside of Scripture itself, hardly any prayer is recognized as widely as the Serenity Prayer. You will find it framed in kitchens, stamped on recovery medallions, and murmured in hospital corridors by people who rarely go to church. What gives it such reach is its candor. A single sentence asks for the three things a person under strain most needs: calm about what cannot be altered, boldness to alter what can, and insight to know which is which. Below you will find the text, the story of its origins, the biblical passages behind it, and guidance for praying it as a disciple of Christ.",
      },
      {
        type: "h2",
        text: "The text of the Serenity Prayer",
      },
      {
        type: "p",
        text: "Here is the short version, the wording used in twelve-step materials and printed on plaques around the world:",
      },
      {
        type: "p",
        text: "\"God, grant me the serenity to accept the things I cannot change, courage to change the things I can, and wisdom to know the difference.\"",
      },
      {
        type: "p",
        text: "The oldest wording published under Niebuhr's name differed slightly and used “us” rather than “me.” It sought grace to accept with serenity what cannot be changed, courage to change what ought to be changed, and wisdom to tell the two apart. That small change matters. Today's popular form asks about what I “can” change, while Niebuhr asked about what “should” be changed. His phrasing adds a moral test: the issue is not only whether something is in my power but whether it is right to pursue.",
      },
      {
        type: "p",
        text: "You will also see an extended version. It goes on, after the well-known first lines, to speak of living one day at a time, receiving hardship as a road to peace, embracing a fallen world the way Jesus embraced it instead of the way we might prefer it, trusting God to set everything right if we yield to his will, and hoping for reasonable happiness now and supreme happiness with him hereafter. These extra lines frequently carry Niebuhr's name, yet nobody can confirm who wrote them, and many historians think later writers added them. Since their origin is unclear, we describe them in summary instead of quoting them as Niebuhr's documented words. Whoever wrote them, the themes are deeply Christian: dependence on God each day, patience in suffering, and hope that reaches past death.",
      },
      {
        type: "h2",
        text: "How the prayer began",
      },
      {
        type: "p",
        text: "Reinhold Niebuhr (1892–1971) ranks among the most influential American Protestant theologians of the twentieth century. After serving as pastor of a Detroit congregation, he spent decades on the faculty of Union Theological Seminary in New York, writing about sin, power, justice, and the dangers of human pride. The prayer suits his thought. He taught that believers must labor for justice in a fallen world without ever supposing their own efforts could bring heaven down to earth. Acceptance and courage, joined by wisdom, capture that view in miniature.",
      },
      {
        type: "p",
        text: "According to Niebuhr's daughter, Elisabeth Sifton, he wrote the prayer for a summer service at a church in Massachusetts in the early 1940s. Yet researchers have located versions credited to Niebuhr in newspapers and church bulletins from the 1930s, which indicates he had prayed some form of it for years beforehand. A handful of scholars even argue that comparable wording predates him. The fairest conclusion is that the prayer developed in Niebuhr's preaching through the 1930s and early 1940s and then traveled fast, often with no author named.",
      },
      {
        type: "p",
        text: "Alcoholics Anonymous gave the prayer its widest audience. Early in the 1940s, co-founder Bill Wilson and fellow members came across it in print and saw how well it expressed what recovery was teaching them. They had it printed on cards and began saying it together at meetings. By way of AA and the many twelve-step programs modeled on it, the prayer has reached millions who would never pick up a work of theology. Copies were also handed to American troops during World War II.",
      },
      {
        type: "h2",
        text: "The scriptural background of serenity, courage, and wisdom",
      },
      {
        type: "p",
        text: "No one should mistake the Serenity Prayer for Scripture. Still, almost every line reflects something the Bible teaches clearly, and praying it alongside those texts keeps it grounded in God's Word instead of in generic self-improvement.",
      },
      {
        type: "ul",
        items: [
          "Contentment and acceptance: in Philippians Paul says, \"I have learned in whatever state I am, to be content in it\" (Philippians 4:11). He describes contentment as something learned over time, resting on the strength of Christ rather than on how life is going.",
          "Courage: the Lord's charge to Joshua was, \"Be strong and courageous. Don't be afraid. Don't be dismayed, for Yahweh your God is with you wherever you go\" (Joshua 1:9). The courage Scripture commends comes from God being near, not from trusting ourselves.",
          "Wisdom: James promises, \"If any of you lacks wisdom, let him ask of God, who gives to all liberally and without reproach, and it will be given to him\" (James 1:5). The prayer's last petition is precisely the kind of request God pledges to grant.",
          "Living one day at a time: in the Sermon on the Mount Jesus taught, \"Don't be anxious for tomorrow, for tomorrow will be anxious for itself. Each day's own evil is sufficient\" (Matthew 6:34).",
          "Peace amid trouble: Jesus told his disciples, \"In the world you have trouble; but cheer up! I have overcome the world\" (John 16:33).",
        ],
      },
      {
        type: "p",
        text: "Underneath every one of these is the scene in Gethsemane, where Jesus prayed, \"Father, if you are willing, remove this cup from me. Nevertheless, not my will, but yours, be done\" (Luke 22:42). Here serenity reaches its fullest meaning, not as giving up, but as wholehearted trust in a good Father. Spend time with [Luke 22](/bible/luke/22) and you will find acceptance and courage side by side in one heart.",
      },
      {
        type: "h2",
        text: "Praying the Serenity Prayer as a follower of Jesus",
      },
      {
        type: "p",
        text: "A prayer this brief is easy to recite on autopilot. Instead, take it slowly and let each phrase open its own exchange with God.",
      },
      {
        type: "ul",
        items: [
          "Speak to God as a person. Before you say “grant me,” stop and recall whom you are addressing: the Father in heaven made known in Jesus. Doing so keeps the words from turning into a chant.",
          "List what lies beyond your control. Get concrete: an illness, an old regret, someone else's decisions, a death. Give each of them to God aloud.",
          "List what is within your control. Perhaps a conversation you keep postponing, a habit, an apology owed, or a boundary to set. Pray for courage to take that one step today.",
          "Pray for wisdom when the boundary is unclear. Many situations mix both kinds. Ask God where your part stops, and bring a pastor or a trusted friend into the discussion.",
          "Finish by yielding and giving thanks. Close in Jesus's name, grateful that God now carries what you have let go.",
        ],
      },
      {
        type: "p",
        text: "This prayer fits well beside candid prayers about worry. If anxiety is the burden you most need to lay down, our [prayer for anxiety and peace](/prayers/prayer-for-anxiety-and-peace) moves through Philippians 4 one step at a time, and our article on [faith and mental health](/christian-living/faith-and-mental-health) shows how prayer, church community, and professional help can work hand in hand.",
      },
      {
        type: "h2",
        text: "Writing your own Scripture-shaped serenity prayer",
      },
      {
        type: "p",
        text: "When you understand how the prayer is built, you can stretch it into your own language. Here is an original sample to adapt:",
      },
      {
        type: "p",
        text: "Lord, I come to You with everything I cannot fix: the diagnosis I am afraid to hear, the relationship that has gone quiet, the mistakes I cannot undo. I set them down before You and ask for a settled spirit. Point me to the single task that is mine today, and give me the boldness to stop delaying it. Where I cannot see where my part ends and Yours begins, grant me the wisdom You have promised to those who ask. Help me walk through this one day in Your strength, and keep my eyes on the day You will make everything new. In the name of Jesus, who trusted You in Gethsemane, Amen.",
      },
      {
        type: "p",
        text: "No prayer can take the place of the one Jesus taught his followers, and for that groundwork you can explore our study of [the Lord's Prayer](/prayers/lords-prayer-meaning). Yet as a brief, sincere plea for help, the Serenity Prayer has carried believers and seekers alike for close to a hundred years, and it can carry you as well.",
      },
    ],
  },

  // ───────────────────────────────────────────── How to Pray
  {
    pillar: "prayers",
    slug: "how-to-pray",
    title: "How to Pray: A Beginner's Guide Rooted in Scripture",
    description:
      "Unsure what to say when you talk to God? Learn to pray from Matthew 6, the Lord's Prayer outline, the ACTS method, praying Scripture, and help for obstacles.",
    keywords:
      "how to pray, how to pray to god, how to pray for beginners, christian prayer for new believers, acts method of prayer, how to begin praying",
    published: "2026-11-24",
    updated: "2026-11-29",
    updateNote: "Rewritten with fresh explanations, topic-specific sources, and new internal links.",
    readMinutes: 9,
    faq: [
      {
        q: "Is there a correct way to pray?",
        a: "No formula guarantees results. In Matthew 6:5–8 Jesus cautioned against praying for an audience and against empty repetition, then offered a pattern instead of a fixed script. Prayer is honest, trusting conversation with God the Father through his Son.",
      },
      {
        q: "What does the ACTS prayer model stand for?",
        a: "The letters stand for Adoration, Confession, Thanksgiving, and Supplication. It is a teaching aid rather than a biblical command, and it helps newcomers make room for praise, repentance, gratitude, and requests when they pray.",
      },
      {
        q: "Must I kneel or close my eyes when I pray?",
        a: "Not at all. The Bible describes people praying on their knees, standing, lying down, walking, and with raised hands. A posture may help you concentrate, but God is looking at your heart.",
      },
      {
        q: "What does it mean to pray \"in Jesus's name\"?",
        a: "In John 16:23–24 Jesus told his disciples to ask in his name. To do so is to approach the Father relying on who Jesus is and what he has accomplished, not on our own record. It expresses trust; it is not a code word.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Westminster Shorter Catechism (Q&A 98–107) — on prayer",
        url: "https://www.opc.org/sc.html",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Perhaps you want to pray but feel clumsy or don't know where to begin. That puts you alongside the first disciples. Raised in a culture saturated with prayer, they still watched Jesus pray and then asked him, \"Lord, teach us to pray\" (Luke 11:1). Prayer is learned, and Scripture does not make newcomers figure it out alone. It offers a warm invitation, a straightforward pattern, and steady encouragement for seasons when praying is a struggle. This guide covers the basics so you can begin speaking with God right away.",
      },
      {
        type: "h2",
        text: "What prayer is, and what it isn't",
      },
      {
        type: "p",
        text: "Prayer is, at bottom, a child speaking to a father who loves them. It is not a show, a method for extracting favors, or a contest of fine words. Christians address the Father, come through the Son, and are helped by the Holy Spirit. We approach God not because we have earned a hearing but because Jesus has made a way. The letter to the Hebrews says it with confidence: \"Let's therefore draw near with boldness to the throne of grace, that we may receive mercy and may find grace for help in time of need\" (Hebrews 4:16).",
      },
      {
        type: "p",
        text: "When you run out of words, you still have help. Paul confesses, \"we don't know how to pray as we ought. But the Spirit himself makes intercession for us with groanings which can't be uttered\" (Romans 8:26). Even a wordless sigh, offered in faith, counts as prayer.",
      },
      {
        type: "h2",
        text: "Jesus's opening lesson in Matthew 6:5–8",
      },
      {
        type: "p",
        text: "Jesus began by removing two harmful habits before he taught his model prayer. The first was praying for an audience: \"When you pray, you shall not be as the hypocrites, for they love to stand and pray in the synagogues and in the corners of the streets, that they may be seen by men\" (Matthew 6:5). His alternative was simple: \"enter into your inner room, and having shut your door, pray to your Father who is in secret\" (verse 6). Before it is anything else, prayer is a personal relationship rather than a public act.",
      },
      {
        type: "p",
        text: "The second habit was heaping up words: \"In praying, don't use vain repetitions, as the Gentiles do; for they think that they will be heard for their much speaking\" (verse 7). Then Jesus adds a line that lifts a great weight: \"your Father knows what things you need, before you ask him\" (verse 8). Prayer is not about briefing God or outlasting him. We come to him as his children, and our Father is glad to listen.",
      },
      {
        type: "h2",
        text: "Let the Lord's Prayer guide you",
      },
      {
        type: "p",
        text: "Next Jesus said, \"Pray like this\" (Matthew 6:9). Many churches recite the Lord's Prayer exactly as written, and you can too. You can also treat it as a framework and fill each part with your own concerns. Every phrase invites something:",
      },
      {
        type: "ul",
        items: [
          "\"Our Father in heaven, may your name be kept holy.\" Begin with God himself, praising one quality of his character you are sure of.",
          "\"Let your Kingdom come. Let your will be done on earth as it is in heaven.\" Pray for God's purposes in your household, congregation, neighborhood, and world before turning to your own needs.",
          "\"Give us today our daily bread.\" Bring everyday concerns: groceries, a job, your health, the rent, guidance on a choice.",
          "\"Forgive us our debts, as we also forgive our debtors.\" Name particular sins and let go of grudges against those who have hurt you.",
          "\"Bring us not into temptation, but deliver us from the evil one.\" Pray for strength in your weak spots and for protection from spiritual danger.",
        ],
      },
      {
        type: "p",
        text: "To go line by line in more detail, see our complete study of [the Lord's Prayer meaning](/prayers/lords-prayer-meaning), and read the surrounding Sermon on the Mount in [Matthew 6](/bible/matthew/6).",
      },
      {
        type: "h2",
        text: "ACTS: a simple outline to follow",
      },
      {
        type: "p",
        text: "Plenty of congregations give new Christians a memory device known as ACTS. Scripture never presents it as a formula, but it mirrors the kinds of prayer the Bible models and stops your prayers from shrinking into a list of wants.",
      },
      {
        type: "ul",
        items: [
          "Adoration: worship God for his holiness, mercy, power, and faithfulness. The Psalms offer countless models.",
          "Confession: acknowledge your sin honestly before God and accept his cleansing. \"If we confess our sins, he is faithful and righteous to forgive us the sins, and to cleanse us from all unrighteousness\" (1 John 1:9).",
          "Thanksgiving: thank God for particular gifts, great and small. \"In everything give thanks, for this is the will of God in Christ Jesus toward you\" (1 Thessalonians 5:18).",
          "Supplication: present your requests and those of others. James urges, \"pray for one another, that you may be healed\" (James 5:16).",
        ],
      },
      {
        type: "p",
        text: "A brief ACTS prayer could go like this: “Father, Your patience and kindness are far more than I deserve. I admit I snapped at my coworker today and felt justified doing it. Thank You for food on the table and for the neighbor who brought soup when I was sick. Please ease my father's pain, and give me humility to make things right tomorrow. In Jesus's name, Amen.” Gratitude also deserves time of its own; try our [prayer of gratitude and thanksgiving](/prayers/prayer-of-gratitude-and-thanksgiving).",
      },
      {
        type: "h2",
        text: "Praying the Bible back to God",
      },
      {
        type: "p",
        text: "If words won't come, use the ones God has already given. Turn to a psalm, read one verse at a time, and shape it into prayer. Psalm 23 might become “Lord, shepherd me through this busy week and lead me to still waters.” Psalm 139:23 can become a plea for God to examine your heart. The Psalms make an ideal starting point, since they are Spirit-inspired prayers spanning every feeling from delight to despair, and our [Psalm 23 meaning](/bible-study/psalm-23-meaning) study can walk with you. Praying Scripture anchors you in truth and gradually widens the language you bring to God.",
      },
      {
        type: "h2",
        text: "Keep at it: perseverance and common hurdles",
      },
      {
        type: "p",
        text: "Jesus \"spoke a parable to them that they must always pray, and not give up\" (Luke 18:1), and he promised, \"Ask, and it will be given you. Seek, and you will find. Knock, and it will be opened for you\" (Matthew 7:7). Perseverance does not mean persuading an unwilling God; it means remaining near a good God while we wait. Nearly every new pray-er runs into the hurdles below, and each has a practical answer:",
      },
      {
        type: "ul",
        items: [
          "“I can't focus.” Try praying aloud, writing prayers in a journal, or praying on a walk. When your thoughts drift, come back without beating yourself up.",
          "“I'm too busy.” Begin with five minutes at the same time and place each day. Jesus also got up early to pray somewhere quiet (Mark 1:35), and a [morning prayer to start the day](/prayers/morning-prayer-to-start-the-day) makes a simple anchor.",
          "“God doesn't seem to hear me.” Emotions come and go, but God's promises stay put. Keep praying what Scripture says is true, and be honest with God about your feelings, as the psalm writers were.",
          "“I'm not worthy to pray.” Nobody is. Prayer depends on Jesus's merit, not your own, and confession opens the door to prayer rather than blocking it.",
          "“I didn't get what I asked for.” God may answer yes, not yet, no, or with something better than we pictured. Go on trusting his love and wisdom.",
        ],
      },
      {
        type: "h2",
        text: "A seven-day starter plan",
      },
      {
        type: "p",
        text: "Here is an easy week to try. Set aside five to ten quiet minutes with God each day. Day one: say the Lord's Prayer slowly, stopping after every phrase. Day two: pray through the ACTS outline. Day three: read Psalm 23 and turn it into prayer. Day four: write a list of the people closest to you and lift each name to God. Day five: devote the entire time to thanksgiving. Day six: confess whatever is troubling your conscience and accept God's forgiveness. Day seven: pray alongside another person, whether a spouse, a friend, or your small group. When the week is over, you will have tried the main forms of prayer Christians have used for two millennia, and you will find that your Father was eager to hear from you the whole time.",
      },
    ],
  },

  // ───────────────────────────────────────────── Prayer Before Meals
  {
    pillar: "prayers",
    slug: "prayer-before-meals",
    title: "Prayer Before Meals: Simple Table Graces for Families",
    description:
      "Learn why Christians say grace, then use short original prayers before meals for families, children, and guests, plus the traditional \"Come, Lord Jesus\" grace.",
    keywords:
      "prayer before meals, saying grace at dinner, grace before eating, short mealtime blessing, children's table prayer, christian family grace",
    published: "2026-11-24",
    updated: "2026-11-29",
    updateNote: "Rewritten with fresh explanations, topic-specific sources, and new internal links.",
    readMinutes: 7,
    faq: [
      {
        q: "Does the Bible command a prayer before every meal?",
        a: "No single verse requires it, yet the Bible repeatedly shows God's people thanking him for food. Jesus gave thanks before multiplying bread for the crowds, and Paul says food is to be received with thanksgiving (1 Timothy 4:4–5).",
      },
      {
        q: "What is a good short prayer before eating?",
        a: "Try this: \"Father, thank You for this meal and for everyone who helped prepare it. Bless our time at this table, in Jesus's name. Amen.\" A few heartfelt words are plenty.",
      },
      {
        q: "What is the origin of \"Come, Lord Jesus, be our guest\"?",
        a: "This table grace has long been associated with German Lutheran families and is often connected with the tradition stemming from Martin Luther. Households have prayed it for generations, and it is in the public domain.",
      },
      {
        q: "Is it okay to say grace in a restaurant?",
        a: "Yes, and many believers do so briefly and quietly. Because Jesus cautioned against praying to be noticed (Matthew 6:5), the aim is honest gratitude rather than a show. A simple, calm grace fits nearly any setting.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Luther's Small Catechism — blessing before and after meals (Book of Concord)",
        url: "https://bookofconcord.org/small-catechism/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Stopping to give thanks before eating ranks among the simplest and most ancient habits of Christian life. For many families it is the only time all day when everyone bows their heads together. Saying grace can become rote, yet when it is done well it reminds us that each mouthful is a gift, that God sits with us at the table, and that thankfulness is the fitting answer to his generosity. Below you will find the biblical basis for thanking God before meals and a set of brief, new prayers for kids, company, and hurried weeknights.",
      },
      {
        type: "h2",
        text: "The biblical reasons for saying grace",
      },
      {
        type: "p",
        text: "From early on, God's people learned to tie eating to worship. Moses instructed Israel, \"You shall eat and be full, and you shall bless Yahweh your God for the good land which he has given you\" (Deuteronomy 8:10). A psalm pictures all creatures receiving their meals from God's hand: \"The eyes of all wait for you. You give them their food in due season. You open your hand, and satisfy the desire of every living thing\" (Psalm 145:15–16).",
      },
      {
        type: "p",
        text: "Jesus kept this practice in plain view. When he fed the five thousand, \"he took the five loaves and the two fish, and looking up to heaven, he blessed, broke and gave the loaves\" (Matthew 14:19). In John's account, \"Jesus took the loaves; and having given thanks, he distributed\" them (John 6:11). After he rose, at supper in Emmaus, \"he took the bread and gave thanks\" (Luke 24:30), and that familiar gesture opened the disciples' eyes. Paul did the same aboard a ship in a storm: he \"took bread, he gave thanks to God in the presence of all, then he broke it and began to eat\" (Acts 27:35), and his steady thankfulness heartened the terrified crew.",
      },
      {
        type: "p",
        text: "Paul supplies the reasoning, too: \"every creature of God is good, and nothing is to be rejected, if it is received with thanksgiving. For it is sanctified through the word of God and prayer\" (1 Timothy 4:4–5). Saying grace does not turn food into something sacred by magic. Rather, it accepts everyday food as God's gift and dedicates the meal to his glory, in line with \"whether therefore you eat, or drink, or whatever you do, do all to the glory of God\" (1 Corinthians 10:31).",
      },
      {
        type: "h2",
        text: "A time-honored table grace",
      },
      {
        type: "p",
        text: "Among the most cherished graces in the Protestant world is one handed down through German Lutheran families over many generations. In English it usually goes:",
      },
      {
        type: "p",
        text: "\"Come, Lord Jesus, be our guest, and let these gifts to us be blessed. Amen.\"",
      },
      {
        type: "p",
        text: "A preschooler can memorize it, yet grown-ups can pray it with full meaning. It invites Jesus to join the meal just as he sat at table with Zacchaeus, with Mary and Martha, and with the two disciples at Emmaus. Some households follow the meal with a second prayer of thanks for what they have eaten. Luther's Small Catechism likewise urged families to pray both before and after meals, frequently opening with Psalm 145:15–16.",
      },
      {
        type: "h2",
        text: "Brief graces for ordinary days",
      },
      {
        type: "p",
        text: "These prayers are original to this guide; say them as they stand or adapt them in your own words.",
      },
      {
        type: "ul",
        items: [
          "Generous Lord, our plates are full because You give so freely. Help us eat with grateful hearts and keep in mind the people going hungry tonight. In Jesus's name, Amen.",
          "Father, we thank You for everyone whose labor put this food before us: those who planted, hauled, stocked, and cooked it. Bless them, and bless our talk around this table. Amen.",
          "Giver of all good things, we never earned this meal, yet You provided it. Shape us into people as generous as You. Through Christ our Lord, Amen.",
          "Lord, help us pause as we sit down. Calm the hurry of this day, teach us to truly hear each other, and make this table a place of gentleness. Amen.",
          "Jesus, You fed hungry multitudes and shared meals with sinners. Join us here; strengthen our bodies with this food and our hearts with Your company. Amen.",
        ],
      },
      {
        type: "h2",
        text: "Table prayers for children",
      },
      {
        type: "p",
        text: "Kids learn to pray by listening to and echoing simple phrases, and a bit of rhyme and rhythm helps the words stick. Give them turns to lead, and don't worry about a few laughs; gladness has a place at the table.",
      },
      {
        type: "ul",
        items: [
          "For soup that's hot and fruit that's sweet, for every tasty thing we eat, we thank You, God, with happy hearts, before our dinner starts. Amen.",
          "You send the rain, You warm the ground, You make the seeds grow all around; thank You, Lord, for food to eat, and teach us all to share our treat. Amen.",
          "Jesus, thank You for this meal and for the people at my table. Help me say please and thank you, and be as kind as I am able. Amen.",
          "For carrots, rice, and bread so good, for crackers, beans, and berries too, You give us everything we need, so, Lord, we say thank You! Amen.",
        ],
      },
      {
        type: "p",
        text: "Invite older kids to share one thing from their day they are grateful for before an adult finishes with prayer. That simple habit makes grace a family conversation and trains children to spot God's goodness in ordinary moments. You will find more ideas in our guide to [teaching kids the Bible at home](/christian-living/teaching-kids-the-bible-at-home).",
      },
      {
        type: "h2",
        text: "Graces for holidays, company, and difficult times",
      },
      {
        type: "p",
        text: "Festive meals may call for a somewhat longer prayer. When visitors are present, keep your words warm and short so that nobody feels awkward.",
      },
      {
        type: "ul",
        items: [
          "At a holiday meal: God of the harvest, thank You for everyone around this table and for those we are missing today. Bless this celebration, mend what is broken between us, and fill our home with thankfulness. Amen.",
          "With guests: Lord, thank You for the friends who have joined us. Bless this meal and our evening together, and help each person here feel welcome. Amen.",
          "When money is tight: God who provides, this dinner is plainer than we wished, yet it still comes from You. Thank You for enough today, and teach us to trust You with tomorrow. Amen.",
          "In grief: Father, our table is not the same anymore. Thank You for every meal we shared with the one we have lost. Comfort us as we eat together now. Amen.",
        ],
      },
      {
        type: "h2",
        text: "Keeping mealtime grace heartfelt",
      },
      {
        type: "p",
        text: "Every prayer we repeat can drift into habit without thought. That is no reason to quit, only a reason to renew it. Alternate between a memorized grace and one made up on the spot. Now and then, sing a brief doxology. Read a single verse, such as \"Oh taste and see that Yahweh is good\" (Psalm 34:8), before you pray. Give thanks after eating too, following the Old Testament pattern of eating, being satisfied, and then blessing God. Above all, let thankfulness overflow from the table into the rest of your life. To grow in that broader gratitude, take a look at our [prayer of gratitude and thanksgiving](/prayers/prayer-of-gratitude-and-thanksgiving), and our [prayer for family unity](/prayers/prayer-for-family-unity) fits well at the dinner table.",
      },
    ],
  },

  // ───────────────────────────────────────────── Bedtime Prayer
  {
    pillar: "prayers",
    slug: "bedtime-prayer",
    title: "Bedtime Prayers for Kids and Adults",
    description:
      "Simple bedtime prayers for kids and grown-ups, the promise of Psalm 4:8, the traditional \"Now I lay me down to sleep,\" and tips for a nightly family routine.",
    keywords:
      "bedtime prayer, bedtime prayers for children, prayer before going to sleep, short night prayers, now i lay me down to sleep meaning, family bedtime prayer routine",
    published: "2026-11-24",
    updated: "2026-11-29",
    updateNote: "Rewritten with fresh explanations, topic-specific sources, and new internal links.",
    readMinutes: 7,
    faq: [
      {
        q: "What is a simple short prayer for bedtime?",
        a: "Here is one: \"Father, thank You for this day. Forgive what I did wrong, keep the people I love safe, and grant me restful sleep. In Jesus's name, Amen.\" At day's end, a brief and sincere prayer works best.",
      },
      {
        q: "Who is the author of \"Now I lay me down to sleep\"?",
        a: "Nobody knows. The prayer was printed in the New England Primer during the 1700s, and for generations that book taught children both their letters and their prayers. The text is in the public domain.",
      },
      {
        q: "Is \"If I should die before I wake\" frightening for children?",
        a: "Some kids are troubled by it, so many parents swap in a softer line. Others use it as an opening for a calm conversation about God caring for us in life and in death. Consider your own child and pick whatever helps them rest in God's love.",
      },
      {
        q: "Which Bible verse is best to read at bedtime?",
        a: "A favorite is Psalm 4:8: \"In peace I will both lay myself down and sleep, for you, Yahweh alone, make me live in safety.\" Psalm 3:5 and Proverbs 3:24 also bring comfort at night.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Encyclopaedia Britannica — The New England Primer",
        url: "https://www.britannica.com/topic/The-New-England-Primer",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "As the day winds down, it is natural to turn our thoughts to God. The house quiets, tasks are put away, and there is finally room to reflect. A bedtime prayer is often a child's first time speaking to God on their own, while for adults it is a way to give the day back to the Lord before falling asleep. Here you will find short prayers for both, an explanation of the traditional children's prayer many grew up saying, and practical ideas for turning evening prayer into a family habit that sticks. If insomnia or racing thoughts are your main struggle, our [prayer for peace and sleep](/prayers/prayer-for-peace-and-sleep) addresses that more fully; this page sticks to simple, nightly bedtime prayers.",
      },
      {
        type: "h2",
        text: "How Scripture invites us to pray at night",
      },
      {
        type: "p",
        text: "Among the Bible's best-loved verses for evening is David's: \"In peace I will both lay myself down and sleep, for you, Yahweh alone, make me live in safety\" (Psalm 4:8). In the previous psalm he remembered, \"I laid myself down and slept. I awakened; for Yahweh sustains me\" (Psalm 3:5). Rest is God's gift: \"he gives sleep to his loved ones\" (Psalm 127:2). And while we close our eyes, God keeps watching: \"he who keeps Israel will neither slumber nor sleep\" (Psalm 121:4). For more on that promise, see our [Psalm 121 meaning](/bible-guides/psalm-121-meaning) study.",
      },
      {
        type: "p",
        text: "The Bible also connects bedtime with teaching the next generation. Moses urged parents to speak of God's commands \"when you sit in your house, and when you walk by the way, and when you lie down, and when you rise up\" (Deuteronomy 6:7). Lying down is mentioned deliberately, since the last minutes before a child drifts off are among the gentlest and most receptive of the day.",
      },
      {
        type: "h2",
        text: "The traditional prayer: \"Now I lay me down to sleep\"",
      },
      {
        type: "p",
        text: "Countless English-speaking children have learned this prayer, which was printed in the New England Primer in the 1700s. No one knows who wrote it, and it belongs to the public domain. Here is its traditional form:",
      },
      {
        type: "p",
        text: "\"Now I lay me down to sleep, I pray the Lord my soul to keep; if I should die before I wake, I pray the Lord my soul to take.\"",
      },
      {
        type: "p",
        text: "It comes from a time when children often fell seriously ill, and its third line expresses frank trust in God whether we live or die. Because some kids find that line scary, plenty of families change it. One original alternative goes: “Now I lay me down to sleep, I pray the Lord my soul to keep; hold me close all through the night, and wake me to the morning light.” Either way, the prayer's core stays the same: placing ourselves in God's care, much as Jesus did on the cross when he prayed the psalm, \"Into your hand I commend my spirit\" (Psalm 31:5; compare Luke 23:46).",
      },
      {
        type: "h2",
        text: "Brief bedtime prayers for children",
      },
      {
        type: "p",
        text: "Little ones do well with brief phrases they can echo or learn by heart. Encourage them to fill in their own names and details.",
      },
      {
        type: "ul",
        items: [
          "Thank You, God, for a cozy bed, a pillow soft beneath my head, and all the fun I had today. Stay close to me as I sleep, I pray. Amen.",
          "Jesus, You stay with me when it gets dark. You are bigger than the night and stronger than anything that scares me. Please watch over me while I sleep. Amen.",
          "Thank You, God, for the people who love me, for my friends, my grandparents, and my pets. Bless every one of them tonight, and help me rest well. Amen.",
          "Lord, I'm sorry for the moments today when I wasn't nice. Thank You for forgiving me, and help me do better tomorrow. Amen.",
          "God, You hung every star in the sky. You know my name, and You hold me close. Good night, God. Amen.",
        ],
      },
      {
        type: "h2",
        text: "Brief bedtime prayers for grown-ups",
      },
      {
        type: "p",
        text: "Evening prayers for adults tend to move through three steps: gratitude for the day, honesty about where we fell short, and trust for the hours of the night.",
      },
      {
        type: "ul",
        items: [
          "Lord, I hand this day back to You: the conversations that went well and the ones that didn't, the tasks completed and the ones still waiting. Thank You for holding all of it. Help me rest in that. Amen.",
          "Jesus, before I fall asleep, I admit the things I said today that I regret. Cleanse me, quiet my conscience, and help me set things right in the morning. Amen.",
          "God who watches through the night, I bring You the people on my mind: the sick, the lonely, and those who do not know You. Keep them tonight just as You keep me. Amen.",
          "Father, I don't have to carry tomorrow yet. I lay it down next to my bed and leave it with You. Give my body rest and my soul peace. Amen.",
        ],
      },
      {
        type: "p",
        text: "Married couples can find real strength in a short prayer together before sleep. One partner might thank God for something particular about the other, and the other might end by praying for tomorrow. A minute is enough. Paul's instruction, \"Don't let the sun go down on your wrath\" (Ephesians 4:26), makes bedtime prayer a natural moment to settle minor frictions before they set.",
      },
      {
        type: "h2",
        text: "Making bedtime prayer a habit",
      },
      {
        type: "p",
        text: "Lasting habits grow from small steps you can repeat, linked to things you already do. Aim for steadiness rather than perfection.",
      },
      {
        type: "ul",
        items: [
          "Link prayer to something already in your routine, such as brushing teeth, finishing a story, or switching off the light.",
          "Start small. A two-minute prayer each night is better than a long one once in a while.",
          "Give kids a turn to lead. Begin by letting them echo you, then ask them to name one thing they are grateful for and one person to pray for.",
          "Follow an easy pattern like “thank You, sorry, please,” so everyone knows what comes next.",
          "Read a single verse before you pray; Psalm 4:8, Proverbs 3:24, and Matthew 11:28 all suit bedtime well.",
          "Set devices aside before praying, so the day's final words go to God instead of to a screen.",
          "Show yourself grace when you skip a night. Just begin again, since God's mercies never run dry.",
        ],
      },
      {
        type: "p",
        text: "Praying at night goes hand in hand with praying in the morning. Opening the day with a [morning prayer to start the day](/prayers/morning-prayer-to-start-the-day) and closing it with a brief prayer at bedtime surrounds all your hours with God's presence. For a fuller end-of-day practice, try our [evening devotional reflection](/devotionals/evening-devotional-reflection).",
      },
      {
        type: "h2",
        text: "A prayer to close tonight",
      },
      {
        type: "p",
        text: "Father, this day is over and I am worn out. Thank You for the kindnesses I saw and the countless ones I overlooked. Forgive my wrongs, and heal the hurts others caused me. Guard this house, the people I love, and the people I struggle to love. Because You never sleep, I can rest. I put my body, my thoughts, and my tomorrow into Your hands. Grant me sleep, and wake me eager to serve You. In Jesus's name, Amen.",
      },
    ],
  },
];
