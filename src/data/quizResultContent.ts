export type AreaScores = {
  worship: number;
  prayer: number;
  doctrine: number;
  habits: number;
  witness: number;
};

export type AreaKey = keyof AreaScores;

export function getAreaScores(answers: number[]): AreaScores {
  const pct = (slice: number[], max: number) =>
    Math.round((slice.reduce((s, p) => s + (p || 0), 0) / max) * 100);

  return {
    worship: pct(answers.slice(0, 7), 7 * 3),
    prayer: pct(answers.slice(7, 14), 7 * 3),
    doctrine: pct(answers.slice(14, 20), 6 * 3),
    habits: pct(answers.slice(20, 26), 6 * 3),
    witness: pct(answers.slice(26, 30), 4 * 3),
  };
}

export function getDiagnostico(area: AreaKey, percent: number, userName: string): string {
  const firstName = userName.split(" ")[0];
  const tier = percent >= 70 ? "high" : percent >= 40 ? "medium" : "low";

  const copy: Record<AreaKey, Record<string, string>> = {
    worship: {
      high: `${firstName}, worship and church life are central for you. Keep prioritizing the gathering of believers and active participation.`,
      medium: `${firstName}, you attend church but could go deeper—arrive ready to worship, join a group, and serve where you can.`,
      low: `${firstName}, Hebrews 10:25 urges us not to neglect meeting together. Choose one church and commit to Sundays this month.`,
    },
    prayer: {
      high: `${firstName}, you maintain a strong prayer life. Stay consistent and teach others to pray Scripture.`,
      medium: `${firstName}, set a fixed daily quiet time—even 10 minutes with the Bible and the Lord's Prayer.`,
      low: `${firstName}, start small: one Psalm in the morning and thanksgiving at night. "Pray without ceasing" (1 Thess. 5:17).`,
    },
    doctrine: {
      high: `${firstName}, you know the gospel and build on Scripture. Keep studying book by book.`,
      medium: `${firstName}, read Romans or a gospel with a study guide. Memorize one verse about grace each week.`,
      low: `${firstName}, faith grows by hearing God's Word (Rom. 10:17). Start our Sola Scriptura article and read John.`,
    },
    habits: {
      high: `${firstName}, your daily habits reflect Christ. Guard sabbath rest, generosity, and holiness.`,
      medium: `${firstName}, pick one habit—giving, forgiveness, or rest on Sunday—and practice it intentionally for 30 days.`,
      low: `${firstName}, ask the Spirit for help to flee sin. Confess quickly and find an accountability partner.`,
    },
    witness: {
      high: `${firstName}, you live as salt and light. Keep evangelizing with grace and truth.`,
      medium: `${firstName}, invite one person to church or share how Jesus changed you in a natural conversation.`,
      low: `${firstName}, witness starts at home. Live the gospel openly and pray for one lost friend by name.`,
    },
  };

  return copy[area][tier];
}

export function getRecomendacoes(areaScores: AreaScores): string[] {
  const list: string[] = [];
  if (areaScores.worship < 60) {
    list.push("Commit to weekly Sunday worship and one midweek gathering.");
    list.push("Read https://protestantguide.com/bible-guides/how-to-read-the-bible-for-beginners/");
  }
  if (areaScores.prayer < 60) {
    list.push("Block 10 minutes daily for Bible reading and prayer.");
    list.push("Practice the Lord's Prayer slowly each morning.");
  }
  if (areaScores.doctrine < 60) {
    list.push("Study the Five Solas and the gospel in Romans 3–5.");
    list.push("Use a Protestant study Bible or trusted commentary.");
  }
  if (areaScores.habits < 60) {
    list.push("Practice generous giving and keep the Lord's Day for rest and worship.");
    list.push("Confess sin to God promptly and pursue holiness in one area.");
  }
  if (areaScores.witness < 60) {
    list.push("Pray for three people who need Christ and look for one invite to church.");
    list.push("Share a Bible verse on social media with brief testimony.");
  }
  if (list.length === 0) {
    list.push("Mentor a newer believer in Scripture reading.");
    list.push("Take a Bible book challenge (e.g., Gospel of John in two weeks).");
    list.push("Lead family devotions once a week.");
  }
  return list.slice(0, 5);
}

