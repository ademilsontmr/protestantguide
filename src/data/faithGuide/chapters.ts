import type { GuidePart } from "./types";

/**
 * Body of the PDF guide. Loaded only when the guide is generated.
 * Scripture is the World English Bible, checked word for word by scripts/audit-guide-scripture.ts.
 * Confessions: Westminster Shorter Catechism (1647), Heidelberg Catechism (1563, RCUS traditional English),
 * Augsburg Confession and Luther’s Small Catechism (Concordia Triglotta, 1921).
 */
export const GUIDE_PARTS: GuidePart[] = [
  {
    label: "Part one",
    title: "You are loved",
    intro: "Before anything you should do, here is what God has done.",
    verse: { ref: "1 John 4:19", at: "1-john/4:19", text: "We love him, because he first loved us." },
    chapters: [
      {
        title: "Loved before you did anything",
        lead: "God’s love for sinners begins in God, not in us.",
        blocks: [
          {
            type: "p",
            text: "Most love we know has a reason. We are loved because we are family, or useful, or good company. So it is natural to assume that God’s love works the same way, and that it rises and falls with our week.",
          },
          {
            type: "p",
            text: "The Bible tells a different story. God’s love comes first. It came before your prayers, before your best Sunday and before your worst night. Paul even gives it a date: Christ died for us while we were still sinners. God did not wait to see how we would turn out.",
          },
          {
            type: "verse",
            verse: {
              ref: "1 John 4:10",
              at: "1-john/4:10",
              text: "In this is love, not that we loved God, but that he loved us, and sent his Son as the atoning sacrifice for our sins.",
            },
          },
          {
            type: "p",
            text: "Notice where John points. He does not say, look inside yourself and see whether you feel loved. He says, look at the Son who was sent. Feelings come and go. The cross happened, and nothing can make it not have happened.",
          },
          {
            type: "p",
            text: "This is why Christians can be honest. If God’s love depended on our record, we would have to hide our record. Because it rests on Christ, we can bring the whole truth into the light and stay.",
          },
          {
            type: "today",
            text: "Read Romans 5:6-11 and count the words Paul uses for us before God saved us. Then count what God did anyway.",
          },
        ],
      },
      {
        title: "Known by name",
        lead: "The God who made the stars also knows when you sit down and when you get up.",
        blocks: [
          {
            type: "p",
            text: "Being loved by someone who barely knows you is pleasant, but it does not reach very deep. We quietly think: if they knew, they would leave. Psalm 139 speaks to that fear. It is written by someone who has discovered that God already knows.",
          },
          {
            type: "verse",
            verse: {
              ref: "Psalm 139:13-14",
              at: "psalms/139:13-14",
              text: "For you formed my inmost being. You knit me together in my mother’s womb. I will give thanks to you, for I am fearfully and wonderfully made. Your works are wonderful. My soul knows that very well.",
            },
          },
          {
            type: "p",
            text: "God knows your habits, your half-finished sentences and the thing you have told nobody. He knows what was done to you and what you have done. And the psalm does not end with the writer running away. It ends with him asking God to search him further, because being known by this God has become safe.",
          },
          {
            type: "p",
            text: "Your worth was not given to you by your work, your family or your mirror, and none of them can take it back. You were made by God, in his image. If you belong to Christ you were also bought by him, at a price no one would pay for something worthless.",
          },
          {
            type: "today",
            text: "Read Psalm 139 aloud and put your own name where the psalm says me. Stop at the line that is hardest to believe, and tell God why.",
          },
        ],
      },
      {
        title: "Welcomed home",
        lead: "Jesus told a story so that we would know how God receives people who come back.",
        blocks: [
          {
            type: "p",
            text: "In Luke 15 a son takes his inheritance early, as if his father were already dead. He leaves, wastes everything and ends up hungry beside pigs. On the way home he rehearses a speech. He will ask to be hired, because he is sure he can no longer be a son.",
          },
          {
            type: "verse",
            verse: {
              ref: "Luke 15:20",
              at: "luke/15:20",
              text: "But while he was still far off, his father saw him, and was moved with compassion, and ran, and fell on his neck, and kissed him.",
            },
          },
          {
            type: "p",
            text: "The father does not let him finish the speech. The robe, the ring and the feast arrive before the son has proved anything. He had hoped for a job, and he was given his place at the table.",
          },
          {
            type: "p",
            text: "There is another son in the story. He never left, and he is angry, because he has treated his father’s house as a place to earn wages. The father goes outside for him too. Some of us are far away in a distant country, and some of us are far away in the back yard. The same Father comes out to both.",
          },
          {
            type: "verse",
            verse: {
              ref: "Matthew 11:28",
              at: "matthew/11:28",
              text: "Come to me, all you who labor and are heavily burdened, and I will give you rest.",
            },
          },
          {
            type: "today",
            text: "Which son are you more like this month? Read Luke 15:11-32 and tell the Father the answer.",
          },
        ],
      },
    ],
  },
  {
    label: "Part two",
    title: "What Protestants believe",
    intro: "The great truths of the Christian faith, taught from Scripture, as the churches of the Reformation have confessed them.",
    verse: {
      ref: "2 Timothy 3:16",
      at: "2-timothy/3:16",
      text: "Every Scripture is God-breathed and profitable for teaching, for reproof, for correction, and for instruction in righteousness…",
    },
    chapters: [
      {
        title: "One God: Father, Son and Holy Spirit",
        lead: "There is one God, who is eternally three persons.",
        blocks: [
          {
            type: "p",
            text: "Christians did not arrive at the Trinity by speculation. They arrived there by listening. The Bible insists that there is only one God. It also calls the Father God, calls the Son God and calls the Holy Spirit God, and it shows the three speaking to one another and loving one another.",
          },
          {
            type: "verse",
            verse: {
              ref: "2 Corinthians 13:14",
              at: "2-corinthians/13:14",
              text: "The grace of the Lord Jesus Christ, God’s love, and the fellowship of the Holy Spirit be with you all.",
            },
          },
          {
            type: "p",
            text: "So we say: one God, three persons, equal in glory. Not three gods, and not one person wearing three masks. Every picture we draw of it falls short, and that is fitting, because God is greater than his creatures can picture.",
          },
          {
            type: "p",
            text: "This is not a puzzle for experts. It means that God was never lonely, and that love is older than the world. It also shapes the whole of salvation: the Father sent the Son, the Son gave himself, and the Spirit brings that gift home to us.",
          },
          {
            type: "confession",
            text: "God is a Spirit, infinite, eternal, and unchangeable, in his being, wisdom, power, holiness, justice, goodness, and truth.",
            source: "Westminster Shorter Catechism, Answer 4",
          },
          { type: "today", text: "Go deeper with Deuteronomy 6:4, Matthew 3:16-17, John 1:1-18 and Acts 5:3-4." },
        ],
      },
      {
        title: "Made in God’s image, and fallen",
        lead: "We are more precious than we dare believe, and more broken than we like to admit.",
        blocks: [
          {
            type: "verse",
            verse: {
              ref: "Genesis 1:27",
              at: "genesis/1:27",
              text: "God created man in his own image. In God’s image he created him; male and female he created them.",
            },
          },
          {
            type: "p",
            text: "The Bible’s first word about people is dignity. Every person you meet, of any age, nation or ability, bears the image of God. We were made to know him, to love one another and to care for his world.",
          },
          {
            type: "p",
            text: "The second word is tragedy. In Genesis 3 our first parents distrusted God and reached for his place, and every one of us has followed. Sin is more than bad behavior. It is a heart turned away from its Maker, and it touches everything: our worship, our relationships, our bodies and the ground under our feet.",
          },
          {
            type: "verse",
            verse: {
              ref: "Romans 3:23",
              at: "romans/3:23",
              text: "for all have sinned, and fall short of the glory of God…",
            },
          },
          {
            type: "p",
            text: "This sounds like bad news, and it is. But it is also a relief to hear the truth. You are not the only one. And you do not need better advice so much as you need a Savior. Even in Genesis 3, while the first sinners are still hiding, God comes looking for them and promises that one day an offspring of the woman will crush the serpent.",
          },
          {
            type: "today",
            text: "Hold both truths today. Treat one difficult person as an image-bearer, and be honest with God about one sin of your own.",
          },
        ],
      },
      {
        title: "Jesus Christ, God with us",
        lead: "Jesus is truly God and truly human, one person, for us and for our salvation.",
        blocks: [
          {
            type: "verse",
            verse: {
              ref: "John 1:14",
              at: "john/1:14",
              text: "The Word became flesh, and lived among us. We saw his glory, such glory as of the one and only Son of the Father, full of grace and truth.",
            },
          },
          {
            type: "p",
            text: "Christianity stands or falls with a person. The eternal Son of God, through whom all things were made, was born of the virgin Mary. He grew tired and hungry. He wept at a friend’s grave. He forgave sins, calmed a storm with a sentence and received worship that belongs only to God.",
          },
          {
            type: "p",
            text: "He had to be human, to stand in our place and obey where we failed. He had to be God, because only God can save. He was tempted in every way we are and never sinned, so he can be both our substitute and our sympathetic friend.",
          },
          {
            type: "verse",
            verse: {
              ref: "Hebrews 4:15",
              at: "hebrews/4:15",
              text: "For we don’t have a high priest who can’t be touched with the feeling of our infirmities, but one who has been in all points tempted like we are, yet without sin.",
            },
          },
          {
            type: "confession",
            text: "I believe that Jesus Christ, true God, begotten of the Father from eternity, and also true man, born of the Virgin Mary, is my Lord, who has redeemed me, a lost and condemned creature…",
            source: "Martin Luther, Small Catechism, Second Article",
          },
          { type: "today", text: "If you want to know what God is like, watch Jesus. Read Mark 1 in one sitting and write down what you see him do." },
        ],
      },
      {
        title: "The cross and the empty tomb",
        lead: "Christ died for our sins and was raised on the third day.",
        blocks: [
          {
            type: "p",
            text: "Paul calls this the message of first importance. On the cross Jesus did not die as a victim of bad luck. He gave himself. God is just, so sin cannot be waved away. God is love, so he bore its cost himself in his Son.",
          },
          {
            type: "verse",
            verse: {
              ref: "Isaiah 53:5",
              at: "isaiah/53:5",
              text: "But he was pierced for our transgressions. He was crushed for our iniquities. The punishment that brought our peace was on him; and by his wounds we are healed.",
            },
          },
          {
            type: "p",
            text: "The New Testament uses many pictures for what happened there. It is a sacrifice that takes away guilt, a ransom that frees captives, a victory that disarms evil and a reconciliation that ends the war between us and God. At the center stands one exchange: he took what was ours, and gives us what is his.",
          },
          {
            type: "verse",
            verse: {
              ref: "2 Corinthians 5:21",
              at: "2-corinthians/5:21",
              text: "For him who knew no sin he made to be sin on our behalf; so that in him we might become the righteousness of God.",
            },
          },
          {
            type: "p",
            text: "On the third day the tomb was empty. The resurrection is not a symbol of spring. Jesus rose bodily, ate with his friends and showed them his wounds. It is God’s declaration that the debt is paid and that death has lost its claim on everyone who belongs to him.",
          },
          { type: "today", text: "Go deeper with Mark 15 and 16, 1 Corinthians 15 and 1 Peter 2:21-25." },
        ],
      },
      {
        title: "The gospel on one page",
        lead: "If you remember only one page of this guide, let it be this one.",
        blocks: [
          {
            type: "pairs",
            items: [
              { term: "God made you.", text: "He is holy and good, and you were created to know him and enjoy him. (Genesis 1:27)" },
              { term: "Sin separates us.", text: "All of us have turned from God, and we cannot repair it ourselves. (Romans 3:23)" },
              { term: "Christ came for you.", text: "He lived the life we have not lived, died for our sins and rose again. (1 Corinthians 15:3-4)" },
              { term: "Salvation is a gift.", text: "It is received by trusting Jesus, not earned by being good. (Ephesians 2:8-9)" },
              { term: "New life begins.", text: "God forgives you, adopts you and gives you his Spirit. (Romans 8:15-16)" },
            ],
          },
          {
            type: "verse",
            verse: {
              ref: "John 3:16",
              at: "john/3:16",
              text: "For God so loved the world, that he gave his one and only Son, that whoever believes in him should not perish, but have eternal life.",
            },
          },
          { type: "h", text: "How do I receive this?" },
          {
            type: "p",
            text: "Turn and trust. To repent is to turn from sin and from self-reliance toward God. To believe is to rest your whole weight on Jesus. No special words are needed, but if it helps, you can pray like this:",
          },
          {
            type: "prayer",
            text: "Lord Jesus, I need you. I have sinned, and I cannot make myself right with God. I believe that you died for sinners and rose again. Forgive me, receive me and teach me to follow you. I trust you, not myself. Amen.",
          },
          {
            type: "p",
            text: "If you prayed this for the first time, tell a Christian you trust and look for a church this week. The prayer does not save you. Jesus does, and he does not turn away those who come to him.",
          },
        ],
      },
      {
        title: "Scripture alone",
        lead: "Sola Scriptura: the Bible is the final authority for what we believe and how we live.",
        blocks: [
          {
            type: "p",
            text: "In the 1500s the Reformers asked an urgent question: when the church and the Bible disagree, who corrects whom? Their answer was that Scripture stands over every pastor, council and tradition, because it is the word of God written.",
          },
          {
            type: "verse",
            verse: {
              ref: "2 Timothy 3:16-17",
              at: "2-timothy/3:16-17",
              text: "Every Scripture is God-breathed and profitable for teaching, for reproof, for correction, and for instruction in righteousness, that each person who belongs to God may be complete, thoroughly equipped for every good work.",
            },
          },
          {
            type: "p",
            text: "Scripture alone does not mean that we need no teachers, no history and no church. The Reformers quoted the early Christian writers constantly. It means that all of these are servants. They help us hear the Bible, and the Bible judges them.",
          },
          {
            type: "p",
            text: "Protestants receive 66 books as Scripture, 39 in the Old Testament and 27 in the New. We also believe that its central message is clear. You do not need a degree to learn from it how to be saved. Hard passages exist, and we read them in the light of the plain ones.",
          },
          {
            type: "verse",
            verse: {
              ref: "Isaiah 40:8",
              at: "isaiah/40:8",
              text: "The grass withers, the flower fades; but the word of our God stands forever.",
            },
          },
          {
            type: "today",
            text: "Follow the Christians of Berea in Acts 17:11. After the next sermon you hear, open the passage and read it again for yourself.",
          },
        ],
      },
      {
        title: "Grace alone",
        lead: "Sola Gratia: from first to last, salvation is God’s gift.",
        blocks: [
          {
            type: "p",
            text: "Grace is kindness shown to people who have not earned it. It is not God helping those who help themselves. Paul says that we were dead in our sins, and the dead do not assist in their own rescue. Then come two of the happiest words in the Bible: but God.",
          },
          {
            type: "verse",
            verse: {
              ref: "Ephesians 2:4-5",
              at: "ephesians/2:4-5",
              text: "But God, being rich in mercy, for his great love with which he loved us, even when we were dead through our trespasses, made us alive together with Christ—by grace you have been saved…",
            },
          },
          {
            type: "p",
            text: "This is hard to accept, because we would rather pay. Some of us feel too bad for grace. Others, if we are honest, feel a little too good for it. Grace meets both. It tells the ashamed that nothing they have done is too much for Christ, and it tells the proud that nothing they have done is enough without him.",
          },
          {
            type: "verse",
            verse: {
              ref: "Titus 3:5",
              at: "titus/3:5",
              text: "not by works of righteousness which we did ourselves, but according to his mercy, he saved us through the washing of regeneration and renewing by the Holy Spirit…",
            },
          },
          {
            type: "p",
            text: "Grace also trains us. The same letter says that it teaches us to say no to what destroys us (Titus 2:11-12). We do not leave grace behind and move on to effort. We grow by returning to it.",
          },
          {
            type: "today",
            text: "Notice today when you try to earn love from God or from people. Each time, say quietly: it is a gift.",
          },
        ],
      },
      {
        title: "Faith alone",
        lead: "Sola Fide: God counts us righteous through faith in Christ, not because of our works.",
        blocks: [
          {
            type: "p",
            text: "How can a guilty person stand before a holy God? This question tormented Martin Luther until he read Romans with new eyes. The righteousness he had been trying to build was one that God gives. The word for this is justification. It is a courtroom word: the Judge declares the sinner righteous, for the sake of Christ.",
          },
          {
            type: "verse",
            verse: {
              ref: "Romans 4:5",
              at: "romans/4:5",
              text: "But to him who doesn’t work, but believes in him who justifies the ungodly, his faith is accounted for righteousness.",
            },
          },
          {
            type: "confession",
            text: "Justification is an act of God’s free grace, wherein he pardoneth all our sins, and accepteth us as righteous in his sight, only for the righteousness of Christ imputed to us, and received by faith alone.",
            source: "Westminster Shorter Catechism, Answer 33",
          },
          {
            type: "p",
            text: "Faith is not a good work that impresses God. It is the empty hand that takes the gift. A weak hand can hold a great treasure, and what saves us is not the strength of our faith but the Savior it holds.",
          },
          {
            type: "p",
            text: "Does this make obedience unimportant? James answers that faith without works is dead. Living faith always begins to love. Good works are the fruit of being accepted, never the price of it.",
          },
          {
            type: "today",
            text: "Finish this sentence honestly: God accepts me because… If your answer is about you, read Romans 5:1-2 and write it again.",
          },
        ],
      },
      {
        title: "Christ alone",
        lead: "Solus Christus: Jesus is the only Savior and the only mediator between God and us.",
        blocks: [
          {
            type: "verse",
            verse: {
              ref: "1 Timothy 2:5",
              at: "1-timothy/2:5",
              text: "For there is one God, and one mediator between God and men, the man Christ Jesus…",
            },
          },
          {
            type: "p",
            text: "You do not need to find someone important to speak to God for you. The Son of God already does. He is our prophet, who shows us God. He is our priest, who offered himself once for all and still prays for us. He is our king, who rules and protects us.",
          },
          {
            type: "verse",
            verse: {
              ref: "Hebrews 7:25",
              at: "hebrews/7:25",
              text: "Therefore he is also able to save to the uttermost those who draw near to God through him, seeing that he lives forever to make intercession for them.",
            },
          },
          {
            type: "p",
            text: "From this comes a truth that the Reformers treasured, the priesthood of all believers. Every Christian may come directly to God through Christ. Every Christian also has a calling to serve others, whether at a pulpit, a sink, a desk or a hospital bed. Pastors are a gift to the church, but they are not a higher class of Christian.",
          },
          {
            type: "p",
            text: "Christ alone is also a comfort against comparison. You are not saved by being a better Christian than someone else. All of us stand on the same ground, and that ground is Jesus.",
          },
          {
            type: "today",
            text: "Think of him praying for you today, by name, on your worst day as well as your best. Go deeper with Hebrews 4:14-16 and 10:19-25.",
          },
        ],
      },
      {
        title: "To the glory of God alone",
        lead: "Soli Deo Gloria: God is the goal of all things, and knowing him is our joy.",
        blocks: [
          {
            type: "confession",
            text: "Man’s chief end is to glorify God, and to enjoy him forever.",
            source: "Westminster Shorter Catechism, Answer 1",
          },
          {
            type: "p",
            text: "If salvation is by grace alone, through faith alone, in Christ alone, then there is nothing left for us to boast about, and we are free. We no longer have to be impressive. Life becomes thanks.",
          },
          {
            type: "verse",
            verse: {
              ref: "1 Corinthians 10:31",
              at: "1-corinthians/10:31",
              text: "Whether therefore you eat, or drink, or whatever you do, do all to the glory of God.",
            },
          },
          {
            type: "p",
            text: "Paul’s examples are breakfast and dinner. The Reformers took that seriously. They taught that a parent, a farmer or a shoemaker could serve God as truly as a monk. The composer Johann Sebastian Bach, a Lutheran, often wrote the letters S.D.G. at the end of his music: Soli Deo Gloria.",
          },
          {
            type: "p",
            text: "Notice that the catechism joins two words we tend to separate: glorify and enjoy. God is not honored by grim faces. He is honored when we find in him what we have been looking for everywhere else.",
          },
          {
            type: "today",
            text: "Choose the most ordinary task on your list. Before you begin, say: Lord, this is for you. Then do it well.",
          },
        ],
      },
      {
        title: "The Holy Spirit and new birth",
        lead: "God does not only change our record. He gives us a new heart.",
        blocks: [
          {
            type: "verse",
            verse: {
              ref: "Ezekiel 36:26",
              at: "ezekiel/36:26",
              text: "I will also give you a new heart, and I will put a new spirit within you. I will take away the stony heart out of your flesh, and I will give you a heart of flesh.",
            },
          },
          {
            type: "p",
            text: "Jesus told a respected religious teacher that he had to be born anew. Nicodemus had knowledge, morals and position. He still needed what only God could give. No one gives birth to himself.",
          },
          {
            type: "p",
            text: "The Holy Spirit is not a force but a person, fully God. He opens our eyes to see Jesus, unites us to him, lives in us, assures us that we are God’s children, gives gifts for serving others and helps us pray when we have no words.",
          },
          {
            type: "confession",
            text: "I believe that I cannot by my own reason or strength believe in Jesus Christ, my Lord, or come to Him; but the Holy Ghost has called me by the Gospel, enlightened me with His gifts, sanctified and kept me in the true faith…",
            source: "Martin Luther, Small Catechism, Third Article",
          },
          {
            type: "p",
            text: "So if you find in yourself any true desire for Christ, even a small one, do not despise it. Desire like that is the Spirit’s work.",
          },
          { type: "today", text: "Ask simply: Holy Spirit, make Jesus clear to me. Go deeper with John 3:1-16, John 14:15-27 and Romans 8:1-17." },
        ],
      },
      {
        title: "Growing in holiness",
        lead: "Sanctification is God’s patient work of making us like his Son.",
        blocks: [
          {
            type: "confession",
            text: "Sanctification is the work of God’s free grace, whereby we are renewed in the whole man after the image of God, and are enabled more and more to die unto sin, and live unto righteousness.",
            source: "Westminster Shorter Catechism, Answer 35",
          },
          {
            type: "p",
            text: "Justification happens once. Sanctification takes a lifetime. In the first God declares us righteous. In the second he makes us, slowly, what he has called us. If you confuse the two, every bad day will feel like losing your salvation.",
          },
          {
            type: "p",
            text: "The words more and more are a kindness. Growth is real, and growth is gradual. God works in us and we work too: we read, pray, confess, resist, forgive and begin again. The fruit is his.",
          },
          {
            type: "verse",
            verse: {
              ref: "Galatians 5:22-23",
              at: "galatians/5:22-23",
              text: "But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faith, gentleness, and self-control. Against such things there is no law.",
            },
          },
          {
            type: "p",
            text: "Paul calls it fruit, not achievement. You cannot pull an apple out of a branch. You can keep the branch joined to the tree, and Jesus says in John 15 that this is our part: remain in me.",
          },
          {
            type: "today",
            text: "Choose one word from the list of fruit. Ask someone close to you where they have seen it in you, and where they would love to see more.",
          },
        ],
      },
      {
        title: "Held by God",
        lead: "Our hope rests on Christ’s grip on us more than on our grip on him.",
        blocks: [
          {
            type: "verse",
            verse: {
              ref: "John 10:27-28",
              at: "john/10:27-28",
              text: "My sheep hear my voice, and I know them, and they follow me. I give eternal life to them. They will never perish, and no one will snatch them out of my hand.",
            },
          },
          {
            type: "p",
            text: "Many sincere Christians wonder at three in the morning whether they truly belong to God. Scripture gives three places to look, in this order. Look first at Christ and his promise. Then at the Spirit, who teaches us to call God Father. Then at the small beginnings of love and obedience in your life. If you start with the third, you will seldom find rest.",
          },
          {
            type: "verse",
            verse: {
              ref: "Philippians 1:6",
              at: "philippians/1:6",
              text: "being confident of this very thing, that he who began a good work in you will complete it until the day of Jesus Christ.",
            },
          },
          {
            type: "p",
            text: "Protestants differ on one question here. Reformed churches and many Baptists teach that all who are truly saved will be kept to the end. Lutherans, Methodists and other Wesleyans warn that a believer can turn away from faith. All of them agree on what matters tonight: whoever trusts in Jesus should not be afraid, and no sin you bring to him is too great for him.",
          },
          {
            type: "today",
            text: "Learn Romans 8:38-39 by heart. Begin with one phrase: nothing will be able to separate us.",
          },
        ],
      },
      {
        title: "The church, God’s family",
        lead: "No one is adopted by God as an only child.",
        blocks: [
          {
            type: "verse",
            verse: {
              ref: "Acts 2:42",
              at: "acts/2:42",
              text: "They continued steadfastly in the apostles’ teaching and fellowship, in the breaking of bread, and prayer.",
            },
          },
          {
            type: "p",
            text: "The church is not a building, and it is not a performance. It is the people whom God has called together in Christ. When the Creed says that the church is catholic, the word means universal: one people from every nation and century.",
          },
          {
            type: "p",
            text: "The Reformers asked how you can recognize a true church. They answered: where the gospel is truly preached, and where baptism and the Lord’s Supper are given as Christ commanded. Many added loving correction, so that nobody is left to drift.",
          },
          { type: "h", text: "What to look for in a church" },
          {
            type: "list",
            items: [
              "The Bible is opened and explained, and Jesus is at the center.",
              "Sinners are welcomed, and sin is taken seriously.",
              "Leaders are accountable, humble and willing to be questioned.",
              "People know one another, and the weak are cared for.",
            ],
          },
          {
            type: "p",
            text: "Every church is made of sinners, so every church will disappoint you at some point. Disappointment is a reason for patience. Abuse is not. If a leader has harmed you, you are allowed to leave, to tell someone safe and to report it to the authorities.",
          },
          {
            type: "today",
            text: "If you have a church, thank one person there this week. If you do not, choose one to visit this Sunday.",
          },
        ],
      },
      {
        title: "Baptism and the Lord’s Supper",
        lead: "Christ gave his church two signs that let us see, touch and taste the gospel.",
        blocks: [
          { type: "h", text: "Baptism" },
          {
            type: "p",
            text: "Jesus commanded his followers to baptize in the name of the Father, the Son and the Holy Spirit. Baptism speaks of washing, of dying and rising with Christ, and of being joined to his people.",
          },
          {
            type: "verse",
            verse: {
              ref: "Romans 6:4",
              at: "romans/6:4",
              text: "We were buried therefore with him through baptism into death, that just as Christ was raised from the dead through the glory of the Father, so we also might walk in newness of life.",
            },
          },
          {
            type: "p",
            text: "Lutheran, Reformed, Anglican and Methodist churches baptize believers and also the infants of believers. Baptist, Pentecostal and many independent churches baptize only those who profess faith themselves, usually by immersion.",
          },
          { type: "h", text: "The Lord’s Supper" },
          {
            type: "p",
            text: "On the night he was betrayed, Jesus took bread and a cup and gave them to friends who were about to fail him. At his table we remember his death, receive what he gives and look forward to his return.",
          },
          {
            type: "verse",
            verse: {
              ref: "1 Corinthians 11:26",
              at: "1-corinthians/11:26",
              text: "For as often as you eat this bread and drink this cup, you proclaim the Lord’s death until he comes.",
            },
          },
          {
            type: "p",
            text: "Lutherans confess that Christ’s body and blood are truly present in, with and under the bread and wine. Reformed Christians teach that believers truly feed on Christ by the Spirit. Many Baptists speak of a memorial. The table still says the same thing to each guest: this was for you.",
          },
          { type: "today", text: "Before you next take the Supper, read 1 Corinthians 11:23-29. Come hungry, and not because you feel worthy." },
        ],
      },
      {
        title: "Everything made new",
        lead: "Jesus will return, the dead will be raised, and God will live with his people.",
        blocks: [
          {
            type: "p",
            text: "Christian hope is larger than going to heaven when we die, though those who die in Christ are with him. The story ends with resurrection: real bodies, a renewed creation and evil judged for good. No cruelty will be overlooked, and no tear of God’s children will be forgotten.",
          },
          {
            type: "verse",
            verse: {
              ref: "Revelation 21:3-4",
              at: "revelation/21:3-4",
              text: "“Behold, God’s dwelling is with people, and he will dwell with them, and they will be his people, and God himself will be with them as their God. He will wipe away every tear from their eyes. Death will be no more; neither will there be mourning, nor crying, nor pain, any more. The first things have passed away.”",
            },
          },
          {
            type: "p",
            text: "Protestants read some details of the end times differently, especially the thousand years of Revelation 20. They share the hope of the ancient creeds: he will come again to judge the living and the dead, and his kingdom will have no end.",
          },
          {
            type: "p",
            text: "Judgment is a sober word. The Bible speaks plainly about being shut out from God’s presence, and nobody in Scripture speaks about it more urgently than Jesus. He warns because he loves, and the One who will judge is the One who was judged in our place. The door is open now.",
          },
          {
            type: "verse",
            verse: {
              ref: "1 Corinthians 15:57",
              at: "1-corinthians/15:57",
              text: "But thanks be to God, who gives us the victory through our Lord Jesus Christ.",
            },
          },
          {
            type: "today",
            text: "If you are grieving, read 1 Thessalonians 4:13-18. Christians grieve too, but we grieve with hope.",
          },
        ],
      },
      {
        title: "Where Protestants agree and differ",
        lead: "One Lord, one gospel, and a family with several rooms.",
        blocks: [
          {
            type: "p",
            text: "The Protestant churches grew from the Reformation of the 1500s and later renewals. They share the ancient creeds, the authority of Scripture, and salvation by grace through faith in Christ. On other matters faithful Christians read the same Bible and reach different conclusions.",
          },
          {
            type: "pairs",
            items: [
              { term: "Lutheran", text: "Justification by faith at the center, with baptism and the Supper as real means of grace." },
              { term: "Reformed and Presbyterian", text: "God’s sovereign grace, covenant, and churches led by elders." },
              { term: "Anglican", text: "Reformation teaching with bishops and common prayer. Its churches vary widely." },
              { term: "Baptist", text: "Baptism of believers, and congregations that govern themselves." },
              { term: "Methodist and Wesleyan", text: "Grace offered to all, and a strong call to a holy life." },
              { term: "Pentecostal and Charismatic", text: "The present power and gifts of the Holy Spirit, with expectant worship." },
            ],
          },
          {
            type: "p",
            text: "It helps to ask how close a question stands to the gospel. Some truths make a person a Christian. Some shape a local church, such as baptism. Others belong to conscience, and there we can disagree and share a meal.",
          },
          {
            type: "verse",
            verse: {
              ref: "John 13:35",
              at: "john/13:35",
              text: "By this everyone will know that you are my disciples, if you have love for one another.",
            },
          },
          {
            type: "today",
            text: "Learn what your own church teaches and why. Then ask a Christian from another tradition what they love about theirs.",
          },
        ],
      },
    ],
  },
  {
    label: "Part three",
    title: "Walking with God",
    intro: "Simple practices for ordinary days. None of them earns God’s love. All of them help you live in it.",
    verse: {
      ref: "Matthew 11:29",
      at: "matthew/11:29",
      text: "Take my yoke upon you, and learn from me, for I am gentle and humble in heart; and you will find rest for your souls.",
    },
    chapters: [
      {
        title: "How to read the Bible",
        lead: "You are not studying for an exam. You are listening to Someone.",
        blocks: [
          {
            type: "p",
            text: "The Bible is a library of 66 books that tells one story: God made us, we turned away, he came for us in Jesus, and he will make all things new. When you are lost in a chapter, ask where it stands in that story.",
          },
          { type: "h", text: "A simple way to read any passage" },
          {
            type: "pairs",
            items: [
              { term: "Pray.", text: "Lord, open my eyes. (Psalm 119:18)" },
              { term: "Look.", text: "What does it say? Notice repeated words, commands, promises and surprises." },
              { term: "Understand.", text: "What did it mean to the first readers? Read the verses before and after." },
              { term: "See Christ.", text: "How does this show our need for Jesus, or what he has done?" },
              { term: "Respond.", text: "What will I believe, thank God for, confess or do today?" },
            ],
          },
          {
            type: "verse",
            verse: {
              ref: "Psalm 1:3",
              at: "psalms/1:3",
              text: "He will be like a tree planted by the streams of water, that produces its fruit in its season, whose leaf also does not wither.",
            },
          },
          { type: "h", text: "Where to begin" },
          {
            type: "list",
            items: [
              "New to the Bible: Mark, then John.",
              "Want to understand the gospel: Romans, slowly, with a friend.",
              "Tired or sad: Psalms 23, 34, 42, 46 and 103.",
              "Practical daily life: James, Proverbs and Philippians.",
            ],
          },
          { type: "today", text: "If you miss a day, do not catch up. Just open the next page. The Bible is bread, not a debt." },
        ],
      },
      {
        title: "How to pray: the prayer Jesus taught",
        lead: "When his friends asked how to pray, Jesus gave them a prayer to say and a pattern to follow.",
        blocks: [
          {
            type: "pairs",
            items: [
              { term: "Our Father in heaven", text: "Begin with who he is to you in Christ. You are a child at home, not a stranger at a counter." },
              { term: "May your name be kept holy", text: "Praise him. Ask that he would be honored, beginning in you." },
              { term: "Let your Kingdom come", text: "Pray for his rule to reach your home, your city and the nations." },
              { term: "Let your will be done", text: "Hand him your plans. Jesus prayed this himself in Gethsemane." },
              { term: "Give us today our daily bread", text: "Ask for ordinary needs, one day at a time." },
              { term: "Forgive us our debts", text: "Confess plainly. Then forgive those who owe you." },
              { term: "Deliver us from the evil one", text: "Ask for protection. You are not strong enough alone, and you are not alone." },
            ],
          },
          {
            type: "confession",
            text: "Prayer is an offering up of our desires unto God, for things agreeable to his will, in the name of Christ, with confession of our sins, and thankful acknowledgment of his mercies.",
            source: "Westminster Shorter Catechism, Answer 98",
          },
          {
            type: "p",
            text: "What about prayers that seem unanswered? The Bible does not hide them. Paul asked three times for relief, and he received grace to endure instead. Jesus himself asked for the cup to pass. God hears every prayer of his children, and he answers as a Father who sees more than we do.",
          },
          {
            type: "today",
            text: "Take five minutes. Spend them on one line of the Lord’s Prayer, and do not rush to the next.",
          },
        ],
      },
      {
        title: "When you fall",
        lead: "The Christian life includes returning, again and again, to the same mercy.",
        blocks: [
          {
            type: "p",
            text: "After sin, most of us do one of two things. We hide and wait until we feel less guilty, or we punish ourselves until we feel we have paid. Both forget the cross. The Bible offers a third way: come into the light at once.",
          },
          {
            type: "verse",
            verse: {
              ref: "1 John 1:9",
              at: "1-john/1:9",
              text: "If we confess our sins, he is faithful and righteous to forgive us the sins, and to cleanse us from all unrighteousness.",
            },
          },
          {
            type: "p",
            text: "John says faithful and righteous, not merely kind. Because Jesus has paid, God would be denying his own Son if he refused to forgive those who trust in him.",
          },
          { type: "h", text: "Four steps back" },
          {
            type: "list",
            items: [
              "Name it. Call it what God calls it, without excuses and without drama.",
              "Receive forgiveness. Read a promise aloud, because your heart may be slow to believe it.",
              "Repair what you can. Apologize, return, tell the truth.",
              "Ask for help. Sin grows in secret. Tell one mature Christian.",
            ],
          },
          {
            type: "verse",
            verse: {
              ref: "Psalm 103:12",
              at: "psalms/103:12",
              text: "As far as the east is from the west, so far has he removed our transgressions from us.",
            },
          },
          {
            type: "today",
            text: "Is there something you have been carrying? You do not have to carry it to the end of this page. Tell him now.",
          },
        ],
      },
      {
        title: "When your heart is heavy",
        lead: "Sadness, doubt and anxiety do not mean that God has left you.",
        blocks: [
          {
            type: "p",
            text: "Elijah asked to die. Jeremiah wept. The disciples panicked in the boat. About a third of the Psalms are cries of distress. God put those prayers in his own book, so that we would have words when we have none.",
          },
          {
            type: "verse",
            verse: {
              ref: "Psalm 34:18",
              at: "psalms/34:18",
              text: "Yahweh is near to those who have a broken heart, and saves those who have a crushed spirit.",
            },
          },
          {
            type: "p",
            text: "Doubt can be brought to Jesus too. A desperate father once told him: I believe, help my unbelief. Jesus did not send him away to find a stronger faith. He helped his son.",
          },
          {
            type: "p",
            text: "We are not promised an easy life or a quick explanation. We are promised a Shepherd who walks through the valley with us and who has already been through the deepest part of it.",
          },
          {
            type: "verse",
            verse: {
              ref: "Isaiah 41:10",
              at: "isaiah/41:10",
              text: "Don’t you be afraid, for I am with you. Don’t be dismayed, for I am your God. I will strengthen you. Yes, I will help you. Yes, I will uphold you with the right hand of my righteousness.",
            },
          },
          {
            type: "p",
            text: "Getting help is not a lack of faith. Doctors, counselors and medicine can be gifts of God. If you are thinking of harming yourself, please contact someone now. In the United States you can call or text 988 at any hour. Elsewhere, call your local emergency number.",
          },
          { type: "today", text: "Pray Psalm 13 as your own. It is six verses long, and it begins with a complaint." },
        ],
      },
      {
        title: "Loving neighbors, sharing hope",
        lead: "Loved people learn to love, and good news is meant to travel.",
        blocks: [
          {
            type: "verse",
            verse: {
              ref: "John 13:34",
              at: "john/13:34",
              text: "A new commandment I give to you, that you love one another. Just as I have loved you, you also love one another.",
            },
          },
          {
            type: "p",
            text: "Love in the Bible has hands. It feeds, visits, forgives, tells the truth and keeps its word. Start with the people God has already placed near you: the family member who tires you, the neighbor you have not met, the colleague who eats alone.",
          },
          {
            type: "p",
            text: "Love also speaks. If Christ is who he says he is, silence is not kindness. Yet no one is argued into the kingdom, and no one’s salvation rests on your eloquence. You plant and water, and God gives the growth.",
          },
          { type: "h", text: "Telling your story in three sentences" },
          {
            type: "list",
            items: [
              "What was life like, or what were you leaning on, before you trusted Christ?",
              "How did you come to see that you needed him?",
              "What difference does he make now, including on hard days?",
            ],
          },
          {
            type: "verse",
            verse: {
              ref: "1 Peter 3:15",
              at: "1-peter/3:15",
              text: "Always be ready to give an answer to everyone who asks you a reason concerning the hope that is in you, with humility and fear…",
            },
          },
          {
            type: "today",
            text: "Write three names. Pray for them each morning this week, and look for one way to serve each of them.",
          },
        ],
      },
    ],
  },
];

