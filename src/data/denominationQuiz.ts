/**
 * "Which Protestant denomination am I?" — free, client-side quiz.
 * Each answer adds points to one or more traditions; the highest total is the closest match.
 */

export type TraditionId =
  | "lutheran"
  | "reformed"
  | "anglican"
  | "baptist"
  | "methodist"
  | "pentecostal"
  | "nondenominational"
  | "anabaptist";

export type DenominationTradition = {
  id: TraditionId;
  name: string;
  summary: string;
  /** Distinctives shown on the result card. */
  marks: string[];
  /** Main guide for this tradition. */
  guide: { label: string; to: string };
  /** Further reading for this result. */
  more: { label: string; to: string }[];
};

export const DENOMINATION_TRADITIONS: Record<TraditionId, DenominationTradition> = {
  lutheran: {
    id: "lutheran",
    name: "Lutheran",
    summary:
      "You value grace as God’s gift received by faith, a liturgy that keeps the historic shape of worship, and sacraments where Christ is truly present.",
    marks: [
      "Law and gospel at the heart of preaching",
      "Christ’s real presence in the Lord’s Supper",
      "Infant baptism and a historic liturgy",
    ],
    guide: { label: "Lutheran tradition explained", to: "/protestantism/lutheran-church-tradition-explained/" },
    more: [
      { label: "Augsburg Confession", to: "/protestantism/augsburg-confession/" },
      { label: "Lutheran vs Catholic", to: "/protestantism/lutheran-vs-catholic/" },
      { label: "Martin Luther biography", to: "/protestantism/martin-luther-biography/" },
    ],
  },
  reformed: {
    id: "reformed",
    name: "Reformed / Presbyterian",
    summary:
      "You are drawn to God’s sovereignty in salvation, careful teaching from the whole Bible, confessions of faith, and churches led by elders.",
    marks: [
      "God’s sovereign grace and covenant theology",
      "Historic confessions such as Westminster or Heidelberg",
      "Elder-led church government",
    ],
    guide: { label: "Presbyterian tradition explained", to: "/protestantism/presbyterian-church-tradition-explained/" },
    more: [
      { label: "Reformed and Calvinist tradition", to: "/protestantism/reformed-calvinist-tradition-explained/" },
      { label: "Westminster Confession of Faith", to: "/protestantism/westminster-confession-of-faith/" },
      { label: "Reformed vs Lutheran", to: "/protestantism/reformed-vs-lutheran/" },
    ],
  },
  anglican: {
    id: "anglican",
    name: "Anglican / Episcopal",
    summary:
      "You love prayer-book worship, the church year, and a tradition that holds Reformation convictions together with ancient forms of worship.",
    marks: [
      "Book of Common Prayer and the church calendar",
      "Bishops, priests, and deacons",
      "A broad tradition with evangelical and catholic wings",
    ],
    guide: { label: "Anglican and Episcopal tradition", to: "/protestantism/anglican-episcopal-tradition-explained/" },
    more: [
      { label: "Is the Anglican Church Protestant?", to: "/protestantism/is-the-anglican-church-protestant/" },
      { label: "Thirty-Nine Articles", to: "/protestantism/thirty-nine-articles/" },
      { label: "Anglican vs Catholic", to: "/protestantism/anglican-vs-catholic/" },
    ],
  },
  baptist: {
    id: "baptist",
    name: "Baptist",
    summary:
      "You believe baptism follows personal faith, that each local church governs itself under Christ, and that preaching the Bible comes first.",
    marks: [
      "Believer’s baptism by immersion",
      "Autonomous, congregation-led local churches",
      "Strong emphasis on preaching and evangelism",
    ],
    guide: { label: "Baptist tradition explained", to: "/protestantism/baptist-church-tradition-explained/" },
    more: [
      { label: "Baptist vs Protestant", to: "/protestantism/baptist-vs-protestant/" },
      { label: "Baptist vs Presbyterian", to: "/protestantism/baptist-vs-presbyterian/" },
      { label: "1689 London Baptist Confession", to: "/protestantism/london-baptist-confession-1689/" },
      { label: "Infant vs believer’s baptism", to: "/protestantism/infant-baptism-vs-believers-baptism/" },
    ],
  },
  methodist: {
    id: "methodist",
    name: "Methodist / Wesleyan",
    summary:
      "You care about grace offered to all, a warm personal faith, growth in holiness, and Christian love shown in service to neighbors.",
    marks: [
      "Grace for all and freedom to respond",
      "Holiness and practical discipleship",
      "Connected churches, hymns, and social care",
    ],
    guide: { label: "Methodist and Wesleyan tradition", to: "/protestantism/methodist-wesleyan-tradition-explained/" },
    more: [
      { label: "Methodist vs Baptist", to: "/protestantism/methodist-vs-baptist/" },
      { label: "John Wesley biography", to: "/protestantism/john-wesley-biography/" },
      { label: "Calvinism vs Arminianism", to: "/protestantism/calvinism-vs-arminianism/" },
    ],
  },
  pentecostal: {
    id: "pentecostal",
    name: "Pentecostal / Charismatic",
    summary:
      "You expect the Holy Spirit to work powerfully today — in vibrant worship, spiritual gifts, healing prayer, and bold witness.",
    marks: [
      "Baptism in the Holy Spirit and spiritual gifts",
      "Expressive, Spirit-led worship",
      "Prayer for healing and mission zeal",
    ],
    guide: { label: "Pentecostal tradition explained", to: "/protestantism/pentecostal-church-tradition-explained/" },
    more: [
      { label: "Pentecostal vs Baptist", to: "/protestantism/pentecostal-vs-baptist/" },
      { label: "The charismatic movement", to: "/protestantism/charismatic-movement-protestant/" },
      { label: "Who is the Holy Spirit?", to: "/protestantism/who-is-the-holy-spirit/" },
    ],
  },
  nondenominational: {
    id: "nondenominational",
    name: "Nondenominational evangelical",
    summary:
      "You want a Bible-centered church with contemporary worship and a focus on Jesus and the gospel, without strong ties to a denominational label.",
    marks: [
      "Bible teaching and a personal relationship with Jesus",
      "Contemporary worship and flexible structures",
      "Local church independence",
    ],
    guide: { label: "Nondenominational churches explained", to: "/protestantism/independent-nondenominational-churches/" },
    more: [
      { label: "Are nondenominational churches Protestant?", to: "/protestantism/is-nondenominational-protestant/" },
      { label: "Evangelical vs Protestant", to: "/protestantism/evangelical-vs-protestant/" },
      { label: "What is the gospel?", to: "/protestantism/what-is-the-gospel/" },
    ],
  },
  anabaptist: {
    id: "anabaptist",
    name: "Anabaptist / Mennonite",
    summary:
      "You are drawn to simple, community-centered discipleship, peacemaking, and following the Sermon on the Mount in daily life.",
    marks: [
      "Believer’s baptism and committed community",
      "Peace and nonviolence",
      "Simplicity and service",
    ],
    guide: { label: "Anabaptist and Mennonite tradition", to: "/protestantism/anabaptist-mennonite-tradition-explained/" },
    more: [
      { label: "Quaker (Friends) tradition", to: "/protestantism/quaker-friends-church-tradition/" },
      { label: "Infant vs believer’s baptism", to: "/protestantism/infant-baptism-vs-believers-baptism/" },
      { label: "The Beatitudes", to: "/bible-study/the-beatitudes/" },
    ],
  },
};

