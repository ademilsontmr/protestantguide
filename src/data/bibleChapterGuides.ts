/**
 * Original study notes shown on the most-searched Bible chapter pages, above and below the WEB text.
 * The Scripture text itself is public domain and identical on many sites; these notes are what make
 * each page our own. Keys are `${bookSlug}/${chapter}`. Prose is plain text; put links in `related`.
 */
export type BibleChapterGuide = {
  /** Natural name people search for, e.g. "Psalm 91" (the book name is "Psalms"). */
  heading: string;
  /** Full <title>, at most 65 characters. */
  title: string;
  /** Meta description, at most 160 characters. */
  description: string;
  /** ISO date of the last edit to these notes (sitemap lastmod and dateModified). */
  updated: string;
  /** Short orientation shown above the Scripture text. */
  intro: string;
  /** Quick facts shown above the Scripture text. */
  facts: { label: string; value: string }[];
  /** Study sections shown below the Scripture text. */
  sections: { heading: string; paragraphs: string[] }[];
  keyVerses: { ref: string; note: string }[];
  faq: { q: string; a: string }[];
  /** Deeper guide elsewhere on the site. */
  related: { label: string; path: string }[];
};

export const BIBLE_CHAPTER_GUIDES: Record<string, BibleChapterGuide> = {
  "psalms/91": {
    heading: "Psalm 91",
    title: "Psalm 91 Full Text, Summary and Structure (WEB)",
    description:
      "Read all 16 verses of Psalm 91 in the World English Bible, with a summary, its three voices, key verses, and how Jesus answered its misuse.",
    updated: "2026-12-05",
    intro:
      "Psalm 91 is a psalm of trust in God's protection. In sixteen verses it moves from a personal confession that God is a refuge, to promises spoken over the believer, to God's own reply. It has no title in the Hebrew text, so its author is not named.",
    facts: [
      { label: "Verses", value: "16" },
      { label: "Type", value: "Psalm of trust" },
      { label: "Author", value: "Not named in the psalm" },
      { label: "Book of Psalms", value: "Book Four (Psalms 90–106)" },
    ],
    sections: [
      {
        heading: "Summary of Psalm 91",
        paragraphs: [
          "The psalm opens with the picture of a person who lives in the shelter of the Most High and rests in the shadow of the Almighty (verses 1–2). That person answers with a confession: Yahweh is my refuge and my fortress, my God, in whom I trust.",
          "Verses 3–13 then speak to the reader directly. God rescues from traps and deadly disease, covers his people like a bird covering its young, and guards them by night and by day. Even when thousands fall nearby, the one who has made the Most High a dwelling place is kept.",
          "In verses 14–16 God himself speaks. Because this person loves him and knows his name, he promises to rescue, to answer when they call, to be with them in trouble, and to show them his salvation.",
        ],
      },
      {
        heading: "Three voices in one psalm",
        paragraphs: [
          "Reading Psalm 91 well starts with noticing who is speaking. Verses 1–2 are a believer's testimony. Verses 3–13 are words of assurance addressed to “you,” the way a priest or teacher might encourage a worshiper. Verses 14–16 switch to “I,” and the speaker is God. The psalm teaches by letting the reader hear faith confessed, then encouraged, then answered by God.",
        ],
      },
      {
        heading: "How should Christians read the promises of protection?",
        paragraphs: [
          "Psalm 91 is not a charm that guarantees a believer will never be sick or hurt. In the wilderness the devil quoted verses 11–12 to tempt Jesus to throw himself from the temple, and Jesus refused, answering from Deuteronomy that we must not put God to the test (Matthew 4:5–7). The promises are given to people who trust God, not to people who try to force his hand.",
          "Protestant teachers usually read the psalm through Christ. Jesus trusted the Father perfectly and still suffered, yet God raised him and set him on high. In the same way, Paul says that trouble, danger, and even death cannot separate believers from the love of God in Christ (Romans 8:35–39). The deepest promise of Psalm 91 is its last line: God will show his salvation.",
        ],
      },
    ],
    keyVerses: [
      { ref: "Psalm 91:1–2", note: "Dwelling in the shelter of the Most High; God as refuge and fortress." },
      { ref: "Psalm 91:4", note: "God's faithfulness pictured as wings, shield, and rampart." },
      { ref: "Psalm 91:11–12", note: "Angels guarding God's people; quoted by the devil in Matthew 4:6." },
      { ref: "Psalm 91:15", note: "“He will call on me, and I will answer him. I will be with him in trouble.”" },
    ],
    faq: [
      {
        q: "Who wrote Psalm 91?",
        a: "The psalm itself does not say. It has no heading in the Hebrew Bible. Some Jewish tradition linked it with Moses because it follows Psalm 90, which is titled a prayer of Moses, but that is a later suggestion rather than part of the text.",
      },
      {
        q: "Does Psalm 91 promise Christians will never get sick?",
        a: "No. Jesus himself rejected the idea of using verses 11–12 to test God. The psalm assures believers that God is their refuge in every danger and will finally deliver them, but faithful Christians still suffer illness and loss, as Scripture openly records.",
      },
      {
        q: "Why is Psalm 91 called the psalm of protection?",
        a: "Almost every verse describes God guarding his people: shelter, shadow, fortress, wings, shield, and angels. Christians often pray it in times of fear, illness, travel, or military service.",
      },
    ],
    related: [
      { label: "Psalm 91 meaning, verse by verse", path: "/bible-guides/psalm-91-meaning" },
      { label: "Bible verses about fear", path: "/bible-guides/bible-verses-about-fear" },
    ],
  },

  "psalms/23": {
    heading: "Psalm 23",
    title: "Psalm 23 Full Text and Summary: The Lord Is My Shepherd",
    description:
      "Read Psalm 23 in the World English Bible with a short summary, its shepherd and host imagery, key verses, and how Jesus fulfills it as the Good Shepherd.",
    updated: "2026-12-05",
    intro:
      "Psalm 23 is David's psalm of confidence in God as his shepherd and host. In six verses it describes God providing, guiding, protecting through the darkest valley, and welcoming his people into his house forever.",
    facts: [
      { label: "Verses", value: "6" },
      { label: "Type", value: "Psalm of trust" },
      { label: "Author", value: "David (heading: “A Psalm by David”)" },
      { label: "Book of Psalms", value: "Book One (Psalms 1–41)" },
    ],
    sections: [
      {
        heading: "Summary of Psalm 23",
        paragraphs: [
          "Verses 1–3 picture God as a shepherd. Because Yahweh is my shepherd, I lack nothing: he gives rest in green pastures, leads beside still waters, restores my soul, and guides me in right paths for his own name's sake.",
          "Verse 4 is the turning point. The psalmist walks through the valley of the shadow of death, yet fears no evil, and the language changes from “he” to “you”: you are with me. The shepherd's rod and staff, tools for defending and guiding sheep, become a comfort.",
          "In verses 5–6 the picture shifts from pasture to banquet. God is now a host who prepares a table in front of enemies, anoints the guest's head with oil, and fills the cup to overflowing. The psalm ends with lifelong goodness and loving kindness following the believer, and a home in Yahweh's house forever.",
        ],
      },
      {
        heading: "Why David calls God a shepherd",
        paragraphs: [
          "David was a shepherd before he was a king (1 Samuel 16:11; 17:34–35), and in the ancient Near East kings were often called shepherds of their people. When the king of Israel says that Yahweh is his shepherd, he confesses that he himself is one of God's sheep, dependent on God's care like everyone else.",
        ],
      },
      {
        heading: "Psalm 23 and Jesus the Good Shepherd",
        paragraphs: [
          "Jesus takes up this language when he says, “I am the good shepherd. The good shepherd lays down his life for the sheep” (John 10:11). Hebrews 13:20 calls him the great shepherd of the sheep, and 1 Peter 2:25 the shepherd of our souls. Christians therefore read Psalm 23 as describing the care that Christ gives his people, including his presence with them in death, which is why the psalm is read at so many Christian funerals.",
        ],
      },
    ],
    keyVerses: [
      { ref: "Psalm 23:1", note: "“Yahweh is my shepherd: I shall lack nothing.”" },
      { ref: "Psalm 23:3", note: "He restores my soul and guides me for his name's sake." },
      { ref: "Psalm 23:4", note: "The valley of the shadow of death; “you are with me.”" },
      { ref: "Psalm 23:6", note: "Goodness and loving kindness all my days; dwelling in God's house forever." },
    ],
    faq: [
      {
        q: "What is the main message of Psalm 23?",
        a: "That the people who belong to God are cared for completely. He provides what they need, guides them, stays with them through danger and death, and brings them home to his presence.",
      },
      {
        q: "Why is Psalm 23 read at funerals?",
        a: "Because of verse 4, where the believer walks through the valley of the shadow of death without fear, and verse 6, which ends with dwelling in the house of the Lord forever. It speaks of God's presence in death and hope beyond it.",
      },
      {
        q: "What do the rod and staff mean in Psalm 23?",
        a: "A shepherd used a rod or club to fight off predators and a staff to guide and rescue sheep. Together they picture God's protection and guidance, which is why the psalmist finds them comforting.",
      },
    ],
    related: [
      { label: "Psalm 23 meaning, line by line", path: "/bible-study/psalm-23-meaning" },
      { label: "Bible verses for encouragement", path: "/bible-guides/bible-verses-for-encouragement" },
    ],
  },

  "psalms/51": {
    heading: "Psalm 51",
    title: "Psalm 51 Full Text and Summary: David's Prayer for Mercy",
    description:
      "Read Psalm 51 in the World English Bible with its background in David's sin with Bathsheba, a summary, key verses, and what it teaches about repentance.",
    updated: "2026-12-05",
    intro:
      "Psalm 51 is the best-known prayer of repentance in the Bible. Its heading ties it to the moment the prophet Nathan confronted King David after his adultery with Bathsheba and the killing of her husband, Uriah. David asks God for mercy, cleansing, and a new heart.",
    facts: [
      { label: "Verses", value: "19" },
      { label: "Type", value: "Penitential psalm (lament of confession)" },
      { label: "Author", value: "David, after Nathan's rebuke" },
      { label: "Background", value: "2 Samuel 11–12" },
    ],
    sections: [
      {
        heading: "Summary of Psalm 51",
        paragraphs: [
          "Verses 1–2 appeal to God's loving kindness and tender mercies alone. David does not bargain or excuse himself; he asks God to blot out his transgressions and wash him clean.",
          "Verses 3–6 are confession. David admits his sin is always before him, that it was ultimately against God, and that it runs deeper than one act: he was sinful from the start. Verses 7–12 ask for renewal: purge me with hyssop, create in me a clean heart, do not take your Holy Spirit from me, restore the joy of your salvation.",
          "Verses 13–17 look outward. A forgiven sinner will teach others God's ways and sing of his righteousness, because God desires a broken and contrite heart more than animal sacrifice. Verses 18–19 widen the prayer to Jerusalem and the restored worship of God's people.",
        ],
      },
      {
        heading: "What Psalm 51 teaches about sin and grace",
        paragraphs: [
          "Christian teachers have long used Psalm 51 to explain what sin is: not only wrong actions but a corrupted heart that needs God to create something new. Verse 5, “I was born in iniquity,” is a classic text for the doctrine of original sin.",
          "The psalm also teaches where forgiveness comes from. David brings no offering that could pay for what he did; he relies entirely on God's mercy. Martin Luther lectured on this psalm at length, and Protestants have treated it as a picture of justification by grace: the sinner confesses, and God cleanses. In the New Testament the same pattern appears in 1 John 1:9.",
        ],
      },
    ],
    keyVerses: [
      { ref: "Psalm 51:1", note: "Mercy according to God's loving kindness." },
      { ref: "Psalm 51:4", note: "“Against you, and you only, I have sinned.”" },
      { ref: "Psalm 51:10", note: "“Create in me a clean heart, O God. Renew a right spirit within me.”" },
      { ref: "Psalm 51:17", note: "God will not despise a broken and contrite heart." },
    ],
    faq: [
      {
        q: "What sin is David confessing in Psalm 51?",
        a: "The heading points to his adultery with Bathsheba and his arranging the death of her husband Uriah, recorded in 2 Samuel 11. The prophet Nathan confronted him in 2 Samuel 12, and David confessed, “I have sinned against Yahweh.”",
      },
      {
        q: "Why does David say he sinned against God only?",
        a: "David had wronged Bathsheba, Uriah, and the nation, and he does not deny that. Verse 4 means that every sin is first of all against God, whose law it breaks, and so God's verdict is the one that finally matters.",
      },
      {
        q: "Is Psalm 51 one of the penitential psalms?",
        a: "Yes. Church tradition groups seven psalms of repentance: Psalms 6, 32, 38, 51, 102, 130, and 143. Psalm 51 is the best known, and many churches read it on Ash Wednesday at the start of Lent.",
      },
    ],
    related: [
      { label: "Bible verses about forgiveness", path: "/christian-living/bible-verses-about-forgiveness" },
      { label: "How to pray", path: "/prayers/how-to-pray" },
    ],
  },

  "psalms/121": {
    heading: "Psalm 121",
    title: "Psalm 121 Full Text and Summary: My Help Comes From the Lord",
    description:
      "Read Psalm 121 in the World English Bible with a summary, why it is a Song of Ascents, the sixfold promise that God keeps you, and key verses.",
    updated: "2026-12-05",
    intro:
      "Psalm 121 is a short traveler's psalm. It belongs to the Songs of Ascents, which pilgrims sang on the way up to Jerusalem, and it answers one question: where does my help come from? The answer is Yahweh, the maker of heaven and earth, who keeps his people.",
    facts: [
      { label: "Verses", value: "8" },
      { label: "Type", value: "Song of Ascents; psalm of trust" },
      { label: "Collection", value: "Songs of Ascents (Psalms 120–134)" },
      { label: "Key word", value: "“Keep” (six times in verses 3–8)" },
    ],
    sections: [
      {
        heading: "Summary of Psalm 121",
        paragraphs: [
          "The pilgrim looks up at the hills and asks where help will come from (verse 1), then answers: from Yahweh, who made heaven and earth (verse 2). The rest of the psalm reassures the traveler. God will not let your foot slip; he never sleeps; he is your shade so that neither sun nor moon will harm you; he will keep you from all evil and keep your life, your going out and your coming in, now and forever.",
        ],
      },
      {
        heading: "Why look to the hills?",
        paragraphs: [
          "Interpreters read the opening line two ways. The hills may be a source of danger, where robbers hid and pagan shrines stood, so the pilgrim refuses to trust them and looks past them to God. Or the hills may be the mountains around Jerusalem, where the temple stood, so the pilgrim looks toward the place of God's presence. Either way, the point is the same: help does not come from the landscape but from its Creator.",
        ],
      },
      {
        heading: "The God who keeps",
        paragraphs: [
          "In the World English Bible the word keep appears in some form six times from verse 3 to verse 8. The Hebrew verb means to watch over or guard. Psalm 121 is often prayed before journeys and at the start of each day, and Christians hear it echoed in Jesus' prayer that the Father would keep his disciples (John 17:11–15).",
        ],
      },
    ],
    keyVerses: [
      { ref: "Psalm 121:1–2", note: "“My help comes from Yahweh, who made heaven and earth.”" },
      { ref: "Psalm 121:4", note: "He who keeps Israel will neither slumber nor sleep." },
      { ref: "Psalm 121:7", note: "Yahweh will keep you from all evil and keep your soul." },
      { ref: "Psalm 121:8", note: "Your going out and coming in, now and forever." },
    ],
    faq: [
      {
        q: "What is a Song of Ascents?",
        a: "Psalms 120–134 each carry the heading “A Song of Ascents.” Most scholars think pilgrims sang them while traveling up to Jerusalem for the great festivals, since the city sits high in the hills of Judea.",
      },
      {
        q: "Is Psalm 121 a prayer for protection?",
        a: "It is better described as a promise of protection. The pilgrim asks one question, and the rest of the psalm answers with assurances about God's care. Christians often pray those assurances back to God before travel or in times of worry.",
      },
      {
        q: "Who wrote Psalm 121?",
        a: "The psalm does not name an author. Its heading only identifies it as a Song of Ascents.",
      },
    ],
    related: [
      { label: "Psalm 121 meaning", path: "/bible-guides/psalm-121-meaning" },
      { label: "Bible verses about strength", path: "/bible-guides/bible-verses-about-strength" },
    ],
  },

  "psalms/46": {
    heading: "Psalm 46",
    title: "Psalm 46 Full Text and Summary: God Is Our Refuge",
    description:
      "Read Psalm 46 in the World English Bible with a summary, its three stanzas and refrain, what “Be still” means, and its link to A Mighty Fortress.",
    updated: "2026-12-05",
    intro:
      "Psalm 46 celebrates God as the refuge of his people when the world is shaken. It moves from natural chaos to warring nations to God's command to be still, and twice repeats the refrain: Yahweh of Armies is with us; the God of Jacob is our refuge.",
    facts: [
      { label: "Verses", value: "11" },
      { label: "Type", value: "Song of Zion; psalm of trust" },
      { label: "Heading", value: "By the sons of Korah" },
      { label: "Hymn", value: "Inspired Luther's “A Mighty Fortress Is Our God”" },
    ],
    sections: [
      {
        heading: "Summary of Psalm 46",
        paragraphs: [
          "Verses 1–3: God is our refuge and strength, a very present help in trouble, so we will not fear even if the earth gives way and the mountains fall into the sea.",
          "Verses 4–7: In contrast with the roaring sea, a quiet river makes the city of God glad. God is in the midst of her, so she will not be moved. Nations rage and kingdoms totter, but God speaks and the earth melts. Refrain: Yahweh of Armies is with us.",
          "Verses 8–11: Come and see what God does. He makes wars cease, breaks the bow, and burns the chariots. Then he speaks: “Be still, and know that I am God. I will be exalted among the nations.” The refrain closes the psalm.",
        ],
      },
      {
        heading: "What does “Be still, and know that I am God” mean?",
        paragraphs: [
          "Verse 10 is often used as a call to quiet meditation, and it can rightly lead there. In context, though, God is speaking to a world at war. “Be still” means stop: lay down your weapons and cease striving against me. It is a command to the nations and a comfort to God's people, who can rest because God will be exalted over every power that threatens them.",
        ],
      },
      {
        heading: "Psalm 46 and the Reformation",
        paragraphs: [
          "Martin Luther built his hymn “A Mighty Fortress Is Our God” on Psalm 46, and it became the best-known hymn of the Reformation. Its confidence that God's truth would stand though the world was full of devils is the confidence of this psalm: the earth may be shaken, but God is with us.",
        ],
      },
    ],
    keyVerses: [
      { ref: "Psalm 46:1", note: "“God is our refuge and strength, a very present help in trouble.”" },
      { ref: "Psalm 46:4–5", note: "The river that gladdens the city of God; God is within her." },
      { ref: "Psalm 46:7", note: "The refrain: “Yahweh of Armies is with us.”" },
      { ref: "Psalm 46:10", note: "“Be still, and know that I am God.”" },
    ],
    faq: [
      {
        q: "Who wrote Psalm 46?",
        a: "Its heading assigns it to the sons of Korah, a family of Levite temple musicians. Eleven psalms carry their name, including Psalms 42, 46, and 84.",
      },
      {
        q: "What river is meant in Psalm 46:4?",
        a: "Jerusalem had no great river, so the image is poetic. It pictures the steady, life-giving presence of God in his city, in contrast with the raging seas of verses 2–3. Scripture develops the image in Ezekiel 47 and Revelation 22.",
      },
      {
        q: "Which hymn is based on Psalm 46?",
        a: "Martin Luther's “A Mighty Fortress Is Our God” (Ein feste Burg ist unser Gott), written around 1529, is a paraphrase and meditation on this psalm.",
      },
    ],
    related: [
      { label: "Psalm 46:10 meaning: Be still", path: "/bible-guides/psalm-46-10-meaning" },
      { label: "Bible verses about fear", path: "/bible-guides/bible-verses-about-fear" },
    ],
  },

  "psalms/139": {
    heading: "Psalm 139",
    title: "Psalm 139 Full Text and Summary: Fearfully and Wonderfully Made",
    description:
      "Read Psalm 139 in the World English Bible with a summary of its four movements, what “fearfully and wonderfully made” means, and key verses.",
    updated: "2026-12-05",
    intro:
      "Psalm 139 is David's meditation on a God who knows him completely, is present everywhere, and formed him before birth. It ends with a prayer that God would search his heart and lead him in the everlasting way.",
    facts: [
      { label: "Verses", value: "24" },
      { label: "Type", value: "Wisdom and prayer psalm" },
      { label: "Author", value: "David (heading: “A Psalm by David”)" },
      { label: "Themes", value: "God's knowledge, presence, and creation of each person" },
    ],
    sections: [
      {
        heading: "Summary of Psalm 139",
        paragraphs: [
          "Verses 1–6: God knows me. He knows when I sit and rise, my thoughts before I speak them, and every one of my ways. Such knowledge is too wonderful for me.",
          "Verses 7–12: God is with me everywhere. There is no place to flee from his Spirit, not heaven, not the grave, not the far side of the sea, and darkness is as light to him.",
          "Verses 13–18: God made me. He formed my inmost being and knit me together in my mother's womb; I am fearfully and wonderfully made, and all my days were written in his book before one of them came to be.",
          "Verses 19–24: David turns to the wicked who oppose God and asks God to deal with them, then ends by asking God to search him, know his heart, and lead him in the everlasting way.",
        ],
      },
      {
        heading: "Fearfully and wonderfully made",
        paragraphs: [
          "Verse 14 is one of the Bible's strongest statements of the worth of each human life. David praises God not because he is impressive but because God's craftsmanship in him is. Christians often cite verses 13–16 when teaching that every person, from the womb onward, is known and valued by God.",
        ],
      },
      {
        heading: "Why the hard verses at the end?",
        paragraphs: [
          "Verses 19–22 can be jarring, as David speaks of hating God's enemies. They are a prayer that hands judgment over to God rather than taking revenge, and David immediately turns the searchlight on himself in verses 23–24. Christians read them alongside Jesus' command to love enemies and pray for those who persecute us (Matthew 5:44).",
        ],
      },
    ],
    keyVerses: [
      { ref: "Psalm 139:1", note: "“You have searched me, and you know me.”" },
      { ref: "Psalm 139:7", note: "“Where could I go from your Spirit?”" },
      { ref: "Psalm 139:14", note: "“I am fearfully and wonderfully made.”" },
      { ref: "Psalm 139:23–24", note: "“Search me, God, and know my heart.”" },
    ],
    faq: [
      {
        q: "What does “fearfully and wonderfully made” mean?",
        a: "It means God's work in forming each person is awe-inspiring and marvelous. “Fearfully” here is about reverent wonder, not fear. David is praising the Creator for the care with which he was made.",
      },
      {
        q: "What does Psalm 139 teach about God?",
        a: "It is a classic text for three attributes of God: he knows everything (verses 1–6), he is present everywhere (verses 7–12), and he is the Creator of every person (verses 13–16).",
      },
      {
        q: "Is Psalm 139 about the unborn?",
        a: "Verses 13–16 describe God forming David in the womb and knowing his days before he was born. Many Christians draw from them that human life is precious to God before birth.",
      },
    ],
    related: [
      { label: "Psalm 139 meaning", path: "/bible-guides/psalm-139-meaning" },
      { label: "Bible verses about God's promises", path: "/bible-guides/bible-verses-about-gods-promises" },
    ],
  },

  "psalms/103": {
    heading: "Psalm 103",
    title: "Psalm 103 Full Text and Summary: Bless the Lord, O My Soul",
    description:
      "Read Psalm 103 in the World English Bible with a summary, the list of God's benefits, how far he removes our sins, and key verses on his mercy.",
    updated: "2026-12-05",
    intro:
      "Psalm 103 is David's song of praise for God's mercy. It begins and ends with the words “Praise Yahweh, my soul,” and in between it lists the benefits God gives, above all the forgiveness of sins.",
    facts: [
      { label: "Verses", value: "22" },
      { label: "Type", value: "Hymn of praise" },
      { label: "Author", value: "David (heading: “By David”)" },
      { label: "Echoes", value: "Exodus 34:6 in verse 8" },
    ],
    sections: [
      {
        heading: "Summary of Psalm 103",
        paragraphs: [
          "Verses 1–5: David calls his own soul to praise God and not forget his benefits. God forgives all your sins, heals your diseases, redeems your life from destruction, crowns you with loving kindness, and renews your youth like the eagle's.",
          "Verses 6–14: God's mercy toward his people. He made his ways known to Moses; he is merciful and gracious, slow to anger, and abounding in loving kindness. He does not deal with us as our sins deserve. As far as the east is from the west, he removes our transgressions, and like a father he has compassion, remembering that we are dust.",
          "Verses 15–22: Human life is brief as grass, but God's loving kindness lasts from everlasting to everlasting for those who fear him. His throne rules over all, and the psalm calls angels, heavenly armies, and all his works to join the praise.",
        ],
      },
      {
        heading: "As far as the east is from the west",
        paragraphs: [
          "Verse 12 gives one of Scripture's clearest pictures of forgiveness. North and south meet at the poles, but east and west never meet. When God forgives, he does not keep the sin nearby to bring up later; he removes it completely. Christians see that removal accomplished at the cross, where Christ bore sins so that they are not counted against those who trust him (2 Corinthians 5:19–21).",
        ],
      },
    ],
    keyVerses: [
      { ref: "Psalm 103:2–3", note: "Don't forget his benefits: he forgives all your sins and heals your diseases." },
      { ref: "Psalm 103:8", note: "Merciful and gracious, slow to anger, abundant in loving kindness." },
      { ref: "Psalm 103:12", note: "As far as the east is from the west, so far he removes our transgressions." },
      { ref: "Psalm 103:13–14", note: "A father's compassion; he remembers that we are dust." },
    ],
    faq: [
      {
        q: "What are the benefits listed in Psalm 103?",
        a: "Verses 3–5 name five: God forgives all your sins, heals all your diseases, redeems your life from destruction, crowns you with loving kindness and mercy, and satisfies you with good things so your youth is renewed like the eagle's.",
      },
      {
        q: "Does Psalm 103 promise that God heals every disease?",
        a: "It praises God as the healer of his people, and every healing comes from him. Scripture also shows believers who were not healed in this life, so Christians read the promise as God's power and care now and the complete healing of the resurrection.",
      },
      {
        q: "Who wrote Psalm 103?",
        a: "The heading attributes it to David.",
      },
    ],
    related: [
      { label: "Bible verses about forgiveness", path: "/christian-living/bible-verses-about-forgiveness" },
      { label: "Bible verses for healing", path: "/bible-guides/bible-verses-for-healing" },
    ],
  },

  "isaiah/41": {
    heading: "Isaiah 41",
    title: "Isaiah 41 Full Text and Summary: Do Not Be Afraid",
    description:
      "Read Isaiah 41 in the World English Bible with its context for exiles, a summary of God's courtroom challenge to idols, and the promise of verse 10.",
    updated: "2026-12-05",
    intro:
      "Isaiah 41 is a message of comfort to God's people in exile. God summons the nations to court, shows that idols cannot explain history or predict the future, and tells Israel, his chosen servant, not to fear because he is with them. Verse 10 is one of the most loved promises in the Bible.",
    facts: [
      { label: "Verses", value: "29" },
      { label: "Section", value: "Isaiah 40–55, words of comfort" },
      { label: "Audience", value: "God's people facing exile in Babylon" },
      { label: "Best-known verse", value: "Isaiah 41:10" },
    ],
    sections: [
      {
        heading: "Summary of Isaiah 41",
        paragraphs: [
          "Verses 1–7: God calls the coastlands and peoples to a trial. He asks who has stirred up a conqueror from the east and given him victory, and answers that he, Yahweh, the first and the last, has done it. The nations respond by encouraging each other to make more idols.",
          "Verses 8–20: God turns to Israel. You are my servant, chosen and not rejected, the offspring of Abraham my friend. Do not fear, for I am with you; I will strengthen, help, and uphold you. Those who fight you will come to nothing. God promises to turn the wilderness into pools of water so that everyone will know his hand has done it.",
          "Verses 21–29: The trial resumes. God challenges the idols to declare what has happened or what will come. They cannot, so they are shown to be nothing, while God has announced events beforehand and will bring good news to Jerusalem.",
        ],
      },
      {
        heading: "Who is the one from the east?",
        paragraphs: [
          "Verse 2 and verse 25 describe a ruler whom God raises up to conquer nations. Most interpreters identify him with Cyrus of Persia, whom Isaiah names in 44:28 and 45:1 and who conquered Babylon and allowed the exiles to return. The point of the chapter is that God directs even foreign kings for the good of his people.",
        ],
      },
      {
        heading: "Isaiah 41:10 in context",
        paragraphs: [
          "“Don't you be afraid, for I am with you” is spoken to a people who felt abandoned in exile. The promise rests on who God is and on his covenant choice of Israel, not on their strength. Christians receive it as their own because, in Christ, they are joined to God's people and hear the same assurance from Jesus: “I am with you always” (Matthew 28:20).",
        ],
      },
    ],
    keyVerses: [
      { ref: "Isaiah 41:4", note: "“I, Yahweh, the first, and with the last, I am he.”" },
      { ref: "Isaiah 41:8–9", note: "Israel, God's chosen servant; Abraham, God's friend." },
      { ref: "Isaiah 41:10", note: "“Don't you be afraid, for I am with you … I will uphold you.”" },
      { ref: "Isaiah 41:13", note: "God holds your right hand and says, “I will help you.”" },
    ],
    faq: [
      {
        q: "What is the context of Isaiah 41:10?",
        a: "It is part of Isaiah 40–55, which comforts God's people facing exile in Babylon. God is reassuring Israel, his chosen servant, that he has not cast them off and will strengthen and uphold them.",
      },
      {
        q: "Why does God call Jacob a worm in Isaiah 41:14?",
        a: "It describes how weak and small Israel felt among the great empires. God does not deny their weakness; he promises that he, their Redeemer, will help them, so their strength will come from him.",
      },
      {
        q: "Why is Abraham called God's friend?",
        a: "Isaiah 41:8 calls Abraham “my friend,” as does 2 Chronicles 20:7. James 2:23 repeats the title, connecting it with Abraham's faith being counted as righteousness.",
      },
    ],
    related: [
      { label: "Isaiah 41:10 meaning", path: "/bible-guides/isaiah-41-10-meaning" },
      { label: "Bible verses about fear", path: "/bible-guides/bible-verses-about-fear" },
    ],
  },
  "luke/2": {
    heading: "Luke 2",
    title: "Luke 2: The Christmas Story Full Text and Summary (WEB)",
    description:
      "Read Luke 2 in the World English Bible: the birth of Jesus, the shepherds and angels, Simeon and Anna, and the boy Jesus in the temple, with a summary.",
    updated: "2026-12-05",
    intro:
      "Luke 2 is the chapter most churches read on Christmas Eve. It tells how Jesus was born in Bethlehem and laid in a feeding trough, how angels announced the news to shepherds, how Simeon and Anna recognized him in the temple, and how at twelve he stayed behind in his Father's house.",
    facts: [
      { label: "Verses", value: "52" },
      { label: "Author", value: "Luke, companion of Paul" },
      { label: "Setting", value: "Bethlehem, Jerusalem, and Nazareth" },
      { label: "Best known for", value: "The Christmas story (verses 1–20)" },
    ],
    sections: [
      {
        heading: "Summary of Luke 2",
        paragraphs: [
          "A decree from Caesar Augustus requires everyone to register, so Joseph travels from Nazareth to Bethlehem, the town of David, with Mary, who is pregnant. There she gives birth to her firstborn son, wraps him in cloth, and lays him in a feeding trough because there is no room in the inn (verses 1–7).",
          "That night an angel appears to shepherds in the fields, announces the birth of a Savior who is Christ the Lord, and is joined by a multitude of the heavenly army praising God. The shepherds hurry to Bethlehem, find the baby just as they were told, and spread the news, while Mary keeps these things and ponders them in her heart (verses 8–20).",
          "On the eighth day the child is circumcised and named Jesus. Forty days later his parents bring him to the temple, where the devout Simeon takes him in his arms and praises God for letting him see his salvation, and the aged prophetess Anna speaks of him to everyone waiting for redemption (verses 21–38). The family returns to Nazareth, and the chapter closes with Jesus, at twelve, found among the teachers in the temple, saying he must be in his Father's house (verses 39–52).",
        ],
      },
      {
        heading: "Why Luke begins with Caesar Augustus",
        paragraphs: [
          "Luke opens the birth story with the most powerful man in the world. Augustus was hailed in his day as a bringer of peace and even as a savior. Luke quietly sets beside him a baby in a feeding trough, and it is that child the angel calls Savior and Lord, and over him that the angels sing of peace on earth. The emperor's census only serves to bring Mary to Bethlehem, where the prophet Micah said the ruler of Israel would be born.",
          "Luke also stresses who heard the news first. Shepherds were ordinary working men, often viewed with suspicion. Simeon and Anna were elderly worshipers with no position. In Luke's Gospel, God's salvation keeps coming to the humble, just as Mary sang in Luke 1.",
        ],
      },
      {
        heading: "Simeon's song and the light for the nations",
        paragraphs: [
          "Simeon's words in verses 29–32 are sung in many churches as the Nunc Dimittis, from its first words in Latin. He calls the child a light for revelation to the nations and the glory of Israel, so the salvation born in Bethlehem is for every people, not one nation alone.",
          "Simeon also warns Mary that her son is set for the falling and rising of many and that a sword will pierce her own soul. Even in the first weeks of Jesus' life, Luke points ahead to the cross. The joy of Christmas and the cost of redemption belong to the same story.",
        ],
      },
    ],
    keyVerses: [
      { ref: "Luke 2:7", note: "Jesus born and laid in a feeding trough because there was no room in the inn." },
      { ref: "Luke 2:10–11", note: "Good news of great joy for all the people: a Savior, Christ the Lord." },
      { ref: "Luke 2:14", note: "“Glory to God in the highest, on earth peace, good will toward men.”" },
      { ref: "Luke 2:29–32", note: "Simeon's song: God's salvation, a light for revelation to the nations." },
      { ref: "Luke 2:52", note: "Jesus grew in wisdom and stature, and in favor with God and men." },
    ],
    faq: [
      {
        q: "Which verses of Luke 2 are the Christmas story?",
        a: "Luke 2:1–20 is the Christmas story: the journey to Bethlehem, the birth, the angels' message to the shepherds, and the shepherds' visit. It is the passage read in most churches on Christmas Eve.",
      },
      {
        q: "Was Jesus born in a stable?",
        a: "Luke says only that Mary laid him in a feeding trough because there was no room in the inn. A stable, cave, or the animal area of a family home are all possible, and early tradition favored a cave. The point Luke makes is the lowliness of the Savior's birth, not the type of building.",
      },
      {
        q: "Who were Simeon and Anna?",
        a: "Simeon was a righteous and devout man in Jerusalem who had been promised he would see the Lord's Christ before he died. Anna was an elderly prophetess who worshiped in the temple night and day. Both recognized the infant Jesus as the redemption Israel had been waiting for.",
      },
    ],
    related: [
      { label: "Why did God become man?", path: "/protestantism/why-did-god-become-man" },
      { label: "Christmas Bible verses and readings in order", path: "/bible-guides/christmas-bible-verses" },
      { label: "Advent Bible reading plan", path: "/devotionals/advent-bible-reading-plan" },
      { label: "Is Jesus God? What the Bible says", path: "/bible-study/is-jesus-god" },
    ],
  },

  "matthew/2": {
    heading: "Matthew 2",
    title: "Matthew 2: The Wise Men and the Star, Full Text (WEB)",
    description:
      "Read Matthew 2 in the World English Bible: the wise men and the star, Herod's plot, the flight to Egypt, and the move to Nazareth, with a summary and notes.",
    updated: "2026-12-05",
    intro:
      "Matthew 2 tells what happened after Jesus was born in Bethlehem. Wise men from the east follow a star to worship the newborn King of the Jews, King Herod tries to destroy him, and Joseph, warned in dreams, takes the family to Egypt and later settles in Nazareth.",
    facts: [
      { label: "Verses", value: "23" },
      { label: "Author", value: "Matthew, the apostle" },
      { label: "Setting", value: "Jerusalem, Bethlehem, Egypt, Nazareth" },
      { label: "Remembered at", value: "Epiphany, January 6" },
    ],
    sections: [
      {
        heading: "Summary of Matthew 2",
        paragraphs: [
          "Wise men from the east arrive in Jerusalem asking where the newborn King of the Jews is, because they have seen his star. King Herod is troubled, gathers the chief priests and scribes, and learns from Micah 5:2 that the Christ is to be born in Bethlehem. He sends the visitors there, asking them to report back so that he too can come and worship (verses 1–8).",
          "The star goes before the wise men to the house where the child is. They rejoice greatly, fall down and worship him, and offer gold, frankincense, and myrrh. Warned in a dream not to return to Herod, they go home another way (verses 9–12).",
          "An angel tells Joseph in a dream to flee to Egypt, and the family leaves by night. Herod, furious at being deceived, orders the killing of every boy in Bethlehem two years old and under. After Herod dies, Joseph is told to return; avoiding Herod's son Archelaus in Judea, he settles the family in Nazareth of Galilee (verses 13–23).",
        ],
      },
      {
        heading: "Who were the wise men?",
        paragraphs: [
          "Matthew calls them magi, a word used for learned men and astrologers from Persia or Babylon. He never says there were three; that number comes from the three gifts. Nor does he call them kings, although later Christians connected their journey with Psalm 72 and Isaiah 60, where kings and nations bring gifts to God's King.",
          "They arrive some time after the birth. Matthew says they came into a house and saw the young child, and Herod's order to kill boys up to two years old suggests the visit may have been months later. The familiar nativity scene with shepherds and magi together blends two different moments.",
        ],
      },
      {
        heading: "Matthew's fulfillment theme",
        paragraphs: [
          "Matthew 2 quotes or echoes four Old Testament passages: Micah 5:2 on Bethlehem, Hosea 11:1 (“Out of Egypt I called my son”), Jeremiah 31:15 on Rachel weeping, and the prophets' word that he would be called a Nazarene. Matthew wants his Jewish readers to see that Jesus relives Israel's story. Like Israel he goes down to Egypt and is called out again, and like Moses he survives a king's slaughter of infants.",
          "The chapter also sets two responses to Jesus side by side. Gentile outsiders travel far to worship him, while the king in Jerusalem, with the Scriptures at hand, tries to kill him. From the start, Matthew shows that Jesus came for the nations and that his kingship would be opposed.",
        ],
      },
    ],
    keyVerses: [
      { ref: "Matthew 2:2", note: "“Where is he who is born King of the Jews? For we saw his star in the east.”" },
      { ref: "Matthew 2:6", note: "Micah's prophecy that a ruler who would shepherd Israel comes from Bethlehem." },
      { ref: "Matthew 2:10–11", note: "The wise men rejoice, worship the child, and offer gold, frankincense, and myrrh." },
      { ref: "Matthew 2:15", note: "“Out of Egypt I called my son,” fulfilled as the family returns from Egypt." },
    ],
    faq: [
      {
        q: "How many wise men were there?",
        a: "Matthew does not give a number. Tradition settled on three because of the three gifts of gold, frankincense, and myrrh, and later legend gave them names, but the Bible only says wise men came from the east.",
      },
      {
        q: "What do the gold, frankincense, and myrrh mean?",
        a: "They were costly gifts fit for a king. Christians since the early church have also read them as signs: gold for Jesus' kingship, frankincense, used in worship, for his divinity, and myrrh, used in burial, for his death.",
      },
      {
        q: "Did the wise men visit Jesus at the manger?",
        a: "Probably not on the night of his birth. Matthew says they found the young child in a house, and Herod's order covering boys up to two years old suggests the visit came weeks or months later.",
      },
    ],
    related: [
      { label: "Christmas Bible verses and readings in order", path: "/bible-guides/christmas-bible-verses" },
      { label: "Bible reading plan 2027", path: "/devotionals/bible-reading-plan-2027" },
    ],
  },

  "isaiah/9": {
    heading: "Isaiah 9",
    title: "Isaiah 9: For Unto Us a Child Is Born, Full Text (WEB)",
    description:
      "Read Isaiah 9 in the World English Bible, with a summary, the meaning of the four names in Isaiah 9:6, and how the chapter points to the birth of Jesus.",
    updated: "2026-12-05",
    intro:
      "Isaiah 9 contains one of the best-known Christmas prophecies: a child is born, a son is given, and he will be called Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace. The chapter then turns to God's judgment on the proud northern kingdom of Israel.",
    facts: [
      { label: "Verses", value: "21" },
      { label: "Author", value: "Isaiah the prophet" },
      { label: "Time", value: "8th century BC, during the Assyrian threat" },
      { label: "Best known for", value: "Isaiah 9:6, read at Christmas" },
    ],
    sections: [
      {
        heading: "Summary of Isaiah 9",
        paragraphs: [
          "Verses 1–7 promise that the gloom over the northern lands of Zebulun and Naphtali, the first regions overrun by Assyria, will give way to glory. The people who walked in darkness see a great light, God breaks the oppressor's rod, and the reason is the birth of a royal child whose government and peace will have no end on David's throne.",
          "Verses 8–21 turn to the northern kingdom of Israel, which boasts that it will rebuild with finer materials after disaster. God sends enemies against it, yet the people do not return to him, so three times in this chapter the refrain sounds (verses 12, 17, and 21, and once more in 10:4): for all this his anger is not turned away, but his hand is stretched out still.",
        ],
      },
      {
        heading: "The four names in Isaiah 9:6",
        paragraphs: [
          "Wonderful Counselor describes a king whose wisdom is beyond human planning. Mighty God is the same title Isaiah uses for Yahweh himself in Isaiah 10:21. Everlasting Father pictures a ruler who cares for his people as a father, without end. Prince of Peace names the one who brings shalom, wholeness and security, to a land torn by war.",
          "No ordinary son of David fits all four names. That is why Christians read Isaiah 9:6 as a prophecy of a King who is both truly human, a child born, and truly divine, a son given. The New Testament makes the link directly: Matthew 4:12–16 quotes Isaiah 9:1–2 when Jesus begins his ministry in Galilee, the very region Isaiah named.",
        ],
      },
      {
        heading: "Light in the darkness",
        paragraphs: [
          "The promise of Isaiah 9 was given in a dark time. Assyria was swallowing the northern tribes, and Judah's own king had refused to trust God (Isaiah 7). Into that fear Isaiah speaks of light, joy like harvest time, and an end to the boots and bloodied garments of war. The hope does not rest on human politics but on the zeal of Yahweh of Armies, who will perform it.",
          "This is why the chapter belongs to Advent and Christmas. It names the darkness honestly and announces that God's answer is a child. Christians see the promise begun at Bethlehem and awaiting its completion when Christ's kingdom of justice and peace fills the earth.",
        ],
      },
    ],
    keyVerses: [
      { ref: "Isaiah 9:2", note: "The people who walked in darkness have seen a great light." },
      { ref: "Isaiah 9:6", note: "A child born, a son given: Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace." },
      { ref: "Isaiah 9:7", note: "His government and peace will have no end, on David's throne, forever." },
      { ref: "Isaiah 9:12", note: "The refrain of judgment: his anger is not turned away, but his hand is stretched out still." },
    ],
    faq: [
      {
        q: "Is Isaiah 9:6 about Jesus?",
        a: "Christians have always read it that way. The child sits on David's throne forever and bears the title Mighty God, which Isaiah uses for God himself. Matthew 4:15–16 applies the surrounding verses to Jesus' ministry in Galilee.",
      },
      {
        q: "Where does “For unto us a child is born” come from?",
        a: "It is the King James wording of Isaiah 9:6, made famous by Handel's Messiah. The World English Bible reads, “For a child is born to us. A son is given to us.”",
      },
      {
        q: "Why does Isaiah 9 mention Zebulun and Naphtali?",
        a: "They were northern tribal lands around the Sea of Galilee, the first to fall to Assyria. Isaiah promises that the region humiliated first will be honored first, and Jesus later based his ministry there, in Capernaum.",
      },
    ],
    related: [
      { label: "Christmas verses in Isaiah and the prophets", path: "/bible-guides/christmas-bible-verses" },
      { label: "Isaiah 53 meaning", path: "/bible-guides/isaiah-53-meaning" },
      { label: "Is Jesus God? What the Bible says", path: "/bible-study/is-jesus-god" },
    ],
  },

  "luke/1": {
    heading: "Luke 1",
    title: "Luke 1 Full Text and Summary: Gabriel, Mary, Magnificat",
    description:
      "Read Luke 1 in the World English Bible with a summary of Gabriel's visits, Mary's Magnificat, the birth of John the Baptist, and Zechariah's song.",
    updated: "2026-12-11",
    intro:
      "Luke 1 is the longest chapter in the Gospels and the opening act of the Christmas story. In 80 verses it announces two miraculous births, John the Baptist to an elderly priest and Jesus to a young virgin, and records two songs of praise that the church has sung ever since.",
    facts: [
      { label: "Verses", value: "80" },
      { label: "Type", value: "Gospel narrative with songs of praise" },
      { label: "Author", value: "Luke, companion of Paul, writing to Theophilus" },
      { label: "Setting", value: "Jerusalem temple, Nazareth, and the hill country of Judea" },
    ],
    sections: [
      {
        heading: "Summary of Luke 1",
        paragraphs: [
          "Luke begins with a short preface (verses 1–4). Many had written about Jesus, so Luke investigated everything carefully from the start and wrote an orderly account for Theophilus, \"that you might know the certainty concerning the things in which you were instructed.\"",
          "Verses 5–25 introduce Zechariah and Elizabeth, a righteous priestly couple, old and childless. While Zechariah burns incense in the temple, the angel Gabriel tells him that Elizabeth will bear a son named John, who will go before the Lord \"in the spirit and power of Elijah.\" Zechariah doubts and is struck silent until the promise comes true.",
          "Six months later Gabriel visits Mary in Nazareth (verses 26–38). She will conceive by the Holy Spirit and bear a son named Jesus, who will be called the Son of the Most High and reign on David's throne forever. Mary asks how, not whether, and then answers in faith: \"Behold, the servant of the Lord; let it be done to me according to your word.\"",
          "Mary visits Elizabeth (verses 39–56), whose unborn child leaps for joy, and Mary responds with the song known as the Magnificat. Then John is born (verses 57–66); when Zechariah writes \"His name is John,\" his tongue is freed. The chapter closes with Zechariah's prophecy, the Benedictus (verses 67–79), and a one-line summary of John's growth in the wilderness (verse 80).",
        ],
      },
      {
        heading: "Two announcements, two responses",
        paragraphs: [
          "Luke sets Zechariah and Mary side by side on purpose. Both are visited by Gabriel, both hear of an impossible birth, and both ask a question. Yet Zechariah, an experienced priest in the holiest place in Israel, asks for proof, while Mary, a young woman in an obscure Galilean town, asks only how God will do it and then yields. Luke's point is that faith is not a matter of religious rank. God's word comes with the assurance of verse 37, \"For nothing spoken by God is impossible,\" and the right response is trust.",
        ],
      },
      {
        heading: "The Magnificat: Mary's song",
        paragraphs: [
          "Mary's song in verses 46–55 is woven from Old Testament language, especially Hannah's prayer in 1 Samuel 2. It praises God as Savior, celebrates his mercy across generations, and announces a great reversal: God \"has put down princes from their thrones, and has exalted the lowly. He has filled the hungry with good things. He has sent the rich away empty.\" Protestants honor Mary as a model believer here. She calls God \"my Savior,\" confessing her own need of grace, and every line points away from herself to what God has done. For more on how Protestants view her, see our article on [whether Protestants believe in Mary](/protestantism/do-protestants-believe-in-mary).",
        ],
      },
      {
        heading: "The virgin birth in Luke 1",
        paragraphs: [
          "Luke states plainly that Mary is a virgin (verses 27 and 34) and that the conception is the work of the Holy Spirit: \"The Holy Spirit will come on you, and the power of the Most High will overshadow you. Therefore also the holy one who is born from you will be called the Son of God\" (verse 35). Matthew 1:18–25 independently teaches the same thing. The historic Protestant confessions, along with the Apostles' Creed, affirm that Jesus was \"conceived by the Holy Spirit, born of the virgin Mary.\"",
        ],
      },
    ],
    keyVerses: [
      { ref: "Luke 1:31–33", note: "Gabriel announces Jesus, whose kingdom will have no end." },
      { ref: "Luke 1:35", note: "The Holy Spirit will overshadow Mary; the child will be called the Son of God." },
      { ref: "Luke 1:37", note: "Nothing spoken by God is impossible." },
      { ref: "Luke 1:38", note: "Mary's response: let it be done to me according to your word." },
      { ref: "Luke 1:46–47", note: "My soul magnifies the Lord; my spirit rejoices in God my Savior." },
      { ref: "Luke 1:78–79", note: "The dawn from on high will shine on those who sit in darkness." },
    ],
    faq: [
      {
        q: "What is the main point of Luke 1?",
        a: "God is keeping his ancient promises. Through two miraculous births he sends John to prepare the way and Jesus to reign on David's throne forever, and Luke shows that the fitting response to God's word is humble faith like Mary's rather than doubt like Zechariah's.",
      },
      {
        q: "What is the Magnificat?",
        a: "The Magnificat is Mary's song of praise in Luke 1:46–55. Its name comes from the first word of the Latin version, \"Magnificat anima mea Dominum,\" \"My soul magnifies the Lord.\" It praises God's mercy and his reversal of the proud and the lowly.",
      },
      {
        q: "Who is Theophilus in Luke 1?",
        a: "Theophilus is the person Luke addresses in Luke 1:3 and Acts 1:1. His name means \"friend of God,\" and the title \"most excellent\" suggests a person of rank, perhaps Luke's patron. He had already been taught about Jesus, and Luke wrote so he could be certain of it.",
      },
      {
        q: "How were Mary and Elizabeth related?",
        a: "Luke 1:36 calls Elizabeth Mary's \"relative\" without specifying the relationship. Older English translations say \"cousin,\" but the Greek word simply means a kinswoman.",
      },
    ],
    related: [
      { label: "Christmas Bible verses in story order", path: "/bible-guides/christmas-bible-verses" },
      { label: "Christmas prayers", path: "/prayers/christmas-prayers" },
      { label: "Advent Bible reading plan", path: "/devotionals/advent-bible-reading-plan" },
    ],
  },
  "john/1": {
    heading: "John 1",
    title: "John 1 Full Text and Summary: The Word Became Flesh",
    description:
      "Read John 1 in the World English Bible with a summary of the prologue, what \"the Word became flesh\" means, John the Baptist, and the first disciples.",
    updated: "2026-12-11",
    intro:
      "John 1 tells the Christmas story without a manger. Instead of shepherds and wise men, it begins before creation: \"In the beginning was the Word.\" In 51 verses it declares that this eternal Word is God, that he became a human being, and that the first disciples recognized him as the Lamb of God and the Messiah.",
    facts: [
      { label: "Verses", value: "51" },
      { label: "Type", value: "Gospel prologue and narrative" },
      { label: "Author", value: "John the apostle, \"the disciple whom Jesus loved\"" },
      { label: "Setting", value: "Before creation, then Bethany beyond the Jordan and Galilee" },
    ],
    sections: [
      {
        heading: "Summary of John 1",
        paragraphs: [
          "The prologue (verses 1–18) introduces Jesus as the Word, the Greek Logos. He existed in the beginning, was with God, and was God. All things were made through him, and in him was the life that is the light of humanity. John the Baptist came as a witness to that light. The world did not recognize the Word and his own people did not receive him, but all who receive him are given the right to become God's children. Then comes the center of the passage: \"The Word became flesh, and lived among us\" (verse 14).",
          "Verses 19–34 record the testimony of John the Baptist. Questioned by priests and Levites from Jerusalem, he denies being the Christ, Elijah, or the Prophet and calls himself \"the voice of one crying in the wilderness.\" The next day he sees Jesus and says, \"Behold, the Lamb of God, who takes away the sin of the world!\" and testifies that he saw the Spirit descend on him.",
          "Verses 35–51 tell how the first disciples came to Jesus. Two of John's disciples follow him, one of them Andrew, who finds his brother Simon and brings him to Jesus, who renames him Cephas, or Peter. Jesus calls Philip, and Philip finds Nathanael, who doubts that anything good can come from Nazareth until Jesus shows he already knows him. Nathanael confesses, \"Rabbi, you are the Son of God! You are King of Israel!\" and Jesus promises he will see greater things.",
        ],
      },
      {
        heading: "What \"the Word\" means",
        paragraphs: [
          "John chose a term that spoke to two audiences. For Jewish readers, God's word was the creative power of Genesis 1, where God spoke and it was so, and the wisdom through which he made the world. For Greek readers, logos meant the reason or principle that holds the universe together. John takes both ideas and gives them a face: the Word is not an idea or a force but a person, who was with God and who was God (verse 1), and who now has a human name.",
        ],
      },
      {
        heading: "The incarnation: why John 1 is read at Christmas",
        paragraphs: [
          "Verse 14 is the theological heart of Christmas. The Word \"became flesh\" without ceasing to be God, and he \"lived among us,\" literally pitched his tent among us, echoing the tabernacle where God's glory dwelt with Israel. That is why many churches read John 1:1–14 on Christmas Day after the narratives of Matthew and Luke. Matthew and Luke tell what happened in Bethlehem; John explains who was born there. Historic Protestant teaching, with the early creeds, confesses Jesus as one person who is fully God and fully man. See [Is Jesus God?](/bible-study/is-jesus-god) and [What is the Trinity?](/protestantism/what-is-the-trinity) for more.",
        ],
      },
      {
        heading: "Grace and truth through Jesus Christ",
        paragraphs: [
          "Verses 16–18 compare the two great moments of revelation. \"The law was given through Moses. Grace and truth were realized through Jesus Christ.\" John does not dismiss the law, which was God's gift, but shows its fulfillment. No one has seen God, yet \"the one and only Son, who is in the bosom of the Father, has declared him.\" If you want to know what God is like, look at Jesus.",
        ],
      },
    ],
    keyVerses: [
      { ref: "John 1:1", note: "In the beginning was the Word, and the Word was with God, and the Word was God." },
      { ref: "John 1:5", note: "The light shines in the darkness, and the darkness hasn't overcome it." },
      { ref: "John 1:12", note: "To all who receive him he gives the right to become God's children." },
      { ref: "John 1:14", note: "The Word became flesh and lived among us, full of grace and truth." },
      { ref: "John 1:29", note: "Behold, the Lamb of God, who takes away the sin of the world." },
      { ref: "John 1:46", note: "Can any good thing come out of Nazareth? Come and see." },
    ],
    faq: [
      {
        q: "Who is the Word in John 1?",
        a: "The Word is Jesus Christ. John 1:14 says the Word became flesh and lived among us, and verse 17 names him: grace and truth came \"through Jesus Christ.\" John calls him the Word because he is God's perfect self-expression, the one through whom God created and through whom he speaks.",
      },
      {
        q: "What does \"the Word became flesh\" mean?",
        a: "It means the eternal Son of God took on a full human nature, body and soul, without ceasing to be God. Christians call this the incarnation, which is what Christmas celebrates.",
      },
      {
        q: "Does John 1:1 say Jesus is God?",
        a: "Yes. \"The Word was with God, and the Word was God\" teaches both that the Word is distinct from the Father and that he shares the Father's divine nature. The rest of John's Gospel confirms it, ending with Thomas confessing Jesus as \"My Lord and my God!\" (John 20:28).",
      },
      {
        q: "Why does John call Jesus the Lamb of God?",
        a: "Lambs were offered as sacrifices in Israel, most famously at Passover, when the blood of the lamb protected God's people from judgment. John the Baptist identifies Jesus as the sacrifice God himself provides to take away the sin of the world (John 1:29).",
      },
    ],
    related: [
      { label: "Why did God become man?", path: "/protestantism/why-did-god-become-man" },
      { label: "Christmas Bible verses", path: "/bible-guides/christmas-bible-verses" },
      { label: "Is Christmas in the Bible?", path: "/protestantism/is-christmas-in-the-bible" },
      { label: "Is Jesus God?", path: "/bible-study/is-jesus-god" },
    ],
  },
  "james/1": {
    heading: "James 1",
    title: "James 1 Full Text and Summary: Trials, Wisdom, Doers",
    description:
      "Read James 1 in the World English Bible with a summary, what it means to count trials as joy, asking for wisdom, and being doers of the word.",
    updated: "2026-12-11",
    intro:
      "James 1 opens one of the most practical letters in the New Testament. In 27 verses it teaches believers to meet trials with joy, ask God for wisdom, resist temptation, listen before speaking, and put what they hear from God's word into practice.",
    facts: [
      { label: "Verses", value: "27" },
      { label: "Type", value: "Letter (practical wisdom)" },
      { label: "Author", value: "James, “a servant of God and of the Lord Jesus Christ”" },
      { label: "Readers", value: "Jewish believers scattered abroad (“the Dispersion”)" },
    ],
    sections: [
      {
        heading: "Summary of James 1",
        paragraphs: [
          "After a one-line greeting, James goes straight to suffering. Believers should count it all joy when they fall into trials, because tested faith produces endurance, and endurance makes them mature and complete (verses 2–4). Anyone who lacks wisdom for the road should ask God, who gives generously, and ask without a divided heart (verses 5–8).",
          "Verses 9–11 set the poor and the rich on level ground: the poor believer is lifted up in Christ, and the rich believer should remember that wealth fades like a wildflower in the sun. Verse 12 promises the crown of life to the one who endures.",
          "Verses 13–18 separate testing from temptation. God tempts no one. Sin grows from a person's own desire, and once full grown it brings death. By contrast, every good gift comes down from the Father of lights, who never changes and who gave believers new birth through the word of truth.",
          "The chapter closes with how to receive that word (verses 19–27): be quick to listen, slow to speak, slow to anger; welcome the word humbly; and do it, rather than glancing at it like a face in a mirror and forgetting. True religion shows itself in a controlled tongue, care for orphans and widows, and a life kept clean from the world.",
        ],
      },
      {
        heading: "Trials and temptations: one Greek word",
        paragraphs: [
          "The word translated “temptations” in verse 2 and “tempted” in verse 13 comes from the same Greek root, which can mean either an outside test or an inward pull toward sin. James uses the overlap on purpose. The same hard circumstance can become a test that strengthens faith or a temptation that drags a person down. What makes the difference is whether the believer turns to God for wisdom or follows their own desire.",
        ],
      },
      {
        heading: "Faith that does what it hears",
        paragraphs: [
          "Verse 22, “be doers of the word, and not only hearers,” sets up the whole letter, including the famous discussion of faith and works in chapter 2. Protestants hold that we are justified by faith alone, as Paul teaches in Romans and Galatians. James does not contradict that. He attacks a claimed faith that never changes anything. Martin Luther once called James “an epistle of straw” beside Paul's letters, but Protestant churches have always kept it in the canon, and most read James as describing the fruit that genuine saving faith always bears.",
        ],
      },
    ],
    keyVerses: [
      { ref: "James 1:2–3", note: "Count it all joy in trials; testing produces endurance." },
      { ref: "James 1:5", note: "Ask God for wisdom; he gives to all liberally and without reproach." },
      { ref: "James 1:17", note: "Every good and perfect gift comes from the Father of lights." },
      { ref: "James 1:19–20", note: "Swift to hear, slow to speak, slow to anger." },
      { ref: "James 1:22", note: "Be doers of the word, and not only hearers." },
      { ref: "James 1:27", note: "Pure religion: caring for orphans and widows, staying unstained by the world." },
    ],
    faq: [
      {
        q: "Who wrote the book of James?",
        a: "The author calls himself James, a servant of God and of the Lord Jesus Christ. Most Christians have identified him as James the brother of Jesus, who led the church in Jerusalem (Acts 15:13; Galatians 1:19), rather than James the apostle, who was martyred early (Acts 12:2).",
      },
      {
        q: "What does James 1:2 mean by “count it all joy”?",
        a: "James is not saying that pain feels good. He is asking believers to judge trials by their outcome: God uses them to produce endurance and maturity. The joy rests on what God is doing through the trial, not on the trial itself.",
      },
      {
        q: "Does God tempt people?",
        a: "No. James 1:13 says God cannot be tempted by evil and tempts no one. God may allow believers to be tested, as he tested Abraham, but the pull toward sin comes from a person's own desires (James 1:14).",
      },
      {
        q: "What is the main message of James 1?",
        a: "Genuine faith holds steady under pressure and shows itself in action. Believers endure trials, depend on God for wisdom, resist their own sinful desires, and live out the word they hear.",
      },
    ],
    related: [
      { label: "Bible verses about strength", path: "/bible-guides/bible-verses-about-strength" },
      { label: "Bible verses about faith", path: "/bible-guides/bible-verses-about-faith" },
      { label: "Core Protestant doctrines", path: "/protestantism/core-protestant-doctrines" },
    ],
  },

  "ephesians/1": {
    heading: "Ephesians 1",
    title: "Ephesians 1 Full Text and Summary: Every Spiritual Blessing",
    description:
      "Read Ephesians 1 in the World English Bible with a summary, the spiritual blessings in Christ, what “chosen” and “predestined” mean, and Paul's prayer.",
    updated: "2026-12-11",
    intro:
      "Ephesians 1 is Paul's great hymn of praise for what God has done in Christ. It lists the blessings believers receive from the Father, the Son, and the Holy Spirit, then turns into a prayer that they would grasp their hope, their inheritance, and the power that raised Jesus from the dead.",
    facts: [
      { label: "Verses", value: "23" },
      { label: "Type", value: "Letter (praise and prayer)" },
      { label: "Author", value: "Paul the apostle" },
      { label: "Written", value: "From prison, around AD 60–62" },
    ],
    sections: [
      {
        heading: "Summary of Ephesians 1",
        paragraphs: [
          "After greeting the saints at Ephesus (verses 1–2), Paul bursts into praise. In the Greek, verses 3–14 form one long sentence. God the Father has blessed believers with every spiritual blessing in Christ: he chose them before the foundation of the world to be holy, and predestined them for adoption as his children (verses 3–6).",
          "In the Son, believers have redemption through his blood and the forgiveness of their trespasses (verses 7–8). God has also revealed the mystery of his will, his plan to sum up all things in heaven and on earth in Christ (verses 9–12).",
          "Those who heard the gospel and believed were sealed with the promised Holy Spirit, who is the pledge, or down payment, of their full inheritance (verses 13–14). Each part of the passage ends with the same refrain: to the praise of his glory.",
          "In verses 15–23 Paul turns to prayer. He asks God to give the believers wisdom and revelation, so that they may know the hope of their calling, the riches of God's inheritance in the saints, and the greatness of the power that raised Christ and seated him above every authority, as head over all things for the church, which is his body.",
        ],
      },
      {
        heading: "Chosen and predestined: how Protestants read verses 4–5",
        paragraphs: [
          "Ephesians 1 is a central text in the Protestant discussion of election. Reformed Christians read verses 4–5 and 11 as teaching that God chose particular people for salvation before creation, purely by grace. Arminian and Wesleyan Christians read the choice as God appointing Christ, and all who are in him by faith, to holiness and adoption, based on God's foreknowledge.",
          "Both sides agree on what Paul stresses most: salvation begins with God rather than with human effort, it rests on grace, and its purpose is praise. Paul wrote this passage as worship, not as a puzzle, and it is meant to give believers assurance and gratitude.",
        ],
      },
      {
        heading: "The whole Trinity at work",
        paragraphs: [
          "The opening blessing has a clear Trinitarian shape. The Father chooses and adopts (verses 3–6), the Son redeems and forgives (verses 7–12), and the Spirit seals and guarantees the inheritance (verses 13–14). Salvation is pictured as the united work of one God in three persons.",
        ],
      },
    ],
    keyVerses: [
      { ref: "Ephesians 1:3", note: "Blessed with every spiritual blessing in the heavenly places in Christ." },
      { ref: "Ephesians 1:4–5", note: "Chosen before the foundation of the world; predestined for adoption." },
      { ref: "Ephesians 1:7", note: "Redemption through his blood, the forgiveness of trespasses." },
      { ref: "Ephesians 1:13–14", note: "Sealed with the promised Holy Spirit, the pledge of our inheritance." },
      { ref: "Ephesians 1:18", note: "Praying for the eyes of the heart to be enlightened." },
    ],
    faq: [
      {
        q: "What are the spiritual blessings in Ephesians 1?",
        a: "Paul names being chosen to be holy, adoption as God's children, redemption and forgiveness through Christ's blood, knowledge of God's plan, an inheritance, and the seal of the Holy Spirit as a guarantee of what is still to come.",
      },
      {
        q: "Does Ephesians 1 teach predestination?",
        a: "Yes, Paul uses the word in verses 5 and 11. Christians disagree on how it works. Reformed Protestants see it as God's unconditional choice of individuals, while Arminian Protestants see it as God's plan for all who are in Christ by faith.",
      },
      {
        q: "What does it mean to be sealed with the Holy Spirit?",
        a: "In the ancient world a seal marked ownership and protected what was inside. Paul says the Spirit marks believers as belonging to God and is the pledge, like a first installment, that God will complete their redemption.",
      },
      {
        q: "Who were the Ephesians?",
        a: "Christians in Ephesus, a major port city in the Roman province of Asia, in what is now western Turkey. Paul spent about three years there (Acts 19; 20:31). Some early manuscripts lack the words “at Ephesus,” so the letter may also have circulated among nearby churches.",
      },
    ],
    related: [
      { label: "Predestination: Protestant views compared", path: "/protestantism/predestination-protestant-views" },
      { label: "Calvinism vs Arminianism", path: "/protestantism/calvinism-vs-arminianism" },
      { label: "Who is the Holy Spirit?", path: "/protestantism/who-is-the-holy-spirit" },
    ],
  },

  "ephesians/4": {
    heading: "Ephesians 4",
    title: "Ephesians 4 Full Text and Summary: Unity and the New Self",
    description:
      "Read Ephesians 4 in the World English Bible with a summary, the seven “ones” of Christian unity, gifts for the church, and putting on the new self.",
    updated: "2026-12-11",
    intro:
      "Ephesians 4 is the hinge of the letter. After three chapters on what God has done in Christ, Paul turns to how believers should live. He calls them to guard their unity, use Christ's gifts to build up the church, and leave the old way of life for a new one shaped by truth, kindness, and forgiveness.",
    facts: [
      { label: "Verses", value: "32" },
      { label: "Type", value: "Letter (instruction for church life)" },
      { label: "Author", value: "Paul, “the prisoner in the Lord”" },
      { label: "Key word", value: "“Walk”, meaning how believers live (verses 1 and 17)" },
    ],
    sections: [
      {
        heading: "Summary of Ephesians 4",
        paragraphs: [
          "Paul begins with a plea: walk worthily of your calling, with humility, gentleness, patience, and love, eager to keep the unity of the Spirit in the bond of peace (verses 1–3). Unity is grounded in seven realities believers already share: one body, one Spirit, one hope, one Lord, one faith, one baptism, one God and Father of all (verses 4–6).",
          "Unity does not mean sameness. The risen Christ gives gifts to each believer (verses 7–10, quoting Psalm 68:18) and gives the church apostles, prophets, evangelists, and shepherds and teachers. Their task is to equip the saints for works of service, so that the whole body grows to maturity, is no longer tossed by every wind of doctrine, and speaks the truth in love (verses 11–16).",
          "In verses 17–24 Paul contrasts two ways of life. Those without God live with darkened understanding and hardened hearts. Believers have learned Christ differently: they are to put off the old self, be renewed in the spirit of their minds, and put on the new self, created to be like God in righteousness and holiness.",
          "Verses 25–32 make this concrete. Stop lying and speak truth. Be angry without sinning, and do not let the sun go down on your anger. Work so you can give. Speak only words that build others up. Do not grieve the Holy Spirit. Put away bitterness and malice, and be kind, tender hearted, and forgiving, just as God in Christ forgave you.",
        ],
      },
      {
        heading: "Gifts given to equip, not to replace",
        paragraphs: [
          "Verses 11–12 are central to the Protestant understanding of ministry. Pastors and teachers are not given to do all the work of the church themselves. They are given “for the perfecting of the saints, to the work of serving.” This passage stands behind the Reformation conviction often summarized as the priesthood of all believers: every Christian has a part in building up Christ's body.",
        ],
      },
      {
        heading: "Can a Christian be angry without sinning?",
        paragraphs: [
          "Verse 26 quotes Psalm 4:4: “Be angry, and don't sin.” Paul assumes that some anger is right, such as anger at injustice, but he puts two guards around it. Deal with it quickly, before the day ends, and do not let it become a foothold for the devil. By verse 31 the unresolved kind of anger, bitterness, wrath, and slander must be put away completely.",
        ],
      },
    ],
    keyVerses: [
      { ref: "Ephesians 4:2–3", note: "Humility, patience, and love; keeping the unity of the Spirit." },
      { ref: "Ephesians 4:4–6", note: "One body, one Spirit, one hope, one Lord, one faith, one baptism, one God." },
      { ref: "Ephesians 4:11–12", note: "Christ's gifts to the church, to equip the saints for service." },
      { ref: "Ephesians 4:15", note: "Speaking truth in love and growing up into Christ." },
      { ref: "Ephesians 4:22–24", note: "Put off the old self, be renewed in mind, put on the new self." },
      { ref: "Ephesians 4:32", note: "Be kind, tender hearted, forgiving, as God in Christ forgave you." },
    ],
    faq: [
      {
        q: "What are the seven ones in Ephesians 4?",
        a: "One body, one Spirit, one hope, one Lord, one faith, one baptism, and one God and Father of all (Ephesians 4:4–6). Paul lists them to show that Christian unity already exists in God and must be guarded, not created.",
      },
      {
        q: "What are the five gifts in Ephesians 4:11?",
        a: "Apostles, prophets, evangelists, and shepherds (pastors) and teachers. Some count four because shepherds and teachers may describe one role. Paul's point is their purpose: to equip every believer for service and build up the church.",
      },
      {
        q: "What does “don't let the sun go down on your wrath” mean?",
        a: "Do not let anger linger. Paul urges believers to resolve anger quickly, so it does not turn into bitterness or give the devil an opportunity to divide them (Ephesians 4:26–27).",
      },
      {
        q: "What is the new self in Ephesians 4?",
        a: "The new way of life believers receive in Christ, “created in righteousness and holiness of truth” (verse 24). Paul describes it like changing clothes: taking off old habits such as lying and bitterness and putting on truth, generosity, and kindness.",
      },
    ],
    related: [
      { label: "Bible verses about forgiveness", path: "/christian-living/bible-verses-about-forgiveness" },
      { label: "The armor of God in Ephesians 6", path: "/bible-study/armor-of-god-ephesians-6" },
      { label: "Fruit of the Spirit Bible study", path: "/bible-study/fruit-of-the-spirit-study" },
    ],
  },

  "romans/12": {
    heading: "Romans 12",
    title: "Romans 12 Full Text and Summary: A Living Sacrifice",
    description:
      "Read Romans 12 in the World English Bible with a summary, what a living sacrifice means, spiritual gifts in the body, and how to overcome evil with good.",
    updated: "2026-12-11",
    intro:
      "Romans 12 is where Paul turns from the gospel to the life it produces. After eleven chapters on God's mercy, he urges believers to offer their whole lives to God, to serve one another with their different gifts, and to love sincerely, even toward their enemies.",
    facts: [
      { label: "Verses", value: "21" },
      { label: "Type", value: "Letter (Christian living)" },
      { label: "Author", value: "Paul the apostle" },
      { label: "Written", value: "From Corinth, around AD 57" },
    ],
    sections: [
      {
        heading: "Summary of Romans 12",
        paragraphs: [
          "The chapter opens with “therefore,” linking everything that follows to God's mercies described in chapters 1–11. In light of those mercies, believers should present their bodies as a living sacrifice, holy and acceptable to God. Instead of being conformed to this world, they are to be transformed by the renewing of their minds (verses 1–2).",
          "Verses 3–8 describe the church as one body with many members. No one should think too highly of themselves. Each believer has received gifts by grace, such as prophecy, serving, teaching, encouraging, giving, leading, and showing mercy, and should use them wholeheartedly for the good of the others.",
          "Verses 9–16 give a rapid series of commands about love: sincere, devoted, honoring others above self, rejoicing in hope, patient in trouble, faithful in prayer, generous, and hospitable. Believers are to rejoice with those who rejoice and weep with those who weep.",
          "Verses 17–21 deal with people who do wrong. Do not repay evil for evil, live at peace with everyone as far as it depends on you, and leave vengeance to God. Instead, meet an enemy's needs. The chapter ends: “Don't be overcome by evil, but overcome evil with good.”",
        ],
      },
      {
        heading: "What is a living sacrifice?",
        paragraphs: [
          "In the Old Testament, sacrifices were killed and offered on an altar. Paul uses that picture in a new way. Because Christ has made the final sacrifice for sin, believers do not offer animals to be forgiven. They offer themselves, their bodies and daily lives, as a response of thanks. Paul calls this their “spiritual service,” which can also be translated “reasonable” or “rational worship”: the fitting response to God's mercy is an entire life given back to him.",
        ],
      },
      {
        heading: "Heaping coals of fire",
        paragraphs: [
          "Verse 20 quotes Proverbs 25:21–22. “Heap coals of fire on his head” sounds like revenge, but in context it is the opposite. Most interpreters understand it as kindness that produces a burning sense of shame and may lead the enemy to repentance. Paul's own conclusion in verse 21 makes the aim clear: evil is defeated by good, not by more evil.",
        ],
      },
    ],
    keyVerses: [
      { ref: "Romans 12:1", note: "Present your bodies a living sacrifice, holy and acceptable to God." },
      { ref: "Romans 12:2", note: "Be transformed by the renewing of your mind." },
      { ref: "Romans 12:5", note: "Many members, one body in Christ." },
      { ref: "Romans 12:12", note: "Rejoicing in hope, enduring in troubles, steadfast in prayer." },
      { ref: "Romans 12:15", note: "Rejoice with those who rejoice; weep with those who weep." },
      { ref: "Romans 12:21", note: "Overcome evil with good." },
    ],
    faq: [
      {
        q: "What is the main message of Romans 12?",
        a: "Because God has shown such mercy in Christ, believers should give their whole lives to him. That means a renewed mind, humble service in the church, sincere love, and answering evil with good.",
      },
      {
        q: "What are the spiritual gifts in Romans 12?",
        a: "Paul lists prophecy, serving, teaching, exhorting or encouraging, giving, leading, and showing mercy (Romans 12:6–8). The list is a sample rather than complete; 1 Corinthians 12 and Ephesians 4 name others.",
      },
      {
        q: "What does Romans 12:2 mean?",
        a: "Believers should not let the patterns of this age shape their thinking. As God renews their minds, through his word and Spirit, they become able to recognize and approve God's good, pleasing, and perfect will.",
      },
      {
        q: "Does Romans 12:19 mean Christians should never seek justice?",
        a: "Paul forbids personal revenge, not justice. In the next chapter he says governing authorities are God's servants to punish wrongdoing (Romans 13:4). Individuals leave vengeance to God and to rightful authority, and answer personal wrongs with good.",
      },
    ],
    related: [
      { label: "Romans 12:2 meaning", path: "/bible-guides/romans-12-2-meaning" },
      { label: "Romans 8:28 meaning", path: "/bible-guides/romans-8-28-meaning" },
      { label: "The Romans Road to salvation", path: "/protestantism/romans-road-to-salvation" },
    ],
  },

  "psalms/35": {
    heading: "Psalm 35",
    title: "Psalm 35 Full Text and Summary: A Prayer Against Enemies",
    description:
      "Read Psalm 35 in the World English Bible with a summary, its three cycles of prayer and praise, how to read its prayers against enemies, and key verses.",
    updated: "2026-12-11",
    intro:
      "Psalm 35 is David's urgent prayer for God to defend him against people who attack him without cause. He asks God to fight for him, describes the betrayal of people he once cared for, and promises to praise God publicly when he is vindicated.",
    facts: [
      { label: "Verses", value: "28" },
      { label: "Type", value: "Lament with prayers against enemies" },
      { label: "Author", value: "David (heading: “By David”)" },
      { label: "Book of Psalms", value: "Book One (Psalms 1–41)" },
    ],
    sections: [
      {
        heading: "Summary of Psalm 35",
        paragraphs: [
          "The psalm moves through three cycles, and each ends with a promise of praise. In verses 1–10 David pictures God as a warrior. Take up shield and spear, he prays, and tell my soul, “I am your salvation.” He asks that those who set traps for him without cause would fall into them, and ends: “Yahweh, who is like you?”",
          "In verses 11–18 the attack becomes personal. False witnesses accuse him. Worse, they are people he once prayed and fasted for when they were sick, mourning as if for a friend or brother. Now they mock him in his trouble. David cries, “Lord, how long will you look on?” and promises to give thanks in the great assembly.",
          "In verses 19–28 he asks God not to stay silent but to wake up and judge him by God's own righteousness, so his enemies cannot gloat. The psalm ends with everyone who supports his righteous cause shouting for joy, and with David's own tongue speaking of God's righteousness all day long.",
        ],
      },
      {
        heading: "How should Christians pray a psalm against enemies?",
        paragraphs: [
          "Psalm 35 is one of the psalms with prayers against enemies, sometimes called imprecatory psalms. Christians sometimes find these hard to reconcile with Jesus' command to love and pray for our enemies (Matthew 5:44). Notice, though, what David does not do. He takes no revenge himself. He hands the injustice to God, the only righteous judge, and asks God to act. That is close to what Paul teaches in Romans 12:19.",
          "Christians today usually pray Psalm 35 in two ways. They use it to bring real injustice honestly to God instead of acting on it themselves. They also pray it against spiritual enemies, sin, falsehood, and the devil, while praying for the repentance of the human beings who wrong them.",
        ],
      },
      {
        heading: "Psalm 35 in the New Testament",
        paragraphs: [
          "In John 15:25 Jesus says his enemies fulfilled the word written in their law, “They hated me without a cause.” That phrase appears in Psalm 35:19 and Psalm 69:4. Jesus saw his own rejection in David's experience of being repaid evil for good, so Christians read Psalm 35 as pointing forward to Christ, the righteous sufferer whom God vindicated.",
        ],
      },
    ],
    keyVerses: [
      { ref: "Psalm 35:1", note: "“Contend, Yahweh, with those who contend with me.”" },
      { ref: "Psalm 35:3", note: "“Tell my soul, ‘I am your salvation.’”" },
      { ref: "Psalm 35:10", note: "“Yahweh, who is like you, who delivers the poor?”" },
      { ref: "Psalm 35:19", note: "Those who hate me without a cause; cited by Jesus in John 15:25." },
      { ref: "Psalm 35:27", note: "“May Yahweh be magnified, who has pleasure in the prosperity of his servant!”" },
    ],
    faq: [
      {
        q: "What is Psalm 35 used for?",
        a: "Believers pray Psalm 35 when they are falsely accused, betrayed, or attacked without cause. It gives words for asking God to defend them and to judge rightly, instead of taking revenge themselves.",
      },
      {
        q: "Is it right for Christians to pray Psalm 35?",
        a: "Yes, with the whole Bible in view. David leaves vengeance to God rather than taking it himself, as Romans 12:19 also teaches. Christians can pray against injustice and spiritual evil while also praying for their persecutors, as Jesus commanded.",
      },
      {
        q: "Who were David's enemies in Psalm 35?",
        a: "The psalm does not name them. It describes false witnesses and former friends who repaid his kindness with mockery. Some link it to the time when Saul's court turned against David, but the psalm itself gives no historical setting.",
      },
      {
        q: "Where is Psalm 35 quoted in the New Testament?",
        a: "Jesus refers to its words “hated me without a cause” (Psalm 35:19, also Psalm 69:4) in John 15:25, applying them to the hatred he faced from his opponents.",
      },
    ],
    related: [
      { label: "Psalm 91 meaning, verse by verse", path: "/bible-guides/psalm-91-meaning" },
      { label: "Bible verses about fear", path: "/bible-guides/bible-verses-about-fear" },
      { label: "Bible verses about forgiveness", path: "/christian-living/bible-verses-about-forgiveness" },
    ],
  },
};

export function getBibleChapterGuide(bookSlug: string, chapter: number): BibleChapterGuide | undefined {
  return BIBLE_CHAPTER_GUIDES[`${bookSlug}/${chapter}`];
}
