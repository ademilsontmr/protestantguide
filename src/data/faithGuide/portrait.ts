import { resultLevels, type ResultLevel } from "@/data/quizQuestions";
import type { AreaKey, AreaScores, Verse } from "./types";

/** Which quiz questions (0-based, end exclusive) belong to each area. */
const AREA_RANGE: Record<AreaKey, [number, number]> = {
  worship: [0, 7],
  prayer: [7, 14],
  doctrine: [14, 20],
  habits: [20, 26],
  witness: [26, 30],
};

export const AREA_KEYS = Object.keys(AREA_RANGE) as AreaKey[];

type AreaInfo = {
  label: string;
  /** Used inside a sentence. */
  phrase: string;
  about: string;
  strong: string;
  growing: string;
  tender: string;
  verse: Verse;
  prayer: string;
  companion: { name: string; years: string; story: string; path: string };
  reading: { title: string; path: string }[];
  week: { title: string; action: string; passage: string }[];
};

export const AREAS: Record<AreaKey, AreaInfo> = {
  worship: {
    label: "Worship and church",
    phrase: "worship and church life",
    about: "Gathering with God’s people, singing, listening, serving and belonging.",
    strong:
      "The church is home for you, not an event you visit. Look around this Sunday for the person who is standing alone. You know how to welcome them.",
    growing:
      "You have a place among God’s people, and there is room to be known there. One steady friendship at church often changes everything else.",
    tender:
      "Perhaps you are far from a church, new to one, or carrying a hurt that a church caused. Christ has not closed the door, and you do not have to walk back in alone.",
    verse: {
      ref: "Hebrews 10:24",
      at: "hebrews/10:24",
      text: "Let’s consider how to provoke one another to love and good works…",
    },
    prayer:
      "Father, thank you that you never meant me to follow Jesus alone. Give me a church where your word is opened and your people are kind. Heal what past hurts have left in me. Make me someone who notices the lonely, sings from the heart and stays. In Jesus’ name, amen.",
    companion: {
      name: "Charles Spurgeon",
      years: "1834–1892",
      story:
        "Spurgeon preached to thousands in London every week, and he also lived through long seasons of depression. He told his people so, plainly. He is good company for anyone who loves the church and still comes to it tired.",
      path: "/protestantism/charles-spurgeon-biography/",
    },
    reading: [
      { title: "Everyday discipleship", path: "/christian-living/everyday-discipleship-christian-life/" },
      { title: "The Apostles’ Creed, line by line", path: "/protestantism/apostles-creed-meaning/" },
      { title: "Bible verses about friendship", path: "/bible-guides/bible-verses-about-friendship/" },
    ],
    week: [
      { title: "Come as you are", action: "Attend a service this Sunday. Arrive ten minutes early and sit quietly before it begins.", passage: "Psalm 100" },
      { title: "Remember why", action: "Read how the first Christians lived together and note one thing you long for.", passage: "Acts 2:42-47" },
      { title: "Encourage one person", action: "Send a short message to someone from church and tell them what you appreciate in them.", passage: "Hebrews 10:19-25" },
      { title: "Bring the hurt to God", action: "If a church has wounded you, tell God honestly. If not, pray for someone it has.", passage: "Psalm 55" },
      { title: "Find a smaller table", action: "Ask about a small group or Bible study and choose a date to visit.", passage: "Romans 12:3-13" },
      { title: "Pray for your pastors", action: "Pray by name for those who teach, and for the volunteers nobody thanks.", passage: "1 Thessalonians 5:12-24" },
      { title: "Prepare to rest", action: "Finish one chore early so that tomorrow has room for worship.", passage: "Psalm 122" },
    ],
  },
  prayer: {
    label: "Prayer",
    phrase: "prayer",
    about: "Talking with God honestly: praise, confession, thanks and asking.",
    strong:
      "You speak with God as someone who expects to be heard. Keep that quiet place, and let a younger believer pray beside you.",
    growing:
      "You already turn to God, though perhaps in bursts. A small, fixed time will serve you better than a long time you keep postponing.",
    tender:
      "If prayer feels dry or strange, you are not disqualified. When the disciples did not know how to pray, Jesus did not scold them. He gave them words.",
    verse: {
      ref: "Philippians 4:6",
      at: "philippians/4:6",
      text: "In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God.",
    },
    prayer:
      "Father, I do not always know what to say to you. Thank you that Jesus taught his friends to pray, and that your Spirit helps me when words run out. Meet me tomorrow in the few minutes I can give. Teach me to speak honestly and to listen. In Jesus’ name, amen.",
    companion: {
      name: "Martin Luther",
      years: "1483–1546",
      story:
        "When Luther’s barber asked him how to pray, Luther wrote him a small book, A Simple Way to Pray (1535). He suggested taking the Lord’s Prayer one line at a time and letting each line start a conversation with God.",
      path: "/protestantism/martin-luther-biography/",
    },
    reading: [
      { title: "How to pray", path: "/prayers/how-to-pray/" },
      { title: "The Lord’s Prayer explained", path: "/prayers/lords-prayer-meaning/" },
      { title: "A prayer for anxiety and peace", path: "/prayers/prayer-for-anxiety-and-peace/" },
    ],
    week: [
      { title: "Begin with Father", action: "Pray the Lord’s Prayer slowly, pausing after every line.", passage: "Matthew 6:5-15" },
      { title: "Give thanks", action: "Write down five gifts from the last day and thank God for each one.", passage: "Psalm 103" },
      { title: "Tell the truth", action: "Name one thing you are ashamed of and receive God’s promise of forgiveness.", passage: "1 John 1:5-10" },
      { title: "Hand over a worry", action: "Say your heaviest worry aloud to God, then leave it with him for tonight.", passage: "Philippians 4:4-9" },
      { title: "Carry someone else", action: "Pray for three people by name and tell one of them that you did.", passage: "Colossians 1:9-14" },
      { title: "Borrow a psalm", action: "Read a psalm aloud as your own prayer.", passage: "Psalm 63" },
      { title: "Be quiet", action: "Take a ten-minute walk without your phone and talk with God as you go.", passage: "Psalm 131" },
    ],
  },
  doctrine: {
    label: "Bible and gospel",
    phrase: "the Bible and the gospel",
    about: "Knowing Scripture, understanding grace and being able to say why you hope.",
    strong:
      "You know what you believe and where it stands in Scripture. Let that knowledge keep warming into worship, and share it patiently.",
    growing:
      "The foundations are there. Reading one book of the Bible from start to finish will connect many things you already know.",
    tender:
      "You may feel that everyone else knows more. The gospel is deep enough for a lifetime and simple enough for a child, and you can begin today.",
    verse: {
      ref: "Psalm 119:105",
      at: "psalms/119:105",
      text: "Your word is a lamp to my feet, and a light for my path.",
    },
    prayer:
      "Father, open my eyes to see Jesus in the Scriptures. Where I am confused, teach me. Where I have trusted my own goodness, bring me back to grace. Let what I learn make me humble, joyful and kind. In Jesus’ name, amen.",
    companion: {
      name: "William Tyndale",
      years: "c. 1494–1536",
      story:
        "Tyndale translated the New Testament from Greek into English so that ordinary people could read it for themselves. He worked in exile and was put to death for it. Every time you open an English Bible, you stand in his debt.",
      path: "/protestantism/william-tyndale-biography/",
    },
    reading: [
      { title: "The five solas explained", path: "/protestantism/five-solas-explained/" },
      { title: "How to read the Bible for beginners", path: "/bible-guides/how-to-read-the-bible-for-beginners/" },
      { title: "Study guide to the Gospel of John", path: "/bible-study/book-of-john-study-guide/" },
    ],
    week: [
      { title: "Meet Jesus", action: "Read slowly and underline every name or title given to Jesus.", passage: "John 1:1-18" },
      { title: "See the need", action: "Write one sentence: what does this passage say is wrong with us?", passage: "Romans 3:9-20" },
      { title: "Receive the gift", action: "Write one sentence: what has God done about it?", passage: "Romans 3:21-31" },
      { title: "Rest in grace", action: "Memorize Ephesians 2:8 and say it before you sleep.", passage: "Ephesians 2:1-10" },
      { title: "Follow the story", action: "Read a prophecy written centuries before the cross and note what you recognize.", passage: "Isaiah 53" },
      { title: "Say it simply", action: "Explain the gospel aloud in five sentences, as you would to a friend.", passage: "1 Corinthians 15:1-11" },
      { title: "Hear it preached", action: "Listen to a sermon with your Bible open and write one question to follow up.", passage: "Psalm 19:7-14" },
    ],
  },
  habits: {
    label: "Everyday holiness",
    phrase: "everyday holiness",
    about: "Generosity, rest, forgiveness, self-control and quiet obedience.",
    strong:
      "Your faith shows in ordinary days. Keep a soft heart: the same grace that saved you is what keeps you obedient.",
    growing:
      "You want to live what you believe, and some of it is already visible. Choose one habit, not five, and give it a month.",
    tender:
      "You may be tired of trying and failing. Christian obedience does not earn God’s love. It grows from being loved, and God is patient with slow growth.",
    verse: {
      ref: "Philippians 2:13",
      at: "philippians/2:13",
      text: "For it is God who works in you both to will and to work, for his good pleasure.",
    },
    prayer:
      "Father, you know the places where I keep falling. Thank you that my standing with you rests on Christ and not on my record. Give me your Spirit’s strength for one act of obedience today, and friends who will help me tomorrow. In Jesus’ name, amen.",
    companion: {
      name: "John Wesley",
      years: "1703–1791",
      story:
        "Wesley gathered ordinary people into small weekly groups where they could speak honestly about their struggles and pray for one another. He understood that holiness grows best among friends.",
      path: "/protestantism/john-wesley-biography/",
    },
    reading: [
      { title: "The fruit of the Spirit", path: "/bible-study/fruit-of-the-spirit-study/" },
      { title: "Bible verses about forgiveness", path: "/christian-living/bible-verses-about-forgiveness/" },
      { title: "What the Bible says about fasting", path: "/christian-living/what-does-the-bible-say-about-fasting/" },
    ],
    week: [
      { title: "Rest on purpose", action: "Set aside unhurried time for worship and rest, without guilt.", passage: "Mark 2:23-28" },
      { title: "Start from love", action: "Read what God has already done for you before you attempt anything for him.", passage: "Colossians 3:1-17" },
      { title: "Forgive in prayer", action: "Name someone who wronged you and ask God for the will to forgive. Forgiving does not mean staying in danger.", passage: "Matthew 18:21-35" },
      { title: "Give quietly", action: "Give something away and tell nobody.", passage: "2 Corinthians 9:6-15" },
      { title: "Close one door", action: "Remove one thing that regularly leads you into sin.", passage: "1 Corinthians 10:12-13" },
      { title: "Ask for help", action: "Tell a trusted Christian about one struggle and ask them to pray.", passage: "Galatians 6:1-10" },
      { title: "Look back", action: "Write down one moment this week when God helped you obey. Thank him.", passage: "Psalm 116" },
    ],
  },
  witness: {
    label: "Love and witness",
    phrase: "love and witness",
    about: "Integrity, hope in hard times and telling others about Jesus.",
    strong:
      "People can see your hope. Keep your words and your life close together, and keep praying for people by name.",
    growing:
      "You care about others knowing Christ, even if starting the conversation is hard. Begin with listening, and tell the truth about what he has done for you.",
    tender:
      "You do not need a perfect life or perfect answers to speak of Jesus. Many in the Gospels simply told others what he had done for them.",
    verse: {
      ref: "Matthew 5:16",
      at: "matthew/5:16",
      text: "Even so, let your light shine before men; that they may see your good works, and glorify your Father who is in heaven.",
    },
    prayer:
      "Father, thank you for whoever first told me about Jesus. Give me love for the people I see every day. Make my life honest, my words gentle and my hope easy to notice. Open one conversation this week, and give me courage to walk into it. In Jesus’ name, amen.",
    companion: {
      name: "Billy Graham",
      years: "1918–2018",
      story:
        "The son of a North Carolina dairy farmer, Graham spent about six decades telling crowds and presidents the same simple message: God loves you, Christ died for you, come to him.",
      path: "/protestantism/billy-graham-biography/",
    },
    reading: [
      { title: "The Great Commission", path: "/bible-study/the-great-commission/" },
      { title: "John 3:16 explained", path: "/bible-guides/john-3-16-meaning/" },
      { title: "Growing faith in hard seasons", path: "/christian-living/growing-faith-in-hard-seasons/" },
    ],
    week: [
      { title: "Choose three names", action: "Write down three people who need hope and pray for them.", passage: "Luke 15:1-10" },
      { title: "Remember your story", action: "Write what Jesus means to you in a few honest sentences.", passage: "John 9:1-25" },
      { title: "Listen well", action: "Ask someone how they are really doing, and do not hurry the answer.", passage: "James 1:19-27" },
      { title: "Do a hidden kindness", action: "Meet a practical need for a neighbor or colleague.", passage: "Matthew 5:13-16" },
      { title: "Keep your word", action: "Put right one promise, debt or half-truth.", passage: "Ephesians 4:25-32" },
      { title: "Learn one answer", action: "Practice giving the reason for your hope, gently and briefly.", passage: "1 Peter 3:13-18" },
      { title: "Make an invitation", action: "Invite one of your three people to a meal or to church.", passage: "John 4:27-42" },
    ],
  },
};