export type QuizOption = { label: string; points: Partial<Record<TraditionId, number>> };
export type QuizQuestion = { id: string; question: string; options: QuizOption[] };

export const DENOMINATION_QUIZ: QuizQuestion[] = [
  {
    id: "worship",
    question: "Which Sunday service feels most like home to you?",
    options: [
      { label: "A historic liturgy with set prayers, readings, and Communion", points: { lutheran: 2, anglican: 3 } },
      { label: "Psalms and hymns with a long, careful sermon", points: { reformed: 3, baptist: 1 } },
      { label: "Hymns and a heartfelt sermon calling for a response", points: { baptist: 2, methodist: 2 } },
      { label: "Contemporary worship band and practical Bible teaching", points: { nondenominational: 3, pentecostal: 1 } },
      { label: "Expressive praise with room for the Spirit to move", points: { pentecostal: 3 } },
      { label: "A simple gathering, with shared silence and testimony", points: { anabaptist: 3 } },
    ],
  },
  {
    id: "baptism",
    question: "Who should be baptized?",
    options: [
      { label: "Infants of believers as well as adult converts", points: { lutheran: 2, reformed: 2, anglican: 2, methodist: 2 } },
      { label: "Only people who personally confess faith in Christ", points: { baptist: 3, pentecostal: 1, nondenominational: 1, anabaptist: 2 } },
      { label: "I’m not sure — I’d follow my church’s practice", points: { nondenominational: 1, methodist: 1 } },
    ],
  },
  {
    id: "supper",
    question: "What happens at the Lord’s Supper?",
    options: [
      { label: "Christ’s body and blood are truly present in, with, and under the bread and wine", points: { lutheran: 3, anglican: 1 } },
      { label: "Christ is spiritually present and feeds believers by faith", points: { reformed: 3, anglican: 2, methodist: 1 } },
      { label: "It is a memorial meal that remembers Christ’s death", points: { baptist: 2, nondenominational: 2, pentecostal: 1, anabaptist: 1 } },
      { label: "It is a means of grace open to all who seek Christ", points: { methodist: 3 } },
    ],
  },
  {
    id: "salvation",
    question: "How do you see God’s role and ours in salvation?",
    options: [
      { label: "God chooses and brings his people to faith by sovereign grace", points: { reformed: 3, baptist: 1 } },
      { label: "Grace is offered to all, and people can freely respond or resist", points: { methodist: 3, pentecostal: 1, nondenominational: 1 } },
      { label: "God gives faith through Word and sacrament — I don’t try to solve the mystery", points: { lutheran: 3, anglican: 1 } },
      { label: "Faith is shown by a changed, obedient life in community", points: { anabaptist: 3 } },
    ],
  },
  {
    id: "spirit",
    question: "What do you believe about gifts like tongues, prophecy, and healing today?",
    options: [
      { label: "They are active today and should be expected", points: { pentecostal: 3, nondenominational: 1 } },
      { label: "God can work this way, but with caution and order", points: { methodist: 1, anglican: 1, nondenominational: 1 } },
      { label: "Those sign gifts served the apostolic age", points: { reformed: 2, baptist: 2, lutheran: 1 } },
    ],
  },
  {
    id: "government",
    question: "Who should lead and make decisions in a church?",
    options: [
      { label: "Bishops in historic succession", points: { anglican: 3, methodist: 1 } },
      { label: "Elders, joined in regional presbyteries", points: { reformed: 3 } },
      { label: "The congregation, under Christ, with pastors and deacons", points: { baptist: 3, anabaptist: 1 } },
      { label: "A lead pastor and team, independent of any denomination", points: { nondenominational: 3, pentecostal: 1 } },
      { label: "A synod or conference that connects churches together", points: { lutheran: 2, methodist: 2 } },
    ],
  },
  {
    id: "calendar",
    question: "How much does the church year (Advent, Lent, Holy Week) matter to you?",
    options: [
      { label: "A lot — it shapes my prayer and worship all year", points: { anglican: 3, lutheran: 2, methodist: 1 } },
      { label: "Christmas and Easter, with Advent and Lent as optional", points: { methodist: 1, reformed: 1, nondenominational: 1 } },
      { label: "Very little — every Sunday is the Lord’s Day", points: { baptist: 2, pentecostal: 1, reformed: 1, anabaptist: 1 } },
    ],
  },
  {
    id: "confessions",
    question: "How do you feel about historic creeds and confessions?",
    options: [
      { label: "They are faithful summaries I’m glad to confess", points: { reformed: 3, lutheran: 3, anglican: 1 } },
      { label: "Helpful, but the Bible alone binds my conscience", points: { baptist: 2, nondenominational: 2, pentecostal: 1 } },
      { label: "I prefer a short statement of faith and a living testimony", points: { pentecostal: 2, anabaptist: 2, methodist: 1 } },
    ],
  },
  {
    id: "holiness",
    question: "Which emphasis in the Christian life speaks to you most?",
    options: [
      { label: "Resting in God’s grace and forgiveness every day", points: { lutheran: 3 } },
      { label: "Growing in holiness and perfect love", points: { methodist: 3 } },
      { label: "Studying Scripture and sound doctrine", points: { reformed: 2, baptist: 2 } },
      { label: "Being filled with the Spirit and sharing my faith", points: { pentecostal: 3, nondenominational: 1 } },
      { label: "Living simply, serving others, and making peace", points: { anabaptist: 3 } },
    ],
  },
  {
    id: "society",
    question: "How should Christians relate to government and military service?",
    options: [
      { label: "Serve faithfully as citizens — God works through rulers too", points: { lutheran: 1, reformed: 1, anglican: 1, baptist: 1, methodist: 1 } },
      { label: "Bring every area of life under Christ’s lordship", points: { reformed: 2 } },
      { label: "Follow Jesus’ way of nonviolence, even at a cost", points: { anabaptist: 3 } },
      { label: "Focus on evangelism and the local church first", points: { nondenominational: 2, pentecostal: 2, baptist: 1 } },
    ],
  },
  {
    id: "music",
    question: "Which music helps you worship best?",
    options: [
      { label: "Chant, organ, and classic choral music", points: { anglican: 3, lutheran: 1 } },
      { label: "Rich hymns and metrical psalms", points: { reformed: 2, methodist: 2, baptist: 1 } },
      { label: "Modern worship songs", points: { nondenominational: 2, pentecostal: 2 } },
      { label: "Simple congregational singing, often unaccompanied", points: { anabaptist: 3, reformed: 1 } },
    ],
  },
  {
    id: "church-size",
    question: "What kind of church community do you want?",
    options: [
      { label: "Part of a historic, worldwide communion", points: { anglican: 2, lutheran: 2, methodist: 1 } },
      { label: "A confessional church with clear teaching", points: { reformed: 2, lutheran: 1, baptist: 1 } },
      { label: "A lively, growing church with many ministries", points: { nondenominational: 2, pentecostal: 2, baptist: 1 } },
      { label: "A close-knit fellowship that shares life together", points: { anabaptist: 2, methodist: 1 } },
    ],
  },
];

