import type { ProtestantArticle } from "../../articleTypes";

/** Wave 2 Reformation events (A): 95 Theses, Diet of Worms, Reformation Day, Peace of Augsburg. */
export const wave2EventsA: ProtestantArticle[] = [
  {
    pillar: "protestantism",
    slug: "ninety-five-theses",
    title: "95 Theses: What Luther Wrote and Why It Mattered",
    description:
      "What were Luther’s 95 Theses? A thesis-by-thesis guide to the 1517 debate on indulgences, Tetzel, the door-nailing question, and how print made it explode.",
    keywords:
      "95 theses, what were the 95 theses, 95 theses summary, luther 95 theses quotes, did luther nail the 95 theses, johann tetzel indulgences",
    published: "2026-11-29",
    updated: "2026-11-29",
    updateNote: "New article: the 95 Theses explained, with key theses quoted.",
    readMinutes: 7,
    sources: [
      {
        label: "Project Wittenberg — Disputation on the Power and Efficacy of Indulgences (1915 translation)",
        url: "https://www.projectwittenberg.org/pub/resources/text/wittenberg/luther/web/ninetyfive.html",
      },
      {
        label: "CCEL — Luther, Ninety-five Theses and the Three Primary Works",
        url: "https://www.ccel.org/ccel/luther/first_prin.html",
      },
      { label: "Britannica — Johann Tetzel", url: "https://www.britannica.com/biography/Johann-Tetzel" },
      {
        label: "Catechism of the Catholic Church — Indulgences (§§1471–1479)",
        url: "https://www.vatican.va/archive/ENG0015/__P4G.HTM",
      },
      {
        label: "Christian History Magazine, Issue 115 — Luther and the Reformation",
        url: "https://christianhistoryinstitute.org/magazine/issue/luther-and-the-reformation",
      },
    ],
    faq: [
      {
        q: "What is the main point of the 95 Theses?",
        a: "The central point is that true repentance is a lifelong turning of the heart to God, not a transaction. Luther argued that indulgence letters could not remove guilt, could not guarantee release from purgatory, and were being sold in ways that made people careless about sin and stingy toward the poor. The theses defend the gospel of grace against a money-driven distortion of it.",
      },
      {
        q: "Were the 95 Theses written in Latin or German?",
        a: "Luther wrote them in Latin, the language of university debate, because he intended a scholarly disputation among theologians. Friends and printers soon produced German translations without his involvement. In early 1518 Luther himself wrote a short German Sermon on Indulgence and Grace, which reached ordinary readers even more widely than the theses did.",
      },
      {
        q: "Did Luther want to start a new church with the 95 Theses?",
        a: "No. The theses still assume purgatory, the papacy, and priestly confession. Luther repeatedly gave the pope the benefit of the doubt, suggesting Leo X would be horrified by what preachers were doing in his name. The break with Rome came later, after church authorities refused to debate and demanded that he recant.",
      },
      {
        q: "Does the Catholic Church still have indulgences?",
        a: "Yes. The Catechism of the Catholic Church (§1471) defines an indulgence as a remission of the temporal punishment due to sins whose guilt has already been forgiven. The Council of Trent condemned abuses in 1563, and Pope Pius V abolished the sale of indulgences in 1567. Catholics today obtain them through prayer, sacraments, and works of charity, never by purchase.",
      },
      {
        q: "How quickly did the 95 Theses spread?",
        a: "Remarkably fast for the age. By December 1517 printers in Nuremberg, Leipzig, and Basel had produced editions, and contemporaries said the theses crossed Germany within about two weeks. Luther later admitted he was surprised, since he had written for a handful of scholars and never expected a public audience.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "The 95 Theses were a list of Latin propositions Martin Luther drew up in 1517 to challenge how indulgences were being preached and sold. Formally titled the Disputation on the Power and Efficacy of Indulgences, they argued that repentance is lifelong, that money cannot buy grace, and that the gospel is the church’s true treasure.",
      },
      {
        type: "ul",
        items: [
          "Date: October 31, 1517, the eve of All Saints’ Day.",
          "Place: Wittenberg, in Electoral Saxony, Holy Roman Empire.",
          "Author: Martin Luther, Augustinian friar and professor of Bible at the University of Wittenberg.",
          "Sent to: Archbishop Albert (Albrecht) of Mainz and Bishop Jerome of Brandenburg.",
          "Target: the St. Peter’s indulgence preached by Dominican friar Johann Tetzel.",
          "Format: 95 numbered theses for an academic debate that, as far as we know, never took place.",
          "Outcome: printed across Germany within weeks; led to the papal bull Exsurge Domine (1520) and Luther’s excommunication (1521).",
        ],
      },
      {
        type: "p",
        text: "This page focuses on the document itself: what it says, why it was written, and how it spread. For the wider story of Luther’s life, see our [Martin Luther biography](/protestantism/martin-luther-biography), and for the dates that followed, the [Luther and Reformation timeline](/protestantism/martin-luther-reformation-timeline).",
      },
      { type: "h2", text: "What is an indulgence, and why did Luther object?" },
      {
        type: "p",
        text: "Medieval theology distinguished between the guilt of sin, which God forgives through repentance and absolution, and the temporal punishment that remains, to be worked off by penance in this life or in purgatory. An indulgence was a grant from the church, drawing on the merits of Christ and the saints, that reduced that remaining punishment. By the late Middle Ages indulgences could be applied to the dead, and they were routinely tied to cash offerings.",
      },
      {
        type: "p",
        text: "The 1517 campaign had an especially tangled background. Pope Leo X wanted funds to rebuild St. Peter’s Basilica in Rome. Albert of Brandenburg, already holding two bishoprics, had borrowed heavily from the Fugger banking house to pay Rome for permission to become Archbishop of Mainz as well. A deal let him keep half the indulgence proceeds in his territories to repay the loan. Few buyers knew that, and Luther likely did not know the details either, but he saw the results.",
      },
      {
        type: "p",
        text: "Frederick the Wise had banned the preachers from Electoral Saxony, partly to protect his own relic collection’s income. So Luther’s parishioners crossed the border to Jüterbog and Zerbst, bought letters from Tetzel’s team, and came home believing their confession and amendment of life mattered less. For a pastor hearing confessions, that was the heart of the problem. It is the theological question behind our page on [whether Protestants believe in purgatory](/protestantism/do-protestants-believe-in-purgatory).",
      },
      { type: "h2", text: "Who was Johann Tetzel?" },
      {
        type: "p",
        text: "Johann Tetzel (c. 1465–1519) was a Dominican friar and experienced indulgence preacher. He staged dramatic entrances into towns, set up the papal coat of arms, and preached vivid sermons about relatives suffering in purgatory. A rhyming slogan, usually rendered “As soon as the coin in the coffer rings, the soul from purgatory springs,” became attached to his name. Whether he said it in exactly those words is debated, but Luther quotes the idea directly in Thesis 27.",
      },
      {
        type: "p",
        text: "Tetzel answered Luther with counter-theses of his own in 1518, and his fellow Dominicans defended him. He died in Leipzig in 1519, discredited and largely abandoned. To his credit, Luther wrote him a note of comfort near the end, telling him the trouble had not started on his account.",
      },
      { type: "h2", text: "What do the 95 Theses actually say?" },
      {
        type: "p",
        text: "The theses are not a neat creed. They move in clusters, often repeating the formula “Christians are to be taught…” Quotations below are from the public-domain 1915 English translation in the Works of Martin Luther.",
      },
      { type: "h3", text: "Theses 1–4: Repentance is a whole life" },
      {
        type: "p",
        text: "Luther opens with his thesis statement: when Christ said “Repent,” he “willed that the whole life of believers should be repentance.” Thesis 2 adds that this cannot simply mean the sacrament of penance administered by priests. Everything else follows from this. If repentance is an ongoing turning of the heart, it cannot be shortcut by a document.",
      },
      { type: "h3", text: "Theses 5–29: The pope’s limited power over penalties" },
      {
        type: "p",
        text: "Luther argues that the pope can only remit penalties he himself imposed (Thesis 5) and “cannot remit any guilt, except by declaring that it has been remitted by God” (Thesis 6). Church penalties apply to the living, not the dead. Then comes the blunt Thesis 27: “They preach man who say that so soon as the penny jingles into the money-box, the soul flies out.” In other words, that is human invention, not divine teaching. Thesis 28 adds that the jingling coin certainly increases greed, while the outcome rests “in the power of God alone.”",
      },
      { type: "h3", text: "Theses 30–40: False security" },
      {
        type: "p",
        text: "Here Luther turns pastoral. Those who think indulgence letters make them sure of salvation “will be condemned eternally, together with their teachers” (Thesis 32). By contrast, “Every truly repentant Christian has a right to full remission of penalty and guilt, even without letters of pardon” (Thesis 36). This is not yet the full doctrine of [justification by faith alone](/protestantism/sola-fide), but the direction is unmistakable.",
      },
      { type: "h3", text: "Theses 41–51: Love for the poor" },
      {
        type: "p",
        text: "Some of the sharpest lines concern ethics. “He who gives to the poor or lends to the needy does a better work than buying pardons” (Thesis 43). Someone who walks past a needy neighbor to buy an indulgence earns “not the indulgences of the pope, but the indignation of God” (Thesis 45). Thesis 50 imagines the pope would rather see St. Peter’s “go to ashes, than that it should be built up with the skin, flesh and bones of his sheep.”",
      },
      { type: "h3", text: "Theses 52–80: The true treasure of the church" },
      {
        type: "p",
        text: "Indulgence theology spoke of a “treasury of merit.” Luther redefines the church’s treasure: “The true treasure of the Church is the Most Holy Gospel of the glory and the grace of God” (Thesis 62). He complains that sermons on indulgences were crowding out preaching of the Word, an early sign of the later Protestant conviction that Scripture and preaching stand at the center of church life.",
      },
      { type: "h3", text: "Theses 81–95: The questions of laypeople" },
      {
        type: "p",
        text: "In the closing section Luther voices the “shrewd questions of the laity” that preachers could not answer. If the pope can empty purgatory for money, why not out of love (Thesis 82)? Why does the wealthy pope not build St. Peter’s “with his own money, rather than with the money of poor believers” (Thesis 86)? The final theses call Christians to follow Christ “through penalties, deaths, and hell” and to enter heaven “through many tribulations, than through the assurance of peace” (Theses 94–95), echoing Acts 14:22.",
      },
      { type: "h2", text: "Did Luther really nail the 95 Theses to the church door?" },
      {
        type: "p",
        text: "What is certain is a letter. On October 31, 1517, Luther wrote to Archbishop Albert, enclosing the theses and asking him to rein in the preachers. The famous hammer scene comes from Philip Melanchthon, who described it in 1546, after Luther’s death. Melanchthon did not arrive in Wittenberg until 1518, so he was not an eyewitness.",
      },
      {
        type: "p",
        text: "In 1961 the Catholic historian Erwin Iserloh argued that the posting never happened and that the story grew out of later piety. The debate shifted in 2006, when scholars drew attention to a handwritten note by Georg Rörer, Luther’s longtime secretary, stating that Luther posted theses on the doors of Wittenberg’s churches on the eve of All Saints. Most historians now regard a posting as plausible. University statutes used church doors as notice boards for disputations, so nailing up theses would have been routine, not defiant. The drama came later.",
      },
      { type: "h2", text: "How did the printing press spread the 95 Theses?" },
      {
        type: "p",
        text: "Luther wrote for a few dozen scholars. Printers saw a bestseller. By the end of 1517, editions had appeared in Leipzig, Nuremberg, and Basel, and a German translation circulated soon after. Luther’s German Sermon on Indulgence and Grace (1518) was reprinted again and again within months. Within a few years Wittenberg became one of Germany’s busiest printing centers, and Luther was the most published author of his day.",
      },
      {
        type: "p",
        text: "Earlier reformers such as [Jan Hus](/protestantism/jan-hus-biography) had raised similar complaints, but their ideas traveled by hand-copied manuscript and sermon. Luther’s traveled by cheap pamphlet, often with woodcut illustrations, to readers who had never attended a university. That combination of a burning pastoral question and a new technology is a large part of why 1517, not some earlier protest, became the symbolic start of the Reformation.",
      },
      { type: "h2", text: "What happened after the 95 Theses?" },
      {
        type: "ul",
        items: [
          "1518 — Luther publishes his Explanations of the theses and defends his theology at Heidelberg; Cardinal Cajetan interviews him at Augsburg.",
          "1519 — At the Leipzig Debate, Johann Eck presses him to admit that popes and councils can err.",
          "June 1520 — Pope Leo X issues Exsurge Domine, condemning 41 propositions from Luther’s writings.",
          "December 1520 — Luther burns the bull publicly in Wittenberg.",
          "January 1521 — Luther is excommunicated; in April he faces the emperor at the [Diet of Worms](/protestantism/diet-of-worms).",
        ],
      },
      { type: "h2", text: "Why do the 95 Theses still matter?" },
      {
        type: "p",
        text: "Protestants remember the theses less for their detailed arguments, some of which Luther himself later outgrew, than for the question they put on the table: how does a sinner find peace with God? Luther’s mature answer, grace received through faith in Christ, is summarized in the [five solas](/protestantism/five-solas-explained). The theses also model something worth keeping: a pastor willing to test popular religious practice by Scripture and by love for ordinary people.",
      },
      {
        type: "p",
        text: "They matter ecumenically too. Catholic teaching today rejects the sale of indulgences that Luther protested, and many Catholic scholars acknowledge that his pastoral concern was justified. Real disagreements remain about purgatory, merit, and church authority, but both sides can read the theses as a call to take repentance seriously. Every October 31 many churches mark the anniversary as [Reformation Day](/protestantism/reformation-day).",
      },
    ],
  },
  {
    pillar: "protestantism",
    slug: "diet-of-worms",
    title: "Diet of Worms 1521: What Happened to Luther",
    description:
      "What happened at the Diet of Worms? Luther faced Emperor Charles V in April 1521, refused to recant, was outlawed by the Edict of Worms, and hid at Wartburg.",
    keywords:
      "diet of worms, what happened at the diet of worms, diet of worms 1521, here i stand luther quote, edict of worms, luther wartburg castle",
    published: "2026-11-29",
    updated: "2026-11-29",
    updateNote: "New article: the Diet of Worms, the Edict, and the Wartburg.",
    readMinutes: 6,
    sources: [
      {
        label: "Christian History Magazine — 1521 The Diet of Worms",
        url: "https://christianhistoryinstitute.org/magazine/article/diet-of-worms",
      },
      { label: "Britannica — Diet of Worms", url: "https://www.britannica.com/event/Diet-of-Worms-Germany-1521" },
      { label: "Britannica — Edict of Worms", url: "https://www.britannica.com/topic/Edict-of-Worms" },
      {
        label: "CCEL — Philip Schaff, History of the Christian Church, Vol. VII",
        url: "https://www.ccel.org/ccel/schaff/hcc7.html",
      },
    ],
    faq: [
      {
        q: "Why is it called the Diet of Worms?",
        a: "A “diet” (Reichstag in German) was a formal assembly of the Holy Roman Empire’s princes, bishops, and free cities, called by the emperor to handle laws, taxes, and disputes. Worms is the Rhineland city where the 1521 assembly met. The name has nothing to do with worms; the city’s name is pronounced roughly “Vorms.”",
      },
      {
        q: "Did Luther really say “Here I stand, I can do no other”?",
        a: "Possibly, but it is not certain. The earliest on-the-spot reports end Luther’s answer with “God help me. Amen.” The longer form with “Here I stand, I can do no other” appears in a Wittenberg printing of his speech later in 1521. It may reflect what he said, or a printer’s summary. Either way, it captures his reply accurately.",
      },
      {
        q: "What was the Edict of Worms?",
        a: "The Edict of Worms, dated May 8, 1521, and signed by Charles V on May 26, declared Luther an outlaw of the empire. It forbade anyone to shelter or feed him, required his arrest, and ordered his books burned. Because many princes had already left Worms and some protected Luther, the edict was enforced unevenly and in Saxony hardly at all.",
      },
      {
        q: "How long was Luther hidden at Wartburg Castle?",
        a: "About ten months, from early May 1521 to early March 1522. Disguised as a knight called Junker Jörg, he wrote pamphlets and translated the New Testament from Greek into German. He left when unrest in Wittenberg, including radical changes pushed through by others, convinced him he had to return and preach.",
      },
      {
        q: "Was Luther ever arrested after Worms?",
        a: "No. Although he lived under imperial outlawry for the rest of his life, his prince, Frederick the Wise, and later Saxon electors protected him. The emperor was distracted by wars with France and the Ottoman Turks and could not enforce the edict in Saxony. Luther died of natural causes in Eisleben in 1546.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "The Diet of Worms was an imperial assembly held in the German city of Worms in 1521, where Martin Luther was ordered before Emperor Charles V to recant his books. On April 18 he refused unless proven wrong by Scripture and plain reason. The emperor then outlawed him, and friends hid him in Wartburg Castle.",
      },
      {
        type: "ul",
        items: [
          "Dates: the diet opened January 27, 1521; Luther appeared April 17 and 18.",
          "Place: the bishop’s palace in Worms, on the Rhine.",
          "Key people: Emperor Charles V, Martin Luther, Elector Frederick the Wise of Saxony, papal nuncio Girolamo Aleander, examiner Johann von der Ecken.",
          "Luther’s answer: he would not recant unless convinced by Scripture and clear reason.",
          "Outcome: the Edict of Worms (May 1521) made Luther an outlaw and banned his writings.",
          "Aftermath: a staged kidnapping hid him at Wartburg Castle, where he translated the New Testament.",
        ],
      },
      { type: "h2", text: "Why was Luther summoned to Worms?" },
      {
        type: "p",
        text: "By 1521 Luther had already been condemned by Rome. The bull Exsurge Domine had given him sixty days to recant in 1520, and the bull Decet Romanum Pontificem excommunicated him on January 3, 1521. Under imperial law, a condemned heretic should have been handed over without a hearing. The papal nuncio Aleander argued exactly that.",
      },
      {
        type: "p",
        text: "Two things changed the plan. First, Frederick the Wise insisted that a German subject not be condemned unheard, and Charles V, newly elected and dependent on the princes, could not ignore him. Second, Luther had become enormously popular after his 1520 treatises. Aleander reported that much of Germany was shouting for Luther. The emperor granted safe conduct, and Luther made the journey in an open wagon, preaching along the way. Friends warned him that Hus had received a safe conduct to Constance in 1414 and was burned anyway; Luther reportedly said he would go to Worms even if there were as many devils there as tiles on the roofs.",
      },
      { type: "h2", text: "What happened at the Diet of Worms?" },
      {
        type: "p",
        text: "On the afternoon of April 17, 1521, Luther was led into a crowded hall before the emperor, electors, and bishops. His books were stacked on a table. Johann von der Ecken, an official of the Archbishop of Trier (not the Johann Eck of the Leipzig Debate), asked two questions: Were these his books? Would he retract what was in them?",
      },
      {
        type: "p",
        text: "Luther answered the first question yes, then surprised everyone by asking for time on the second, since it concerned God’s Word and the salvation of souls. He was given a day. Some historians see nerves; others see prudence, since a hasty answer either way could have been fatal or false.",
      },
      {
        type: "p",
        text: "On April 18, in a larger hall packed so tightly that even the princes struggled to find seats, Luther spoke first in German and then repeated himself in Latin. He divided his books into three groups. Some were simple devotional works that even his enemies approved; retracting them would condemn truths everyone held. Some attacked the papacy’s abuses; retracting them would strengthen tyranny. Some attacked individual opponents; he admitted he had sometimes been harsher than a Christian should be, but he could not retract their substance.",
      },
      { type: "h2", text: "What did Luther say at the Diet of Worms?" },
      {
        type: "p",
        text: "Pressed for a plain answer “without horns,” Luther gave the reply that has become one of the best-known statements in Christian history. In summary: unless he was convinced by the testimony of Scripture or by clear reason, since popes and councils had often erred and contradicted each other, he was bound by the Scriptures he had cited, and his “conscience is captive to the Word of God.” He could not and would not recant, because acting against conscience is neither safe nor right.",
      },
      {
        type: "p",
        text: "That sentence compresses the whole Protestant view of authority. Luther did not claim that private feeling outranks the church. He claimed that Scripture outranks every human authority, including popes and councils, and that a conscience bound by Scripture cannot be overruled by force. That is the conviction we unpack in [what is sola Scriptura](/bible-study/what-is-sola-scriptura).",
      },
      { type: "h3", text: "Is “Here I stand” authentic?" },
      {
        type: "p",
        text: "The earliest reports, written down in the room, end with the brief prayer “God help me. Amen.” A version printed in Wittenberg later in 1521 adds the German words usually translated “Here I stand, I can do no other.” Some scholars think Luther said them amid the noise as the session broke up; others think the printer supplied a memorable summary. Nothing in the phrase contradicts the secure record, so it is fair to quote it, but careful writers note that it may not be verbatim.",
      },
      { type: "h2", text: "How did Charles V respond?" },
      {
        type: "p",
        text: "On April 19 the twenty-one-year-old emperor read a personal statement in French. His ancestors, he said, had been faithful sons of the Roman Church, and it was impossible that a single friar could be right against the whole of Christendom over a thousand years. He would stake his lands, friends, body, and soul on resisting Luther, though he would honor the safe conduct. It was a sincere statement of a Catholic layman’s conscience, and it set Charles’s course for the rest of his reign.",
      },
      {
        type: "p",
        text: "A commission led by the Archbishop of Trier spent several more days trying to find a compromise, even proposing that Luther submit his books to a future council. Luther would accept only if the council judged by Scripture. On April 26 he left Worms under safe conduct.",
      },
      { type: "h2", text: "What was the Edict of Worms?" },
      {
        type: "p",
        text: "The Edict of Worms, drafted by Aleander and dated May 8, 1521, was signed by Charles V on May 26, after many estates had already gone home. It declared Luther a notorious heretic and placed him under the imperial ban. No one was to shelter, feed, or help him; anyone could seize him and turn him over. His writings were to be burned and his followers were also outlawed.",
      },
      {
        type: "p",
        text: "On paper it was devastating. In practice it proved hard to enforce. The Diet of Nuremberg in 1524 asked princes to obey it only “as far as possible.” The first Diet of Speyer in 1526 effectively left each ruler to act as he could answer to God and the emperor. When the second Diet of Speyer in 1529 tried to restore strict enforcement, Lutheran princes and cities issued a formal protest, which is where the word “Protestant” comes from, as we explain in [why it is called Protestant](/protestantism/why-is-it-called-protestant).",
      },
      { type: "h2", text: "What happened to Luther at Wartburg Castle?" },
      {
        type: "p",
        text: "On May 4, 1521, in the Thuringian forest near Altenstein, armed horsemen stopped Luther’s wagon and carried him off. The ambush was arranged by Frederick the Wise, who carefully avoided learning the details so he could truthfully deny knowing where Luther was. Many supporters feared he was dead; the artist Albrecht Dürer wrote a lament in his diary.",
      },
      {
        type: "p",
        text: "Luther was taken to Wartburg Castle above Eisenach. He grew his hair and beard, dressed as a knight, and lived as “Junker Jörg.” He suffered from illness, loneliness, and spiritual attacks, which he later described vividly. He also worked furiously. In about eleven weeks during the winter of 1521–22 he translated the New Testament from Erasmus’s Greek text into lively German. Published in September 1522, the “September Testament” sold out quickly and shaped the German language. Our guide to [which Bible Protestants use](/protestantism/what-bible-do-protestants-use) traces how vernacular translation became a Protestant hallmark.",
      },
      {
        type: "p",
        text: "In Wittenberg, meanwhile, colleagues such as Andreas Karlstadt pushed rapid changes: communion in both kinds, the end of private masses, and the removal of images, with some disorder and image-breaking. In March 1522 Luther returned at real risk and preached eight sermons, known as the Invocavit Sermons, urging patience and love for weaker consciences. Reform, he insisted, must come through the Word, not force.",
      },
      { type: "h2", text: "Why does the Diet of Worms matter today?" },
      {
        type: "ul",
        items: [
          "It made the authority of Scripture over popes and councils the public dividing line of the Reformation.",
          "It turned a church dispute into an imperial and political one, setting up decades of conflict that ended only with the [Peace of Augsburg](/protestantism/peace-of-augsburg).",
          "It gave Western culture a lasting image of conscience standing before power, invoked since by people of many faiths.",
          "It led directly to the German New Testament, one of the most influential books of the century.",
        ],
      },
      {
        type: "p",
        text: "For Protestants, Worms is a reminder that faithfulness can be costly and that conscience must be bound to God’s Word, not to personal preference. Catholics today often honor Luther’s sincerity while maintaining that Scripture is rightly interpreted within the church’s living tradition; the [Protestant–Catholic differences](/protestantism/protestant-vs-catholic-key-differences) page lays out that disagreement fairly. For where Worms fits in Luther’s life, see the [Martin Luther biography](/protestantism/martin-luther-biography).",
      },
    ],
  },
  {
    pillar: "protestantism",
    slug: "reformation-day",
    title: "Reformation Day: History and How to Celebrate",
    description:
      "Reformation Day falls on October 31. Learn why Protestants mark it, where it is a public holiday, how it relates to Halloween, and ideas for church and home.",
    keywords:
      "reformation day, what is reformation day, when is reformation day, how to celebrate reformation day, reformation sunday, reformation day vs halloween",
    published: "2026-11-29",
    updated: "2026-11-29",
    updateNote: "New article: Reformation Day history and celebration ideas.",
    readMinutes: 6,
    sources: [
      { label: "Britannica — Reformation Day", url: "https://www.britannica.com/topic/Reformation-Day" },
      { label: "Britannica — All Saints’ Day", url: "https://www.britannica.com/topic/All-Saints-Day" },
      {
        label: "Project Wittenberg — Luther’s 95 Theses (1915 translation)",
        url: "https://www.projectwittenberg.org/pub/resources/text/wittenberg/luther/web/ninetyfive.html",
      },
      {
        label: "Vatican — Pope Francis, homily at the joint Lutheran–Catholic commemoration in Lund (2016)",
        url: "https://www.vatican.va/content/francesco/en/homilies/2016/documents/papa-francesco_20161031_omelia-svezia-lund.html",
      },
    ],
    faq: [
      {
        q: "Is Reformation Day the same as Halloween?",
        a: "They share a date but not a meaning. Halloween is “All Hallows’ Eve,” the night before All Saints’ Day on November 1, and its modern customs are largely folk and commercial. Reformation Day marks Luther’s 95 Theses, which he dated October 31 precisely because crowds would gather for All Saints. Many churches now hold Reformation festivals that evening as an alternative or companion event.",
      },
      {
        q: "Is Reformation Day a holiday in Germany?",
        a: "Yes, in some states. October 31 is a public holiday in Brandenburg, Mecklenburg-Western Pomerania, Saxony, Saxony-Anhalt, and Thuringia, and since 2018 also in Bremen, Hamburg, Lower Saxony, and Schleswig-Holstein. In 2017, for the 500th anniversary, it was a one-time holiday across all of Germany. Slovenia also observes it as a national public holiday.",
      },
      {
        q: "What is Reformation Sunday?",
        a: "Reformation Sunday is the Sunday on or just before October 31, when many congregations transfer the Reformation Day observance so the whole church can mark it in worship. Lutherans commonly use red paraments, sing “A Mighty Fortress Is Our God,” and read passages on grace and faith, such as Romans 3 and John 8:31–36.",
      },
      {
        q: "Do Catholics celebrate Reformation Day?",
        a: "Catholics do not celebrate the division of the church, but relations have changed. In 2016 Pope Francis joined the Lutheran World Federation in Lund, Sweden, for a joint service opening the 500th anniversary year, giving thanks for gifts of the Reformation and repenting of past hostility. Catholics still observe November 1 as All Saints’ Day.",
      },
      {
        q: "Which churches observe Reformation Day?",
        a: "Lutherans observe it most consistently, and it appears on the calendars of both the LCMS and the ELCA. Many Reformed and Presbyterian churches also mark Reformation Sunday, as do some Baptist, Anglican, and nondenominational congregations. Others, particularly churches with little interest in the liturgical calendar, may not mark it at all.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Reformation Day is October 31, the day Protestants remember Martin Luther’s 95 Theses of 1517 and the Reformation they sparked. Lutherans and many Reformed churches observe it, often on the nearest Sunday, called Reformation Sunday. It is a public holiday in several German states and in Slovenia, and it shares its date with Halloween.",
      },
      {
        type: "ul",
        items: [
          "Date: October 31 every year; Reformation Sunday is the Sunday on or just before it.",
          "Commemorates: Luther’s 95 Theses on indulgences, dated October 31, 1517.",
          "Observed by: Lutherans especially; many Reformed, Presbyterian, and other Protestant churches.",
          "Public holiday: nine German states and Slovenia; Chile marks a national day of evangelical and Protestant churches on October 31.",
          "Liturgical color: red, for the Holy Spirit and the witness of the church.",
          "Signature hymn: Luther’s “A Mighty Fortress Is Our God” (Ein feste Burg).",
        ],
      },
      { type: "h2", text: "Why is Reformation Day on October 31?" },
      {
        type: "p",
        text: "Luther dated his letter and theses October 31, 1517, the eve of All Saints’ Day. That timing was practical. Elector Frederick the Wise owned one of the largest relic collections in Europe, displayed at Wittenberg’s Castle Church each All Saints’ Day, with indulgences attached to viewing it. Pilgrims and scholars would be in town, and the church door served as the university notice board. The question of whether he actually nailed the theses there is covered on our [95 Theses](/protestantism/ninety-five-theses) page.",
      },
      {
        type: "p",
        text: "Luther himself treated the date as a turning point. Ten years later, in a 1527 letter, he recalled raising a glass with friends on All Saints’ to mark the tenth year since indulgences were “trampled underfoot.” Lutheran territories began formal commemorations in the following decades, though dates varied; some marked Luther’s birthday (November 10) or the Augsburg Confession (June 25). In 1617 Protestant lands held a large centenary on October 31, and in 1667 Elector John George II of Saxony ordered it observed every year. The date gradually became standard across Lutheran Germany and beyond.",
      },
      { type: "h2", text: "Where is Reformation Day a public holiday?" },
      {
        type: "p",
        text: "In Germany, October 31 (Reformationstag) has long been a public holiday in the largely Protestant eastern states of Brandenburg, Mecklenburg-Western Pomerania, Saxony, Saxony-Anhalt, and Thuringia. For the 500th anniversary in 2017 it was a holiday nationwide, and in 2018 four northern states, Bremen, Hamburg, Lower Saxony, and Schleswig-Holstein, made it permanent. In mostly Catholic states, November 1 (All Saints) is the holiday instead.",
      },
      {
        type: "p",
        text: "Slovenia observes Reformation Day as a national holiday, honoring the Protestant reformer Primož Trubar, who printed the first books in Slovene. Chile designated October 31 as the National Day of Evangelical and Protestant Churches in 2008, reflecting the size of its Protestant community. In the United States and most other countries it is a church observance only.",
      },
      { type: "h2", text: "How do churches observe Reformation Day?" },
      {
        type: "p",
        text: "[Lutheran churches](/protestantism/lutheran-church-tradition-explained) keep the most developed tradition. The Lutheran calendars of both the LCMS and the ELCA list Reformation Day on October 31, and many parishes celebrate on Reformation Sunday. Typical features include red paraments and stoles, “A Mighty Fortress Is Our God,” readings such as Romans 3:19–28, Revelation 14:6–7, and John 8:31–36, and sermons on justification by grace through faith. Some congregations host confirmation services that day, connecting young believers to Luther’s Small Catechism.",
      },
      {
        type: "p",
        text: "Reformed and Presbyterian churches more often call it Reformation Sunday and may highlight Calvin, Knox, or the Heidelberg Catechism alongside Luther; see [Reformed vs. Lutheran](/protestantism/reformed-vs-lutheran) for how the two streams differ. Some Baptist and nondenominational churches hold conferences or sermon series on the [five solas](/protestantism/five-solas-explained). Anglican calendars do not traditionally feature it, though some evangelical Anglicans mark it informally.",
      },
      {
        type: "p",
        text: "Observance also varies within denominations. A confessional Lutheran parish may treat the day as a strong statement of doctrinal identity, while a mainline congregation may frame it around ongoing reform and ecumenical reconciliation. Both approaches have deep roots.",
      },
      { type: "h2", text: "What does Reformation Day actually celebrate?" },
      {
        type: "p",
        text: "Luther’s theses are the occasion, but the day is about more than one man or one document. Protestants use it to give thanks for convictions the Reformation recovered and put back at the center of church life: that sinners are justified by God’s grace through faith in Christ, that Scripture is the final authority for faith and practice, that every believer has direct access to God through Christ, and that ordinary Christians should be able to read the Bible and sing in their own language. Our page on the [priesthood of all believers](/protestantism/priesthood-of-all-believers) explores one of those convictions in depth.",
      },
      {
        type: "p",
        text: "Many churches also widen the lens to remember forerunners such as John Wycliffe and Jan Hus, fellow reformers like Zwingli, Calvin, and Tyndale, and the many lesser-known pastors, printers, and laypeople who suffered for the gospel. Seen that way, Reformation Day is less a party for a denomination than a thanksgiving for God’s faithfulness in renewing his church through his Word, a renewal Protestants believe is never finished.",
      },
      { type: "h2", text: "How can families and churches celebrate Reformation Day?" },
      { type: "h3", text: "Ideas for churches" },
      {
        type: "ul",
        items: [
          "Sing Reformation-era hymns: “A Mighty Fortress,” “Dear Christians, One and All, Rejoice,” or a metrical psalm from the Genevan Psalter.",
          "Read a few of the 95 Theses aloud in worship, such as Theses 1, 43, and 62, and explain them briefly.",
          "Hold a Bible-giving service, presenting Scriptures to children or new members in honor of vernacular translation.",
          "Preach through a key text: Romans 1:16–17, Ephesians 2:8–10, or Habakkuk 2:4.",
          "Host a Reformation festival on October 31 with games, costumes of reformers, and a short devotion, as a family-friendly option on Halloween night.",
          "Hold a lecture or class on a lesser-known reformer, using our guide to [Reformation leaders beyond Luther](/protestantism/key-reformation-leaders-beyond-luther).",
          "Take up an offering for the poor, honoring Thesis 43’s point that giving to the needy is better than buying pardons.",
        ],
      },
      { type: "h3", text: "Ideas for families" },
      {
        type: "ul",
        items: [
          "Make a “Wittenberg door” on your front door or fridge, where each family member posts a truth about God’s grace or a verse they have memorized.",
          "Read a children’s biography of Luther, Katharina von Bora, or William Tyndale.",
          "Learn one question and answer from Luther’s Small Catechism or the Heidelberg Catechism together.",
          "Bake a German treat and talk about how ordinary people in 1517 first heard the gospel in their own language.",
          "Explain Luther’s rose seal: a black cross in a red heart on a white rose, symbolizing faith in the crucified Christ that brings joy and peace.",
          "Pray for Christians of every tradition, including Catholic and Orthodox neighbors.",
        ],
      },
      {
        type: "p",
        text: "For more on passing faith on at home, see [teaching kids the Bible at home](/christian-living/teaching-kids-the-bible-at-home).",
      },
      { type: "h2", text: "Should Christians celebrate Reformation Day or Halloween?" },
      {
        type: "p",
        text: "Christians answer this differently, and charity is in order. Halloween’s name comes from All Hallows’ Eve, the vigil of All Saints’ Day, a Christian feast established in the Western church in the early Middle Ages. Some believers enjoy costumes and candy as harmless neighborliness. Others avoid the darker imagery. Many churches offer Reformation Day events or “trunk-or-treat” gatherings that let families do both: welcome neighbors and tell the story of the gospel.",
      },
      {
        type: "p",
        text: "It helps to remember that Luther chose the date because of All Saints. Protestants do not pray to saints, but many, especially Lutherans and Anglicans, still observe All Saints’ Day or All Saints Sunday on or after November 1 to thank God for believers who have died in the faith. Reformation Day and All Saints can be kept together as a weekend of gratitude for God’s faithfulness through history.",
      },
      { type: "h2", text: "Is Reformation Day a celebration of division?" },
      {
        type: "p",
        text: "Thoughtful Protestants say no. The day celebrates the recovery of the gospel and the Bible in the common tongue, not the breakup of Western Christianity, which Luther himself did not want. In recent decades the tone has softened on both sides. The 1999 Joint Declaration on the Doctrine of Justification found significant agreement between Lutherans and Catholics, and on October 31, 2016, Pope Francis and leaders of the Lutheran World Federation held a joint prayer service in Lund, Sweden. Francis spoke there of gratitude for the gifts of the Reformation and of asking forgiveness for past wrongs.",
      },
      {
        type: "p",
        text: "Real differences remain, and many conservative Protestants are cautious about ecumenical statements. Still, Reformation Day can be kept with joy and humility at once: grateful for grace alone, faith alone, and Scripture alone, and honest that the century that followed included persecution and war on every side. For the full story, read the [Protestant Reformation history guide](/protestantism/protestant-reformation-history-guide).",
      },
    ],
  },
  {
    pillar: "protestantism",
    slug: "peace-of-augsburg",
    title: "Peace of Augsburg 1555: Cuius Regio, Eius Religio",
    description:
      "What was the Peace of Augsburg? The 1555 deal letting each German prince pick Lutheran or Catholic faith, shutting out Calvinists, and sowing a later war.",
    keywords:
      "peace of augsburg, what was the peace of augsburg, cuius regio eius religio, schmalkaldic war, peace of augsburg 1555 terms, peace of westphalia 1648 religion",
    published: "2026-11-29",
    updated: "2026-11-29",
    updateNote: "New article: Peace of Augsburg, its terms, and its legacy.",
    readMinutes: 6,
    sources: [
      { label: "Britannica — Peace of Augsburg", url: "https://www.britannica.com/event/Peace-of-Augsburg" },
      { label: "Britannica — Schmalkaldic League", url: "https://www.britannica.com/event/Schmalkaldic-League" },
      { label: "Britannica — Thirty Years’ War", url: "https://www.britannica.com/event/Thirty-Years-War" },
      { label: "Britannica — Peace of Westphalia", url: "https://www.britannica.com/event/Peace-of-Westphalia" },
      { label: "Book of Concord — The Augsburg Confession", url: "https://bookofconcord.org/augsburg-confession/" },
    ],
    faq: [
      {
        q: "What does cuius regio, eius religio mean?",
        a: "The Latin phrase means “whose realm, his religion.” It summarizes the Peace of Augsburg’s rule that each ruling prince in the Holy Roman Empire decided whether his territory would be Catholic or Lutheran. The phrase itself does not appear in the 1555 treaty; it was coined around 1600 by the Lutheran jurist Joachim Stephani as a shorthand for the settlement.",
      },
      {
        q: "Why were Calvinists excluded from the Peace of Augsburg?",
        a: "The treaty recognized only Catholics and adherents of the Augsburg Confession of 1530, the Lutheran statement of faith. Reformed Protestants held different views on the Lord’s Supper and were a small minority in the empire in 1555, so neither Lutheran nor Catholic negotiators sought to include them. Anabaptists and other radical groups were also left out.",
      },
      {
        q: "What happened to people who disagreed with their prince’s religion?",
        a: "The treaty allowed them to emigrate to a territory of their own faith, taking their property with them after paying applicable fees. Historians often call this one of the first legal guarantees of a right to leave for conscience’s sake. It was costly and disruptive, but it was better than forced conversion or punishment for heresy.",
      },
      {
        q: "Did the Peace of Augsburg cause the Thirty Years’ War?",
        a: "Not by itself, but its gaps made war more likely. It ignored Calvinism, left the ecclesiastical reservation disputed, and offered no reliable way to settle quarrels over church property. As Calvinist princes grew powerful and Catholic renewal gathered strength, those unresolved tensions erupted in Bohemia in 1618 and drew in much of Europe.",
      },
      {
        q: "How did the Peace of Westphalia change the Augsburg settlement?",
        a: "The Peace of Westphalia (1648) extended legal recognition to Reformed Christians, fixed 1624 as a normative year for deciding who owned church property and which faith a territory followed, and limited a ruler’s power to force a new religion on subjects. Minorities gained rights to private worship. Religious uniformity by princely decree was effectively over.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "The Peace of Augsburg was a 1555 treaty of the Holy Roman Empire that ended decades of religious conflict between Catholic and Lutheran princes. It let each ruler choose either Catholicism or the Lutheran Augsburg Confession for his territory, a principle later summarized as cuius regio, eius religio, “whose realm, his religion.”",
      },
      {
        type: "ul",
        items: [
          "Date: September 25, 1555.",
          "Place: the Imperial Diet at Augsburg, Bavaria.",
          "Key people: King Ferdinand I (for his brother, Emperor Charles V), Elector Augustus of Saxony, and the Catholic and Lutheran estates.",
          "Background: the Schmalkaldic War (1546–47), the Augsburg Interim (1548), and the Peace of Passau (1552).",
          "Core rule: each prince chooses Catholic or Lutheran faith for his lands; dissenters may emigrate.",
          "Left out: Calvinists (Reformed), Zwinglians, and Anabaptists.",
          "Long-term outcome: an uneasy peace that broke down in the Thirty Years’ War (1618–48) and was revised at Westphalia in 1648.",
        ],
      },
      { type: "h2", text: "Why was the Peace of Augsburg needed?" },
      {
        type: "p",
        text: "After the [Diet of Worms](/protestantism/diet-of-worms) in 1521, Luther was an outlaw, but his ideas spread through cities and principalities whose rulers protected him. The Holy Roman Empire was not a unified state. It was a patchwork of hundreds of territories, from large electorates to free imperial cities and lands ruled by bishops. Charles V wanted one church in one empire, but wars with France and the Ottoman Turks repeatedly forced him to postpone action and to bargain with Protestant princes for troops and taxes.",
      },
      {
        type: "p",
        text: "In 1530 the Lutheran princes presented the [Augsburg Confession](/protestantism/augsburg-confession) to the emperor at an earlier diet in the same city, hoping to show their faith was catholic and biblical. Charles rejected it. Fearing military action, Lutheran rulers led by Elector John Frederick of Saxony and Landgrave Philip of Hesse formed the Schmalkaldic League in 1531, a defensive alliance named after the town of Schmalkalden.",
      },
      { type: "h2", text: "What was the Schmalkaldic War?" },
      {
        type: "p",
        text: "By the mid-1540s Charles had made peace with France and was finally free to turn on the league. War broke out in 1546, months after Luther’s death. The Protestant side was weakened by disunity and by the defection of Duke Maurice of Saxony, a Lutheran who sided with the emperor in exchange for the promise of his cousin John Frederick’s electoral title.",
      },
      {
        type: "p",
        text: "At the Battle of Mühlberg on April 24, 1547, imperial forces routed the Saxon army and captured John Frederick. Philip of Hesse surrendered soon after. Both were imprisoned for years. Charles then imposed the Augsburg Interim of 1548, a temporary settlement that allowed Protestants married clergy and communion in both kinds but restored most Catholic doctrine and ceremony until a church council could decide. Many Lutheran pastors refused it and were expelled; Magdeburg became a center of resistance.",
      },
      {
        type: "p",
        text: "The emperor’s victory did not last. Maurice, disappointed with Charles and alarmed at his growing power, switched sides again. In 1552 he led a princes’ revolt with French backing and nearly captured the emperor at Innsbruck. The Peace of Passau that year freed the captive princes and promised a permanent religious settlement at a future diet. That diet met at Augsburg in 1555.",
      },
      { type: "h2", text: "What were the terms of the Peace of Augsburg?" },
      {
        type: "p",
        text: "Charles V, unwilling to sign away the unity of the church himself, left the negotiations to his brother Ferdinand. The resulting treaty, the Augsburg Religious Peace, contained several key provisions:",
      },
      {
        type: "ul",
        items: [
          "Legal recognition: Catholics and “adherents of the Augsburg Confession” were both lawful within the empire and could not make war on each other over religion.",
          "Princely choice: each secular ruler (and each estate with imperial status) could decide which of the two faiths his territory would follow.",
          "Right of emigration: subjects who did not share their ruler’s faith could move to another territory and sell their property, a right later called ius emigrandi.",
          "Ecclesiastical reservation: if a Catholic prince-bishop or abbot became Lutheran, he had to resign his office, and his territory stayed Catholic. Lutherans never accepted this clause.",
          "Declaration of Ferdinand: a separate assurance that Lutheran knights and towns already living in church-ruled lands could keep their faith. Catholics disputed its legal force.",
          "Imperial cities: where both faiths were already present, as in Augsburg itself, both were to continue side by side.",
          "Church property: lands Lutherans had taken over before the Peace of Passau (1552) stayed in their hands.",
        ],
      },
      { type: "h2", text: "Where does “cuius regio, eius religio” come from?" },
      {
        type: "p",
        text: "The famous Latin slogan is not in the treaty. It was coined around 1600 by the Lutheran jurist Joachim Stephani of Greifswald to sum up the settlement. It captures the core idea well: religion followed the ruler. A territory could flip confessions when a new prince inherited it, and in some places, such as the Palatinate, ordinary people saw their churches switch between Lutheran and Reformed worship several times within a few decades.",
      },
      {
        type: "p",
        text: "It is worth being clear about what this was not. It was not religious freedom for individuals. A Lutheran in Catholic Bavaria or a Catholic in Lutheran Saxony could not worship publicly; his choice was conform or leave. What the treaty did secure was peace between rulers and a legal right to exist for two confessions. By sixteenth-century standards, when heresy could be a capital crime, that was a real step.",
      },
      { type: "h2", text: "Why were Calvinists excluded?" },
      {
        type: "p",
        text: "In 1555 Reformed Protestantism, shaped by Zwingli and especially [John Calvin](/protestantism/john-calvin-biography), was strong in Switzerland, France, and the Netherlands but barely present among German princes. Lutherans and Reformed also disagreed sharply about Christ’s presence in the Lord’s Supper, and many Lutherans regarded Reformed teaching as an error not to be legitimized. So the treaty protected only the Augsburg Confession. Anabaptists, already persecuted by both sides, were excluded entirely.",
      },
      {
        type: "p",
        text: "That exclusion quickly became a problem. In 1563 Elector Frederick III of the Palatinate adopted Reformed theology and sponsored the [Heidelberg Catechism](/protestantism/heidelberg-catechism). He claimed protection by appealing to a revised edition of the Augsburg Confession, a legal argument Catholics and many Lutherans rejected. Other territories followed, and by 1600 a significant Calvinist bloc existed with no clear legal standing.",
      },
      { type: "h2", text: "How did the Peace of Augsburg lead to the Thirty Years’ War?" },
      {
        type: "p",
        text: "For about sixty years the peace largely held, and many Germans lived without religious war. But its weaknesses multiplied. The ecclesiastical reservation was tested in the Cologne War (1583–88), when Archbishop Gebhard Truchsess converted to Protestantism and tried to keep his territory. Disputes over church property clogged the imperial courts. Catholic renewal after the [Council of Trent](/protestantism/counter-reformation-council-of-trent) made Catholic rulers more confident, while Calvinist princes grew more assertive.",
      },
      {
        type: "p",
        text: "In 1607 Duke Maximilian of Bavaria occupied the Lutheran free city of Donauwörth after a clash over a Catholic procession. Protestant states formed the Protestant Union in 1608; Catholic states answered with the Catholic League in 1609. When Bohemian Protestants threw imperial officials out of a window in Prague in 1618, the empire had two armed camps and no working mechanism to resolve the crisis. The Thirty Years’ War that followed became one of the most devastating conflicts in European history, drawing in Denmark, Sweden, Spain, and France and blending religion with dynastic power politics. Emperor Ferdinand II’s Edict of Restitution (1629), which demanded the return of church lands taken since 1552, was essentially an attempt to enforce the strict Catholic reading of Augsburg.",
      },
      { type: "h2", text: "What did the Peace of Westphalia change in 1648?" },
      {
        type: "p",
        text: "The war ended with treaties signed at Osnabrück and Münster in 1648, together called the Peace of Westphalia. On religion, they revised Augsburg rather than abolishing it:",
      },
      {
        type: "ul",
        items: [
          "Reformed Christians were recognized alongside Lutherans and Catholics.",
          "January 1, 1624, became the “normative year”: church property and the public religion of a territory were fixed as they stood on that date.",
          "A ruler who changed his own faith could no longer force his subjects to follow.",
          "Religious minorities gained the right to private worship and to educate their children in their faith.",
          "Imperial institutions had to give Catholics and Protestants equal voice on religious questions.",
        ],
      },
      {
        type: "p",
        text: "Pope Innocent X protested the religious terms, but the settlement held. Westphalia did not create modern religious liberty, yet it moved Europe further from the idea that a territory must have one church enforced by law.",
      },
      { type: "h2", text: "Why does the Peace of Augsburg matter today?" },
      {
        type: "p",
        text: "Augsburg explains why German Lutheranism and Catholicism still map onto regions, and why state church arrangements lasted so long in Europe. It also illustrates a lesson Protestants have learned slowly: political settlements can protect churches, but they cannot produce faith. Groups excluded at Augsburg, such as Anabaptists and later the French [Huguenots](/protestantism/huguenots), became powerful witnesses for freedom of conscience. For the wider sweep of this era, see the [Protestant Reformation history guide](/protestantism/protestant-reformation-history-guide) and the [Martin Luther timeline](/protestantism/martin-luther-reformation-timeline).",
      },
    ],
  },
];