/** One entry per quiz question: what we can thank God for (answer "often" or higher) and one gentle next step. */
const INSIGHTS: { grace: string; step: string }[] = [
  { grace: "You keep returning to worship with God’s people.", step: "Choose one Sunday this month and put it on your calendar now." },
  { grace: "You open the Bible on your own, when nobody is watching.", step: "Read one short passage a day this week, starting in the Gospel of John." },
  { grace: "You bring your heart to worship and not only your body.", step: "Read the words of one worship song before Sunday so you can mean them." },
  { grace: "You let other believers close enough to know you.", step: "Ask your church where you could join a small group or Bible study." },
  { grace: "You serve, and somebody’s week is lighter because of it.", step: "Offer one hour of help at church, even in something unseen." },
  { grace: "You remember your baptism and what it says about belonging to Christ.", step: "Read Romans 6:1-11. If you have not been baptized, talk with a pastor about it." },
  { grace: "You protect the day when Christians gather.", step: "Plan next Sunday on Saturday night, so worship is not what is left over." },
  { grace: "You talk with God in the middle of ordinary days.", step: "Tie one short prayer to something you already do, such as your first coffee." },
  { grace: "You make a quiet place for Scripture and prayer.", step: "Pick a chair and a time, and keep ten minutes there for seven days." },
  { grace: "You let the words of Jesus shape your prayers.", step: "Pray the Lord’s Prayer tonight, one slow line at a time." },
  { grace: "You bring your household before God.", step: "Pray one sentence aloud with someone at home, or for them by name." },
  { grace: "When you sin, you go to God instead of hiding from him.", step: "Tonight, confess one thing plainly and read 1 John 1:9 as a promise." },
  { grace: "You notice God’s gifts and thank him for them.", step: "Before bed, name three gifts from today." },
  { grace: "You ask the Holy Spirit for direction.", step: "Before one decision this week, stop and ask God for wisdom (James 1:5)." },
  { grace: "You can put the good news of Jesus into your own words.", step: "Read the page called The gospel on one page in your guide, then say it aloud." },
  { grace: "You trust Scripture to have the final word.", step: "Bring one question you carry to the Bible, and ask a mature Christian to look with you." },
  { grace: "You study, because you want to understand and not only to feel.", step: "Use one study guide alongside a short book such as Philippians." },
  { grace: "You know that salvation is a gift and not a wage.", step: "Read Ephesians 2:1-10 slowly. Let the word gift settle." },
  { grace: "You know the faith the church has confessed for centuries.", step: "Read the Apostles’ Creed at the back of your guide, one line a day." },
  { grace: "You let the Bible change real choices.", step: "After your next reading, write one thing to do before the day ends." },
  { grace: "You give, and your giving says that God can be trusted.", step: "Decide on one gift this month, of any size, and give it gladly." },
  { grace: "You receive rest as a gift from God.", step: "Protect two unhurried hours this Sunday, with no errands." },
  { grace: "You care about holiness, even when it costs you.", step: "Choose one temptation and remove one thing that feeds it." },
  { grace: "You have forgiven people, and that is costly work.", step: "Name one person before God and ask for the willingness to forgive." },
  { grace: "You make room for fasting and quiet disciplines.", step: "Skip one meal, if your health allows, or one evening of screens, and pray instead." },
  { grace: "You strengthen other Christians with your words.", step: "Tell one believer today what you see God doing in them." },
  { grace: "You speak about Jesus and open the door to others.", step: "Pray for one friend by name every day this week." },
  { grace: "You try to be the same person at work, at home and at church.", step: "Put right one small dishonesty, and enjoy the freedom of it." },
  { grace: "You keep seeking to grow.", step: "Ask someone you respect in the faith to meet you for coffee." },
  { grace: "You hold on to God in trials, and others see it.", step: "Tell God about the hardest thing in your life, using Psalm 13 as your words." },
];