export function getSuggestedPractices(score: number): string[] {
  if (score >= 75) {
    return [
      "Lectio-style Bible meditation daily",
      "Intercessory prayer list",
      "Memorize Romans 8 or Psalm 23",
      "Fasting monthly with prayer",
      "Teach in small group",
    ];
  }
  if (score >= 50) {
    return [
      "Morning Lord's Prayer",
      "One chapter Bible reading daily",
      "Gratitude journal",
      "Worship playlist + Scripture",
      "Serve one hour at church monthly",
    ];
  }
  return [
    "Lord's Prayer morning and night",
    "Pray before meals",
    "Read one Psalm per day",
    "Attend Sunday service",
    "Listen to one sermon podcast weekly",
  ];
}

export function getReformerQuote(score: number) {
  if (score >= 75) {
    return {
      citacao: "The Bible is the cradle wherein Christ is laid.",
      santo: "Martin Luther",
      reflexao: "Keep Christ at the center of every page you read.",
    };
  }
  if (score >= 60) {
    return {
      citacao: "Faith is a living, daring confidence in God's grace.",
      santo: "Martin Luther",
      reflexao: "Growth is gradual—God finishes what He starts in you.",
    };
  }
  if (score >= 40) {
    return {
      citacao: "We are saved by faith alone, but the faith that saves is never alone.",
      santo: "Martin Luther",
      reflexao: "Small obedient steps honor God.",
    };
  }
  return {
    citacao: "For by grace you have been saved through faith.",
    santo: "Ephesians 2:8",
    reflexao: "Come to Christ as you are; He transforms His people.",
  };
}

export function getPersonalizedVerse(areaScores: AreaScores) {
  const weakest = Object.entries(areaScores).reduce((a, b) => (a[1] < b[1] ? a : b))[0] as AreaKey;
  const verses: Record<AreaKey, { texto: string; referencia: string }> = {
    worship: {
      texto: "Let us consider how to stir up one another to love and good works.",
      referencia: "Hebrews 10:24 (ESV)",
    },
    prayer: {
      texto: "Ask, and it will be given to you; seek, and you will find.",
      referencia: "Matthew 7:7 (ESV)",
    },
    doctrine: {
      texto: "All Scripture is breathed out by God and profitable for teaching.",
      referencia: "2 Timothy 3:16 (ESV)",
    },
    habits: {
      texto: "Put on the new self, created after the likeness of God in true righteousness.",
      referencia: "Ephesians 4:24 (ESV)",
    },
    witness: {
      texto: "You are the light of the world. A city set on a hill cannot be hidden.",
      referencia: "Matthew 5:14 (ESV)",
    },
  };
  return verses[weakest];
}