/** Thirty short readings that walk through the message of this guide. */
export const THIRTY_DAYS: { week: string; days: string[] }[] = [
  { week: "Loved", days: ["Luke 15:11-32", "Psalm 139", "Romans 5:1-11", "Psalm 103", "John 10:1-18", "Zephaniah 3:14-20", "1 John 4:7-19"] },
  { week: "Rescued", days: ["Genesis 3", "Isaiah 53", "Mark 15:16-39", "Luke 24:1-35", "Romans 3:9-26", "Ephesians 2:1-10", "Titus 3:3-7"] },
  { week: "Made new", days: ["John 3:1-21", "Romans 6:1-14", "Romans 8:1-17", "Galatians 5:13-26", "Colossians 3:1-17", "John 15:1-17", "Philippians 2:1-13"] },
  { week: "Sent", days: ["Matthew 6:5-15", "Acts 2:37-47", "1 Corinthians 13", "James 1:19-27", "Matthew 5:1-16", "1 Peter 3:8-18", "Matthew 28:1-20"] },
  { week: "Home", days: ["Romans 8:18-39", "Revelation 21:1-7"] },
];

export const DAILY_PRAYERS: { title: string; text: string }[] = [
  {
    title: "In the morning",
    text: "Father, thank you for the gift of this day. Before I have done anything in it, I am loved in your Son. Guide my words, my work and my temper. Show me one person to serve. When I forget you, draw me back quickly. In Jesus’ name, amen.",
  },
  {
    title: "At night",
    text: "Father, I give this day back to you. Thank you for every good thing in it. Forgive what I did wrong and what I left undone. Watch over those I love and those who are awake in pain tonight. I can sleep, because you do not. In Jesus’ name, amen.",
  },
  {
    title: "For someone I love",
    text: "Father, you love this person more than I do. Meet them where I cannot reach. Give them light, rest and people who tell them the truth. If you want to use me, make me gentle and ready. In Jesus’ name, amen.",
  },
];