/** Used when fewer than three answers point to an established habit. Always true of someone who finished the quiz. */
const BEGINNING_GRACES = [
  "You answered thirty honest questions about your soul. Many people avoid even one.",
  "You told the truth when a better-looking answer was one tap away.",
  "You want something more with God, and that desire is worth listening to.",
];

/** Used when fewer than three answers were "sometimes" or lower. */
const GIVING_STEPS = [
  "Invite a newer believer to read a Gospel with you over the next month.",
  "Take one quiet hour with God that has no task attached to it.",
  "Ask a trusted friend where they see you growing tired, and listen.",
];

/** First lines of the letter, also shown at checkout. */
export const LETTER_OPENING = "Thank you for your honesty. Answering thirty questions about your soul takes courage.";

const SEASONS: Record<ResultLevel["title"], { heading: string; letter: string[] }> = {
  "Mature Disciple": {
    heading: "a season of bearing fruit",
    letter: [
      "Your answers describe years of returning to God: his word, his people, his work. Thank him for it. None of it was wasted, including the parts that nobody saw.",
      "People who carry much are often the last to be cared for. So hear this as well: God does not love you for your usefulness. On the day you can do nothing for him, his love will not be any smaller.",
    ],
  },
  "Committed Believer": {
    heading: "a season of deepening roots",
    letter: [
      "Your answers show a faith that has settled into real habits. You have chosen God on ordinary days, and those are the days that make a life.",
      "You may notice the gaps more than the grace. Look at both. The One who began this work in you is not disappointed that he has not finished yet.",
    ],
  },
  "Growing Christian": {
    heading: "a season of growth",
    letter: [
      "Your answers show real life in you, and also some unevenness. That is what growth looks like. A young tree is not a failed old one.",
      "You do not need to repair everything this month. Stay near Jesus, take one step in the area that needs care, and let the rest come in time.",
    ],
  },
  "Seeking Faith": {
    heading: "a season of seeking",
    letter: [
      "Your answers sound like someone who is still looking, and perhaps still unsure. You are welcome here with every question you have.",
      "People came to Jesus with half a faith, in the dark, or only because they were desperate, and he received them. You do not have to feel certain in order to come closer.",
    ],
  },
  Reconnecting: {
    heading: "a season of coming home",
    letter: [
      "Your answers suggest some distance from God or from his people. Perhaps life was heavy, perhaps something hurt you, perhaps it simply happened slowly.",
      "In the story Jesus told, the father saw his son while he was still far off, and ran. The son had prepared a speech. The father had prepared a feast. You can turn around today.",
    ],
  },
  "Beginning the Journey": {
    heading: "a season of beginnings",
    letter: [
      "Your answers tell us that much of this is new, or that it has been a long time. Please do not read that as a poor grade. Everyone who has ever followed Jesus began with nothing to offer him.",
      "That is the heart of the Christian message: God does not wait for you to become worthy. He came looking for us while we were still far away.",
    ],
  },
};

