import { jsPDF } from "jspdf";
import { SITE_URL } from "../lib/site";

export interface GuideAreaScores {
  worship: number;
  prayer: number;
  doctrine: number;
  habits: number;
  witness: number;
}

type AreaKey = keyof GuideAreaScores;

interface GuideDay {
  dia: string;
  acao: string;
  tempo: string;
}

interface GuideData {
  userName: string;
  score: number;
  levelTitle: string;
  levelDescription: string;
  areaScores: GuideAreaScores;
  diagnoses: Record<AreaKey, string>;
  verse: { texto: string; referencia: string };
  mentor: { nome: string; titulo: string; oracao: string };
  sevenDayPlan: GuideDay[];
  virtues: { nome: string; descricao: string }[];
  recommendations: string[];
  practices: string[];
  quote: { citacao: string; santo: string; reflexao: string };
}

const AREA_LABEL: Record<AreaKey, string> = {
  worship: "Worship and Church",
  prayer: "Prayer Life",
  doctrine: "Doctrine and Bible",
  habits: "Christian Habits",
  witness: "Witness",
};

const AREA_PHRASE: Record<AreaKey, string> = {
  worship: "worship and the church",
  prayer: "prayer",
  doctrine: "doctrine and the Bible",
  habits: "Christian habits",
  witness: "witness",
};

const NAVY: [number, number, number] = [12, 75, 148];
const GOLD: [number, number, number] = [168, 124, 24];
const INK: [number, number, number] = [32, 32, 32];
const MUTED: [number, number, number] = [90, 90, 90];