export function scoreDenominationQuiz(answers: Record<string, number>): { id: TraditionId; score: number }[] {
  const totals = Object.fromEntries(Object.keys(DENOMINATION_TRADITIONS).map((k) => [k, 0])) as Record<TraditionId, number>;
  for (const q of DENOMINATION_QUIZ) {
    const idx = answers[q.id];
    if (idx === undefined) continue;
    const opt = q.options[idx];
    if (!opt) continue;
    for (const [t, p] of Object.entries(opt.points)) totals[t as TraditionId] += p ?? 0;
  }
  return (Object.entries(totals) as [TraditionId, number][])
    .map(([id, score]) => ({ id, score }))
    .sort((a, b) => b.score - a.score);
}

export const DENOMINATION_QUIZ_FAQS = [
  {
    question: "How does the “Which Protestant denomination am I?” quiz work?",
    answer:
      "You answer 12 questions about worship, baptism, the Lord’s Supper, salvation, spiritual gifts, church leadership, and daily discipleship. Each answer adds points to the Protestant traditions that teach or practice it, and the quiz shows your closest match plus two runners-up with guides to read next.",
  },
  {
    question: "Is this quiz an official test from any church?",
    answer:
      "No. It is a free learning tool from Protestant Guide. Real congregations vary, and many Christians feel at home in more than one tradition. Use your result as a starting point, then read the guides, visit a local church, and talk with its pastor about what they teach.",
  },
  {
    question: "Which Protestant traditions are included?",
    answer:
      "Eight broad families: Lutheran, Reformed or Presbyterian, Anglican or Episcopal, Baptist, Methodist or Wesleyan, Pentecostal or Charismatic, nondenominational evangelical, and Anabaptist or Mennonite. Together they cover the large majority of Protestant churches in the United States and worldwide.",
  },
  {
    question: "What if my result surprises me?",
    answer:
      "That is common. Many believers hold beliefs from more than one tradition, and denominations themselves differ inside (for example LCMS and ELCA Lutherans, or PCA and PCUSA Presbyterians). Look at your top two or three results and read how they compare on the points that matter most to you.",
  },
  {
    question: "Do you store my answers?",
    answer:
      "No. The quiz runs entirely in your browser. Your answers are not sent to our servers or saved to an account.",
  },
];