export type FaithPortrait = {
  firstName: string;
  score: number;
  season: { title: string; heading: string; letter: string[] };
  scores: AreaScores;
  /** Highest score first. */
  ranked: AreaKey[];
  strongest: AreaKey;
  tender: AreaKey;
  /** One sentence naming the strongest and the most tender area, honest when all of them are low. */
  summary: string;
  graces: string[];
  steps: string[];
};

export function areaWord(percent: number): string {
  if (percent >= 80) return "Bearing fruit";
  if (percent >= 60) return "Growing well";
  if (percent >= 35) return "Taking root";
  return "Ready to begin";
}

export function areaReading(key: AreaKey, percent: number): string {
  const area = AREAS[key];
  if (percent >= 75) return area.strong;
  return percent >= 40 ? area.growing : area.tender;
}

function areaScores(answers: number[]): AreaScores {
  return Object.fromEntries(
    AREA_KEYS.map((key) => {
      const [from, to] = AREA_RANGE[key];
      const total = answers.slice(from, to).reduce((sum, points) => sum + (points || 0), 0);
      return [key, Math.round((total / ((to - from) * 3)) * 100)];
    })
  ) as AreaScores;
}

export function buildPortrait(userName: string, answers: number[], score: number, level: ResultLevel): FaithPortrait {
  const scores = areaScores(answers);
  const ranked = [...AREA_KEYS].sort((a, b) => scores[b] - scores[a]);
  const tender = ranked[ranked.length - 1];
  const areaOf = (index: number) => AREA_KEYS.find((k) => index >= AREA_RANGE[k][0] && index < AREA_RANGE[k][1])!;
  const answered = INSIGHTS.map((insight, index) => ({ ...insight, index, points: answers[index] || 0 }));

  // Strongest answers, at most one per area so the picture is not lopsided.
  const usedAreas = new Set<AreaKey>();
  const graces = answered
    .filter((a) => a.points >= 2.5)
    .sort((a, b) => b.points - a.points || scores[areaOf(b.index)] - scores[areaOf(a.index)])
    .filter((a) => {
      const area = areaOf(a.index);
      if (usedAreas.has(area)) return false;
      usedAreas.add(area);
      return true;
    })
    .map((a) => a.grace);

  // Lowest answers, starting with the area that needs most care.
  const steps = answered
    .filter((a) => a.points <= 2)
    .sort((a, b) => a.points - b.points || Number(areaOf(b.index) === tender) - Number(areaOf(a.index) === tender))
    .map((a) => a.step);

  const season = SEASONS[level.title] ?? SEASONS[resultLevels[resultLevels.length - 1].title];
  return {
    firstName: userName.trim().split(/\s+/)[0] || "Friend",
    score,
    season: { title: level.title, ...season },
    scores,
    ranked,
    strongest: ranked[0],
    tender,
    summary:
      scores[ranked[0]] < 35
        ? `You do not have to begin everywhere. We suggest starting with ${AREAS[tender].phrase}.`
        : `The place where your life with God looks strongest today is ${AREAS[ranked[0]].phrase}. The place asking for gentle care is ${AREAS[tender].phrase}.`,
    graces: [...graces, ...BEGINNING_GRACES].slice(0, 3),
    steps: [...steps.slice(0, 3), ...GIVING_STEPS].slice(0, 3),
  };
}

