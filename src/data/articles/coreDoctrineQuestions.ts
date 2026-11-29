import type { ProtestantArticle } from "../articleTypes";

/**
 * Core doctrine questions people search most often
 * (the Trinity, the Holy Spirit, baptism, heaven, the rapture and end times).
 * Scripture quotations: World English Bible (public domain).
 */

const WEB_SOURCE = {
  label: "World English Bible (public domain) — eBible.org",
  url: "https://ebible.org/web/",
};

export const coreDoctrineArticles: ProtestantArticle[] = [
  {
    pillar: "protestantism",
    slug: "what-is-the-trinity",
    title: "What Is the Trinity? One God, Three Persons Explained",
    description:
      "What is the Trinity? A Protestant explanation of one God in three persons, its roots in Scripture and the Nicene Creed, errors like Arianism, and weak analogies.",
    keywords:
      "what is the trinity, doctrine of the trinity explained, one god three persons meaning, trinity in scripture, nicene creed and the trinity",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "New article on the doctrine of the Trinity as taught in Scripture and the historic creeds.",
    readMinutes: 10,
    faq: [
      {
        q: "Does the word “Trinity” appear in the Bible?",
        a: "It does not. Tertullian coined the Latin term early in the third century. What the word summarizes, however, comes straight from the biblical text: God is one, and yet the Father, the Son, and the Holy Spirit are each completely God while remaining distinct persons.",
      },
      {
        q: "Do Christians believe in three gods?",
        a: "They do not. Christianity is a monotheistic faith, and Scripture is emphatic that God is one (Deuteronomy 6:4). The doctrine of the Trinity does not multiply deities; it describes how the single God has made himself known, as one being in three persons.",
      },
      {
        q: "Isn’t the Trinity a contradiction?",
        a: "It would be one only if Christians said God is one and three in exactly the same respect. The claim is that God is one in essence and three in persons. Human minds cannot fully grasp that, which makes it a mystery, but a mystery is not the same thing as a logical impossibility.",
      },
      {
        q: "Which groups reject the Trinity?",
        a: "Jehovah’s Witnesses, The Church of Jesus Christ of Latter-day Saints, Christadelphians, and Oneness Pentecostals all set aside the historic teaching. By contrast, Lutheran, Reformed, Anglican, Methodist, Baptist, and most Pentecostal bodies treat it as a non-negotiable part of the Christian faith.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Encyclopaedia Britannica — Trinity (Christianity)",
        url: "https://www.britannica.com/topic/Trinity-Christianity",
      },
      {
        label: "Encyclopaedia Britannica — Nicene Creed",
        url: "https://www.britannica.com/topic/Nicene-Creed",
      },
      {
        label: "Westminster Confession of Faith (chapter 2) — Of God and the Holy Trinity",
        url: "https://www.opc.org/wcf.html",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Week after week, Protestant congregations baptize new believers, pronounce benedictions, and send worshipers home in the threefold name of Father, Son, and Holy Spirit. Ask those same worshipers to explain the Trinity, though, and many will hesitate. A few will mention ice and steam or the parts of an egg; others will shrug and call it a mystery. It is a mystery in the sense that no creature can take it all in, yet the doctrine itself is precise. Generations of Christians have worded it carefully because it tells us who God really is. Below you will find the teaching set out simply, traced to its biblical roots, and guarded against the errors the early church identified and refused.",
      },
      {
        type: "h2",
        text: "A one-sentence summary of the Trinity",
      },
      {
        type: "p",
        text: "The one true God exists eternally as three distinct persons, Father, Son, and Holy Spirit, and each of them is God in the full and equal sense. That statement holds three truths together, and the doctrine collapses if any of them is dropped. First, God is one. Second, the Father, the Son, and the Spirit are each genuinely divine. Third, they are really distinct from one another rather than three labels for a single individual. Lose one of these and what remains is no longer the faith the church has confessed.",
      },
      {
        type: "p",
        text: "To keep these truths in balance, theologians distinguish between what God is and who God is. In essence or being, God is one; in persons, God is three. The Son is not the Father, the Spirit is not the Son, and the Father is not the Spirit, and yet all three possess a single, undivided divine life. Nor should we imagine God split into thirds, with each person holding a fraction of deity. The whole of God is present in each person.",
      },
      {
        type: "h2",
        text: "The biblical basis for the Trinity",
      },
      {
        type: "p",
        text: "No lone verse spells out the full doctrine; instead it emerges from the sweep of Scripture as a whole. The Old Testament sets down an unbending confession that God is one: “Hear, Israel: Yahweh is our God. Yahweh is one” (Deuteronomy 6:4). Isaiah records the same insistence: “I am Yahweh, and there is no one else. Besides me, there is no God” (Isaiah 45:5). Far from softening this conviction, the New Testament writers held it as faithful Jews committed to one God alone.",
      },
      {
        type: "p",
        text: "Those same writers nevertheless worshiped Jesus and treated the Spirit as divine. John opens his Gospel with the words “In the beginning was the Word, and the Word was with God, and the Word was God” (John 1:1), at once distinguishing the Word from the Father and calling him God. In Acts, Peter accuses Ananias of lying “to the Holy Spirit” and then says the lie was “to God” (Acts 5:3–4). And Paul, reshaping the Shema itself, speaks of “one God, the Father” alongside “one Lord, Jesus Christ” (1 Corinthians 8:6), so that Jesus is named within the confession of the one Lord.",
      },
      {
        type: "ul",
        items: [
          "The baptism of Jesus shows Father, Son, and Spirit at the same moment: the Son rises from the Jordan, the Spirit comes down “as a dove,” and the Father announces, “This is my beloved Son, with whom I am well pleased” (Matthew 3:16–17).",
          "In the Great Commission, three persons share a single name: “baptizing them in the name of the Father and of the Son and of the Holy Spirit” (Matthew 28:19).",
          "Paul ends his second letter to Corinth with a three-part blessing that joins the grace of Jesus Christ, the love of God, and “the fellowship of the Holy Spirit” (2 Corinthians 13:14).",
          "Peter traces salvation to the Father’s foreknowledge, the sanctifying work of the Spirit, and obedience to Jesus Christ (1 Peter 1:2).",
          "Jesus calls the Spirit “another Counselor” sent by the Father (John 14:16), language that marks the Spirit as a distinct person and not an impersonal energy.",
        ],
      },
      {
        type: "h2",
        text: "How the creeds defined the doctrine",
      },
      {
        type: "p",
        text: "Christians were baptizing and praying in the threefold name well before anyone drafted formal definitions. Those definitions arrived only when teachers began spreading ideas that endangered the gospel. In AD 325 the Council of Nicaea declared the Son to be “of one being with the Father,” the Greek term being homoousios. In 381 the Council of Constantinople enlarged the creed to name the Holy Spirit “the Lord, the giver of life,” who is “worshiped and glorified” together with the Father and the Son. The resulting Nicene-Constantinopolitan Creed remains the most broadly shared confession in Christendom, spoken in Orthodox, Roman Catholic, and numerous Protestant churches.",
      },
      {
        type: "p",
        text: "The Reformation left this settlement intact. The opening article of Luther’s Augsburg Confession (1530) affirms the Nicene doctrine of God. The Westminster Confession of Faith (1646) teaches that “in the unity of the Godhead there be three persons, of one substance, power, and eternity.” Anglican Articles, Methodist Articles of Religion, and Baptist confessions speak in the same voice. For how the Trinity sits alongside other shared beliefs, see our summary of [core Protestant doctrines](/protestantism/core-protestant-doctrines).",
      },
      {
        type: "h2",
        text: "Three errors the early church refused",
      },
      {
        type: "h3",
        text: "Modalism",
      },
      {
        type: "p",
        text: "Linked with Sabellius in the third century, modalism teaches that God is a single person who shows up in three successive roles: Father when creating, Son when redeeming, and Spirit when indwelling the church. Its simplicity is appealing, yet it has no good answer for a Son who prays to his Father, a Father whose voice sounds from heaven while the Son stands in the river, or a Jesus who promises to send another Counselor. Oneness Pentecostalism carries a form of this view today.",
      },
      {
        type: "h3",
        text: "Tritheism",
      },
      {
        type: "p",
        text: "Tritheism swings too far the other way, picturing Father, Son, and Spirit as three separate deities who work in close partnership. The distinctions survive, but the unity Scripture demands disappears. Christian worship is not directed toward a divine committee; it is offered to the one God.",
      },
      {
        type: "h3",
        text: "Arianism",
      },
      {
        type: "p",
        text: "Arius, a priest in Alexandria, taught that the Son was the first and greatest of God’s creatures, honored above all others but not eternal. His followers summed it up by saying there was once a time when the Son was not. Nicaea condemned the idea, since a Son who was merely created could not fully show us God or rescue us. Modern movements that describe Jesus as a god, yet not as God, echo the same claim. Our article [Is Jesus God?](/bible-study/is-jesus-god) examines the deity of Christ in more depth.",
      },
      {
        type: "h2",
        text: "Why analogies for the Trinity fall short",
      },
      {
        type: "p",
        text: "Illustrations are a teacher’s natural tool. People point to water appearing as ice, liquid, and vapor, to an egg’s shell, white, and yolk, or to one man who is at once a son, a husband, and a father. Every one of these captures a sliver of truth, and every one also drifts into an error just described. Water shifting from state to state is modalism, since one substance takes turns in different forms. The egg implies that God has three components, none of them fully God. The man with several roles is still a single person changing hats.",
      },
      {
        type: "p",
        text: "Analogies are not worthless; they can show a child that something may be three in one way and one in another. Growing believers, though, should learn where each image breaks down. Ultimately the surest guide is not something from nature but Scripture’s own pattern of speech, in which the Father sends, the Son is sent and obeys, the Spirit is poured out and bears witness, and all three receive worship as the one Lord.",
      },
      {
        type: "h2",
        text: "Why the doctrine of the Trinity matters",
      },
      {
        type: "ul",
        items: [
          "It reveals that love belongs to God’s very nature. Long before the world existed, the Father loved the Son in the Spirit, so God never needed creation in order to love.",
          "It is the shape of the gospel. The Father sends the Son, the Son gives himself for sinners, and the Spirit brings that rescue home to the heart. See [What Is the Gospel?](/protestantism/what-is-the-gospel) for how the pieces connect.",
          "It forms Christian prayer, which rises to the Father, through the Son, by the help of the Spirit (Romans 8:26).",
          "It protects who Jesus is. Take away the Trinity and either Jesus stops being God or the Father and the Son merge into one person.",
        ],
      },
      {
        type: "p",
        text: "Even in Genesis 1:26 God speaks in a way that suggests fullness within himself: “Let's make man in our image.” Christian readers have long taken such passages as early glimpses of what the New Testament later brings into the open. The Trinity, then, is no abstract riddle bolted onto the faith. It is simply who God is as he comes to us in Jesus Christ.",
      },
      {
        type: "h2",
        text: "Praying to the triune God",
      },
      {
        type: "p",
        text: "Father in heaven, you loved me long before I ever turned to you, and I thank you. Lord Jesus, eternal Son, you took on our humanity and gave your life for mine, and I thank you. Holy Spirit, you dwell within me and teach me to cry out to God as my Father, and I thank you. One God, blessed forever, receive the worship of my whole heart. Amen.",
      },
    ],
  },
  {
    pillar: "protestantism",
    slug: "who-is-the-holy-spirit",
    title: "Who Is the Holy Spirit? His Person, Deity, and Work",
    description:
      "Who is the Holy Spirit? A Protestant look at the Spirit as a divine person, his role in salvation, Scripture, and the church, and the debate over spiritual gifts.",
    keywords:
      "who is the holy spirit, role of the holy spirit, holy spirit as a person, spiritual gifts debate, cessationist and continuationist views",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "New article on the Holy Spirit’s person and work as understood across Protestant churches.",
    readMinutes: 11,
    faq: [
      {
        q: "Is the Holy Spirit a person or an impersonal force?",
        a: "The Bible portrays the Spirit as personal. He teaches and speaks, bears witness, prays on our behalf, can be lied to, and can be grieved (John 14:26; Acts 13:2; Ephesians 4:30), and no mere power can feel grief. The historic church confesses him as the third person of the Trinity.",
      },
      {
        q: "When does a believer receive the Holy Spirit?",
        a: "The majority Protestant view is that the Spirit comes to every Christian at conversion, because “if any man doesn't have the Spirit of Christ, he is not his” (Romans 8:9). Classical Pentecostals also teach a further experience, the baptism in the Spirit, normally accompanied by speaking in tongues.",
      },
      {
        q: "Are gifts like tongues and prophecy still given today?",
        a: "Protestants are divided here. Pentecostals and charismatics hold that every gift remains active. Cessationists think the sign gifts ceased when the apostolic era closed. A large number sit in between, receiving the gifts gladly while weighing them carefully against Scripture.",
      },
      {
        q: "What is the fruit of the Spirit?",
        a: "Paul names it in Galatians 5:22–23: love, joy, peace, patience, kindness, goodness, faith, gentleness, and self-control. This fruit is the Spirit’s own character taking shape in a believer, and all Christian traditions agree it outweighs any single gift.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Encyclopaedia Britannica — Holy Spirit",
        url: "https://www.britannica.com/topic/Holy-Spirit",
      },
      {
        label: "Encyclopaedia Britannica — Pentecostalism",
        url: "https://www.britannica.com/topic/Pentecostalism",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Many Christians find the Holy Spirit the hardest of the three divine persons to put into words. A father is easy to picture, and Jesus lived a human life in Galilee, but the Spirit can seem unseen and hard to pin down. The older English title “Holy Ghost” did not help matters. For some believers the Spirit is a warm feeling in worship; for others, a vague power. The Bible paints a far sharper portrait. The Holy Spirit is God himself, a personal presence who gives life, speaks in the Scriptures, joins believers to Christ, and equips the church for its work. What follows surveys the biblical teaching and notes where Protestant traditions agree and where they part.",
      },
      {
        type: "h2",
        text: "The Holy Spirit is a person",
      },
      {
        type: "p",
        text: "Jesus never refers to the Spirit as a thing. He promises “another Counselor” who “will be with you forever” (John 14:16), and the word another suggests someone of the same kind as Jesus. He adds that this Counselor “will teach you all things, and will remind you of all that I said to you” (John 14:26). Only a person teaches and reminds.",
      },
      {
        type: "ul",
        items: [
          "He speaks: “the Holy Spirit said, 'Separate Barnabas and Saul for me'” (Acts 13:2).",
          "He bears witness to Jesus (John 15:26) and confirms to believers “that we are children of God” (Romans 8:16).",
          "He intercedes “with groanings which can't be uttered” when we cannot find words to pray (Romans 8:26).",
          "He can be grieved: “Don't grieve the Holy Spirit of God, in whom you were sealed for the day of redemption” (Ephesians 4:30).",
          "He chooses, handing out gifts “to each one separately as he desires” (1 Corinthians 12:11).",
        ],
      },
      {
        type: "h2",
        text: "The Holy Spirit is fully divine",
      },
      {
        type: "p",
        text: "Scripture does not rank the Spirit as a lower being; it treats him as God. Peter tells Ananias that lying to the Holy Spirit amounts to lying “to God” (Acts 5:3–4). Paul calls believers “a temple of God” on the ground that “God's Spirit lives in you” (1 Corinthians 3:16). In Matthew 28:19 the Spirit shares the one divine name into which disciples are baptized. And he carries out works that belong to God alone: giving life, searching the deep things of God, and raising the dead.",
      },
      {
        type: "p",
        text: "When certain teachers in the fourth century claimed the Spirit was a created servant, the Council of Constantinople answered in AD 381. It expanded the Nicene Creed to confess the Spirit as “the Lord, the giver of life, who proceeds from the Father,” worshiped and glorified together with the Father and the Son. Later the Western church inserted “and the Son” (the filioque), and most Protestant churches received that wording. Our article [What Is the Trinity?](/protestantism/what-is-the-trinity) explains how the Spirit relates to the other two persons.",
      },
      {
        type: "h2",
        text: "The work of the Holy Spirit",
      },
      {
        type: "h3",
        text: "His work in salvation",
      },
      {
        type: "p",
        text: "Faith never arises apart from the Spirit. Jesus said he would “convict the world about sin, about righteousness, and about judgment” (John 16:8), and he told Nicodemus that no one can enter God’s kingdom without being “born of water and spirit” (John 3:5). Paul speaks of God saving us “through the washing of regeneration and renewing by the Holy Spirit” (Titus 3:5). It is the Spirit who gives sight to the blind, binds believers to Christ, and marks them as belonging to God. For that reason the Reformers, who championed salvation by grace through faith, were just as clear that faith itself comes as a gift of the Spirit.",
      },
      {
        type: "h3",
        text: "His work in Scripture",
      },
      {
        type: "p",
        text: "According to Peter, prophecy did not spring from human initiative; rather, “holy men of God spoke, being moved by the Holy Spirit” (2 Peter 1:21). Paul describes all Scripture as “God-breathed” (2 Timothy 3:16). John Calvin wrote of the Spirit’s “inner testimony,” meaning that the Spirit who inspired the Bible also convinces its readers that it truly is God’s Word. Protestants therefore hold that the Spirit does not route around Scripture with fresh revelations that rival it; he lights up and applies the words he has already given.",
      },
      {
        type: "h3",
        text: "His work in believers and the church",
      },
      {
        type: "p",
        text: "Over a lifetime the Spirit makes believers holy, growing in them “love, joy, peace, patience, kindness, goodness, faith, gentleness, and self-control” (Galatians 5:22–23). He gives courage to testify, as Jesus promised: “you will receive power when the Holy Spirit has come upon you” (Acts 1:8). He knits Christians into a single body (1 Corinthians 12:13). And he hands out gifts “for the profit of all” (1 Corinthians 12:7), among them teaching, service, encouragement, leadership, mercy, healing, and prophecy. When Paul urges believers to “be filled with the Spirit” (Ephesians 5:18), he is describing continual reliance, not a box checked once.",
      },
      {
        type: "h2",
        text: "Pentecost and the spiritual gifts debate",
      },
      {
        type: "p",
        text: "At Pentecost the disciples were filled with the Spirit and “began to speak with other languages” as he enabled them (Acts 2:4). Every Protestant church honors that day as the church’s birthday. Where they differ is on how much of what happened then believers should expect now. Earnest Christians who trust the Bible hold a range of positions, summarized below.",
      },
      {
        type: "ul",
        items: [
          "Pentecostal: Classical Pentecostalism, which spread quickly after the Azusa Street revival began in Los Angeles in 1906, teaches a baptism in the Spirit that follows conversion and is normally shown by speaking in tongues. Read more about the [Pentecostal tradition](/protestantism/pentecostal-church-tradition-explained).",
          "Charismatic: Starting around 1960, members of Episcopal, Lutheran, Catholic, and other churches welcomed tongues, prophecy, and healing, often without taking on the Pentecostal doctrine of a second blessing. See our overview of the [charismatic movement](/protestantism/charismatic-movement-protestant).",
          "Cessationist: Numerous Reformed, Presbyterian, Baptist, and Lutheran teachers, in the line of theologians like B. B. Warfield, argue that the miraculous sign gifts served to confirm the apostles and ceased when the New Testament was finished. They frequently appeal to 1 Corinthians 13:8, a verse each side interprets in its own way.",
          "Open but cautious: Many believers in the middle think God may still grant any gift, yet they refuse to treat tongues as a measure of maturity and stress orderly worship and testing prophecy against Scripture.",
        ],
      },
      {
        type: "p",
        text: "Each side contributes something valuable. Continuationists keep reminding the church that the Spirit is alive and at work, not a doctrine filed away. Cessationists protect the completeness and sufficiency of Scripture from claims of additional revelation. Paul’s own emphasis in 1 Corinthians 12–14 settles the priorities: gifts exist to strengthen others, and love is the more excellent way.",
      },
      {
        type: "h2",
        text: "Why it matters to know the Spirit",
      },
      {
        type: "p",
        text: "Because the Spirit is a person, Christians do more than hold beliefs about him; they have fellowship with him. No believer is ever abandoned, since Jesus said the Counselor would remain with his people and “be in you” (John 14:17). Growth in holiness is not a self-help program but the fruit he produces. Prayer need not be a performance, because he helps us in our weakness. And Christians across denominational lines can pursue unity, for there is “one body and one Spirit” (Ephesians 4:4).",
      },
      {
        type: "h2",
        text: "Praying for the Spirit’s help",
      },
      {
        type: "p",
        text: "Holy Spirit, Lord and giver of life, you opened my eyes to see Jesus, and I am grateful. Teach me as I read the Scriptures, grow your fruit in my character, and use any gifts you give me for the good of others. Guard me from grieving you, and fill me afresh today so that my life directs people to Christ. Amen.",
      },
    ],
  },
  {
    pillar: "protestantism",
    slug: "what-is-baptism",
    title: "What Is Baptism? Its Meaning and Protestant Views",
    description:
      "What is baptism? Its biblical meaning, infant vs believer’s baptism, immersion or sprinkling, and how Baptist, Lutheran, Reformed, and Methodist views differ.",
    keywords:
      "what is baptism, biblical meaning of baptism, believers baptism or infant baptism, baptism by immersion or sprinkling, is baptism required for salvation",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "New article comparing how Protestant churches teach and practice baptism.",
    readMinutes: 11,
    faq: [
      {
        q: "Is baptism necessary for salvation?",
        a: "The broad Protestant teaching is that we are saved by grace through faith (Ephesians 2:8–9); baptism is a command to obey, not a deed that earns God’s favor, which is why the thief on the cross could be promised paradise without it. Lutherans describe baptism as a means of grace by which God bestows forgiveness, while still holding that faith is what receives the gift.",
      },
      {
        q: "Why are babies baptized in some churches?",
        a: "Lutheran, Reformed, Presbyterian, Anglican, and Methodist churches treat baptism as the sign of God’s covenant promise, a promise that includes the children of believers (Acts 2:39) in the way circumcision did under the old covenant. They also cite the household baptisms recorded in Acts.",
      },
      {
        q: "Does sprinkling count as a valid baptism?",
        a: "Churches that baptize infants usually recognize sprinkling, pouring, and immersion alike. Baptists and many other evangelicals argue that immersion is the biblical mode, since the Greek verb means to dip and going under the water portrays burial and rising with Christ.",
      },
      {
        q: "If I was baptized as an infant, should I be baptized again?",
        a: "That turns on your own convictions and your congregation’s practice. Baptist churches typically ask those baptized as babies to receive believer’s baptism. Churches that baptize infants view any valid baptism in the triune name as unrepeatable. Speak with a pastor and work through Romans 6 and Colossians 2.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Encyclopaedia Britannica — Baptism",
        url: "https://www.britannica.com/topic/baptism",
      },
      {
        label: "Westminster Confession of Faith (chapter 28) — Of Baptism",
        url: "https://www.opc.org/wcf.html",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Baptism is among the most public things a church does, and among the most argued over. In one sanctuary a teenager is lowered beneath the water of a baptistery behind the pulpit as the room erupts in applause. In another, a congregation stands around a font while the minister pours water three times on the head of a dozing baby. Elsewhere, believers wade into a river on a warm afternoon. Each of these churches is following the same command from Jesus, and each takes baptism seriously. Still, they part ways over who should receive it, how it should be done, and what it accomplishes. Here we look first at what the New Testament says baptism means, then describe the leading Protestant positions evenly, so you can make sense of your own church’s practice and the practice down the street.",
      },
      {
        type: "h2",
        text: "Baptism defined simply",
      },
      {
        type: "p",
        text: "Baptism is the Christian rite of entry into the church, performed with water in the name of the triune God. Just before his ascension Jesus gave the instruction: “Go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit” (Matthew 28:19). Protestant churches recognize two ordinances or sacraments, and baptism stands beside the Lord’s Supper as one of them. The term itself derives from a Greek verb that means to dip, to plunge, or to wash.",
      },
      {
        type: "h2",
        text: "The meaning of baptism",
      },
      {
        type: "p",
        text: "For all their differences, Protestants draw on a shared set of apostolic images. Baptism speaks of being joined to Christ in his death and his rising; Paul says believers were buried with him through baptism so that, as Christ was raised, “we also might walk in newness of life” (Romans 6:4). It portrays the washing away of sin, as Ananias urged Saul to “be baptized, and wash away your sins” (Acts 22:16). It signals incorporation into the church, since “in one Spirit we were all baptized into one body” (1 Corinthians 12:13). And it serves as a mark of identity, for those “baptized into Christ have put on Christ” (Galatians 3:27).",
      },
      {
        type: "p",
        text: "Peter’s first letter contains a remarkable statement: baptism “now saves you,” not by scrubbing dirt off the body but as “the answer of a good conscience toward God” through Christ’s resurrection (1 Peter 3:21). He makes plain that water has no power of its own; what counts is the answer of faith and the risen Lord the rite points to. Exactly how to fit those words together with salvation by grace is the point at which the traditions diverge.",
      },
      {
        type: "h2",
        text: "Who is baptism for?",
      },
      {
        type: "h3",
        text: "Baptism of believers",
      },
      {
        type: "p",
        text: "Baptists, the majority of Pentecostals, Churches of Christ, numerous nondenominational churches, and Anabaptist groups such as the Mennonites baptize only people who confess faith for themselves. Their reasoning starts from the observation that each unambiguous New Testament case involves hearers who first believed. At Pentecost, “those who gladly received his word were baptized” (Acts 2:41), and the Ethiopian official, having just heard the good news, asked, “What is keeping me from being baptized?” (Acts 8:36). On this view baptism publicly declares a faith that already exists, a declaration no infant can make. The movement goes back to Zurich in January 1525, when the first Anabaptists baptized adults, and to the English Baptists of the early 1600s. Our guide to the [Baptist tradition](/protestantism/baptist-church-tradition-explained) tells more of that story.",
      },
      {
        type: "h3",
        text: "Baptism of infants",
      },
      {
        type: "p",
        text: "Lutheran, Reformed, Presbyterian, Anglican, and Methodist churches baptize adult converts and also the babies of believing parents. Their case rests on the claim that God’s covenant has always embraced children: boys in Israel were circumcised in infancy, and Colossians 2:11–12 connects circumcision with baptism. At Pentecost Peter declared, “the promise is to you, and to your children” (Acts 2:39), and Acts reports whole households receiving baptism, as when the jailer at Philippi “was immediately baptized, he and all his household” (Acts 16:33). These traditions add that baptizing infants shows grace arriving before any human response, and they look for baptized children to own the faith personally as they mature, frequently through confirmation.",
      },
      {
        type: "h2",
        text: "Immersion, pouring, or sprinkling?",
      },
      {
        type: "p",
        text: "Baptists hold that only immersion will do. They point to the sense of the Greek word, to the burial imagery of Romans 6 and Colossians 2:12, and to accounts of people going “down into the water” (Acts 8:38) or baptizing where “there was much water” (John 3:23), all of which in their reading imply going fully under. The Particular Baptists of England made immersion a defining conviction in their 1644 London Confession.",
      },
      {
        type: "p",
        text: "Churches that baptize infants generally accept all three modes. According to the Westminster Confession, dipping is not required, and baptism is properly given by pouring or sprinkling. Supporters observe that Scripture speaks of the Spirit being “poured out” and that Old Testament purification rites frequently used sprinkling. Even the Didache, an early Christian handbook usually dated to the late first or early second century, allowed water to be poured on the head when too little was available to immerse. Today many Lutheran, Anglican, and Methodist congregations will immerse when asked.",
      },
      {
        type: "h2",
        text: "Baptism in the major Protestant traditions",
      },
      {
        type: "ul",
        items: [
          "Baptist: an ordinance of obedience and public confession, reserved for believers and performed by immersion. It pictures regeneration but does not bring it about.",
          "Reformed and Presbyterian: a sacrament that signs and seals the covenant of grace. The Spirit genuinely offers what baptism represents, though its effect is not bound to the moment the water is applied, and salvation does not hang absolutely upon it. See the [Presbyterian tradition](/protestantism/presbyterian-church-tradition-explained).",
          "Lutheran: a means of grace through which God grants forgiveness and new birth by his Word joined to the water. Luther’s Small Catechism (1529) teaches that the water alone does not do this, but God’s Word with the water, together with faith that trusts that Word. See the [Lutheran tradition](/protestantism/lutheran-church-tradition-explained).",
          "Anglican: Article 27 of the Thirty-nine Articles describes baptism as a sign of regeneration through which those who receive it rightly are grafted into the church. Some Anglicans emphasize the sacrament’s objective grace, while evangelical Anglicans stress the faith that receives it. See the [Anglican tradition](/protestantism/anglican-episcopal-tradition-explained).",
          "Methodist: in John Wesley’s line, a sacrament of initiation and a means of grace, offered to adults and babies alike in whatever mode, in the expectation that a living faith and a holy life will grow from it. See the [Methodist tradition](/protestantism/methodist-wesleyan-tradition-explained).",
        ],
      },
      {
        type: "h2",
        text: "How baptism relates to salvation by grace",
      },
      {
        type: "p",
        text: "Historic Protestantism stands firmly on Paul’s teaching that salvation is “the gift of God, not of works” (Ephesians 2:8–9), received through faith so that nobody can boast. It follows that baptism is not a human achievement that wins God’s approval. Paul could even say, “Christ sent me not to baptize, but to preach the Good News” (1 Corinthians 1:17), an odd remark if the ceremony itself produced salvation. For most Protestants, baptism is the ordinary, commanded first act of obedience for a new believer, and to refuse it willfully would be no small thing.",
      },
      {
        type: "p",
        text: "Lutherans add a gentle correction: baptism is not our deed but God’s. Precisely because it is his gift, they say, it delivers what it promises, and faith receives it. Reformed believers call baptism a seal that confirms and strengthens faith. Baptists describe it as the first public step faith takes. Each of them agrees that baptism directs our gaze away from ourselves and toward Christ. To see why grace and faith sit at the heart of these discussions, read our explanation of [the five solas](/protestantism/five-solas-explained).",
      },
      {
        type: "h2",
        text: "Thinking about being baptized?",
      },
      {
        type: "p",
        text: "Ask a pastor to walk you through your church’s teaching and the reasons behind it. Take time with Romans 6, Acts 8, and Colossians 2. If you have put your trust in Christ but have never been baptized, do not hold back because of nerves or embarrassment; the question the Ethiopian asked is still worth asking. And if you were baptized as a child, thank God for the promise made over you and embrace it for yourself in faith.",
      },
      {
        type: "h2",
        text: "A prayer concerning baptism",
      },
      {
        type: "p",
        text: "Lord Jesus, you died and rose again for me, and I thank you. Whether my baptism lies ahead or was long ago, teach me to live as someone who is yours, finished with sin and alive to God. May the way I live agree with the promise of the water. Amen.",
      },
    ],
  },
  {
    pillar: "protestantism",
    slug: "what-is-heaven",
    title: "What Is Heaven? What the Bible Actually Teaches",
    description:
      "What is heaven like? A biblical guide to being with Christ at death, the resurrection of the body, and God’s promise of a new heavens and a new earth.",
    keywords:
      "what is heaven, what will heaven be like, bible teaching on heaven, new heaven and new earth, intermediate state after death, recognizing loved ones in heaven",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "New doctrinal article on the Christian hope of heaven and the coming new creation.",
    readMinutes: 10,
    faq: [
      {
        q: "Do believers go straight to heaven when they die?",
        a: "The common Protestant view is that a Christian’s soul enters Christ’s presence at the moment of death. Paul wrote that he preferred “to be absent from the body and to be at home with the Lord” (2 Corinthians 5:8). It is a conscious and joyful condition, though a temporary one, as believers await the raising of the body.",
      },
      {
        q: "Will we know each other in heaven?",
        a: "The Bible points that way. Jesus’ friends recognized him after he rose, and Paul consoles mourning Christians with the hope of reunion with believers who have died (1 Thessalonians 4:13–18). Our personal identities are redeemed, not wiped away.",
      },
      {
        q: "Won’t heaven get boring?",
        a: "Scripture describes the final state as a restored creation in which God’s servants “will serve him” and “see his face” (Revelation 22:3–4). Instead of drifting on clouds, the redeemed enjoy worship, purposeful work, friendship, and a never-ending discovery of who God is.",
      },
      {
        q: "Who will go to heaven?",
        a: "Protestant teaching holds that eternal life is a gift from God, received by trusting Jesus Christ rather than earned through good deeds. Everyone who relies on Christ is forgiven and brought into God’s presence on the basis of his death and resurrection.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Encyclopaedia Britannica — Heaven",
        url: "https://www.britannica.com/topic/heaven",
      },
      {
        label: "Heidelberg Catechism (Q&A 57–58) — resurrection and life everlasting",
        url: "https://www.crcna.org/welcome/beliefs/confessions/heidelberg-catechism",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Put the question “What is heaven like?” to a room full of people and the answers will vary widely: fluffy clouds and golden harps, gates made of pearl, lost relatives looking down from the sky, or just a hazy feeling of calm. Much of this imagery comes from comic strips and sympathy cards rather than from Scripture. What the Bible actually says is in some ways more restrained and in other ways far more exciting. It promises that a believer is with Christ immediately after death, and beyond that it promises something greater still: bodies raised from the grave and a renewed world in which God makes his home with his people forever. This article lays out the biblical doctrine of heaven so that hope can stand on God’s word instead of on speculation.",
      },
      {
        type: "h2",
        text: "How Scripture uses the word heaven",
      },
      {
        type: "p",
        text: "In the Bible, heaven can mean several things. At times it is simply the sky, where rain forms and birds soar. At other times it refers to the realm of the stars. Above all, though, it is the place where God dwells, the hidden reality in which his will is done without resistance. This is why Jesus taught his followers to ask that God’s will be done “on earth as it is in heaven.” Heaven is, first and foremost, the place of God’s presence, and Christians long to be where he is.",
      },
      {
        type: "p",
        text: "Jesus spoke of his Father’s house, with its “many homes,” as a place ready for guests, and he told his friends, “I am going to prepare a place for you” (John 14:2). The core of that promise is a relationship, as the next verse shows: “I will come again, and will receive you to myself; that where I am, you may be there also” (John 14:3). A heaven without Jesus would not be heaven.",
      },
      {
        type: "h2",
        text: "First stage: with Christ after death",
      },
      {
        type: "p",
        text: "The time between death and the final resurrection is what theologians call the “intermediate state.” According to the New Testament, believers who die pass at once into the Lord’s presence. On the cross Jesus assured the repentant thief, “today you will be with me in Paradise” (Luke 23:43). Paul, uncertain whether he would be executed, wrote that “to die is gain” and spoke of longing “to depart and be with Christ, which is far better” (Philippians 1:21, 23). In another letter he described believers as ready “to be absent from the body and to be at home with the Lord” (2 Corinthians 5:8).",
      },
      {
        type: "p",
        text: "Those who have died in Christ are aware and at rest in blessing. Hebrews pictures “the spirits of just men made perfect” assembled in “the heavenly Jerusalem” (Hebrews 12:22–23). The Westminster Confession teaches that the souls of the righteous are taken into the highest heavens, where they see God’s face as they await the complete redemption of their bodies. This is the view of most Protestants. A smaller number, sometimes speaking of “soul sleep,” regard death as an unconscious rest lasting until the resurrection; Luther at times used the image of sleep, though he did not mean the dead had ceased to exist. On either view, the next thing a believer knows is Christ.",
      },
      {
        type: "p",
        text: "Still, this first stage is not the final chapter. To be with Christ apart from the body is glorious, yet the Bible treats it as unfinished. The ultimate hope is larger.",
      },
      {
        type: "h2",
        text: "Second stage: the body raised",
      },
      {
        type: "p",
        text: "The Christian faith does not promise that souls will be freed from bodies for good. In the Apostles’ Creed believers confess “the resurrection of the body,” and Jesus’ own rising is the pattern. He invited his frightened disciples to touch him, since “a spirit doesn't have flesh and bones” (Luke 24:39). Paul names the risen Christ “the first fruits of those who are asleep” (1 Corinthians 15:20), the first sheaf of a harvest still to be gathered.",
      },
      {
        type: "p",
        text: "What kind of body will it be? Paul replies with a set of contrasts, comparing the body to a seed: what goes into the ground perishable, dishonored, and weak comes up imperishable, glorious, and strong. Sown as a natural body, “it is raised a spiritual body” (1 Corinthians 15:42–44). By spiritual he does not mean ghostlike but wholly enlivened by the Spirit of God. Christ will transform our lowly bodies “to be conformed to the body of his glory” (Philippians 3:21). The very same person will be raised, made whole and changed, free from illness, aging, and decline. John confesses that we cannot yet see the full picture, yet he is sure that when Christ appears “we will be like him” (1 John 3:2).",
      },
      {
        type: "h2",
        text: "Third stage: a new heaven and a new earth",
      },
      {
        type: "p",
        text: "At the close of the Bible, believers are not carried off to some far-away spiritual sphere. Instead, heaven descends. Isaiah recorded God’s promise, “behold, I create new heavens and a new earth” (Isaiah 65:17), and Peter told his readers that “we look for new heavens and a new earth, in which righteousness dwells” (2 Peter 3:13). Paul adds that the created order itself will be set free “from the bondage of decay” (Romans 8:21).",
      },
      {
        type: "p",
        text: "In [Revelation 21](/bible/revelation/21), John’s vision brings all of these promises together: “I saw a new heaven and a new earth” (Revelation 21:1), and a voice declared, “Behold, God's dwelling is with people, and he will dwell with them” (21:3). Then follows a promise that has consoled grieving people for centuries: God “will wipe away every tear from their eyes,” and death, mourning, and pain will be gone for good (21:4). The narrative that opened in a garden closes in a city-garden, the curse removed and God dwelling among his people with nothing in between.",
      },
      {
        type: "h2",
        text: "What will heaven be like?",
      },
      {
        type: "ul",
        items: [
          "We will behold God. “They will see his face” (Revelation 22:4). The church has named this the beatific vision, the highest delight of the redeemed.",
          "Evil will be banished. “There will be no curse any more” (Revelation 22:3). Sin, injustice, and death will have no place in the new creation.",
          "Life will be full of purpose. “His servants will serve him” and they “reign forever and ever” (Revelation 22:3, 5). Rest there means work freed from futility, not idleness.",
          "God’s family will be richly varied. John beheld “a great multitude... out of every nation and of all tribes, peoples, and languages” (Revelation 7:9).",
          "It will exceed anything we can picture: what “an eye didn't see, and an ear didn't hear” is what “God has prepared for those who love him” (1 Corinthians 2:9).",
        ],
      },
      {
        type: "p",
        text: "Scripture leaves certain questions unanswered, such as what our ordinary days will involve or how time will function. Sound teachers resist filling those blanks with guesswork or with accounts of near-death experiences, which are too fragile to bear the weight that only God’s Word can carry.",
      },
      {
        type: "h2",
        text: "How the hope of heaven shapes today",
      },
      {
        type: "p",
        text: "Paul tells believers that “our citizenship is in heaven,” and from there they await their Savior (Philippians 3:20). Far from making Christians indifferent to the present world, this hope has the reverse effect. If God intends to renew creation and raise bodies, then caring for people, for bodies, and for the earth matters right now. The Heidelberg Catechism finds comfort here, saying believers already sense in their hearts the beginning of eternal joy. Sorrow is real, yet Christians do not “grieve like the rest, who have no hope” (1 Thessalonians 4:13). Heaven is never a reward for good works; it is a gift received by faith in Jesus. See [What Is the Gospel?](/protestantism/what-is-the-gospel) for how that gift is offered, and our article on the [rapture and end times](/protestantism/rapture-and-end-times) for where Christ’s return fits in the story.",
      },
      {
        type: "h2",
        text: "A prayer of Christian hope",
      },
      {
        type: "p",
        text: "Lord Jesus, you went ahead of me to prepare a place, and I am thankful. In seasons of grief, remind me that death does not have the last word. In seasons of weariness, turn my eyes toward the day when you renew everything. Until that day, teach me to live as a citizen of your kingdom, and hold me near to you now and always. Amen.",
      },
    ],
  },
  {
    pillar: "protestantism",
    slug: "rapture-and-end-times",
    title: "The Rapture and End Times: How Protestants Differ",
    description:
      "What is the rapture? Pre-, mid-, and post-tribulation timing, the three millennium views, dispensationalism, and the shared hope all orthodox Protestants confess.",
    keywords:
      "rapture and end times, rapture meaning in the bible, pretribulation vs posttribulation rapture, three views of the millennium, dispensationalism and covenant theology, return of christ",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "New article comparing Protestant positions on the rapture, the millennium, and the return of Christ.",
    readMinutes: 11,
    faq: [
      {
        q: "Does the word “rapture” appear in the Bible?",
        a: "Not in English translations. The term derives from rapiemur, the Latin Vulgate’s rendering of “we will be caught up” in 1 Thessalonians 4:17. Christians agree that believers will be caught up to meet the Lord; the dispute concerns the timing and whether that event is distinct from the second coming.",
      },
      {
        q: "What does pre-tribulation rapture mean?",
        a: "It is the position, common among dispensational evangelicals, that Christ will take believers off the earth before a seven-year tribulation and later return visibly with them. Other Christians place the rapture at the tribulation’s midpoint or at its close.",
      },
      {
        q: "Is it possible to know when Jesus will return?",
        a: "It is not. Jesus said, “no one knows of that day and hour, not even the angels of heaven, but my Father only” (Matthew 24:36). Every predicted date so far has come and gone, and the Bible asks believers to stay ready instead of doing arithmetic.",
      },
      {
        q: "Must a Christian believe in the rapture?",
        a: "Historic Christianity confesses that Christ will personally return, raise the dead, and judge the world. Particular positions on when the rapture happens or what the millennium means are secondary questions on which faithful Protestants disagree.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Encyclopaedia Britannica — Dispensationalism",
        url: "https://www.britannica.com/topic/dispensationalism",
      },
      {
        label: "Westminster Confession of Faith (chapters 32–33) — the resurrection and last judgment",
        url: "https://www.opc.org/wcf.html",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "The end times inspire more books, sermon series, and heated late-night conversations than almost any other subject. Best-selling novels and movies have turned the rapture into everyday vocabulary, and each new conflict in the Middle East seems to produce a fresh round of prophecy charts. Meanwhile, plenty of people in the pews are simply puzzled. Are the rapture and the second coming one event or two? What exactly is the tribulation? Why does one preacher speak of a coming thousand-year reign while another insists we are living in the millennium already? This article explains the terms, presents the leading Protestant views as evenhandedly as possible, and then points to the much broader territory every orthodox Christian holds in common.",
      },
      {
        type: "h2",
        text: "Common ground among orthodox Protestants",
      },
      {
        type: "p",
        text: "Starting with agreement makes the disagreements easier to place. The Apostles’ Creed declares that Christ “will come to judge the living and the dead,” and every major Protestant confession says the same. As Jesus ascended, angels assured the watching disciples that this same Jesus “will come back in the same way” they had seen him go (Acts 1:11). He will return in person, in his body, and in plain sight.",
      },
      {
        type: "ul",
        items: [
          "Christ will come back in glory, and the nations will see the Son of Man arriving on the clouds “with power and great glory” (Matthew 24:30).",
          "The dead will rise, for “all who are in the tombs will hear his voice, and will come out” (John 5:28–29).",
          "A final judgment is coming: “we must all be revealed before the judgment seat of Christ” (2 Corinthians 5:10), on the day God has fixed to “judge the world in righteousness” (Acts 17:31).",
          "God will renew everything, creating new heavens and a new earth where his people will live with him forever. Read [What Is Heaven?](/protestantism/what-is-heaven).",
          "Nobody knows the date, so Christians are summoned to readiness, faithfulness, and hope.",
        ],
      },
      {
        type: "h2",
        text: "The rapture defined",
      },
      {
        type: "p",
        text: "Everything starts with [1 Thessalonians 4](/bible/1-thessalonians/4), where Paul says the Lord will come down from heaven with a shout and a trumpet blast. Those who died in Christ rise first, and then living believers “will be caught up together with them in the clouds, to meet the Lord in the air” (1 Thessalonians 4:16–17), so that they remain with him forever. In 1 Corinthians 15:52 Paul says it will occur “in the twinkling of an eye, at the last trumpet.”",
      },
      {
        type: "p",
        text: "Our English word rapture is borrowed from the Latin rapiemur, meaning “we will be caught up.” All Christians who accept the Bible’s authority agree that believers alive at that moment will be caught up to meet the Lord. The real question is when. Is the catching up a distinct event that comes before Christ’s visible appearing, or is it one aspect of a single return? The answer depends heavily on how one reads the “tribulation,” the time of severe distress Jesus called “great suffering, such as has not been from the beginning of the world until now” (Matthew 24:21).",
      },
      {
        type: "h2",
        text: "Timing views: pre-, mid-, and post-tribulation",
      },
      {
        type: "ul",
        items: [
          "Pre-tribulation: the church is taken up before a seven-year tribulation, which is frequently tied to the “one week” of Daniel 9:27. Advocates cite the assurance that believers are not appointed “to wrath” (1 Thessalonians 5:9) and the promise of being kept “from the hour of testing” (Revelation 3:10), and they distinguish Christ coming for his saints at the rapture from his coming with them at the second advent.",
          "Mid-tribulation: believers are taken up at the halfway point of the seven years, ahead of the harshest judgments, an idea some connect with the “middle of the week” in Daniel 9:27 or with the last trumpet. Relatively few hold it today.",
          "Pre-wrath: a closely related position that puts the rapture well into the tribulation yet before God pours out his final wrath.",
          "Post-tribulation: the church endures the tribulation, and believers are caught up at Christ’s one visible return, rising to greet him in the air and escorting him back to earth, much as townspeople once went out to meet a visiting king. Proponents observe that Matthew 24:31 puts the gathering of the elect after the tribulation and that 2 Thessalonians 2:3 says the rebellion must come first.",
        ],
      },
      {
        type: "p",
        text: "Many amillennial and postmillennial believers set aside the popular rapture framework entirely, reading 1 Thessalonians 4 as a description of the general resurrection that accompanies the one second coming.",
      },
      {
        type: "h2",
        text: "The three millennial views",
      },
      {
        type: "p",
        text: "In [Revelation 20](/bible/revelation/20), John sees saints who “lived and reigned with Christ for a thousand years” (Revelation 20:4). Interpretations of that passage sort Protestants into three principal positions.",
      },
      {
        type: "h3",
        text: "Premillennialism",
      },
      {
        type: "p",
        text: "In this view Christ comes back before (pre-) the millennium and rules on earth for a literal thousand years or an extended era prior to the last judgment. Historic premillennialism, found among some early church fathers and defended in the twentieth century by scholars like George Eldon Ladd, usually locates the rapture at the end of the tribulation. Dispensational premillennialism typically teaches a pre-tribulation rapture.",
      },
      {
        type: "h3",
        text: "Amillennialism",
      },
      {
        type: "p",
        text: "Here the thousand years stands for the present age between the first and second comings of Christ, in which he reigns from heaven and departed believers reign with him. Influenced by Augustine’s City of God, this reading has long been widespread in Lutheran, Reformed, and Anglican churches. Article 17 of the Augsburg Confession (1530) rejects the notion that the saints will hold an earthly kingdom before the dead are raised.",
      },
      {
        type: "h3",
        text: "Postmillennialism",
      },
      {
        type: "p",
        text: "According to this position Christ returns after (post-) an extended age during which the gospel advances and Christian faith transforms much of the world. Many Puritans embraced this optimistic outlook, as did Jonathan Edwards and a host of nineteenth-century American evangelicals who tied it to missionary work and social reform. Its popularity waned after the two world wars, though some Reformed circles still defend it.",
      },
      {
        type: "h2",
        text: "What dispensationalism teaches",
      },
      {
        type: "p",
        text: "Dispensationalism is an interpretive framework worked out in the 1830s by John Nelson Darby, a prominent figure among the Plymouth Brethren. It separates history into a series of eras, or dispensations, and draws a sharp line between God’s purposes for Israel and his purposes for the church. American Bible conferences spread it widely, and the Scofield Reference Bible of 1909 did even more. Decades later, Hal Lindsey’s The Late Great Planet Earth (1970) and the Left Behind series, launched in 1995, carried the pre-tribulation outlook to millions of readers. It remains common in Baptist, Bible church, and many Pentecostal settings, while some evangelicals hold a revised “progressive dispensational” view. Covenant theology, the framework of Reformed and Presbyterian churches, sees greater continuity between Israel and the church. For related Reformed emphases, see our comparison of [Calvinism vs Arminianism](/protestantism/calvinism-vs-arminianism).",
      },
      {
        type: "h2",
        text: "Why date-setting is a mistake",
      },
      {
        type: "p",
        text: "Jesus left no room for doubt when he said that the day and hour are known by “my Father only” (Matthew 24:36). Just before his ascension he also told the apostles that the “times or seasons” belong to the Father’s authority, not theirs to know (Acts 1:7). The record of failed forecasts is long. Followers of William Miller looked for Christ in 1843 and again on October 22, 1844, the date later called the Great Disappointment. Radio host Harold Camping named May 21, 2011, and he too was mistaken. Predictions like these shake believers, deceive the vulnerable, and hand skeptics a reason to scoff.",
      },
      {
        type: "p",
        text: "The Bible’s stress falls on being prepared, not on guessing: “be ready, for in an hour that you don't expect, the Son of Man will come” (Matthew 24:44). Even the waiting is a mercy: the Lord delays because he does not want anyone to perish and longs for all “to come to repentance” (2 Peter 3:9).",
      },
      {
        type: "h2",
        text: "Waiting with hope",
      },
      {
        type: "p",
        text: "When Paul finished describing how believers will be caught up, he did not hand his readers a chart; he gave them a pastoral charge: “comfort one another with these words” (1 Thessalonians 4:18). Christians of every end-times persuasion can offer one another that comfort and join in the church’s most ancient prayer, voiced in the Bible’s final chapter: “Yes, come, Lord Jesus” (Revelation 22:20). Keep your views with humility, show love to those who interpret the details another way, and fix your attention on “the blessed hope,” the glorious appearing of our God and Savior Jesus Christ (Titus 2:13).",
      },
      {
        type: "h2",
        text: "Praying for Christ’s return",
      },
      {
        type: "p",
        text: "Lord Jesus, I trust your promise that you will come again. Keep me alert and faithful, free from fretting over dates and news reports, and occupied with the tasks you have entrusted to me. Console all who mourn with the hope of resurrection, and prepare me to greet you gladly. Come, Lord Jesus. Amen.",
      },
    ],
  },
];