export function buildProtestantGuideDoc(data: GuideData) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;
  const firstName = data.userName.split(" ")[0] || data.userName;
  const ranked = (Object.keys(AREA_LABEL) as AreaKey[])
    .map((key) => ({ key, score: data.areaScores[key] }))
    .sort((a, b) => b.score - a.score);
  const strongest = ranked[0];
  const weakest = ranked[ranked.length - 1];
  const nextStep: Record<AreaKey, string> = {
    worship:
      "This month, treat the Lord's Day as the anchor of the week. Arrive in time to be quiet before the first song, and before you leave ask one person how you can pray for them.",
    prayer:
      "This month, protect a small daily meeting with God. Ten faithful minutes will do more than an hour you only intend. Keep five names on a card where you pray, and pray them before you pray for yourself.",
    doctrine:
      "This month, read with a pen. For each chapter write three lines: what the text says, what it says about Christ, and one step you will take. Questions are welcome. A stack of opinions is not a substitute for the passage.",
    habits:
      "This month, choose one secret obedience: truthful speech, a quiet gift, or a set hour when the screen goes off. Review it at night in a single sentence of prayer. Do not keep score against other Christians.",
    witness:
      "This month, pray for three people by name and tell one of them, in plain words, what Jesus has done for you. An invitation to church can come second. The gospel comes first.",
  };
  const prepared = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  let y = 20;

  const setFill = (rgb: [number, number, number]) => doc.setFillColor(rgb[0], rgb[1], rgb[2]);
  const setDraw = (rgb: [number, number, number]) => doc.setDrawColor(rgb[0], rgb[1], rgb[2]);
  const setInk = (rgb: [number, number, number]) => doc.setTextColor(rgb[0], rgb[1], rgb[2]);

  const ensure = (height: number) => {
    if (y + height <= pageHeight - 20) return;
    doc.addPage();
    y = 20;
  };

  const paragraph = (text: string, size = 11, leading = 5.15) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(size);
    setInk(INK);
    const lines: string[] = doc.splitTextToSize(text, contentWidth);
    for (const line of lines) {
      ensure(leading + 1);
      doc.text(line, margin, y);
      y += leading;
    }
    y += 3.2;
  };

  const bullets = (items: string[]) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    setInk(INK);
    for (const item of items) {
      const lines: string[] = doc.splitTextToSize(item, contentWidth - 8);
      ensure(lines.length * 5.15 + 1.5);
      doc.setFillColor(168, 124, 24);
      doc.circle(margin + 1.4, y - 1.2, 0.8, "F");
      doc.text(lines, margin + 6, y);
      y += lines.length * 5.15 + 1.6;
    }
    y += 2;
  };

  const quoteBox = (text: string, cite: string) => {
    doc.setFont("helvetica", "italic");
    doc.setFontSize(11);
    const lines: string[] = doc.splitTextToSize(text, contentWidth - 12);
    const boxH = 10 + lines.length * 5.1 + 6;
    ensure(boxH + 4);
    setFill([245, 241, 230]);
    doc.roundedRect(margin, y - 4, contentWidth, boxH, 2, 2, "F");
    setDraw(GOLD);
    doc.setLineWidth(1);
    doc.line(margin, y - 4, margin, y - 4 + boxH);
    setInk(NAVY);
    doc.text(lines, margin + 6, y + 2);
    y += lines.length * 5.1 + 3;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    setInk(GOLD);
    doc.text(cite, margin + 6, y);
    y += 10;
    setInk(INK);
  };

  const chapter = (kicker: string, title: string) => {
    doc.addPage();
    y = 22;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    setInk(GOLD);
    doc.text(kicker.toUpperCase(), margin, y);
    y += 8;
    doc.setFontSize(18);
    setInk(NAVY);
    const lines: string[] = doc.splitTextToSize(title, contentWidth);
    doc.text(lines, margin, y);
    y += lines.length * 7.4 + 2;
    setDraw(GOLD);
    doc.setLineWidth(0.5);
    doc.line(margin, y, margin + 32, y);
    y += 8;
  };

  const subhead = (title: string) => {
    ensure(12);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    setInk(NAVY);
    doc.text(title, margin, y);
    y += 7;
  };

  const paintCover = () => {
    setFill(NAVY);
    doc.rect(0, 0, pageWidth, pageHeight, "F");
    setFill(GOLD);
    doc.rect(0, 0, 8, pageHeight, "F");

    setInk([255, 255, 255]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("PROTESTANT GUIDE", margin + 6, 28);
    doc.setFontSize(13);
    doc.text("PERSONAL PROTESTANT GROWTH GUIDE", margin + 6, 42);

    doc.setFontSize(28);
    const nameLines: string[] = doc.splitTextToSize(data.userName, contentWidth - 6);
    doc.text(nameLines, margin + 6, 68);
    let nameBottom = 68 + (nameLines.length - 1) * 11;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.text(prepared, margin + 6, nameBottom + 12);

    setFill([255, 255, 255]);
    doc.roundedRect(margin + 6, 108, contentWidth - 10, 52, 2, 2, "F");
    setInk(NAVY);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("Your result", margin + 12, 120);
    doc.setFontSize(22);
    doc.text(`${data.score}%`, margin + 12, 134);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.text(data.levelTitle, margin + 42, 132);
    doc.setFontSize(10);
    setInk(MUTED);
    const desc: string[] = doc.splitTextToSize(data.levelDescription, contentWidth - 28);
    doc.text(desc.slice(0, 2), margin + 12, 144);

    setInk([255, 255, 255]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("Written from your five faith pillars", margin + 6, 178);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    let row = 188;
    for (const area of ranked) {
      doc.text(`${AREA_LABEL[area.key]}`, margin + 6, row);
      doc.text(`${area.score}%`, pageWidth - margin - 8, row, { align: "right" });
      row += 8;
    }

    doc.setFontSize(10);
    const focus = `This month, give special attention to ${AREA_PHRASE[weakest.key]} (${weakest.score}%). Your strongest gift right now is ${AREA_PHRASE[strongest.key]} (${strongest.score}%).`;
    const focusLines: string[] = doc.splitTextToSize(focus, contentWidth - 6);
    doc.text(focusLines, margin + 6, row + 6);

    doc.setFont("helvetica", "italic");
    doc.setFontSize(10);
    doc.text("Scripture alone. Grace alone. Faith alone. Christ alone. To the glory of God alone.", margin + 6, pageHeight - 22);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    setInk([255, 255, 255]);
    doc.textWithLink(SITE_URL, margin + 6, pageHeight - 12, { url: SITE_URL });
  };

  const paintLetter = () => {
    chapter("A letter for you", `${firstName}, this guide was written from your answers`);
    const tone =
      data.score >= 75
        ? `You scored ${data.score}% and landed at ${data.levelTitle}. That is a gift, not a finish line. Mature faith still needs the ordinary means of grace: the Word preached, prayer, the Lord's Table, and brothers and sisters who tell you the truth.`
        : data.score >= 40
          ? `You scored ${data.score}% and landed at ${data.levelTitle}. You are already on the road. This guide will not shame you for what is unfinished. It will hand you a rule of life you can actually keep, rooted in the gospel rather than in religious pressure.`
          : `You scored ${data.score}% and landed at ${data.levelTitle}. Please hear this first: this number is not your standing before God. Christ receives people who come empty-handed. This guide is a door back into Scripture, prayer, and the church, taken one small step at a time.`;

    paragraph(`Dear ${firstName},`);
    paragraph(tone);
    paragraph(
      `${data.levelDescription} Your strongest area in this quiz is ${AREA_PHRASE[strongest.key]} at ${strongest.score}%. Thank God for that and put it to work for someone else. Your lowest area is ${AREA_PHRASE[weakest.key]} at ${weakest.score}%. That is the chapter to reread, and the place where the seven-day plan at the end of this guide begins.`
    );
    paragraph(
      "Protestant faith is not a mood and not a family tradition. It is trust in the God who speaks in Scripture, saves sinners by grace through faith in Jesus Christ, and gathers a people to worship him. The Reformers did not invent a new religion. They called the church back to the gospel that had been buried under human merit, fear, and extra rules."
    );
    quoteBox(`"${data.quote.citacao}"`, `${data.quote.santo} - ${data.quote.reflexao}`);
    subhead("How to use these pages");
    bullets([
      "Read one chapter a day, slowly, with a Bible open beside you.",
      "Mark one sentence you will obey before the day ends.",
      "Pray the written prayers out loud. Do not only agree with them.",
      "Tell one Christian what you are practicing this week.",
      "Return to the page about your weakest pillar when you feel stuck.",
    ]);
    paragraph(
      "Nothing in this guide adds to the finished work of Christ. It is a map for people who already belong to him, or who are ready to come to him. If you have never trusted Christ, start with the gospel chapter and speak to him honestly before you try to improve your habits."
    );
  };

  const paintProfile = () => {
    chapter("Your faith profile", "Five pillars, read with the gospel in view");
    paragraph(
      `${firstName}, a score can help you see a pattern. It cannot measure God's love, and it cannot prove that you are justified. Justification is God's verdict, received by faith in Christ, not a grade you earn by attendance, feelings, or discipline. Use these numbers as a diagnosis of habits and hungers, then run to Christ rather than to self-improvement.`
    );

    for (const area of ranked) {
      ensure(18);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      setInk(NAVY);
      doc.text(`${AREA_LABEL[area.key]}  ${area.score}%`, margin, y);
      y += 3.5;
      setFill([230, 226, 216]);
      doc.roundedRect(margin, y, contentWidth, 3, 1, 1, "F");
      setFill(area.score >= 70 ? [46, 125, 80] : area.score >= 40 ? GOLD : NAVY);
      const width = Math.max(3, contentWidth * (area.score / 100));
      doc.roundedRect(margin, y, width, 3, 1, 1, "F");
      y += 8;
      paragraph(data.diagnoses[area.key]);
      paragraph(nextStep[area.key]);
    }

    paragraph(
      `If you remember only one line from this profile, remember this: strengthen ${AREA_PHRASE[weakest.key]} without neglecting ${AREA_PHRASE[strongest.key]}. Grace does not flatten your gifts. It aims them at love of God and neighbor.`
    );
  };

  const paintGospel = () => {
    chapter("The gospel", "What Protestant faith refuses to forget");
    paragraph(
      "Before habits, there is news. God made the world good and made men and women in his image, to know him, to rule his world with wisdom, and to walk with him without shame. We turned from that calling. We preferred our own wisdom, our own glory, and our own way. Scripture calls this sin. It is not only a list of mistakes. It is a broken relationship with the holy God, and it leaves us guilty, restless, and unable to repair ourselves."
    );
    paragraph(
      "God did not abandon his world. He promised a Redeemer, and in the fullness of time the eternal Son took on our flesh. Jesus of Nazareth lived the faithful human life we have not lived. He taught the kingdom, welcomed sinners, obeyed the Father, and went to the cross. There he bore the penalty our sins deserved. He died, was buried, and on the third day rose bodily from the dead. He ascended and now intercedes for his people. He will come again to judge the living and the dead and to make all things new."
    );
    paragraph(
      "The gospel call is not \"try harder and hope the scales tip.\" It is \"repent and believe.\" To repent is to turn from self-rule and from trust in our own goodness. To believe is to rest the whole weight of our acceptance with God on Jesus Christ: his life, his death, his resurrection. Whoever comes to him, he will never cast out."
    );
    quoteBox(
      "\"For by grace you have been saved through faith. And this is not your own doing; it is the gift of God, not a result of works, so that no one may boast.\"",
      "Ephesians 2:8-9 (ESV)"
    );
    paragraph(
      `${firstName}, if your quiz score is high, do not boast. If it is low, do not despair. Both responses forget that salvation is a gift. The Christian life that follows is grateful obedience, not a second way of earning what Christ already finished.`
    );
  };

  const paintJustification = () => {
    chapter("Grace and faith", "Justified by Christ, not by the score");
    paragraph(
      "Justification is God's once-for-all declaration that a sinner is righteous in his sight. The righteousness counted to us is not a summary of our best weeks. It is the righteousness of Christ, imputed, credited, to everyone who trusts him. Rome taught, and still teaches, that justification is a process in which grace is infused and the believer must cooperate so that final acceptance depends on an inherent righteousness. The Reformers answered from Paul: we are justified by faith apart from works of the law (Romans 3:28)."
    );
    paragraph(
      "Faith is not a work we offer to God. Faith is the empty hand that receives Christ. It is personal trust, not a vague optimism and not mere agreement with a creed. \"We are saved by faith alone, but the faith that saves is never alone.\" True faith unites us to Christ, and the person united to Christ begins to love, repent, and obey. Good works are the fruit of justification, never the root."
    );
    subhead("Union with Christ");
    paragraph(
      "Paul's favorite way of describing the Christian is \"in Christ.\" We died with him and were raised with him (Romans 6). His record stands for us. His Spirit dwells in us. This is why Protestant piety is not a ladder of merit. It is a life lived inside a finished gift. When you fail, you do not climb back into God's favor by penance points. You confess, you remember the cross, and you walk forward as someone already adopted."
    );
    paragraph(
      `Your level, ${data.levelTitle}, describes the shape of your present habits. It does not rename you. If you trust Christ, your name before the Father is \"son\" or \"daughter,\" not \"${data.score} percent.\" Let that verdict free you to work on ${AREA_PHRASE[weakest.key]} without fear that God's love is waiting on the next quiz.`
    );
  };

  const paintScripture = () => {
    chapter("Sola Scriptura", "The Bible is enough to rule the church");
    paragraph(
      "Sola Scriptura means Scripture alone is the final authority for faith and life. It does not mean Christians read the Bible alone, without a church, without teachers, or without the creeds. It means no pope, council, vision, or tradition may bind the conscience where Scripture does not. The church is a servant of the Word. She recognizes the Scriptures; she does not create their authority. \"All Scripture is breathed out by God and profitable for teaching, for reproof, for correction, and for training in righteousness\" (2 Timothy 3:16)."
    );
    paragraph(
      "Protestants receive the sixty-six books of the Old and New Testaments as the canon: the Law, the Prophets, and the Writings, then the Gospels, Acts, the Epistles, and Revelation. We read them as one story centered on Christ. The Old Testament promises him. The Gospels present him. Acts shows him building his church. The letters unfold his gospel. Revelation shows him reigning and returning."
    );
    subhead("How to read a passage");
    bullets([
      "Pray. Ask the Spirit who inspired the text to give you a humble mind.",
      "Observe. What does the passage actually say? Note repeated words and the flow of the argument.",
      "Context. Who wrote it, to whom, and what came just before and after?",
      "Christ. How does this text reveal God, and how does it lead you to the gospel?",
      "Obey. Name one concrete response before you close the Bible.",
    ]);
    const reading =
      data.areaScores.doctrine >= 70
        ? `${firstName}, your doctrine score is ${data.areaScores.doctrine}%. You already know the outline. Go deeper: read one New Testament letter in full this month, then a prophet. Keep a notebook with three columns: what the text says, what it says about Christ, and what you will do.`
        : data.areaScores.doctrine >= 40
          ? `${firstName}, your doctrine score is ${data.areaScores.doctrine}%. Build a foundation before you collect opinions. Read the Gospel of John this month, one chapter a day, then Romans 1-8. Write the gospel in five sentences of your own and test them against Scripture.`
          : `${firstName}, your doctrine score is ${data.areaScores.doctrine}%. Start smaller than you think. Read one Psalm in the morning and John 1 this week. Ask a mature believer which church Bible study you can join. Faith comes by hearing the Word (Romans 10:17), not by worrying that you do not know enough yet.`;
    paragraph(reading);
    paragraph(
      "A simple test when voices conflict: what does the passage say in its context? What have faithful churches across the centuries heard in it? And does the conclusion exalt Christ and agree with the rest of Scripture? Private impressions never outrank the written Word."
    );
  };

  const paintSolas = () => {
    chapter("The Five Solas", "A short creed you can carry in your pocket");
    paragraph(
      "The Reformation can be summarized in five phrases. They are not five extra rules. They are five ways of saying that God saves, speaks, and must be glorified, and that we do not share his glory."
    );
    subhead("Scripture alone");
    paragraph(
      "The Bible, not human tradition, is the supreme rule. Tradition can be a gift when it hands on the gospel. It becomes a rival when it adds requirements for salvation or rewrites what God has said."
    );
    subhead("Grace alone");
    paragraph(
      "Grace is God's undeserved favor. We do not awaken it by sincerity. \"God shows his love for us in that while we were still sinners, Christ died for us\" (Romans 5:8). Grace is also power: the Spirit gives a new heart. But the grace that justifies is pure gift, received, not achieved."
    );
    subhead("Faith alone");
    paragraph(
      "We are counted righteous through faith in Christ, not through faith plus ceremonies, payments, or a store of personal merit. Faith looks away from itself to its object. A weak faith laying hold of a strong Christ saves. A strong confidence in our own devotion does not."
    );
    subhead("Christ alone");
    paragraph(
      "There is one mediator between God and men, the man Christ Jesus (1 Timothy 2:5). Saints in glory are examples, not ladders. Mary is a blessed servant of the Lord, not a co-redeemer. Pastors preach Christ; they do not replace him. Every prayer in this guide is offered in his name."
    );
    subhead("To the glory of God alone");
    paragraph(
      `The aim of salvation is not our self-esteem. It is the praise of God's grace (Ephesians 1:6). When worship, study, habits, or witness become a way to be noticed, soli Deo gloria calls us back. Your strongest pillar, ${AREA_PHRASE[strongest.key]}, is for his fame, not yours.`
    );
  };

  const paintCreed = () => {
    chapter("The Apostles' Creed", "The faith the church has confessed together");
    paragraph(
      `${firstName}, the Five Solas tell us how a sinner is saved. The Apostles' Creed tells us who the saving God is. Protestants did not discard this creed. Luther and Calvin both taught it to households. It is not Scripture, so it does not rule Scripture. It is a faithful summary that keeps us from inventing a private Christ.`
    );
    subhead("I believe in God the Father Almighty");
    paragraph(
      `The Christian life begins with a Father, not with a distant force. He is maker of heaven and earth. Your week, your work, your body, and your church are inside his care. Almighty does not mean he is the author of evil. It means nothing in your lowest pillar sits outside his rule. You may ask him for help with ${AREA_PHRASE[weakest.key]} because the world you are trying to obey him in is his.`
    );
    subhead("And in Jesus Christ, his only Son, our Lord");
    paragraph(
      "The creed spends most of its words on Jesus, and so should we. Conceived by the Holy Spirit, born of the virgin Mary: he is truly man, and the Son is truly God. He suffered under Pontius Pilate, was crucified, died, and was buried. The cross is not a symbol of vague love. It is a death in history for sinners. He descended to the dead, rose on the third day, ascended, and sits at the right hand of the Father. He will come to judge the living and the dead. Comfort and warning live in the same sentence. The Judge is the one who was judged in our place."
    );
    subhead("I believe in the Holy Spirit");
    paragraph(
      "The Spirit is Lord and giver of life, not a mood we manufacture. The creed then says the holy catholic church and the communion of saints. Catholic here means universal: every believer, in every land, who belongs to Christ. The communion of saints means you are not a spiritual orphan. The forgiveness of sins is confessed next to the church because the church is the community that keeps announcing that forgiveness. The resurrection of the body and the life everlasting refuse every hope that is only an improvement of your habits. God will raise you."
    );
    paragraph(
      "Read the creed aloud once this week. Stop at the line you rush past. If you cannot yet say \"I believe,\" do not pretend. Ask God to make the gospel clear, and keep reading the chapter of this guide that tells the news itself."
    );
  };

  const paintAssurance = () => {
    chapter("Assurance", "How a Protestant knows, and does not pretend");
    paragraph(
      `${firstName}, a score of ${data.score}% cannot give you assurance, and a low score cannot take away the assurance Christ gives. Rome told anxious consciences to look at their cooperation with grace and never to be sure. The Reformers opened 1 John and Romans and said God wants his children to know they have eternal life (1 John 5:13). Assurance is not arrogance. It is taking God at his promise.`
    );
    subhead("Look in this order");
    bullets([
      "Look to Christ first. The cross is finished. Your acceptance rests on him, not on the warmth of yesterday's prayer.",
      "Look to the promises. \"Whoever comes to me I will never cast out\" (John 6:37). Faith answers that sentence.",
      "Look to the Spirit's fruit second, never first. Love, repentance, and a growing hunger for the Word are evidences, not the foundation.",
      `Look honestly at ${AREA_PHRASE[weakest.key]}. A blind spot is a place for repentance. It is not proof that you were never his.`,
    ]);
    paragraph(
      "If you have no love for Christ at all, do not comfort yourself with a childhood memory or a quiz. Come to him now. If you do trust him and still feel unsteady, you are in good company. Luther called assurance a battle. Preach the gospel to yourself when your heart argues: Christ died for sinners, I am a sinner, therefore this death was for me."
    );
    paragraph(
      `The ordinary means of grace are how God steadies that confidence: the Word read and preached, prayer, the Lord's Supper, and the church telling you the truth. ${data.levelTitle} is a description of today's habits. It is a poor place to rest your soul. Rest it on the Son, and then let these pages help you walk.`
    );
    quoteBox(
      "\"I have been crucified with Christ. It is no longer I who live, but Christ who lives in me. And the life I now live in the flesh I live by faith in the Son of God, who loved me and gave himself for me.\"",
      "Galatians 2:20 (ESV)"
    );
  };

  const paintChurch = () => {
    chapter("The church", "Christ saves a people, not a crowd of individuals");
    paragraph(
      `${data.diagnoses.worship} The church is not a club for the already strong. She is the household of God, built on the apostles and prophets, with Christ himself as the cornerstone (Ephesians 2:19-20). Protestants confess one holy catholic church: catholic meaning universal, not Roman. Wherever the gospel is truly preached and the ordinances are administered in Christ's way, there is the church.`
    );
    subhead("What to look for on Sunday");
    bullets([
      "The Bible is read in public and preached as God's Word, with Christ at the center.",
      "Prayer is offered in the name of Jesus, not as a performance.",
      "Baptism and the Lord's Supper are practiced as Christ commanded.",
      "Leaders can be tested by Scripture and are accountable, not untouchable.",
      "The congregation sings, gives, confesses sin, and cares for one another.",
    ]);
    paragraph(
      data.areaScores.worship < 60
        ? `${firstName}, a worship score of ${data.areaScores.worship}% usually means the gathered church has slipped to the edges of the week. Choose one congregation and be there for the next four Lord's Days. Arrive before the first song. Stay long enough to speak to someone. Church is not extra credit on a private faith.`
        : `${firstName}, a worship score of ${data.areaScores.worship}% is a strength. Do not coast on attendance. Ask your pastor where the body needs a servant, and bring someone who does not yet have a church home.`
    );
    subhead("Baptism");
    paragraph(
      "Christ commanded baptism. It is a sign and seal of union with him in death and resurrection (Romans 6; Matthew 28:19). It does not earn justification. Protestant churches disagree on who should be baptized. Lutheran, Anglican, and many Reformed churches baptize the children of believers and call them to personal faith as they grow. Baptist and many free churches baptize those who profess faith. Learn what your church teaches from Scripture, and do not treat the other family of churches as enemies. If you trust Christ and have never been baptized, speak with your pastor this month."
    );
    subhead("The Lord's Supper");
    paragraph(
      "At the Table we remember that Christ's body was given and his blood shed for us (1 Corinthians 11). We proclaim his death until he comes. Protestants agree this meal is not a new sacrifice for sin. Hebrews 10 says Christ offered himself once for all. They differ on the manner of his presence: some confess a real spiritual presence received by faith, some confess that he is present in the action of the meal, some stress the memorial. Come examined, come hungry, and come to receive grace, not to offer God your worthiness."
    );
  };

  const paintPrayer = () => {
    chapter("Prayer", "Sons and daughters speaking to their Father");
    paragraph(
      `${data.diagnoses.prayer} Prayer is not a technique for moving a reluctant God. It is the speech of children who already have a Father, through the Son, in the Spirit (Romans 8:15; Hebrews 4:16). Because Christ is the one mediator, you do not need a special mood, a sacred place, or a human priest before you can ask for help.`
    );
    subhead("The Lord's Prayer, slowly");
    paragraph(
      "Our Father in heaven. You pray as someone adopted, not as a stranger bargaining. Hallowed be your name. The first request is that God be honored. Your kingdom come, your will be done. You surrender the agenda before you list your needs. Give us this day our daily bread. You admit dependence, including for money, work, and food. Forgive us our debts, as we forgive our debtors. You cannot clutch the gospel and clutch a grudge. Lead us not into temptation, but deliver us from evil. You confess that you are weak and that evil is real. For yours is the kingdom, the power, and the glory. You end where you began: God, not you."
    );
    subhead("A pattern you can keep");
    bullets([
      "Adoration: name who God is, using a verse from today's reading.",
      "Confession: agree with him about one specific sin, then receive 1 John 1:9.",
      "Thanksgiving: list three gifts you did not earn.",
      "Supplication: pray for your household, your church, and one person who does not know Christ.",
    ]);
    const prayerPlan =
      data.areaScores.prayer < 50
        ? `${firstName}, do not begin with an hour. Begin with ten minutes tomorrow morning: one Psalm, the Lord's Prayer said slowly, and the name of one person. Put the phone in another room. Missing a day is not a fall from grace. Return the next morning.`
        : `${firstName}, protect the quiet time you already have. Add intercession. Write five names on a card and carry it for thirty days. Teach one younger believer the same pattern.`;
    paragraph(prayerPlan);
    quoteBox(
      "Lord, I do not come because I am worthy. I come because Jesus is worthy, and you have invited me in his name. Teach me to want what you want, and keep me near your Word. Amen.",
      `A prayer for ${firstName}`
    );
  };

  const paintHoliness = () => {
    chapter("Holiness", "Law and gospel in ordinary days");
    paragraph(
      `${data.diagnoses.habits} Holiness is not a costume. It is a life being conformed to Christ. The law of God is holy and good. It shows us his character and, because we are sinners, it shows us our need. The gospel does not cancel the law as a guide for the redeemed. It cancels the law as a ladder into God's favor. We obey because we are sons, not in order to become sons.`
    );
    subhead("The Ten Commandments as a map of love");
    bullets([
      "Have no other god. What do you trust when Christ feels slow?",
      "Make no idol. What created thing are you willing to sin to keep?",
      "Honor his name. Does your speech make God look true?",
      "Keep the Lord's Day. Rest is an act of faith, not laziness.",
      "Honor father and mother. Authority begins at home.",
      "Do not murder. Anger and contempt are already the seed (Matthew 5).",
      "Do not commit adultery. Faithfulness includes the eyes and the imagination.",
      "Do not steal. This includes wages, time, and the truth in business.",
      "Do not bear false witness. Gossip is a way of using people.",
      "Do not covet. Gratitude is the opposite of a hungry comparison.",
    ]);
    paragraph(
      "Repentance has a shape. Name the sin without the excuses. Turn from it, which may include deleting, returning, apologizing, or leaving a situation. Receive forgiveness as a promise, not as a feeling. Then put on a new practice in the same place the old one lived. \"Put on the new self, created after the likeness of God in true righteousness and holiness\" (Ephesians 4:24)."
    );
    paragraph(
      data.areaScores.habits < 60
        ? `${firstName}, choose one commandment, not ten. For the next thirty days let ${AREA_PHRASE.habits} mean a single repeated obedience: truthful speech, a gift given before you feel generous, or a screen turned off at a set hour. Tell a friend which one you chose.`
        : `${firstName}, your habits are already bearing fruit. Guard them. Edwards kept short resolutions and reviewed them. Pick one hidden practice no one applauds, and offer it to God for a month.`
    );
  };

  const paintSpirit = () => {
    chapter("The Holy Spirit", "Power for a life you cannot produce");
    paragraph(
      "Every person who belongs to Christ has the Spirit (Romans 8:9). The Spirit is not a reward for the advanced. He convicts of sin, opens the Bible, assures us that we are children, and slowly grows fruit we could not fake for long: love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, and self-control (Galatians 5:22-23)."
    );
    paragraph(
      "Protestants have sometimes split into camps here. Some fear any talk of the Spirit and live as if doctrine alone could change a heart. Others chase experiences and neglect the Word the Spirit inspired. The safer road is the biblical one. Desire to be filled with the Spirit (Ephesians 5:18), which Paul immediately connects with the Word, singing, thanksgiving, and submission. Test every impression by Scripture. The Spirit does not contradict what he has written."
    );
    subhead("Fruit to ask for, matched to your pillars");
    bullets([
      `Worship (${data.areaScores.worship}%): joy that sings even when the week was heavy.`,
      `Prayer (${data.areaScores.prayer}%): faithfulness that returns tomorrow without drama.`,
      `Doctrine (${data.areaScores.doctrine}%): a mind that loves truth more than winning.`,
      `Habits (${data.areaScores.habits}%): self-control in the hour you usually give away.`,
      `Witness (${data.areaScores.witness}%): gentleness and courage in the same conversation.`,
    ]);
    paragraph(
      "The Spirit also gives gifts to build the church, not to decorate the ego (1 Corinthians 12). A gift you will not use for other people is being wasted. Ask your church where you are needed before you ask for a more impressive assignment."
    );
  };

  const paintWitness = () => {
    chapter("Witness", "The priesthood of all believers");
    paragraph(
      `${data.diagnoses.witness} The priesthood of all believers means every Christian has access to God through Christ and a share in the church's mission. It does not mean we need no pastors. It means your neighbor does not have to wait for a professional before someone tells them the gospel. Peter says you are a royal priesthood so that you may proclaim the excellencies of the One who called you out of darkness (1 Peter 2:9).`
    );
    subhead("The gospel in a few honest sentences");
    bullets([
      "God is holy and made us to know him.",
      "We have all sinned and cannot repair the relationship.",
      "Jesus Christ, fully God and fully man, died for sinners and rose again.",
      "God offers forgiveness and new life to everyone who turns and trusts him.",
      "You can speak to him today. I would be glad to open the Bible with you.",
    ]);
    paragraph(
      data.areaScores.witness < 60
        ? `${firstName}, a witness score of ${data.areaScores.witness}% often means fear or fog, not hatred of the lost. Write your story in four lines: life before Christ, how you heard the gospel, what you believed, and what is different now. Practice it once aloud. Pray for three people by name. Invite one of them to a meal or to church before this month ends.`
        : `${firstName}, you already speak of Christ. Make sure the message stays the message. Stories about church life are not yet the gospel. Ask more questions than you answer, and point people to a passage, not only to your experience.`
    );
    paragraph(
      "Mercy belongs with the message. Protestant faith that can explain justification and will not cross the street has not understood the Savior. Visit the sick, give quietly, forgive in public, and refuse to treat people as projects. Good works adorn the gospel. They do not replace it."
    );
  };

  const paintMentor = () => {
    const essays: Record<string, string[]> = {
      "Charles Spurgeon": [
        "Charles Haddon Spurgeon (1834-1892) preached to thousands at the Metropolitan Tabernacle in London and still called himself a student of the Bible. He was converted as a teenager in a primitive Methodist chapel when a stand-in preacher told him to look to Christ and live. That sentence never left his ministry. He wanted ordinary people to hear a clear Christ from an open Bible.",
        "Spurgeon prepared. He read, he prayed, and he suffered, including long seasons of depression. He started orphanages and a college for pastors because he believed the Word should produce works of mercy. He also fought the drift of his century, when some pastors began to treat Scripture as a human book. His warning still holds: a church that loses confidence in the Bible will soon have nothing worth gathering for.",
        `${firstName}, he is your mentor because worship and the gathered church are the pillar to watch. Learn his hunger for the preached Word, not the size of his crowd. Arrive on Sunday expecting God to speak. Encourage your pastor. If you preach, teach, or lead music, hide behind the text.`,
      ],
      "Martin Luther": [
        "Martin Luther (1483-1546) was an Augustinian monk and professor in Wittenberg who could not quiet his conscience by confession, fasting, or pilgrimage. Reading Romans, he came to see that the righteousness of God is a gift given to faith, not a standard we must meet before God will love us. In 1517 he posted ninety-five theses against the sale of indulgences. He wanted a debate. God used it to reopen the gospel in public.",
        "Luther translated the Bible into the language of his people, wrote catechisms for fathers to teach at the table, married, sang, and kept pointing terrified consciences to Christ. In 1535 he wrote A Simple Way to Pray, urging believers to use the Lord's Prayer, the Creed, and the Ten Commandments as a school of prayer. He was also a sinner with sharp words and serious blind spots. Imitate his cling to Scripture, not every heat of his temper.",
        `${firstName}, he is your mentor because prayer is the pillar to rebuild. Do not wait to feel holy. Pray as a beggar who has been invited. Open the catechism of the Lord's Prayer and linger on one petition a day.`,
      ],
      "John Calvin": [
        "John Calvin (1509-1564) was a French scholar who wanted a quiet life of study and was pulled into the reformation of Geneva. His Institutes of the Christian Religion, begun when he was young and revised until his death, walk through the Apostles' Creed with a pastor's eye. He taught the majesty of God, the depth of sin, the sufficiency of Scripture, and the comfort of election: the Father's choice is a reason for humility, not for pride.",
        "Calvin preached steadily through books of the Bible. He wanted the church ordered by the Word: pastors, elders, deacons, discipline that restores, and worship in the language of the people. He was not a cold system. His emblem was a heart offered to God, promptly and sincerely. He also lived in a hard century of conflict. Receive his love of Scripture; test every application, including his, by that same Scripture.",
        `${firstName}, he is your mentor because doctrine is your growing edge. Read shorter than the Institutes at first. Read a Gospel with a notebook. Ask of every paragraph: what does this say about God, and what must I stop believing that contradicts it?`,
      ],
      "Jonathan Edwards": [
        "Jonathan Edwards (1703-1758) pastored in Northampton, Massachusetts, preached \"Sinners in the Hands of an Angry God,\" and spent his life asking what real Christianity looks like when emotion runs high. In Religious Affections he argued that true grace reaches the heart, but not every tear or thrill is grace. The test is a long fruit: humility, love of God for his own beauty, and obedience when no one is watching.",
        "As a young man Edwards wrote seventy resolutions. They were not a way to earn heaven. They were a way to keep watch over a heart he did not trust. He later served as a missionary to the Housatonic and died after an inoculation against smallpox. His mind was vast. His question was simple: is this affection from the Spirit, or from myself?",
        `${firstName}, he is your mentor because habits and holiness need attention. Make few resolutions, review them, and refuse to confuse a busy religious schedule with a converted heart. Ask what you do with hidden time.`,
      ],
      "Billy Graham": [
        "Billy Graham (1918-2018) preached to more people than any evangelist of his century and kept returning to a simple line: the Bible says. In the 1940s he settled a private crisis by choosing to trust Scripture as God's Word even where he still had questions. The crusades that followed always tried to hand new believers to a local church, not to a personality.",
        "Graham's team wrote a public standard for money, honesty, and sexual faithfulness because they had watched evangelists fall. He was not sinless, and mass events are not the only way the gospel spreads. But he showed a generation that the message can be spoken plainly: sin, the cross, the resurrection, and the invitation to come.",
        `${firstName}, he is your mentor because witness is the pillar to practice. You do not need a stadium. You need a clear gospel, a clean life, and enough love to ask one person if you may tell them what Christ has done.`,
      ],
    };

    const body = essays[data.mentor.nome] ?? essays["Martin Luther"];
    chapter("A reformer for you", `${data.mentor.nome}, ${data.mentor.titulo}`);
    for (const block of body) paragraph(block);
    subhead("A prayer in this direction");
    quoteBox(data.mentor.oracao, `Pray this week, ${firstName}`);
    paragraph(
      "Do not build a small shrine to a dead teacher. Thank God for him, steal his best love of Christ, and leave his errors in the grave. The goal of every Christian biography is to make the Savior more trusted, not the hero more impressive."
    );
  };

  const paintScriptureWeek = () => {
    const meditations: Record<AreaKey, string[]> = {
      worship: [
        "Hebrews 10:19-25 was written to believers tempted to drift from the assembly. The writer does not begin with guilt. He begins with access: we have confidence to enter the holy places by the blood of Jesus. Gathering is what people do when the veil has been torn.",
        "Day 1, read Hebrews 10:19-22 and thank Christ for access. Day 2, read verse 23 and name one promise you doubt. Day 3, read verses 24-25 and send one encouraging sentence to a believer. Day 4, arrive early at church and pray for the person beside you. Day 5, reread the passage and write what you will change about Sunday.",
      ],
      prayer: [
        "Matthew 7:7-11 sits inside the Sermon on the Mount. Ask, seek, and knock are not magic words. They describe a persistent child with a Father who gives good things, not a machine that pays out if you perform. The comparison is with parents who know how to give bread rather than a stone.",
        "Day 1, pray Matthew 7:7 in your own words. Day 2, list what you are afraid to ask. Day 3, pray for someone else's need before your own. Day 4, read verses 9-11 and confess where you have suspected God of being cruel. Day 5, keep a ten-minute appointment you put on the calendar tonight.",
      ],
      doctrine: [
        "Second Timothy 3:14-17 was Paul's charge to a young pastor in a confusing age. Continue in what you have learned. Scripture is God-breathed, not merely inspiring. It is useful for teaching, rebuke, correction, and training. The aim is a person equipped for every good work, not a person who only collects opinions.",
        "Day 1, read 2 Timothy 3:14-17 aloud. Day 2, copy verse 16 by hand. Day 3, read the paragraph before it and notice the contrast with false teachers. Day 4, pick one verse you will obey. Day 5, explain this passage to another Christian in three sentences.",
      ],
      habits: [
        "Ephesians 4:20-24 tells Christians they did not learn Christ in order to stay dressed in the old life. Put off the old self. Be renewed in the spirit of your mind. Put on the new self, created after God's likeness. Paul then gets specific: speech, anger, work, and kindness. Holiness is concrete.",
        "Day 1, read Ephesians 4:20-24. Day 2, name one practice of the old self. Day 3, choose the opposite practice and do it once. Day 4, read verses 25-32 and circle the command that stings. Day 5, tell a friend the practice and ask them to ask you about it next week.",
      ],
      witness: [
        "Matthew 5:14-16 comes after the Beatitudes. The people who are poor in spirit, merciful, and persecuted are told they are already the light of the world. A lamp is not lit to be hidden under a basket. Good works are meant to be seen for a particular reason: that others would glorify the Father, not the lamp.",
        "Day 1, read Matthew 5:14-16. Day 2, ask where your light is currently under a basket. Day 3, do one visible kindness without announcing it online. Day 4, pray for one person by name and look for a conversation. Day 5, share one sentence of what Christ has done for you.",
      ],
    };

    chapter("Scripture for your weakest pillar", AREA_LABEL[weakest.key]);
    quoteBox(`"${data.verse.texto}"`, data.verse.referencia);
    for (const block of meditations[weakest.key]) paragraph(block);
    paragraph(
      "Stay with this one passage until it starts to argue with your week. A stack of unread plans will not change you. One obeyed text will."
    );
    subhead("Questions to ask before you close the Bible");
    bullets([
      "What does this passage say about God the Father, the Son, or the Spirit?",
      "Where does it expose a belief or habit I have been protecting?",
      "What would change tomorrow if I believed this verse in the room I actually live in?",
      `Who could I tell, so that ${AREA_PHRASE[weakest.key]} does not stay a private intention?`,
    ]);
    quoteBox(
      `Father, open this Scripture to ${firstName}. Do not let me admire it and walk away. Give me repentance where I resist you, and courage to obey the one step that is already clear. Through Jesus Christ. Amen.`,
      "A prayer before you study"
    );
  };

  const paintPlan = () => {
    chapter("Your plan", `Seven days for ${firstName}, then thirty`);
    paragraph(
      `This week is aimed at ${AREA_PHRASE[weakest.key]}, your lowest pillar at ${weakest.score}%. The actions are small on purpose. A plan you finish teaches hope. A heroic plan you abandon teaches shame, and shame is a poor teacher.`
    );
    data.sevenDayPlan.forEach((day, index) => {
      ensure(16);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      setInk(NAVY);
      doc.text(`Day ${index + 1}  -  ${day.dia}`, margin, y);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      setInk(GOLD);
      doc.text(day.tempo, pageWidth - margin, y, { align: "right" });
      y += 6;
      paragraph(day.acao);
    });

    subhead("The thirty days after");
    const month: Record<AreaKey, string[]> = {
      worship: [
        "Week 1: Be present for the whole service. Week 2: Join or visit one small group. Week 3: Serve once in a job the church actually needs. Week 4: Invite one person to sit with you.",
      ],
      prayer: [
        "Week 1: Ten minutes each morning. Week 2: Add a written list of five names. Week 3: Pray once with another Christian. Week 4: Fast one meal and give the time to prayer.",
      ],
      doctrine: [
        "Week 1: John 1-7. Week 2: John 8-14. Week 3: John 15-21. Week 4: Romans 1-8, a chapter a day, and write your gospel summary again.",
      ],
      habits: [
        "Week 1: One commandment, reviewed each night. Week 2: A set hour when the screen goes off. Week 3: A gift given weekly. Week 4: A conversation of confession with a trusted believer.",
      ],
      witness: [
        "Week 1: Write your testimony. Week 2: Pray daily for three people. Week 3: Share a Bible verse in a real conversation. Week 4: Invite someone to church or to read a Gospel with you.",
      ],
    };
    paragraph(month[weakest.key][0]);
    paragraph(
      "At the end of the month, do not retake the quiz first. Ask better questions. Did I open the Bible? Did I pray? Did I gather with the church? Did I repent quickly? Did I speak of Christ? Then, if you want, walk the quiz again and compare the pattern, not your pride."
    );
  };

  const paintClosing = () => {
    chapter("Take this with you", `A rule of life for ${firstName}`);
    subhead("Virtues to ask for");
    for (const virtue of data.virtues) {
      paragraph(`${virtue.nome}. ${virtue.descricao}`);
    }
    subhead("Practices that fit your level");
    bullets(data.practices);
    subhead("Next steps from your answers");
    bullets(
      data.recommendations.map((item) => item.replace(/https?:\/\/\S+/g, "the Protestant Guide beginner's guide to reading Scripture"))
    );
    subhead("A commitment you can sign");
    paragraph(
      `I, ${data.userName}, believe that I am saved by grace alone, through faith alone, in Christ alone, as Scripture alone teaches, and for the glory of God alone. This month I will open the Bible, pray, gather with a church, repent quickly, and take one step of witness. When I fail, I will run to Christ rather than to excuses or despair.`
    );
    paragraph("Signed in the quiet of this day, trusting the Spirit to keep me.");
    quoteBox(
      "\"The grace of the Lord Jesus Christ and the love of God and the fellowship of the Holy Spirit be with you all.\"",
      "2 Corinthians 13:14"
    );
    paragraph(
      `${firstName}, keep this guide where you pray. When a page grows familiar, you are ready to live it, not to collect another download. The church still needs ordinary Christians who know the gospel, open the Bible, and love actual people.`
    );
    paragraph(
      "Continue on Protestant Guide. Read a chapter of Scripture, follow the verse of the day, and return to the articles on the solas, prayer, and the church."
    );
    ensure(10);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    setInk(NAVY);
    doc.textWithLink(SITE_URL, margin, y, { url: SITE_URL });
    y += 8;
  };

  paintCover();
  paintLetter();
  paintProfile();
  paintGospel();
  paintJustification();
  paintScripture();
  paintSolas();
  paintCreed();
  paintChurch();
  paintPrayer();
  paintHoliness();
  paintSpirit();
  paintWitness();
  paintMentor();
  paintAssurance();
  paintScriptureWeek();
  paintPlan();
  paintClosing();

  const total = doc.getNumberOfPages();
  for (let page = 1; page <= total; page += 1) {
    doc.setPage(page);
    if (page === 1) continue;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    setInk(MUTED);
    doc.text("Protestant Guide", margin, pageHeight - 10);
    const brandWidth = doc.getTextWidth("Protestant Guide");
    doc.setFont("helvetica", "bold");
    setInk(NAVY);
    doc.textWithLink(SITE_URL, margin + brandWidth + 4, pageHeight - 10, { url: SITE_URL });
    doc.setFont("helvetica", "normal");
    setInk(MUTED);
    doc.text(`${page}`, pageWidth - margin, pageHeight - 10, { align: "right" });
    setDraw([220, 214, 200]);
    doc.setLineWidth(0.2);
    doc.line(margin, pageHeight - 14, pageWidth - margin, pageHeight - 14);
  }

  return doc;
}

export const generateProtestantGuidePDF = (data: GuideData) => {
  const doc = buildProtestantGuideDoc(data);
  const firstName = (data.userName.split(" ")[0] || "Friend").replace(/[^\w-]+/g, "");
  doc.save(`Faith-and-Bible-Guide-${firstName}.pdf`);
};

/** @deprecated Use generateProtestantGuidePDF */
export const generateCatholicGuidePDF = generateProtestantGuidePDF;