/** Three things that are true before any score: shown first on the results page. */
export const WELCOME_TRUTHS: { title: string; text: string; verse: Verse }[] = [
  {
    title: "You are known",
    text: "God already knew every answer you gave, and the ones you hesitated over. Nothing about you surprises him.",
    verse: { ref: "Psalm 139:1", at: "psalms/139:1", text: "Yahweh, you have searched me, and you know me." },
  },
  {
    title: "You are loved",
    text: "His love did not begin when you did well. The cross shows how early it began, and how far it goes.",
    verse: {
      ref: "Romans 5:8",
      at: "romans/5:8",
      text: "But God commends his own love toward us, in that while we were yet sinners, Christ died for us.",
    },
  },
  {
    title: "You are welcome",
    text: "Whether you come strong, tired, doubting or ashamed, Jesus has promised what he will do with those who come.",
    verse: { ref: "John 6:37", at: "john/6:37", text: "He who comes to me I will in no way throw out." },
  },
];

export const BLESSING: Verse = {
  ref: "Numbers 6:24-26",
  at: "numbers/6:24-26",
  text: "Yahweh bless you, and keep you. Yahweh make his face to shine on you, and be gracious to you. Yahweh lift up his face toward you, and give you peace.",
};

export const INVITATION_VERSE: Verse = {
  ref: "Romans 10:9",
  at: "romans/10:9",
  text: "if you will confess with your mouth that Jesus is Lord, and believe in your heart that God raised him from the dead, you will be saved.",
};

export const INVITATION_PRAYER =
  "Lord Jesus, I need you. I have sinned, and I cannot make myself right with God. I believe that you died for sinners and rose again. Forgive me, receive me and teach me to follow you. I trust you, not myself. Amen.";
