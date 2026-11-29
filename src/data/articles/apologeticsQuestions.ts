import type { ProtestantArticle } from "../articleTypes";

/**
 * Answers to the most searched faith questions on Google
 * (suffering, God's existence, the deity of Christ, Bible reliability, what the Bible is).
 * Scripture quotations: World English Bible (public domain).
 */

const WEB_SOURCE = {
  label: "World English Bible (public domain) — eBible.org",
  url: "https://ebible.org/web/",
};

export const apologeticsQuestionArticles: ProtestantArticle[] = [
  {
    pillar: "christian-living",
    slug: "why-does-god-allow-suffering",
    title: "Why Does God Allow Suffering? A Christian Answer",
    description:
      "Why does God allow suffering and evil? A clear Protestant answer: free will, a fallen world, Job, lament, the cross, and the hope of a world with no more tears.",
    keywords:
      "why does god allow suffering, problem of evil christianity, why does god let bad things happen, where is god in suffering",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "New guide answering the most searched question about God.",
    readMinutes: 10,
    faq: [
      {
        q: "If God is good and all-powerful, why is there suffering?",
        a: "Christians answer that God created a world with real moral freedom, that humanity's rebellion brought evil and death into it, and that God is now working to defeat evil completely through Jesus Christ. Scripture does not explain every individual case, but it shows that suffering is not the end of the story.",
      },
      {
        q: "Is suffering a punishment for my sin?",
        a: "Not necessarily. Jesus rejected the idea that a man was born blind because of his own or his parents' sin (John 9:1–3). Some suffering follows from wrong choices, but much of it is part of living in a broken world.",
      },
      {
        q: "Does God feel our pain?",
        a: "Yes. Jesus wept at his friend's tomb (John 11:35), and Hebrews 4:15 says he can sympathize with our weaknesses. In Christ, God entered suffering instead of watching it from a distance.",
      },
      {
        q: "Is it wrong to be angry with God when I suffer?",
        a: "The Bible includes many prayers of complaint, called laments, such as Psalm 13 and much of Job. God invites honest prayer. Bringing your anger to him is an act of faith, not a rejection of it.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Stanford Encyclopedia of Philosophy — The Problem of Evil",
        url: "https://plato.stanford.edu/entries/evil/",
      },
      {
        label: "Heidelberg Catechism (Q&A 1, 26–28) — comfort and providence",
        url: "https://www.crcna.org/welcome/beliefs/confessions/heidelberg-catechism",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "\"Why does God allow suffering?\" appears at or near the top of almost every list of the most searched questions about God. It is not only a philosopher's puzzle. People type it after a diagnosis, a miscarriage, a shooting on the news, or a phone call in the middle of the night. Any honest answer has to work at two levels: the head, which wants the question to make sense, and the heart, which wants to know whether God is still there. Christianity does not offer a formula that makes pain disappear, but it does offer something no other worldview offers in the same way: a God who answers suffering by entering it.",
      },
      {
        type: "h2",
        text: "The question stated plainly",
      },
      {
        type: "p",
        text: "Philosophers call it the problem of evil. If God is all-powerful, he could stop suffering. If God is all-good, he would want to stop it. Yet suffering exists. So, the argument goes, either God is not all-powerful, or not all-good, or not there at all. The question deserves respect. Many believers have asked it themselves, and Scripture never tells us to stop asking. In fact, entire books of the Bible, like Job and Habakkuk, are built around it.",
      },
      {
        type: "h2",
        text: "Part of the answer: a world with real freedom",
      },
      {
        type: "p",
        text: "God made human beings in his image, able to love him and one another. Love that is forced is not love, so God gave real moral freedom. Genesis 3 tells how humanity used that freedom to reject God, and Romans 5:12 explains that sin entered the world through one man and death through sin. A great deal of human misery, from war and abuse to greed and neglect, flows directly from human choices. God could prevent every evil act only by removing the freedom that makes love possible.",
      },
      {
        type: "p",
        text: "The Christian philosopher Alvin Plantinga developed this into what is known as the free will defense. Its aim is modest: it shows that there is no logical contradiction between a good, all-powerful God and a world where evil exists. Many philosophers today, including some who are not Christians, consider the strictly logical version of the problem of evil to have been answered by this defense.",
      },
      {
        type: "h2",
        text: "A broken creation, not only broken people",
      },
      {
        type: "p",
        text: "Free will does not explain cancer, earthquakes, or childhood disease. Scripture speaks to this too. When humanity fell, creation itself was affected. Romans 8:20–22 says that the whole creation was \"subjected to futility\" and \"groans and travails in pain together until now,\" waiting to be set free. The world is not the way it is supposed to be. Natural suffering is a symptom of a cosmos out of joint, not evidence that God designed pain as the goal.",
      },
      {
        type: "h2",
        text: "What the Bible does not say",
      },
      {
        type: "ul",
        items: [
          "It does not say every tragedy is a punishment for a specific sin; Jesus rejected that idea in John 9 and Luke 13.",
          "It does not say suffering is an illusion or that strong faith makes pain go away.",
          "It does not say we will always know why a particular event happened.",
          "It does not say God is indifferent; the prophets and the psalms are full of his grief over evil.",
        ],
      },
      {
        type: "h2",
        text: "Job: when the explanation is withheld",
      },
      {
        type: "p",
        text: "Job loses his children, his wealth, and his health. His friends insist he must have sinned. Job insists he has not and demands an answer from God. When God finally speaks in chapters 38–41, he does not explain the heavenly conversation readers saw in chapter 1. Instead he shows Job the vastness of creation and asks, \"Where were you when I laid the foundations of the earth?\" Job is not crushed by this; he is comforted. He learns that God is far greater than his questions, and that a God big enough to be blamed is also big enough to be trusted. And God declares that Job's honest complaints were more right than his friends' tidy theology (Job 42:7).",
      },
      {
        type: "h2",
        text: "The cross: God's answer is a person",
      },
      {
        type: "p",
        text: "The central Christian claim is not that God explains suffering from above but that he came down into it. Jesus was born into poverty, became a refugee, was betrayed by a friend, tortured, and executed. At his friend Lazarus's tomb, \"Jesus wept\" (John 11:35), even though he was about to raise him. On the cross he prayed the words of Psalm 22: \"My God, my God, why have you forsaken me?\" Whatever suffering you face, you cannot say God does not understand it.",
      },
      {
        type: "p",
        text: "The cross also shows how God can bring good from the worst evil. Joseph told the brothers who sold him into slavery, \"you meant evil against me, but God meant it for good, to save many people alive\" (Genesis 50:20). At Calvary the greatest injustice in history became the means of forgiveness for the world. That does not make evil good. It shows that evil does not get the last word.",
      },
      {
        type: "h2",
        text: "The end of the story",
      },
      {
        type: "p",
        text: "Christian hope looks forward. Paul, who was beaten, shipwrecked, and imprisoned, wrote that \"the sufferings of this present time are not worthy to be compared with the glory which will be revealed toward us\" (Romans 8:18). Revelation 21:4 promises a renewed creation where God \"will wipe away every tear from their eyes. Death will be no more; neither will there be mourning, nor crying, nor pain, any more.\" The resurrection of Jesus is the guarantee that this promise is real, not wishful thinking.",
      },
      {
        type: "h2",
        text: "Living with suffering now",
      },
      {
        type: "ul",
        items: [
          "Pray honestly. The psalms of lament, like Psalm 13 (\"How long, Yahweh?\"), give words for anger and grief.",
          "Do not suffer alone. Ask your church for practical help and prayer, and accept it.",
          "Hold on to what is clear: Yahweh is near to those who have a broken heart (Psalm 34:18).",
          "Get professional support when grief or trauma overwhelms you; it is a gift, not a lack of faith.",
          "Look for ways to comfort others with the comfort you receive (2 Corinthians 1:3–4).",
        ],
      },
      {
        type: "p",
        text: "For Scripture to read in hard days, see our Bible verses for grief and the guide to growing faith in hard seasons.",
      },
      {
        type: "h2",
        text: "A prayer in suffering",
      },
      {
        type: "p",
        text: "God, I do not understand what is happening, and it hurts. You know my questions, and I bring them to you instead of hiding them. Thank you that Jesus wept, suffered, and died, so I am not alone in this. Hold me when I cannot hold on. Bring good out of what is evil, and keep my eyes on the day when you will wipe away every tear. Through Jesus Christ, risen from the dead, amen.",
      },
    ],
  },
  {
    pillar: "bible-study",
    slug: "does-god-exist",
    title: "Does God Exist? Evidence and Reasons to Believe",
    description:
      "Does God exist? The main arguments for God—the universe's beginning, fine-tuning, morality, and Jesus's resurrection—explained clearly from a Christian view.",
    keywords:
      "does god exist, is god real, arguments for the existence of god, evidence for god",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "New guide to the classic arguments for God's existence.",
    readMinutes: 10,
    faq: [
      {
        q: "Can you prove that God exists?",
        a: "Not in the way you prove a math equation. But Christians point to strong reasons that make belief in God more reasonable than unbelief: the existence and beginning of the universe, its fine-tuning for life, objective morality, and the historical evidence for Jesus's resurrection.",
      },
      {
        q: "What does the Bible say about the existence of God?",
        a: "The Bible assumes God exists and says creation itself reveals him: \"his everlasting power and divinity\" are \"clearly seen, being perceived through the things that are made\" (Romans 1:20).",
      },
      {
        q: "If God exists, who created God?",
        a: "The arguments say that whatever begins to exist has a cause. God, by definition, is eternal and did not begin to exist, so he does not need a cause. The question only applies to things that have a beginning.",
      },
      {
        q: "Does science disprove God?",
        a: "No. Science studies how the natural world works. Many founders of modern science, such as Johannes Kepler, Robert Boyle, and Isaac Newton, believed God made an orderly world that could be studied.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Stanford Encyclopedia of Philosophy — Cosmological Argument",
        url: "https://plato.stanford.edu/entries/cosmological-argument/",
      },
      {
        label: "Stanford Encyclopedia of Philosophy — Teleological Arguments for God's Existence",
        url: "https://plato.stanford.edu/entries/teleological-arguments/",
      },
      {
        label: "Stanford Encyclopedia of Philosophy — Moral Arguments for the Existence of God",
        url: "https://plato.stanford.edu/entries/moral-arguments-god/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "\"Does God exist?\" and \"Is God real?\" are among the most searched questions on the internet. Some people ask because they have stopped believing. Others ask because they never did and are starting to wonder. Christians themselves ask it during long seasons when God feels silent. The question is worth taking seriously, and the Christian faith has never asked people to believe without reasons. This guide summarizes the main lines of evidence in plain language, then explains why, for Christians, the strongest answer is a person rather than an argument.",
      },
      {
        type: "h2",
        text: "What Christians mean by \"God\"",
      },
      {
        type: "p",
        text: "Before weighing evidence, it helps to define the term. Christians do not mean a powerful being inside the universe, like a superhero or a figure in mythology. They mean the eternal, personal Creator who exists outside time and space, who brought everything else into being, and who is perfectly good. Hebrews 11:6 says that whoever comes to God \"must believe that he exists, and that he is a rewarder of those who seek him.\" That last phrase matters: Scripture presents God not as a hypothesis to be tested in a lab but as someone who can be sought and found.",
      },
      {
        type: "h2",
        text: "1. Why is there something rather than nothing?",
      },
      {
        type: "p",
        text: "The cosmological argument begins with existence itself. Everything we observe depends on something else for its existence. A chain of dependent things cannot explain itself forever; there must be something that exists necessarily, not borrowing existence from anything else. Thomas Aquinas made this case in the thirteenth century. A modern version, often called the kalam argument, adds the evidence that the universe had a beginning. Standard big bang cosmology indicates that space, time, and matter came into being a finite time ago. Whatever begins to exist has a cause, so the universe has a cause that is itself beyond space, time, and matter. That description fits remarkably well with the God of Genesis 1:1: \"In the beginning, God created the heavens and the earth.\"",
      },
      {
        type: "h2",
        text: "2. A universe fine-tuned for life",
      },
      {
        type: "p",
        text: "Physicists have found that several fundamental constants, such as the strength of gravity and the cosmological constant, fall within extremely narrow ranges that permit life. If they were slightly different, stars, planets, or chemistry itself would not exist. Some scientists respond by proposing a vast number of unobserved universes. Christians argue that a mind behind the universe is a simpler and more natural explanation. Long before modern physics, Psalm 19:1 said, \"The heavens declare the glory of God. The expanse shows his handiwork.\"",
      },
      {
        type: "h2",
        text: "3. The reality of right and wrong",
      },
      {
        type: "p",
        text: "Almost everyone believes that some things are truly wrong, not just unpopular: torturing children for fun, for example. The moral argument asks where such objective moral duties come from. If humans are only the product of blind processes, morality looks like a useful instinct rather than a real obligation. If there is a perfectly good God, our sense of moral duty makes sense as a reflection of his character. C. S. Lewis made this argument famous in Mere Christianity. Paul makes a similar point in Romans 2:15, where he says people show \"the work of the law written in their hearts, their conscience testifying with them.\"",
      },
      {
        type: "h2",
        text: "4. The longing for meaning and eternity",
      },
      {
        type: "p",
        text: "Human beings hunger for meaning, beauty, justice, and lasting love, in ways that seem to point beyond this life. Ecclesiastes 3:11 says God has \"set eternity in their hearts.\" This is not a formal proof, but it is a clue. Augustine put it this way in his Confessions: our hearts are restless until they rest in God. John Calvin spoke of a \"sense of the divine\" built into every person. Many modern philosophers, such as Alvin Plantinga, have argued that belief in God can be rational even without first working through formal arguments, much like our trust in our memory or the existence of other minds.",
      },
      {
        type: "h2",
        text: "5. Jesus of Nazareth",
      },
      {
        type: "p",
        text: "For Christians, the most decisive evidence is not abstract. It is historical. Christianity claims that God made himself known in a person who lived in first-century Palestine. Nearly all historians, believing and skeptical, accept that Jesus existed, was crucified under Pontius Pilate, and that his followers soon claimed to have seen him alive again. Paul lists those witnesses in 1 Corinthians 15:3–8, a summary scholars date to within a few years of the crucifixion. If Jesus rose from the dead, then God exists and has spoken. Our guide to whether Jesus is God looks at his claims in more detail.",
      },
      {
        type: "h2",
        text: "Common objections in brief",
      },
      {
        type: "ul",
        items: [
          "\"Who made God?\" — Only things that begin to exist need a cause; the eternal God did not begin.",
          "\"Science explains everything.\" — Science explains processes within nature, not why nature exists or follows laws at all.",
          "\"There is too much suffering.\" — A serious challenge, answered in our guide to why God allows suffering.",
          "\"Religion is just wishful thinking.\" — That cuts both ways; unbelief can also be what someone wishes were true. The question is what the evidence supports.",
        ],
      },
      {
        type: "h2",
        text: "Seeking God honestly",
      },
      {
        type: "p",
        text: "In Athens, Paul told a crowd of philosophers that God made the nations \"that they should seek the Lord, if perhaps they might reach out for him and find him, though he is not far from each one of us\" (Acts 17:27). If you are unsure, read one of the Gospels, such as the Gospel of John, from start to finish. Ask God, if he is there, to show himself to you. Talk with a Christian you trust or visit a church where the Bible is taught. Christianity invites investigation.",
      },
      {
        type: "h2",
        text: "A seeker's prayer",
      },
      {
        type: "p",
        text: "God, if you are real, I want to know you. I have questions and doubts, and I bring them honestly. Show me the truth about yourself, and give me the courage to follow it wherever it leads. If Jesus is who he said he is, help me to see him clearly. Amen.",
      },
    ],
  },
  {
    pillar: "bible-study",
    slug: "is-jesus-god",
    title: "Is Jesus God? What the Bible and Church Teach",
    description:
      "Is Jesus God? What Jesus claimed, what the apostles wrote, John 1 and John 20, the Nicene Creed and Chalcedon, and why Christ's deity matters for salvation.",
    keywords:
      "is jesus god, did jesus claim to be god, deity of christ, is jesus god or the son of god",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "New guide on the deity of Christ in Scripture and the historic creeds.",
    readMinutes: 10,
    faq: [
      {
        q: "Did Jesus ever say \"I am God\"?",
        a: "Not in those exact words, but he made the same claim in ways his hearers understood: forgiving sins, accepting worship, saying \"before Abraham came into existence, I AM\" (John 8:58), and \"I and the Father are one\" (John 10:30). His opponents tried to stone him for blasphemy because they understood him to be claiming equality with God.",
      },
      {
        q: "If Jesus is God, who was he praying to?",
        a: "Christians believe in one God in three persons: Father, Son, and Holy Spirit. When the Son became human, he prayed to the Father as a true man, while remaining God. Prayer shows the real relationship between distinct persons, not two different gods.",
      },
      {
        q: "Is Jesus God or the Son of God?",
        a: "Both. In the Bible, \"Son of God\" describes Jesus's unique relationship with the Father and shares the Father's nature. The Nicene Creed says he is \"true God from true God, begotten, not made, of one being with the Father.\"",
      },
      {
        q: "Why does it matter whether Jesus is God?",
        a: "Because only God can save. If Jesus were only a great teacher or a created being, his death could not pay for the sins of the world or bring us to God. His deity is what makes the gospel good news.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Encyclopaedia Britannica — Nicene Creed",
        url: "https://www.britannica.com/topic/Nicene-Creed",
      },
      {
        label: "Encyclopaedia Britannica — Council of Chalcedon",
        url: "https://www.britannica.com/event/Council-of-Chalcedon",
      },
      {
        label: "Westminster Shorter Catechism (Q&A 21–22) — the Redeemer",
        url: "https://www.opc.org/sc.html",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "\"Is Jesus God?\" is one of the most searched questions about Christianity, and for good reason. Many people respect Jesus as a moral teacher, a prophet, or a spiritual guide. Muslims honor him as a prophet; Jehovah's Witnesses call him a created god; many secular people see him as a wise rabbi whose followers later made him divine. Christianity's claim is far bolder: Jesus of Nazareth is God the Son, who became fully human without ceasing to be fully God. This guide looks at what Jesus said about himself, what his first followers wrote, and how the church summarized that teaching.",
      },
      {
        type: "h2",
        text: "What Jesus said and did",
      },
      {
        type: "p",
        text: "Jesus rarely announced his identity in a single sentence. Instead, he acted in ways that only God could act, and his Jewish audience understood exactly what he meant.",
      },
      {
        type: "ul",
        items: [
          "He forgave sins. When he told a paralyzed man \"your sins are forgiven,\" the scribes asked, \"Who can forgive sins but God alone?\" (Mark 2:5–7). Jesus then healed the man to prove his authority.",
          "He used God's own name. \"Before Abraham came into existence, I AM\" (John 8:58) echoes God's self-revelation to Moses in Exodus 3:14. His listeners picked up stones to kill him.",
          "He claimed unity with the Father. \"I and the Father are one\" (John 10:30) led to another attempt at stoning, \"because you, being a man, make yourself God\" (10:33).",
          "He accepted worship. After the resurrection, the disciples worshiped him (Matthew 28:17), something angels and apostles in Scripture always refuse.",
          "He claimed to be the final judge of all people (Matthew 25:31–46), a role the Old Testament gives to God alone.",
        ],
      },
      {
        type: "h2",
        text: "What the apostles wrote",
      },
      {
        type: "p",
        text: "The New Testament writers were Jews who believed in one God with all their hearts. Yet they spoke of Jesus in the same terms they used for God. John opens his Gospel: \"In the beginning was the Word, and the Word was with God, and the Word was God\" (John 1:1), and then says \"the Word became flesh, and lived among us\" (1:14). At the end of the same Gospel, the doubting disciple Thomas sees the risen Jesus and says, \"My Lord and my God!\" (John 20:28). Jesus does not correct him.",
      },
      {
        type: "p",
        text: "Paul writes that \"in him all the fullness of the Deity dwells bodily\" (Colossians 2:9). In Philippians 2:6–7 he says Christ existed \"in the form of God\" and \"didn't consider equality with God a thing to be grasped, but emptied himself, taking the form of a servant.\" Titus 2:13 speaks of \"our great God and Savior, Jesus Christ.\" Hebrews 1 says the Son is the one \"through whom also he made the worlds.\" These are not late legends. Philippians 2 may quote an early Christian hymn, and Paul's letters were written within about twenty to thirty years of the crucifixion.",
      },
      {
        type: "h2",
        text: "Fully God and fully human",
      },
      {
        type: "p",
        text: "The New Testament is just as clear that Jesus was truly human. He was born, grew, got tired, felt hunger, wept, and died. Hebrews 4:15 says he was \"in all points tempted like we are, yet without sin.\" Christianity does not teach that Jesus was God pretending to be a man, or a man who became a god. He is one person with two complete natures, divine and human.",
      },
      {
        type: "h2",
        text: "How the early church defended this truth",
      },
      {
        type: "p",
        text: "In the fourth century, a priest named Arius taught that the Son was the first and greatest created being, but not eternal. The church responded at the Council of Nicaea in AD 325, and the creed finalized at Constantinople in 381 confesses Jesus as \"true God from true God, begotten, not made, of one being with the Father.\" In 451, the Council of Chalcedon described Christ as one person \"in two natures,\" without confusion, change, division, or separation. Protestant churches, from Lutherans and Anglicans to Presbyterians and Baptists, affirm these creeds because they faithfully summarize Scripture. The Reformers did not invent a new Jesus; they insisted on the biblical one.",
      },
      {
        type: "h2",
        text: "Why it matters",
      },
      {
        type: "ul",
        items: [
          "Salvation: only God can save, and only a human can stand in our place. Jesus is both.",
          "Revelation: if Jesus is God, then seeing him is seeing the Father (John 14:9).",
          "Worship: Christians can pray to Jesus and worship him without idolatry.",
          "Assurance: the one who died for you is the eternal Son, so his work is complete and sufficient.",
        ],
      },
      {
        type: "p",
        text: "C. S. Lewis famously argued that Jesus's claims leave three options: he was lying, he was deluded, or he was telling the truth. A merely good teacher who claimed to forgive everyone's sins and to be the judge of the world would not be a good teacher at all. For a summary of how his death and resurrection fit together, read What Is the Gospel?, and if you are still weighing the bigger question, see our guide to whether God exists.",
      },
      {
        type: "h2",
        text: "A prayer of faith in Christ",
      },
      {
        type: "p",
        text: "Lord Jesus, like Thomas, I want to say: my Lord and my God. Thank you that you are the eternal Son, who became one of us, lived without sin, died for my sins, and rose again. Help me to know you, trust you, and worship you as you deserve. Amen.",
      },
    ],
  },
  {
    pillar: "bible",
    slug: "is-the-bible-reliable",
    title: "Is the Bible Reliable? Manuscripts and History",
    description:
      "Is the Bible reliable? Manuscript evidence, the Dead Sea Scrolls, archaeology, eyewitness testimony, and how Protestants understand the trustworthiness of Scripture.",
    keywords:
      "is the bible reliable, is the bible true, bible manuscript evidence, historical reliability of the bible",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "New guide on manuscript, historical, and archaeological evidence for Scripture.",
    readMinutes: 10,
    faq: [
      {
        q: "Hasn't the Bible been changed over the centuries?",
        a: "The evidence says no. Scholars compare thousands of manuscripts from different times and places. Most differences are spelling or word order, and no core Christian belief depends on a disputed reading. The Dead Sea Scrolls showed the Old Testament text had been copied with remarkable care for about a thousand years.",
      },
      {
        q: "How many New Testament manuscripts are there?",
        a: "More than 5,000 Greek manuscripts and fragments are catalogued, plus thousands of early translations and quotations by early church writers. No other ancient book comes close.",
      },
      {
        q: "Does archaeology support the Bible?",
        a: "Archaeology has confirmed many people, places, and customs mentioned in Scripture, such as the Pool of Siloam, Pontius Pilate, and the \"House of David\" inscription. It cannot prove spiritual claims, but it shows the Bible is rooted in real history.",
      },
      {
        q: "What do Protestants believe about the Bible?",
        a: "Protestants believe Scripture is God-breathed (2 Timothy 3:16), fully truthful, and the final authority for faith and life. This conviction is called Sola Scriptura.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Encyclopaedia Britannica — Dead Sea Scrolls",
        url: "https://www.britannica.com/topic/Dead-Sea-Scrolls",
      },
      {
        label: "Institute for New Testament Textual Research (INTF), Münster — manuscript database",
        url: "https://ntvmr.uni-muenster.de/",
      },
      {
        label: "Westminster Confession of Faith, chapter 1 — Of the Holy Scripture",
        url: "https://www.opc.org/wcf.html",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "\"Is the Bible reliable?\" is one of the questions people ask most often about Christianity, and it sits underneath almost every other question. If the Bible is a collection of legends, edited and rewritten for centuries, then its claims about God and Jesus do not deserve much weight. If it is a carefully preserved record rooted in real history, its claims deserve a serious hearing. This guide looks at three kinds of evidence, the manuscripts, history and archaeology, and the eyewitness nature of the New Testament, and then explains how Protestants understand the Bible's trustworthiness.",
      },
      {
        type: "h2",
        text: "What \"reliable\" means here",
      },
      {
        type: "p",
        text: "Two questions are often mixed together. The first is textual: do we have what the original authors wrote, or has the text been corrupted? The second is historical: do the books accurately report real events, people, and places? Neither question can be settled by faith alone, and Christians do not need them to be. Both can be examined with the same tools historians use for any ancient writing.",
      },
      {
        type: "h2",
        text: "1. The manuscript evidence",
      },
      {
        type: "p",
        text: "No original manuscript of any ancient book survives, whether Plato, Caesar, or Paul. Historians reconstruct the original text by comparing copies. The more copies, and the closer they are to the original date, the more confident the reconstruction. For most classical works, scholars have a handful to a few hundred manuscripts, often copied many centuries after the author lived. For the New Testament, the Institute for New Testament Textual Research in Münster catalogues more than 5,000 Greek manuscripts and fragments, alongside thousands of early translations into Latin, Syriac, and Coptic. Early Christian writers also quoted the New Testament so often that much of it could be reconstructed from their quotations alone.",
      },
      {
        type: "p",
        text: "Some manuscripts are very early. A small papyrus fragment of John 18, known as P52 and kept in Manchester, is commonly dated to the second century. Large portions of the Gospels and Paul's letters survive in papyri from around AD 200. Yes, the copies contain differences. Most are spelling variations, word order, or obvious slips. A small number are meaningful, and modern Bibles mark them in footnotes, such as the ending of Mark or the story of the woman caught in adultery in John 8. No central Christian belief depends on a disputed passage.",
      },
      {
        type: "h2",
        text: "2. The Dead Sea Scrolls",
      },
      {
        type: "p",
        text: "Before 1947, the oldest complete Hebrew manuscripts of the Old Testament dated to around AD 1000. Then a shepherd discovered scrolls in caves near Qumran by the Dead Sea. Among them was a nearly complete scroll of Isaiah, dated to roughly the second century BC, about a thousand years older. When scholars compared it with the later medieval text, they found overwhelming agreement, with differences mostly in spelling and minor wording. The discovery showed that Jewish scribes had copied the Scriptures with extraordinary care. Isaiah 40:8 had said it long before: \"the word of our God stands forever.\"",
      },
      {
        type: "h2",
        text: "3. History and archaeology",
      },
      {
        type: "p",
        text: "The Bible is not a book of timeless myths set in an imaginary land. It names kings, cities, governors, and dates that can be checked. Archaeology cannot prove that God parted the sea or raised Jesus, but it can test whether the biblical writers knew the world they described.",
      },
      {
        type: "ul",
        items: [
          "The Tel Dan inscription, found in 1993, refers to the \"House of David,\" confirming David as a historical founder of a dynasty.",
          "The Pilate Stone, found at Caesarea in 1961, names Pontius Pilate as prefect of Judea, matching the Gospels.",
          "The Pool of Siloam, where Jesus healed a blind man in John 9, was uncovered in Jerusalem in 2004.",
          "Roman historians Tacitus and Josephus mention Jesus, his execution under Pilate, and the early Christian movement.",
          "Luke's book of Acts uses precise local titles for officials in different cities, details that have repeatedly been confirmed by inscriptions.",
        ],
      },
      {
        type: "h2",
        text: "4. Written by eyewitnesses and their associates",
      },
      {
        type: "p",
        text: "Luke opens his Gospel by explaining his method: he gathered accounts from \"those who from the beginning were eyewitnesses and servants of the word,\" traced everything carefully, and wrote it in order \"that you might know the certainty\" of what you were taught (Luke 1:1–4). Paul's summary of the resurrection in 1 Corinthians 15:3–8 lists named witnesses and notes that most of the five hundred who saw the risen Jesus were still alive, inviting readers to check. The Gospels contain embarrassing details, such as the disciples' failures and women as the first witnesses of the empty tomb, which make little sense as invented propaganda.",
      },
      {
        type: "h2",
        text: "How Protestants understand Scripture's trustworthiness",
      },
      {
        type: "p",
        text: "For Protestants, the evidence matters, but the Bible's authority does not ultimately rest on archaeology or manuscripts. It rests on God himself. Paul writes that \"every Scripture is God-breathed\" (2 Timothy 3:16), and Peter says the prophets \"spoke, being moved by the Holy Spirit\" (2 Peter 1:21). The Westminster Confession teaches that our full assurance of the Bible's truth comes from \"the inward work of the Holy Spirit\" bearing witness with the Word in our hearts. This is the root of Sola Scriptura: Scripture is the final authority because it is God's own Word. The evidence shows that this belief is not blind; the Spirit gives the confidence to rest in it.",
      },
      {
        type: "h2",
        text: "Where to go next",
      },
      {
        type: "p",
        text: "If you want to understand what the Bible is and how it was put together, read our guide to what the Bible is and the overview of the 66 books of the Bible. Better still, test it for yourself: read the Gospel of Luke in the Holy Bible reader and ask whether it reads like legend or like history.",
      },
    ],
  },
  {
    pillar: "bible",
    slug: "what-is-the-bible",
    title: "What Is the Bible? A Simple Guide for Everyone",
    description:
      "What is the Bible? Its 66 books, two testaments, authors and languages, its one big story from creation to new creation, and how to start reading it today.",
    keywords:
      "what is the bible, what is the bible about, the bible explained, who wrote the bible",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "New beginner guide to what the Bible is and what it is about.",
    readMinutes: 9,
    faq: [
      {
        q: "What is the Bible in simple words?",
        a: "The Bible is a collection of 66 books, written over many centuries, that Christians believe is God's Word. It tells the story of God creating the world, humanity turning away, and God rescuing people through Jesus Christ.",
      },
      {
        q: "Who wrote the Bible?",
        a: "About forty human authors, including kings, shepherds, prophets, fishermen, a doctor, and a tax collector, wrote over roughly 1,500 years. Christians believe the Holy Spirit guided them, so the Bible is both fully human and fully God's Word.",
      },
      {
        q: "Why do Catholic Bibles have more books?",
        a: "Catholic and Orthodox Bibles include additional Jewish writings, called the Apocrypha or deuterocanonical books, in the Old Testament. Protestants follow the Hebrew Bible's 39 books, which is the canon Jesus and the apostles used, and treat the Apocrypha as helpful history but not Scripture.",
      },
      {
        q: "Where should I start reading the Bible?",
        a: "Most people find it helpful to start with one of the Gospels, such as Mark or John, which tell the story of Jesus. Then read Genesis and a few Psalms.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Encyclopaedia Britannica — Bible",
        url: "https://www.britannica.com/topic/Bible",
      },
      {
        label: "Wycliffe Global Alliance — Scripture access statistics",
        url: "https://www.wycliffe.net/resources/statistics/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "\"What is the Bible?\" is one of the most searched faith questions on the internet. It sounds simple, but it opens onto something enormous. The Bible is the best-selling and most translated book in history, it has shaped laws, art, and languages across the world, and billions of people treat it as sacred. Yet many people have never read it and are not sure what it is actually about. This guide explains the basics in plain language: what the Bible is, how it is organized, who wrote it, what story it tells, and how to begin reading it.",
      },
      {
        type: "h2",
        text: "A library, not a single book",
      },
      {
        type: "p",
        text: "The word \"Bible\" comes from the Greek biblia, meaning \"books.\" That is a good description. The Protestant Bible contains 66 books gathered into two main parts. The Old Testament has 39 books, written mostly in Hebrew with a few chapters in Aramaic. The New Testament has 27 books, written in Greek. Inside you will find history, law, poetry, songs, proverbs, prophecy, biographies of Jesus, letters, and visions. About forty authors wrote over roughly 1,500 years, from very different backgrounds: Moses, King David, the prophet Isaiah, a fisherman named Peter, a doctor named Luke, and a former persecutor named Paul.",
      },
      {
        type: "h2",
        text: "How the Bible is organized",
      },
      {
        type: "ul",
        items: [
          "Law (Genesis to Deuteronomy) — creation, the patriarchs, the Exodus, and God's covenant with Israel.",
          "History (Joshua to Esther) — Israel in the promised land, the kings, exile, and return.",
          "Wisdom and poetry (Job to Song of Songs) — prayers, songs, and practical wisdom, including the Psalms and Proverbs.",
          "Prophets (Isaiah to Malachi) — God's messengers calling Israel back and promising a coming king.",
          "Gospels (Matthew, Mark, Luke, John) — four accounts of the life, death, and resurrection of Jesus.",
          "Acts — the spread of the early church from Jerusalem to Rome.",
          "Letters (Romans to Jude) — apostles teaching churches how to believe and live.",
          "Revelation — a vision of Christ's victory and the renewal of all things.",
        ],
      },
      {
        type: "p",
        text: "The chapter and verse numbers were added much later, in the thirteenth and sixteenth centuries, to make it easier to find passages. A reference like John 3:16 means the book of John, chapter 3, verse 16.",
      },
      {
        type: "h2",
        text: "One big story",
      },
      {
        type: "p",
        text: "For all its variety, the Bible tells one connected story. It opens with God creating a good world and making human beings in his image to know him (Genesis 1–2). Humanity turns away, and sin, suffering, and death enter (Genesis 3). God then begins a rescue plan through one family, Abraham's, promising that through them all nations will be blessed. The Old Testament follows Israel's ups and downs and looks forward to a coming king. The New Testament announces that the king has come in Jesus, who dies for sin, rises from the dead, and sends his Spirit to form a worldwide people. The story ends with God making all things new (Revelation 21–22). Hebrews 1:1–2 sums it up: God spoke \"through the prophets at many times and in various ways\" and \"at the end of these days\" has spoken \"to us by his Son.\"",
      },
      {
        type: "h2",
        text: "What Christians believe the Bible is",
      },
      {
        type: "p",
        text: "Christians believe the Bible is not merely a book about God but a book from God. Paul writes that \"every Scripture is God-breathed and profitable for teaching, for reproof, for correction, and for instruction in righteousness\" (2 Timothy 3:16). God did not dictate the words mechanically; he worked through the personalities, languages, and settings of the human writers, so the result is fully their words and fully his. Protestants hold that Scripture is the final authority for faith and life, a conviction known as Sola Scriptura. Our guide to whether the Bible is reliable looks at the historical and manuscript evidence behind that confidence.",
      },
      {
        type: "h2",
        text: "Protestant, Catholic, and Orthodox Bibles",
      },
      {
        type: "p",
        text: "All Christian traditions share the same 27 New Testament books. The difference is in the Old Testament. Catholic and Orthodox Bibles include several additional books, such as Tobit, Judith, and 1–2 Maccabees, known as the Apocrypha or deuterocanonical books. During the Reformation, Protestants returned to the 39 books of the Hebrew Bible, the Scriptures used by Jesus and the Jewish community. For more detail, see our overview of the 66 books of the Bible.",
      },
      {
        type: "h2",
        text: "Translations",
      },
      {
        type: "p",
        text: "Because the Bible was written in ancient languages, most people read it in translation. Some versions aim for word-for-word accuracy, like the ESV, NASB, or the King James Version, while others aim for thought-for-thought clarity, like the NIV or NLT. Protestant Guide uses the World English Bible, a modern public-domain translation that anyone can read and share freely. According to Wycliffe Global Alliance, the full Bible is now available in more than 700 languages, and portions in thousands more.",
      },
      {
        type: "h2",
        text: "How to start reading",
      },
      {
        type: "ul",
        items: [
          "Begin with a Gospel. Mark is short and fast-moving; John explains who Jesus is.",
          "Read a little each day rather than a lot once in a while. Ten minutes is a good start.",
          "Ask simple questions: What does this say about God? About people? What should I do?",
          "Use a reading plan when you are ready for more structure.",
          "Read with others in a church or small group, where questions can be shared.",
        ],
      },
      {
        type: "p",
        text: "You can start right now in our Holy Bible reader, or follow the step-by-step guide on how to read the Bible for beginners. When you are ready for a plan, the one-year Bible reading plan will take you through the whole story.",
      },
    ],
  },
];