export function getSevenDayPlan(areaScores: AreaScores) {
  const weakest = Object.entries(areaScores).reduce((a, b) => (a[1] < b[1] ? a : b))[0] as AreaKey;
  const plans: Record<AreaKey, Array<{ dia: string; acao: string; tempo: string }>> = {
    worship: [
      { dia: "Sunday", acao: "Attend worship prepared to sing and listen", tempo: "1h" },
      { dia: "Monday", acao: "Read one chapter of the Bible", tempo: "15min" },
      { dia: "Tuesday", acao: "Message someone from church to encourage them", tempo: "5min" },
      { dia: "Wednesday", acao: "Join or plan to visit a small group", tempo: "30min" },
      { dia: "Thursday", acao: "Listen to last Sunday's sermon again", tempo: "25min" },
      { dia: "Friday", acao: "Pray for your pastors and volunteers", tempo: "10min" },
      { dia: "Saturday", acao: "Rest and preview tomorrow's Scripture reading", tempo: "15min" },
    ],
    prayer: [
      { dia: "Sunday", acao: "Pray before and after the service", tempo: "10min" },
      { dia: "Monday", acao: "Morning quiet time: Psalm + Lord's Prayer", tempo: "15min" },
      { dia: "Tuesday", acao: "Pray for three family members by name", tempo: "10min" },
      { dia: "Wednesday", acao: "Write a gratitude list in prayer", tempo: "10min" },
      { dia: "Thursday", acao: "Confess sins and claim 1 John 1:9", tempo: "10min" },
      { dia: "Friday", acao: "Intercede for the persecuted church", tempo: "10min" },
      { dia: "Saturday", acao: "Walk and pray without your phone", tempo: "20min" },
    ],
    doctrine: [
      { dia: "Sunday", acao: "Read the sermon text in context", tempo: "20min" },
      { dia: "Monday", acao: "Study Protestant Guide: Five Solas", tempo: "15min" },
      { dia: "Tuesday", acao: "Memorize Romans 3:23–24", tempo: "10min" },
      { dia: "Wednesday", acao: "Read Gospel of John chapter 1", tempo: "20min" },
      { dia: "Thursday", acao: "Write your gospel summary in 5 sentences", tempo: "15min" },
      { dia: "Friday", acao: "Read Apostles' Creed aloud", tempo: "5min" },
      { dia: "Saturday", acao: "Discuss one doctrine with a mature believer", tempo: "30min" },
    ],
    habits: [
      { dia: "Sunday", acao: "Keep the day for worship and rest", tempo: "all day" },
      { dia: "Monday", acao: "Practice honesty in one hard conversation", tempo: "varies" },
      { dia: "Tuesday", acao: "Give generously (church or charity)", tempo: "10min" },
      { dia: "Wednesday", acao: "Forgive someone in prayer", tempo: "10min" },
      { dia: "Thursday", acao: "Fast one meal and pray", tempo: "varies" },
      { dia: "Friday", acao: "Choose media that honors God", tempo: "ongoing" },
      { dia: "Saturday", acao: "Serve a neighbor practically", tempo: "30min" },
    ],
    witness: [
      { dia: "Sunday", acao: "Invite a friend to church next week", tempo: "5min" },
      { dia: "Monday", acao: "Share one Bible verse online", tempo: "5min" },
      { dia: "Tuesday", acao: "Pray for one non-believing friend", tempo: "10min" },
      { dia: "Wednesday", acao: "Look for a kindness witness at work", tempo: "varies" },
      { dia: "Thursday", acao: "Read evangelism tips in Christian Living hub", tempo: "15min" },
      { dia: "Friday", acao: "Give a Christian book or tract (with love)", tempo: "varies" },
      { dia: "Saturday", acao: "Review your testimony in 2 minutes", tempo: "10min" },
    ],
  };
  return plans[weakest];
}

export function getReformerMentor(areaScores: AreaScores) {
  const weakest = Object.entries(areaScores).reduce((a, b) => (a[1] < b[1] ? a : b))[0] as AreaKey;
  const mentors: Record<AreaKey, { nome: string; titulo: string; oracao: string }> = {
    worship: {
      nome: "Charles Spurgeon",
      titulo: "Prince of Preachers",
      oracao:
        "Lord, as Spurgeon loved Your Word proclaimed, make me faithful in church and hungry for Christ each Lord's Day. Amen.",
    },
    prayer: {
      nome: "Martin Luther",
      titulo: "Teacher of Prayer",
      oracao:
        "Heavenly Father, teach me to pray like Luther—honest, bold, and grounded in Scripture. Amen.",
    },
    doctrine: {
      nome: "John Calvin",
      titulo: "Teacher of Scripture",
      oracao:
        "Holy Spirit, open my mind to understand the Bible and guard me in sound doctrine for Your glory. Amen.",
    },
    habits: {
      nome: "Jonathan Edwards",
      titulo: "Pastor of Holiness",
      oracao:
        "Lord, form Christlike habits in me—true repentance, love, and self-control by Your Spirit. Amen.",
    },
    witness: {
      nome: "Billy Graham",
      titulo: "Evangelist",
      oracao:
        "Father, give me courage and love to point others to Jesus Christ alone. Amen.",
    },
  };
  return mentors[weakest];
}

export function getVirtues(score: number, areaScores: AreaScores) {
  const virtues: { nome: string; descricao: string }[] = [];
  if (areaScores.worship < 60) virtues.push({ nome: "Faithfulness", descricao: "Keep covenant with the church" });
  if (areaScores.prayer < 60) virtues.push({ nome: "Perseverance", descricao: "Stay in conversation with God" });
  if (areaScores.doctrine < 60) virtues.push({ nome: "Discernment", descricao: "Test all things by Scripture" });
  if (areaScores.habits < 60) virtues.push({ nome: "Self-control", descricao: "Bear fruit of the Spirit" });
  if (areaScores.witness < 60) virtues.push({ nome: "Bold love", descricao: "Speak truth with grace" });
  if (virtues.length === 0) {
    virtues.push(
      { nome: "Humility", descricao: "All grace comes from God" },
      { nome: "Hope", descricao: "Anchor in Christ's promises" },
      { nome: "Joy", descricao: "Rejoice in the Lord always" }
    );
  }
  return virtues.slice(0, 3);
}