export const PROMISES: { when: string; at: string; ref: string; text: string }[] = [
  { when: "When you feel guilty", ref: "Romans 8:1", at: "romans/8:1", text: "There is therefore now no condemnation to those who are in Christ Jesus…" },
  { when: "When you are anxious", ref: "1 Peter 5:7", at: "1-peter/5:7", text: "casting all your worries on him, because he cares for you." },
  { when: "When you feel weak", ref: "2 Corinthians 12:9", at: "2-corinthians/12:9", text: "“My grace is sufficient for you, for my power is made perfect in weakness.”" },
  { when: "When you feel alone", ref: "Deuteronomy 31:8", at: "deuteronomy/31:8", text: "He will be with you. He will not fail you nor forsake you. Don’t be afraid. Don’t be discouraged." },
  { when: "When you start again", ref: "Lamentations 3:22-23", at: "lamentations/3:22-23", text: "his compassion doesn’t fail. They are new every morning. Great is your faithfulness." },
  { when: "When you are afraid of the future", ref: "Romans 8:38-39", at: "romans/8:38-39", text: "nor things present, nor things to come, nor powers, nor height, nor depth, nor any other created thing will be able to separate us from God’s love which is in Christ Jesus our Lord." },
  { when: "When you wonder if God delights in his people", ref: "Zephaniah 3:17", at: "zephaniah/3:17", text: "He will rejoice over you with joy. He will calm you in his love. He will rejoice over you with singing." },
];

