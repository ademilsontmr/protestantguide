import type { ProtestantArticle } from "../../articleTypes";

/** Pre-Reformation forerunners and the first printed English Bible: Wycliffe, Hus, Tyndale. */
export const biographiesPart1: ProtestantArticle[] = [
  {
    pillar: "protestantism",
    slug: "john-wycliffe-biography",
    title: "John Wycliffe: Life, Bible Translation & Legacy",
    description:
      "Who was John Wycliffe? The Oxford scholar who put Scripture above the pope, inspired the first complete English Bible, and earned the name Morning Star.",
    keywords:
      "john wycliffe biography, who was john wycliffe, wycliffe bible, morning star of the reformation, lollards",
    published: "2026-11-29",
    updated: "2026-11-29",
    updateNote: "New biography: life, writings, controversies, and legacy of John Wycliffe.",
    readMinutes: 7,
    sources: [
      { label: "Britannica — John Wycliffe", url: "https://www.britannica.com/biography/John-Wycliffe" },
      {
        label: "Christian History Magazine, Issue 3 — John Wycliffe: Bible Translator",
        url: "https://christianhistoryinstitute.org/magazine/issue/john-wycliffe-bible-translator",
      },
      { label: "John Foxe, Book of Martyrs (CCEL)", url: "https://ccel.org/ccel/foxe/martyrs" },
    ],
    faq: [
      {
        q: "Why is John Wycliffe called the “Morning Star of the Reformation”?",
        a: "Later Protestant writers gave him the title because, like the star that shines before dawn, he announced ideas the Reformation would develop roughly 150 years later. Chief among them were the supreme authority of Scripture, the Bible in the people’s language, and a sharp critique of church wealth and power.",
      },
      {
        q: "Did Wycliffe translate the Bible into English by himself?",
        a: "Not exactly. The so-called Wycliffe Bible was the work of a circle of collaborators he inspired, probably including Nicholas of Hereford and John Purvey. They worked from the Latin Vulgate, producing a stiff, literal version around 1382 and a smoother revision in the following decade.",
      },
      {
        q: "Was John Wycliffe burned at the stake?",
        a: "No. He died in his parish at Lutterworth on December 31, 1384, after a stroke suffered during Mass. The Council of Constance declared him a heretic in 1415, and in 1428 his remains were dug up, burned, and thrown into the River Swift.",
      },
      {
        q: "Who were the Lollards?",
        a: "Lollards were Wycliffe’s followers, first Oxford scholars and later lay preachers, craftsmen, and some gentry. They spread his teaching and the English Bible by hand-copied manuscripts and survived underground despite heresy laws until the English Reformation absorbed them.",
      },
      {
        q: "Was Wycliffe a Protestant?",
        a: "Not in the full sixteenth-century sense. He never clearly taught justification by faith alone, and much of his thought stayed medieval. Protestants honor him as a forerunner because he anchored church authority in Scripture rather than in the papacy.",
      },
      {
        q: "How is Wycliffe Bible Translators connected to him?",
        a: "William Cameron Townsend, an American missionary who began translating Scripture for the Kaqchikel people of Guatemala, named his work after Wycliffe. Camp Wycliffe opened in 1934 to train translators, and Wycliffe Bible Translators was formally organized in 1942.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "John Wycliffe (c. 1330–1384) was an Oxford priest and philosopher who argued, more than a century before Martin Luther, that the Bible stands above the pope, that a greedy and corrupt clergy forfeits its moral authority, and that ordinary English men and women deserve Scripture in their own tongue. Later Protestants called him “the Morning Star of the Reformation.” He was not a polished hero, and he was not a Protestant in the later sense, but his conviction that God’s Word belongs to the whole church outlived the bishops who condemned him and even the council that ordered his bones dug up.",
      },
      {
        type: "ul",
        items: [
          "Born: around 1330 (estimates range from the early 1320s to 1330), in Yorkshire, northern England.",
          "Died: December 31, 1384, at Lutterworth, Leicestershire, after a stroke.",
          "Known for: defending the supreme authority of Scripture, inspiring the first complete English Bible, and the Lollard movement.",
          "Major works: De civili dominio, De veritate sacrae Scripturae (1378), De ecclesia, De eucharistia, Trialogus.",
          "Tradition: medieval Catholic priest and scholar; forerunner of the Protestant Reformation.",
        ],
      },
      { type: "h2", text: "Early life and the Oxford years" },
      {
        type: "p",
        text: "Almost nothing is known about Wycliffe’s childhood. He came from a family of minor landholders in Yorkshire and arrived young at Oxford, then one of the great intellectual centers of Europe. He spent nearly his whole adult life there as student, teacher, and finally doctor of theology, a degree he earned around 1372. In the early 1360s he served as master of Balliol College, and his contemporaries regarded him as the sharpest philosopher of his generation.",
      },
      {
        type: "p",
        text: "His training was thoroughly scholastic: logic, metaphysics, and Latin commentary on Scripture. That matters. Wycliffe was not a fiery street preacher from the margins but a respected insider, which is exactly why his ideas carried weight. In 1374 the crown gave him the parish of Lutterworth, which he held until his death, and that same year he joined an English delegation sent to Bruges to negotiate with papal envoys over taxes and church appointments.",
      },
      { type: "h2", text: "From royal adviser to critic of the papacy" },
      {
        type: "p",
        text: "During the 1370s England argued over how much money should flow to the papal court, which was then based at Avignon and widely seen as friendly to France, England’s enemy. Under the protection of the powerful John of Gaunt, Duke of Lancaster, Wycliffe argued that civil rulers could lawfully strip property from clergy who lived in sin. In his treatise on civil dominion he taught that all rightful lordship comes from God and depends on grace, not merely on holding an office.",
      },
      {
        type: "p",
        text: "In 1377 Pope Gregory XI issued bulls condemning a list of his propositions, but noble patrons and the university shielded him. Then in 1378 the Great Western Schism broke out, leaving two rival popes excommunicating each other. For Wycliffe the lesson was plain: the church could not rest on a divided hierarchy. It had to rest on Scripture. From that point his writing grew bolder, and he began describing the true church as the company of God’s elect rather than the visible institution.",
      },
      { type: "h3", text: "The Eucharist and the break with his allies" },
      {
        type: "p",
        text: "Around 1379–1380 Wycliffe rejected transubstantiation. He affirmed that Christ is truly present in the sacrament, but insisted the bread does not cease to be bread. That was a step too far for many supporters, including John of Gaunt. The Peasants’ Revolt of 1381, in which Wycliffe took no part, gave his enemies another weapon: they claimed his ideas bred disorder.",
      },
      {
        type: "p",
        text: "In May 1382 Archbishop William Courtenay convened a synod at the Blackfriars priory in London. An earthquake shook the city during its sessions, so it became known as the Earthquake Synod; each side read the tremor as God’s verdict on the other. The synod condemned many of Wycliffe’s teachings, and his Oxford followers were pressed to recant. Wycliffe withdrew to Lutterworth and kept writing, prolific to the end, until a stroke during Mass in late December 1384 left him paralyzed. He died on the last day of that year.",
      },
      { type: "h2", text: "The Wycliffe Bible and the Lollards" },
      {
        type: "p",
        text: "Wycliffe’s greatest legacy is the conviction that the plowman and the weaver have a right to read God’s Word. Inspired by him, a team of collaborators translated the whole Bible from the Latin Vulgate into English. The first version, which followed Latin word order so closely it was hard to read, appeared around 1382; a clearer revision circulated in the following decade. Every copy was written by hand, since the printing press was still decades away, and around 250 manuscripts survive, a remarkable number for a banned book.",
      },
      {
        type: "p",
        text: "His followers, nicknamed Lollards, carried those Bibles and his teaching along England’s roads. The backlash was severe. A 1401 statute, De haeretico comburendo, allowed heretics to be burned, and Archbishop Thomas Arundel’s Constitutions, drafted in 1407 and issued in 1409, forbade translating or reading Scripture in English without a bishop’s license. The movement went underground but never fully died, and it prepared soil for [William Tyndale](/protestantism/william-tyndale-biography) a century later.",
      },
      {
        type: "p",
        text: "Wycliffe also encouraged what came to be called “poor preachers,” men in plain russet robes who traveled on foot, preached in English in fields and marketplaces, and lived on whatever hospitality they received. The name Lollard was probably an insult borrowed from a Dutch word for mumbling, mocking their habit of reciting Scripture aloud. Over time the movement drew craftsmen, merchants, and even a few knights, and in 1414 the Lollard nobleman Sir John Oldcastle led a failed uprising that hardened the crown against them for generations.",
      },
      { type: "h2", text: "What Wycliffe taught, in plain terms" },
      {
        type: "ul",
        items: [
          "Scripture is the highest authority; everything the church teaches must be measured by the Bible, an early form of what Protestants later called sola Scriptura (see [The Five Solas Explained](/protestantism/five-solas-explained)).",
          "The true church is the community of those God has chosen, not simply the visible hierarchy.",
          "Clergy should live simply and serve; authority that lives in open sin loses its moral legitimacy.",
          "Christ, not the pope, is head of the church, and a pope who does not follow Christ is owed no obedience.",
          "Preaching the Word matters more than pilgrimages, indulgences, and the veneration of relics.",
        ],
      },
      { type: "h2", text: "Controversies and limits" },
      {
        type: "p",
        text: "Wycliffe was not a Protestant born early. He never clearly taught justification by faith alone as Luther would, and on many points his theology remained medieval, including a strong predestinarian streak tied to his philosophy. His doctrine of dominion by grace, pushed to its logical end, could justify anyone disobeying any ruler judged to be sinful, which is why opponents accused him of fueling rebellion. He was also a harsh polemicist whose attacks on the friars were often scornful in ways Christians today should not imitate.",
      },
      {
        type: "p",
        text: "Fairness also requires admitting that church leaders had real pastoral worries about uncontrolled translations and untrained preachers. History, though, suggests the cure was never to lock the Bible away. It was to translate it well and teach it carefully, the path the Reformers eventually took.",
      },
      { type: "h2", text: "Legacy: from Oxford to Prague and beyond" },
      {
        type: "p",
        text: "After Richard II married Anne of Bohemia in 1382, Czech students began studying at Oxford and carried Wycliffe’s books home. In Prague they were read by [Jan Hus](/protestantism/jan-hus-biography), who made many of those ideas his own. The Council of Constance condemned Wycliffe in May 1415 and burned Hus that July. In 1428, on orders from Pope Martin V, Bishop Richard Fleming had Wycliffe’s remains exhumed, burned, and the ashes thrown into the River Swift. The seventeenth-century historian Thomas Fuller later imagined the Swift carrying them to the Avon, the Severn, and the sea, a picture of how his teaching spread across the world.",
      },
      {
        type: "p",
        text: "In the English-speaking world his name lives on most visibly through Wycliffe Bible Translators. American missionary William Cameron Townsend went to Guatemala in 1917 to sell Spanish Bibles, found that many Kaqchikel people did not speak Spanish, and spent about a decade translating the New Testament into their language. Out of that experience came Camp Wycliffe in 1934 and Wycliffe Bible Translators in 1942, which has since helped bring Scripture to hundreds of language groups. Oxford, meanwhile, named Wycliffe Hall, an evangelical Anglican theological college, after him. For the wider story of where he fits, see the [Protestant Reformation history guide](/protestantism/protestant-reformation-history-guide).",
      },
      { type: "h2", text: "What Protestants today can learn from Wycliffe" },
      {
        type: "p",
        text: "Wycliffe reminds us that an English Bible on the nightstand is not a small thing. It was won through persecution, exile, and fire. He also shows that renewing the church begins by returning humbly to Scripture, even when that unsettles the powerful. Paul’s words to Timothy were his whole program: all Scripture is God-breathed and useful for teaching, rebuking, correcting, and training in righteousness (2 Timothy 3:16).",
      },
      {
        type: "p",
        text: "At the same time, his rough edges are a warning. Truth spoken with contempt wins arguments and loses people, and a theology built on sharp philosophy needs the steady anchor of the gospel of grace. The best way to honor Wycliffe is not to admire him from a distance but to open the Bible he fought for, read it in the language you think and pray in, and let it reform you first.",
      },
    ],
  },
  {
    pillar: "protestantism",
    slug: "jan-hus-biography",
    title: "Jan Hus: Life, Martyrdom at Constance & Legacy",
    description:
      "Who was Jan Hus? The Czech preacher who defied indulgences, put Scripture above the pope, and was burned at Constance in 1415, a century before Luther.",
    keywords:
      "jan hus biography, who was jan hus, john huss martyr, council of constance 1415, hussites, bethlehem chapel prague",
    published: "2026-11-29",
    updated: "2026-11-29",
    updateNote: "New biography: life, trial, teaching, and legacy of Jan Hus.",
    readMinutes: 7,
    sources: [
      { label: "Britannica — Jan Hus", url: "https://www.britannica.com/biography/Jan-Hus" },
      {
        label: "Christian History Magazine, Issue 68 — Jan Hus: Incendiary Preacher of Prague",
        url: "https://christianhistoryinstitute.org/magazine/issue/jan-hus-incendiary-preacher-of-prague",
      },
      { label: "John Foxe, Book of Martyrs (CCEL)", url: "https://ccel.org/ccel/foxe/martyrs" },
    ],
    faq: [
      {
        q: "Why was Jan Hus condemned?",
        a: "The Council of Constance judged him a follower of John Wycliffe’s condemned doctrines, accusing him of denying papal authority and teaching that the church is the community of the predestined. Hus asked to be shown his errors from Scripture and refused to abjure propositions he said he had never taught. He was burned on July 6, 1415.",
      },
      {
        q: "Did Hus really predict Martin Luther with the “goose and swan” saying?",
        a: "A popular story has him saying, “Today you roast a goose (hus means goose in Czech), but a swan will come.” There is no solid evidence he said it; the line grew popular later in Lutheran circles. What is historical is that Luther, after reading Hus, admitted they taught the same things.",
      },
      {
        q: "What church today descends from Jan Hus?",
        a: "The Unity of the Brethren (Unitas Fratrum), founded in Bohemia in 1457 by heirs of the Hussite movement, was renewed at Herrnhut in the 1720s as the Moravian Church. It has congregations in North America, the Caribbean, Central America, and especially East Africa. The Czechoslovak Hussite Church, founded in 1920, also claims his name.",
      },
      {
        q: "Was Jan Hus given a safe-conduct?",
        a: "Yes. Emperor Sigismund promised him safe passage to Constance, but within weeks of arriving Hus was arrested and never freed. Council leaders argued that promises to a suspected heretic were not binding, a decision that still stains the council’s record.",
      },
      {
        q: "Has the Catholic Church revisited Hus’s case?",
        a: "In December 1999 Pope John Paul II expressed deep regret for Hus’s cruel death and praised his moral courage. He did not formally overturn the council’s doctrinal verdict.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Jan Hus (c. 1370–1415), sometimes spelled John Huss in older English books, was a Czech priest and university teacher who preached in the common tongue at Prague’s Bethlehem Chapel, insisted that Scripture judges popes and councils, and was burned at the stake by the Council of Constance. A full century before Luther, he called for a church that was poorer, purer, and more faithful to Christ. His death ignited a movement in Bohemia that never fully went out, and through the Moravian Brethren it eventually touched the revivals and missions of the English-speaking world.",
      },
      {
        type: "ul",
        items: [
          "Born: around 1370 (sources range from 1369 to 1372), in Husinec, southern Bohemia.",
          "Died: July 6, 1415, burned at the stake in Constance, on the shore of Lake Constance.",
          "Known for: preaching in Czech, opposing the sale of indulgences, and standing firm before the Council of Constance.",
          "Major works: De ecclesia (1413), Czech sermons and devotional writings, and his letters from prison.",
          "Tradition: medieval Catholic priest; forerunner of the Reformation and founding figure of the Hussite movement.",
        ],
      },
      { type: "h2", text: "A poor boy’s road to Prague" },
      {
        type: "p",
        text: "Hus was born to a peasant family in the village of Husinec, from which he took his name. He reached Prague with little money and later confessed that he first wanted to be a priest for a comfortable, respected life rather than out of devotion. At Charles University he earned his bachelor’s degree in 1393 and his master’s in 1396. He was ordained around 1400, taught in the arts faculty, and soon became its dean.",
      },
      {
        type: "p",
        text: "Somewhere in those years his heart changed. Reading the Bible, along with the writings of [John Wycliffe](/protestantism/john-wycliffe-biography) that Czech students had brought back from Oxford, pressed him to take repentance seriously. Religion as respectable routine was no longer enough. He wanted to live the gospel and to preach it so that ordinary people could understand.",
      },
      { type: "h2", text: "The preacher of Bethlehem Chapel" },
      {
        type: "p",
        text: "In 1402 Hus became preacher at Bethlehem Chapel, a large hall founded in 1391 specifically so that Prague’s people could hear sermons in Czech rather than Latin. He preached there constantly to crowds that included artisans, students, and members of the royal court; Queen Sophia was among his listeners. He denounced simony, the buying and selling of church offices, along with clerical luxury and superstition. His sermons aimed at the conscience, not only the intellect.",
      },
      {
        type: "p",
        text: "In 1409 the Decree of Kutná Hora handed control of the university to the Czech nation, and Hus was elected rector. But Wycliffe’s books were splitting Prague. In 1410 Archbishop Zbyněk had them publicly burned and excommunicated Hus, who kept preaching anyway. The decisive break came in 1412, when the Pisan pope John XXIII authorized indulgence sales in Prague to fund a crusade against the king of Naples, a supporter of a rival pope. Hus protested publicly: no pope may take up the sword in the church’s name, and no one can sell God’s forgiveness for money.",
      },
      { type: "h3", text: "Exile and De ecclesia" },
      {
        type: "p",
        text: "When Prague was placed under interdict because of him, Hus left the city so its people could still receive the sacraments. He took refuge in castles of southern Bohemia, preached in the open air to country people, and wrote his most important works, including De ecclesia (On the Church) in 1413 and a stream of Czech writings for ordinary believers.",
      },
      { type: "h2", text: "The Council of Constance" },
      {
        type: "p",
        text: "In 1414 a great council gathered at Constance to end the scandal of three rival popes. Emperor Sigismund offered Hus a safe-conduct to come and explain his views, and Hus arrived in early November expecting a fair debate. Within a few weeks he was arrested, with the emperor’s eventual acquiescence, and held in harsh conditions, at one point in a damp cell beside a latrine. He never walked free again.",
      },
      {
        type: "p",
        text: "In June 1415 he faced a series of hearings and was told to abjure a list of propositions. Hus answered that some of them he had never taught, and that on the rest he would change his mind only if shown his error from Scripture. His prison letters reveal a man who was afraid yet steady, urging friends to love the truth. On July 6 he was ceremonially stripped of his priesthood and burned outside the city; his ashes were thrown into the Rhine. His friend Jerome of Prague died the same way in May 1416. Like the apostles before the Sanhedrin, Hus had concluded that he must obey God rather than men (Acts 5:29).",
      },
      {
        type: "p",
        text: "Eyewitness accounts of the execution describe a man at peace. As the fire was lit, Hus reportedly sang and prayed aloud, “Christ, Son of the living God, have mercy on me,” until the smoke silenced him. Even at the stake an imperial official gave him one last chance to recant, and he declined, saying that the truth he had preached was the truth he would die for. Observers on both sides noted his calm, and the story spread quickly back to Bohemia, where outrage at the council united nobles and peasants behind his memory.",
      },
      { type: "h2", text: "What Hus taught" },
      {
        type: "ul",
        items: [
          "Christ, not the pope, is the head of the church; a pope deserves obedience only when he follows Christ.",
          "The true church is the whole number of those God has chosen for salvation, not merely the visible structure.",
          "Scripture is the standard for judging the teaching of pastors, bishops, and councils.",
          "Forgiveness comes from God through repentance and can never be bought.",
          "Preaching in the people’s language is a pastor’s duty, not an optional extra.",
        ],
      },
      {
        type: "p",
        text: "It is important not to remake Hus in a later image. He did not reject the Mass or the seven sacraments, and unlike Wycliffe he continued to affirm transubstantiation. Nor did he articulate justification by faith alone as Luther would. He was a moral and church reformer working inside the medieval church, not the founder of a new denomination.",
      },
      { type: "h2", text: "Controversies and hard questions" },
      {
        type: "p",
        text: "Hus’s execution unleashed a reaction in Bohemia that turned into war. Between 1419 and 1434 the Hussites defeated several crusades sent against them, often brilliantly led by Jan Žižka, but they also committed atrocities and split into moderate Utraquists and radical Taborites who eventually fought each other. It would be unjust to blame Hus for what others did in his name, yet the Hussite wars are a sober reminder that defending truth never licenses the sword.",
      },
      {
        type: "p",
        text: "Theologically, the movement that bore his name rallied around the chalice. Hussite priests began offering the cup as well as the bread to lay people at communion, a practice the medieval Western church had withdrawn, and the chalice became their emblem. The Four Articles of Prague (1420) summed up their demands: free preaching of the Word, communion in both kinds, a clergy without worldly wealth, and public punishment of grave sins regardless of rank. Many of those concerns resurfaced, a century later, in the Protestant Reformation.",
      },
      {
        type: "p",
        text: "The council’s conduct raises its own hard questions. A broken safe-conduct, a trial that demanded recantation of views the accused denied holding, and a death sentence carried out by the secular arm all left a lasting wound. In 1999 Pope John Paul II expressed deep regret for Hus’s cruel death, a gesture many Protestants welcomed even though the doctrinal verdict stands.",
      },
      { type: "h2", text: "Legacy: from Prague to Wittenberg and the Moravians" },
      {
        type: "p",
        text: "At the Leipzig Debate in 1519, Johann Eck accused Martin Luther of being a Hussite. Luther then read Hus for himself and wrote in early 1520 that he and his colleagues had been teaching Hus’s views without realizing it: “we are all Hussites without knowing it.” The fire lit in Prague passed to Wittenberg, a link traced in the [Martin Luther Reformation timeline](/protestantism/martin-luther-reformation-timeline).",
      },
      {
        type: "p",
        text: "Hus’s spiritual heirs founded the Unity of the Brethren in 1457. Persecuted for centuries, the group was renewed in the 1720s on Count Zinzendorf’s estate at Herrnhut in Saxony as the Moravian Church. Those Moravians became pioneers of Protestant missions, sailing to the Caribbean in 1732 and founding Bethlehem, Pennsylvania, in 1741 and Salem, North Carolina, in 1766. Moravians aboard ship and in London also shaped the young [John Wesley](/protestantism/john-wesley-biography), whose heart was “strangely warmed” at a Moravian-influenced meeting on Aldersgate Street in 1738. In the Czech Republic, July 6 is a national holiday, and a massive monument to Hus dominates Prague’s Old Town Square.",
      },
      { type: "h2", text: "What Protestants today can learn from Hus" },
      {
        type: "p",
        text: "Hus teaches that faithfulness to the truth can be costly and is still worth it. He was not a fearless superhero; his letters show anguish alongside trust in Christ. That honesty is a gift to anyone who has ever felt afraid to stand for conviction. Courage, in his story, is not the absence of fear but obedience in spite of it.",
      },
      {
        type: "p",
        text: "He also invites a searching question: is my loyalty to an institution, a tradition, or a leader ever outranking my loyalty to Jesus and His Word? Hus loved his church and never wanted to leave it, yet he would not let it overrule Scripture. Jesus promised that knowing the truth sets people free (John 8:32). To see how others carried that same conviction forward, read about the [key Reformation leaders beyond Luther](/protestantism/key-reformation-leaders-beyond-luther).",
      },
    ],
  },
  {
    pillar: "protestantism",
    slug: "william-tyndale-biography",
    title: "William Tyndale: Life, English Bible & Martyrdom",
    description:
      "Who was William Tyndale? The fugitive scholar who first printed the New Testament in English from Greek, shaped the King James Bible, and died a martyr.",
    keywords:
      "william tyndale biography, who was william tyndale, tyndale bible, tyndale new testament 1526, plowboy scripture, tyndale martyrdom",
    published: "2026-11-29",
    updated: "2026-11-29",
    updateNote: "New biography: life, translation work, controversies, and legacy of William Tyndale.",
    readMinutes: 7,
    sources: [
      { label: "Britannica — William Tyndale", url: "https://www.britannica.com/biography/William-Tyndale" },
      {
        label: "Christian History Magazine, Issue 16 — William Tyndale: Early Reformer and Bible Translator",
        url: "https://christianhistoryinstitute.org/magazine/issue/william-tyndale-early-reformer-and-bible-translator",
      },
      { label: "Christianity Today — William Tyndale", url: "https://www.christianitytoday.com/2008/08/william-tyndale/" },
      { label: "John Foxe, Book of Martyrs (CCEL)", url: "https://ccel.org/ccel/foxe/martyrs" },
    ],
    faq: [
      {
        q: "What is the difference between the Wycliffe Bible and Tyndale’s Bible?",
        a: "The fourteenth-century Wycliffe Bible was translated from the Latin Vulgate and circulated only in handwritten manuscripts. Tyndale, in the sixteenth century, translated directly from Greek and Hebrew and used the printing press, so thousands of affordable copies could spread quickly.",
      },
      {
        q: "What were William Tyndale’s last words?",
        a: "According to John Foxe’s Book of Martyrs, Tyndale cried out at the stake, “Lord, open the King of England’s eyes.” It is the best-known tradition, though Foxe is our main source for it.",
      },
      {
        q: "Did Tyndale influence the King James Version?",
        a: "Decisively. The 1611 translators worked within the tradition of English Bibles that began with Tyndale, and scholarly estimates suggest that roughly 80 percent or more of the King James New Testament preserves his wording.",
      },
      {
        q: "Why was Tyndale executed?",
        a: "Translating Scripture into English without a bishop’s license was illegal in England, and his notes and books were judged heretical, especially his teaching on justification by faith. After being betrayed in Antwerp, he was tried for heresy by imperial authorities in the Low Countries and condemned.",
      },
      {
        q: "How many copies of Tyndale’s 1526 New Testament survive?",
        a: "Only three copies of the complete Worms edition are known: one at the British Library, one at St Paul’s Cathedral in London, and one discovered in Stuttgart in 1996. Most of the original print run was confiscated and burned or simply read to pieces.",
      },
      {
        q: "Which famous English phrases come from Tyndale?",
        a: "Many familiar expressions trace to his translation, including “let there be light,” “my brother’s keeper,” “the salt of the earth,” and “the powers that be.” He also coined words such as “Passover” and “scapegoat.”",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "William Tyndale (c. 1494–1536) was the English priest and scholar who first translated the New Testament from Greek into English and had it printed, at a time when doing so was illegal in his homeland. He spent twelve years as a fugitive on the European continent before he was betrayed, imprisoned, and executed near Brussels. His plain, musical English shaped every major English Bible that followed, including the King James Version, and through it the very language English speakers still use to pray.",
      },
      {
        type: "ul",
        items: [
          "Born: around 1494, in Gloucestershire, England.",
          "Died: early October 1536 (traditionally October 6), strangled and burned at Vilvoorde, near Brussels.",
          "Known for: the first printed English New Testament translated from Greek (1526) and the Pentateuch translated from Hebrew (1530).",
          "Major works: New Testament (1526, revised 1534), Pentateuch (1530), The Obedience of a Christian Man (1528), The Practice of Prelates (1530), An Answer unto Sir Thomas More’s Dialogue (1531).",
          "Tradition: English Reformer, close to Lutheran theology on justification; a root of evangelical Anglicanism.",
        ],
      },
      { type: "h2", text: "Oxford, Erasmus, and an uncomfortable question" },
      {
        type: "p",
        text: "Tyndale studied at Magdalen Hall, Oxford, earning his BA in 1512 and his MA in 1515. He probably spent time afterward at Cambridge, where Erasmus’s Greek New Testament, first published in 1516, was being eagerly read. Tyndale was a gifted linguist who mastered Greek and Latin and later Hebrew, and it grieved him that a man could study theology at Oxford for years without seriously reading the Bible.",
      },
      {
        type: "p",
        text: "Around 1521 he became tutor in the household of Sir John Walsh at Little Sodbury Manor in Gloucestershire. Over dinner he debated local clergy and grew convinced that the biblical ignorance of laypeople, and of many priests, could be cured only by putting Scripture into English. John Foxe records that he told one learned opponent that if God spared his life, he would make a boy who drives the plow know more of Scripture than the cleric did. The words come to us through Foxe, but they capture his calling exactly.",
      },
      { type: "h2", text: "Exile and the first printed English New Testament" },
      {
        type: "p",
        text: "In 1523 Tyndale went to London to ask Bishop Cuthbert Tunstall to sponsor a translation. Tunstall refused. The Constitutions of Oxford, issued in 1409 against the followers of [John Wycliffe](/protestantism/john-wycliffe-biography), still banned any unlicensed English translation, and Lutheran books were now arriving to make bishops even more nervous. Tyndale realized the work could not be done in England, and in 1524 he left for Germany. He never returned.",
      },
      {
        type: "p",
        text: "In 1525 he began printing his New Testament in Cologne, but Johannes Cochlaeus, a fierce opponent of Luther, discovered the project and the authorities raided the print shop. Tyndale fled up the Rhine with whatever sheets he could save. In Worms, a city sympathetic to reform, printer Peter Schöffer completed the first full edition in 1526, and copies were smuggled into England hidden in bales of cloth. Bishop Tunstall had many burned at St Paul’s Cross. A famous story tells how he later bought up copies through a merchant to destroy them, only to fund Tyndale’s next, corrected edition.",
      },
      { type: "h3", text: "Antwerp and the Old Testament" },
      {
        type: "p",
        text: "Based in Antwerp and now at home in Hebrew, Tyndale published the Pentateuch in 1530, followed by Jonah. In 1534 he released a careful revision of the New Testament, the edition most scholars regard as his finest. Meanwhile he wrote The Obedience of a Christian Man and fought a bitter public duel with Sir Thomas More, who branded him a heretic partly for rendering Greek words as “congregation” instead of “church,” “elder” instead of “priest,” “love” instead of “charity,” and “repent” instead of “do penance.” Those word choices were not quibbles; each one challenged a pillar of the late medieval church’s authority.",
      },
      {
        type: "p",
        text: "His method was as important as his courage. Tyndale translated straight from the Greek and Hebrew rather than from the Latin Vulgate, and he discovered that Hebrew syntax often moved more naturally into English than into Latin. He favored short, concrete, mostly Anglo-Saxon words and rhythms meant to be read aloud. The result was a Bible that sounded like spoken English rather than a classroom exercise, which is why so many of his sentences still feel fresh five centuries later.",
      },
      { type: "h2", text: "Betrayal, prison, and death" },
      {
        type: "p",
        text: "In May 1535 an Englishman named Henry Phillips befriended Tyndale and then lured him into the hands of imperial officers. Tyndale spent some sixteen months in the fortress of Vilvoorde. A single letter from that time survives, written in Latin, asking for warmer clothing, a lamp for the long evenings, and above all his Hebrew Bible, grammar, and dictionary so he could keep working. He was condemned for heresy, and in early October 1536 he was strangled and his body burned. Foxe reports that his final words were a prayer that God would open the eyes of the King of England.",
      },
      {
        type: "p",
        text: "Even in prison he kept doing what he had always done. Foxe reports that Tyndale’s quiet integrity so impressed the keeper of Vilvoorde castle, along with the keeper’s daughter and others in the household, that they came to faith through his witness. The imperial prosecutor reportedly called him a learned, good, and godly man. Scholars also believe he continued translating during those months, and that portions of the Old Testament from Joshua through Chronicles, later published in Matthew’s Bible, may come from this final period of work.",
      },
      {
        type: "p",
        text: "That prayer was answered faster than anyone expected. Miles Coverdale’s complete Bible, leaning heavily on Tyndale, had already appeared in 1535. In 1537 Matthew’s Bible, prepared by Tyndale’s friend John Rogers and containing much of his unpublished Old Testament work, was sold with royal license. In 1539 the Great Bible was ordered placed in every parish church in England, Tyndale’s words now chained to the lectern for anyone to read.",
      },
      { type: "h2", text: "His theology in plain terms" },
      {
        type: "ul",
        items: [
          "Faith comes from hearing the Word of God (Romans 10:17), so every believer needs the Bible in a language they understand.",
          "Justification is by faith in Christ; good works are the fruit of faith, not its cause.",
          "Scripture should be read in its plain, literal sense, not buried under allegories that obscure it.",
          "Christians owe obedience to civil rulers, but no ruler may forbid them to obey God.",
          "Translation should be clear, brief, and close to everyday speech while remaining faithful to the original.",
        ],
      },
      { type: "h2", text: "Controversies and limits" },
      {
        type: "p",
        text: "Tyndale was not a saint in stained glass. His prefaces and marginal notes attacked the pope and bishops in language that was cutting even by the standards of his day. In The Obedience of a Christian Man he exalted royal authority so strongly that Henry VIII reportedly said it was a book for him and all kings to read. Yet in The Practice of Prelates Tyndale openly opposed the king’s plan to annul his marriage to Catherine of Aragon, which cost him any protection the crown might have offered. On the Lord’s Supper his views drifted toward those of [Ulrich Zwingli](/protestantism/ulrich-zwingli-biography), drawing criticism from Lutherans too. He was a man of strong convictions in an age that tolerated very little dissent, and he sometimes matched his opponents’ harshness.",
      },
      { type: "h2", text: "Legacy in the English language and beyond" },
      {
        type: "p",
        text: "The English language itself carries Tyndale’s fingerprints. Phrases such as “let there be light,” “the signs of the times,” “fight the good fight,” and “a law unto themselves” come from his pen, and he coined words like “Passover,” “scapegoat,” and “atonement” in its theological sense. When the King James translators did their work in 1611, they kept so much of his phrasing that roughly four-fifths of their New Testament is essentially his. Many English-speaking Christians quote Tyndale every week without knowing his name.",
      },
      {
        type: "p",
        text: "His deeper legacy is the conviction that the Bible should speak the language of the kitchen and the workshop. That conviction did not stay in England. Spanish exiles such as Francisco de Enzinas, who published a New Testament in Antwerp in 1543, and [Casiodoro de Reina](/protestantism/casiodoro-de-reina-biography), whose complete Spanish Bible appeared in 1569, translated under similar threat. Today Tyndale’s name is carried by publishers, a Cambridge biblical research library, and Bible societies, and the Church of England remembers him on October 6. To see how translation fit into the broader movement, read [Who Founded Protestantism?](/protestantism/who-founded-protestantism).",
      },
      { type: "h2", text: "What Protestants today can learn from Tyndale" },
      {
        type: "p",
        text: "Tyndale confronts comfortable believers with a simple fact: a man died so that a plowboy could read what many of us leave unopened on a shelf. His story is an invitation to treasure the Bible by actually reading it, slowly and daily, in the plain sense he worked so hard to make clear.",
      },
      {
        type: "p",
        text: "He also models translation as an act of love for neighbor. Putting God’s Word into words other people understand, whether through Bible translation, clear preaching, or explaining a passage to a child, continues his work. And his prison letter, asking for his Hebrew grammar more than his own comfort, is a quiet challenge to ask what we would want in our hands if everything else were taken away.",
      },
    ],
  },
];