export const APOSTLES_CREED = [
  "I believe in God the Father Almighty, Maker of heaven and earth.",
  "And in Jesus Christ, His only Son, our Lord; who was conceived by the Holy Ghost, born of the Virgin Mary; suffered under Pontius Pilate, was crucified, dead, and buried; He descended into hell; the third day He rose again from the dead; He ascended into heaven, and sitteth on the right hand of God the Father Almighty; from thence He shall come to judge the quick and the dead.",
  "I believe in the Holy Ghost; the holy catholic Church, the communion of saints; the forgiveness of sins; the resurrection of the body; and the life everlasting. Amen.",
];

export const HEIDELBERG_ONE = {
  question: "What is your only comfort in life and in death?",
  answer:
    "That I, with body and soul, both in life and in death, am not my own, but belong to my faithful Savior Jesus Christ, who with His precious blood has fully satisfied for all my sins, and redeemed me from all the power of the devil; and so preserves me that without the will of my Father in heaven not a hair can fall from my head; indeed, that all things must work together for my salvation. Wherefore, by His Holy Spirit, He also assures me of eternal life…",
};

export const REFLECTION_QUESTIONS = [
  "Which page of this guide was hardest to believe about yourself? Why?",
  "Where have you been trying to earn what God gives freely?",
  "Who first showed you what Jesus is like? How did they do it?",
  "What would change this week if you were sure that God welcomes you?",
  "Which practice in part three will you begin with, and who could join you?",
];
