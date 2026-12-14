import type { ProtestantArticle } from "../../articleTypes";

/** “Is X Protestant?” and Protestant Bible/denomination questions (wave 1, set A). */
export const protestantQuestionsA: ProtestantArticle[] = [
  {
    pillar: "protestantism",
    slug: "are-lutherans-protestant",
    title: "Are Lutherans Protestant? A Clear, Honest Answer",
    description:
      "Yes. Lutherans were the very first Protestants. See why the label fits, why some Lutherans prefer “evangelical,” and how LCMS and ELCA differ.",
    keywords:
      "are lutherans protestant, is lutheran protestant or catholic, first protestants lutherans, lutheran vs protestant, are lutherans evangelical",
    published: "2026-11-29",
    updated: "2026-11-29",
    updateNote: "New article: whether Lutherans are Protestant and why the label fits.",
    readMinutes: 6,
    sources: [
      { label: "Book of Concord — The Augsburg Confession (1530)", url: "https://bookofconcord.org/augsburg-confession/" },
      { label: "The Lutheran Church—Missouri Synod — Beliefs", url: "https://www.lcms.org/about/beliefs" },
      { label: "Evangelical Lutheran Church in America — About", url: "https://www.elca.org/about" },
      { label: "Britannica — Lutheranism", url: "https://www.britannica.com/topic/Lutheranism" },
      {
        label: "Philip Schaff, Creeds of Christendom, Vol. III (CCEL)",
        url: "https://www.ccel.org/ccel/schaff/creeds3.iv.xvii.html",
      },
    ],
    faq: [
      {
        q: "Are Lutherans Catholic or Protestant?",
        a: "Lutherans are Protestant. They grew out of Martin Luther’s reform movement in the 1500s and are not in communion with the pope. Their worship can look Catholic, with liturgy, vestments, and the church year, but their teaching on justification, Scripture, and church authority places them firmly inside the Protestant family.",
      },
      {
        q: "Were Lutherans the first Protestants?",
        a: "Yes. The word Protestant was first applied to the Lutheran princes and imperial cities who formally protested a decision of the Diet of Speyer in 1529. A year later, the Augsburg Confession of 1530 became the first major Protestant statement of faith, and it is still the defining confession of Lutheran churches.",
      },
      {
        q: "Do Lutherans believe in the Real Presence?",
        a: "Yes. Lutherans confess that Christ’s true body and blood are present in, with, and under the bread and wine, and are received by all who commune. They do not teach transubstantiation, the Catholic explanation that the substance of the bread and wine changes, and they also reject a merely symbolic view of the Supper.",
      },
      {
        q: "Is the ELCA more Protestant than the LCMS?",
        a: "Both are fully Protestant and both hold the Augsburg Confession. They differ on how they read Scripture, the ordination of women, sexual ethics, and church fellowship. The ELCA shares communion with several mainline churches, while the LCMS practices closer communion and stresses a stricter confessional subscription.",
      },
      {
        q: "Why do some Lutherans avoid the word Protestant?",
        a: "Many Lutherans prefer the older name evangelical, from the Greek word for gospel, because it says what they stand for rather than what they oppose. Others feel Protestant lumps them with churches that reject the Real Presence or infant baptism. Still, most Lutherans accept the label as historically accurate.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Yes, Lutherans are Protestant; they were the original Protestants. The name was first given to Lutheran princes and cities who protested at the Diet of Speyer in 1529, and the Augsburg Confession of 1530 was the first great Protestant statement of faith. Lutherans worship liturgically but reject papal authority and teach justification by faith alone.",
      },
      {
        type: "ul",
        items: [
          "Origin: the reform movement led by Martin Luther in Wittenberg, Germany, beginning in 1517.",
          "Defining confession: the Augsburg Confession (1530), gathered with other texts in the Book of Concord (1580).",
          "Core Protestant convictions: Scripture as the final authority, salvation by grace through faith, the priesthood of all believers.",
          "What looks Catholic: liturgy, the church year, vestments, infant baptism, and belief in Christ’s real presence in Communion.",
          "Largest U.S. bodies: the Evangelical Lutheran Church in America (ELCA) and the Lutheran Church—Missouri Synod (LCMS).",
        ],
      },
      { type: "h2", text: "Why are Lutherans called the first Protestants?" },
      {
        type: "p",
        text: "The word Protestant was not invented as a theological term. It came out of imperial politics. In 1529 the Holy Roman Empire’s assembly at Speyer voted to roll back the limited freedom earlier granted to territories that had embraced Luther’s teaching. A group of Lutheran rulers and free cities lodged a formal protest, declaring that in matters of conscience before God they could not simply submit to a majority vote. Their opponents called them “Protestants,” and the name stuck. The full story is in [why is it called Protestant](/protestantism/why-is-it-called-protestant).",
      },
      {
        type: "p",
        text: "The next year, at the Diet of Augsburg, the same circle presented a summary of their faith to Emperor Charles V. Written mainly by Philip Melanchthon, Luther’s colleague, the Augsburg Confession laid out what these churches taught and which abuses they had corrected. Later Reformed, Anglican, and Baptist confessions were written in a world the Augsburg Confession had already shaped. If any church can claim the Protestant name by birthright, it is the Lutheran church. For the man behind it all, see our [Martin Luther biography](/protestantism/martin-luther-biography).",
      },
      { type: "h2", text: "What makes Lutheran teaching Protestant?" },
      {
        type: "p",
        text: "Being Protestant is about more than history. It is about a cluster of convictions often summed up as the [Five Solas](/protestantism/five-solas-explained). Lutherans hold all of them, and they arguably gave the clearest early voice to the central one: that sinners are declared righteous before God for Christ’s sake, through faith, apart from works of the law. Article IV of the Augsburg Confession states this plainly, and Lutherans have long called justification the article on which the church stands or falls.",
      },
      {
        type: "ul",
        items: [
          "Scripture: the Bible is the only rule and norm for doctrine; the confessions are binding because they faithfully explain Scripture.",
          "Justification: a free gift received by faith, not earned or completed by human merit.",
          "Church authority: the pope holds no divine right over the whole church; councils and bishops can err.",
          "Priesthood of all believers: every baptized Christian serves God in their calling, whether farmer, parent, or pastor.",
          "Purgatory and indulgences: rejected, since Christ’s work fully pays for sin.",
          "Clergy marriage: permitted, following Luther’s own marriage to Katharina von Bora in 1525.",
        ],
      },
      { type: "h2", text: "Why does Lutheran worship look so Catholic?" },
      {
        type: "p",
        text: "Visitors from a Baptist or nondenominational background are often surprised by a Lutheran service. There may be candles, a processional cross, chanted psalms, a pastor in a white alb and stole, and Communion at an altar rail. This is because Luther’s approach to reform was conservative. He kept whatever in the inherited worship did not contradict the gospel and removed what did, especially the idea of the Mass as a sacrifice offered to earn grace.",
      },
      {
        type: "p",
        text: "Reformed leaders such as Ulrich Zwingli in Zurich took the opposite approach, keeping only what Scripture explicitly commands. That is why Lutheran and Presbyterian sanctuaries can feel so different even though both are Protestant. The likeness to Rome is real but mostly outward. Underneath, the message is the same one every Protestant church preaches: grace alone, faith alone, Christ alone. For a direct comparison, read [Lutheran vs Catholic](/protestantism/lutheran-vs-catholic).",
      },
      { type: "h2", text: "Do Lutherans believe in the Real Presence like Catholics?" },
      {
        type: "p",
        text: "Lutherans do believe that Christ’s body and blood are truly present in the Lord’s Supper, and this is one of the places they differ from many other Protestants. Luther famously argued with Zwingli at the Marburg Colloquy in 1529 over Jesus’ words, “This is my body.” Luther would not budge from the plain sense of the text; Zwingli read it as a symbol. The two sides agreed on fourteen of fifteen points and parted over the fifteenth.",
      },
      {
        type: "p",
        text: "Yet the Lutheran view is not the Catholic one. The Catholic Church teaches transubstantiation, that the substance of bread and wine becomes the body and blood of Christ. Lutherans confess that Christ is present “in, with, and under” bread and wine that remain bread and wine. They also reject the idea of the Mass as a repeated sacrifice. So the Lutheran Supper is a distinctively Protestant position, just not the most common one among Protestants. Our guide to [Lord’s Supper views compared](/protestantism/lords-supper-views-compared) sets the options side by side.",
      },
      { type: "h2", text: "Are all Lutheran churches equally Protestant?" },
      {
        type: "p",
        text: "All Lutheran churches claim the Augsburg Confession, but they read and apply it differently. In the United States the two largest bodies show the range.",
      },
      {
        type: "ul",
        items: [
          "ELCA: formed in 1988 by a merger; ordains women; shares full communion with several mainline churches, including the Episcopal Church and the Presbyterian Church (U.S.A.); generally reads Scripture with historical-critical tools.",
          "LCMS: founded in 1847 by German immigrants; ordains only men as pastors; holds that the Bible is inerrant; practices close communion and pursues fellowship only where there is doctrinal agreement.",
          "WELS and smaller synods: generally more conservative still, with tight rules about joint worship.",
          "Scandinavian churches: national churches such as the Church of Sweden kept bishops and an episcopal structure and are Lutheran by confession.",
        ],
      },
      {
        type: "p",
        text: "These differences are real, and members feel them in local congregations. But they are differences within Protestantism, not over whether to be Protestant. For a fuller picture of Lutheran history and practice, see our overview of the [Lutheran church tradition](/protestantism/lutheran-church-tradition-explained).",
      },
      { type: "h2", text: "Why do some Lutherans prefer “evangelical” to “Protestant”?" },
      {
        type: "p",
        text: "In Germany the usual word for Lutheran and united churches is evangelisch, meaning churches of the gospel. Luther himself disliked his followers being called “Lutherans,” and many in the tradition have felt the same about “Protestant,” which defines a church by what it opposes. The ELCA’s full name, Evangelical Lutheran Church in America, keeps that older usage alive. Note that this “evangelical” is not quite the same as the American evangelical movement; our article on [evangelical vs Protestant](/protestantism/evangelical-vs-protestant) explains the difference.",
      },
      {
        type: "p",
        text: "There is also a theological reason for hesitation. Lutherans see themselves as a reform movement within the one catholic (meaning universal) church, not as founders of a new religion. The Augsburg Confession insists its teaching departs from nothing in Scripture or the early church. Lutherans recite the Nicene and Apostles’ Creeds, including the line about one holy catholic church. Being Protestant, in their view, means being a faithful catholic Christian under the authority of the Word.",
      },
      { type: "h2", text: "Have Lutherans and Catholics grown closer?" },
      {
        type: "p",
        text: "In 1999 the Lutheran World Federation and the Catholic Church signed the Joint Declaration on the Doctrine of Justification. It states that the two traditions share a basic understanding of justification by grace through faith and that the sixteenth-century condemnations on this point do not apply to the partner’s present teaching as described in the document. That was a significant step after nearly five centuries of mutual condemnation.",
      },
      {
        type: "p",
        text: "It did not end the division. The two churches still differ on the papacy, the sacrifice of the Mass, purgatory, indulgences, the ordination of women in many Lutheran bodies, and how church authority works. The LCMS did not sign the declaration and has criticized it as papering over real disagreement. So Lutherans today are Protestants who talk with Rome more warmly than their ancestors did, but Protestants nonetheless. If you want the broader picture, see our overview of [Protestant vs Catholic key differences](/protestantism/protestant-vs-catholic-key-differences).",
      },
      { type: "h2", text: "So, how should you describe a Lutheran?" },
      {
        type: "p",
        text: "The most accurate description is that Lutherans are confessional, liturgical Protestants. Confessional means they bind themselves to written statements of faith, chiefly the Augsburg Confession and Luther’s Small Catechism. Liturgical means they worship with a set order inherited from the Western church. Protestant means they stand on Scripture alone, grace alone, and faith alone, and outside the authority of Rome. If a Lutheran friend bristles at the word Protestant, ask what they mean by it. Usually the objection is not to the history, but to being lumped with churches that do not share their view of baptism or the Supper.",
      },
    ],
  },
  {
    pillar: "protestantism",
    slug: "is-the-anglican-church-protestant",
    title: "Is the Anglican Church Protestant or Catholic?",
    description:
      "Mostly yes, with a twist. Learn why Anglicans call their church both Catholic and Reformed, what the Thirty-Nine Articles say, and where Episcopalians fit.",
    keywords:
      "is the anglican church protestant, is the episcopal church protestant, anglican via media, anglo-catholic vs evangelical anglican, church of england protestant or catholic",
    published: "2026-11-29",
    updated: "2026-11-29",
    updateNote: "New article: whether Anglicans and Episcopalians are Protestant.",
    readMinutes: 6,
    sources: [
      {
        label: "Church of England — Articles of Religion (Thirty-Nine Articles)",
        url: "https://www.churchofengland.org/prayer-and-worship/worship-texts-and-resources/book-common-prayer/articles-religion",
      },
      {
        label: "Anglican Communion — What is the Anglican Communion?",
        url: "https://www.anglicancommunion.org/structures/what-is-the-anglican-communion.aspx",
      },
      { label: "The Episcopal Church — Who We Are", url: "https://www.episcopalchurch.org/who-we-are/" },
      { label: "Britannica — Anglicanism", url: "https://www.britannica.com/topic/Anglicanism" },
    ],
    faq: [
      {
        q: "Is the Church of England Catholic or Protestant?",
        a: "Historically and legally it is Protestant. It broke with Rome under Henry VIII, adopted the Protestant Thirty-Nine Articles under Elizabeth I, and the British monarch still promises to maintain the Protestant Reformed religion. Yet it also calls itself part of the one catholic church, keeps bishops, and has a strong Anglo-Catholic wing, so many Anglicans describe it as both.",
      },
      {
        q: "Is the Episcopal Church Protestant?",
        a: "Yes. The Episcopal Church is the American province of the Anglican Communion and was officially named the Protestant Episcopal Church in the United States of America until the shorter name became common in the twentieth century. It is usually grouped with mainline Protestant churches, though it values catholic worship and calls itself both catholic and reformed.",
      },
      {
        q: "What does via media mean in Anglicanism?",
        a: "Via media is Latin for “middle way.” Anglicans have used it to describe their church as a path between Roman Catholicism and more radical forms of Protestantism, keeping bishops, liturgy, and the creeds while holding Reformation teaching on Scripture and salvation. Some historians argue the idea was popularized later, in the 1800s, more than it was planned in the 1500s.",
      },
      {
        q: "Does the Catholic Church recognize Anglican priests?",
        a: "No. In 1896 Pope Leo XIII declared Anglican ordinations “absolutely null and utterly void” in the bull Apostolicae Curae, on the grounds that the Reformation-era rite changed the intention of ordination. That ruling still stands, which is one reason Anglican clergy who become Catholic priests are ordained again.",
      },
      {
        q: "What is the difference between Anglo-Catholic and evangelical Anglicans?",
        a: "Anglo-Catholics stress continuity with the medieval and early church: sacramental worship, incense, confession to a priest, and devotion to the saints. Evangelical Anglicans stress the Reformation: preaching, personal conversion, Scripture’s authority, and the Thirty-Nine Articles. Both belong to the same church, which is why one parish can feel very different from the next.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Yes, the Anglican Church is Protestant in its origins, its official doctrine, and its legal status in England. It broke from Rome in the 1530s and adopted the Reformed-leaning Thirty-Nine Articles. But Anglicans also call themselves catholic, keep bishops and liturgy, and include an Anglo-Catholic wing, so many prefer to say their church is both catholic and reformed.",
      },
      {
        type: "ul",
        items: [
          "Origin: the English Reformation, from Henry VIII’s break with Rome (1534) to the Elizabethan Settlement (1559).",
          "Doctrinal standards: the Thirty-Nine Articles (finalized 1571), the Book of Common Prayer, and the ordination rites.",
          "Structure: bishops in historic succession, with the Archbishop of Canterbury as a symbolic focus of unity, not a pope.",
          "Global family: the Anglican Communion, including the Church of England and the Episcopal Church in the United States.",
          "Internal range: Anglo-Catholic, evangelical, and broad or liberal wings that read the same heritage differently.",
        ],
      },
      { type: "h2", text: "How did the Church of England become Protestant?" },
      {
        type: "p",
        text: "The story is often told as if Henry VIII simply wanted a divorce. That was the trigger, not the whole cause. The Act of Supremacy of 1534 made the king the supreme head of the church in England and ended papal jurisdiction, but Henry himself stayed fairly traditional in doctrine. The deeper Protestant change came under his son Edward VI, when Archbishop Thomas Cranmer produced the Book of Common Prayer in English (1549, revised more boldly in 1552) and a statement of faith that drew heavily on Continental Reformers.",
      },
      {
        type: "p",
        text: "Mary I restored Catholicism and had Cranmer burned at the stake in 1556. When Elizabeth I came to the throne in 1558, she reestablished a Protestant church with a revised prayer book, and the Thirty-Nine Articles were finalized in 1571. Earlier English reformers such as [William Tyndale](/protestantism/william-tyndale-biography), whose New Testament shaped the English Bible, had already pushed the country in a Protestant direction.",
      },
      { type: "h2", text: "What do the Thirty-Nine Articles say?" },
      {
        type: "p",
        text: "If you want to know whether a church is Protestant, read its confession. The Thirty-Nine Articles leave little doubt. They are still printed with the 1662 Book of Common Prayer and remain a doctrinal standard of the Church of England.",
      },
      {
        type: "ul",
        items: [
          "Article VI: Holy Scripture contains all things necessary to salvation; nothing outside it may be required as an article of faith.",
          "Article XI: we are accounted righteous before God only for the merit of Christ, by faith, and not for our own works.",
          "Article XIX: the Church of Rome, like other ancient churches, has erred in matters of faith.",
          "Article XXII: the Roman teaching on purgatory, indulgences, and the invocation of saints is rejected as without warrant in Scripture.",
          "Article XXV: only two sacraments, Baptism and the Lord’s Supper, are ordained by Christ in the Gospel.",
          "Article XXVIII: transubstantiation cannot be proved by Scripture.",
          "Article XXXII: clergy may marry.",
        ],
      },
      {
        type: "p",
        text: "On justification, Scripture, and the sacraments, these Articles sit comfortably beside Lutheran and Reformed confessions. On predestination and the Lord’s Supper, they lean toward the Reformed side. That is why historians usually classify the Elizabethan church as a Reformed Protestant church with an unusual, episcopal shape.",
      },
      { type: "h2", text: "What is the Anglican via media?" },
      {
        type: "p",
        text: "Anglicans often describe their church as a via media, a middle way. The idea is that Anglicanism keeps much of the ancient church’s structure and worship, such as bishops, set prayers, the church year, and the creeds, while embracing the Reformation’s gospel. The theologian Richard Hooker, writing in the 1590s, defended this balance by arguing that Scripture is supreme, but that reason and the church’s tradition help interpret it and order worship where Scripture is silent.",
      },
      {
        type: "p",
        text: "Originally the middle way was understood mostly as a path between Rome and the more radical Puritans and Anabaptists, not halfway between Catholic and Protestant. In the nineteenth century the phrase took on a broader meaning, as some Anglicans began to describe their church as a bridge between Protestantism and Catholicism. Both readings are still around, which helps explain why Anglicans answer the question “Are you Protestant?” in different ways.",
      },
      { type: "h2", text: "Why do some Anglicans say they are not Protestant?" },
      {
        type: "p",
        text: "The main reason is the Oxford Movement. Beginning in 1833, Oxford clergy including John Keble, Edward Pusey, and John Henry Newman argued that the Church of England was a branch of the ancient catholic church whose bishops stood in apostolic succession. They encouraged a recovery of sacramental worship, frequent Communion, private confession, religious orders, and more ceremony. Newman eventually became Roman Catholic in 1845, but the movement he helped start reshaped Anglican worship worldwide.",
      },
      {
        type: "p",
        text: "Their heirs, often called Anglo-Catholics, tend to dislike the Protestant label. They emphasize the Real Presence, call the Eucharist the Mass, and may pray for the dead and ask the saints for their prayers. Evangelical Anglicans, by contrast, prize the Thirty-Nine Articles, expository preaching, and conversion, and are happy to be called Protestant. A broad or liberal middle values the tradition’s openness and liturgy without strong commitments to either wing. All three groups use the Book of Common Prayer, so the same words can carry different weight in different parishes.",
      },
      { type: "h2", text: "Is the Episcopal Church Protestant?" },
      {
        type: "p",
        text: "The Episcopal Church is the Anglican Communion’s province in the United States and several other countries. After the American Revolution, Anglicans in the new nation organized their own church in 1789. Its official name was the Protestant Episcopal Church in the United States of America, a title chosen to distinguish it from Roman Catholicism on one side and from non-episcopal Protestant churches on the other. The shorter name, the Episcopal Church, became standard in the twentieth century.",
      },
      {
        type: "p",
        text: "Sociologists and survey researchers group the Episcopal Church with mainline Protestant denominations alongside the United Methodist Church, the ELCA, and the Presbyterian Church (U.S.A.). It ordains women as priests and bishops and has taken progressive positions on sexuality, which led some conservative parishes and dioceses to form the Anglican Church in North America (ACNA) in 2009. ACNA is also Protestant by confession, and many of its members are evangelical, though it too has Anglo-Catholic congregations. Our overview of the [Anglican and Episcopal tradition](/protestantism/anglican-episcopal-tradition-explained) covers these bodies in more detail.",
      },
      { type: "h2", text: "Do Anglicans believe in the Real Presence?" },
      {
        type: "p",
        text: "Anglicans affirm that Christ is truly present to believers in Holy Communion, but the Church of England deliberately avoided defining exactly how. Article XXVIII says the body of Christ is given, taken, and eaten in the Supper only after a heavenly and spiritual manner, and that the means by which it is received is faith. That language is close to John Calvin’s view of a real but spiritual presence, and it rejects transubstantiation by name.",
      },
      {
        type: "p",
        text: "In practice, Anglicans hold a spectrum of views. Evangelical Anglicans tend toward the Reformed position of the Articles. Anglo-Catholics speak of an objective presence in the consecrated bread and wine, sometimes reserving the sacrament for adoration. Many in the middle are content with a phrase often attributed to Elizabeth I: Christ was the Word that spake it, and what his word doth make it, that I believe and take it. That openness, rooted in a Protestant confession but generous in practice, is typical of Anglicanism as a whole.",
      },
      { type: "h2", text: "Does the Catholic Church see Anglicans as Protestant?" },
      {
        type: "p",
        text: "In the eyes of the Catholic Church, Anglicans are separated Western Christians, much like other Protestants. In 1896 Pope Leo XIII ruled in Apostolicae Curae that Anglican ordinations are invalid, meaning Rome does not recognize Anglican priests or bishops as validly ordained. Since the Second Vatican Council, the two churches have held formal dialogues and grown in friendship, but the ruling on orders stands. Since 2009, Rome has also offered personal ordinariates that allow groups of former Anglicans to become Catholic while keeping parts of their liturgical heritage.",
      },
      {
        type: "p",
        text: "From the other direction, many Anglican statements still set out clear disagreements with Rome on papal authority, purgatory, and Marian dogmas defined after the Reformation. For a side-by-side look, see [Anglican vs Catholic](/protestantism/anglican-vs-catholic).",
      },
      { type: "h2", text: "So which is it: Protestant or catholic?" },
      {
        type: "p",
        text: "The fairest answer is that Anglicanism is a Protestant church that has never stopped claiming to be catholic in the older sense of the word: part of the one universal church confessed in the creeds. It shares the Reformation’s convictions about Scripture and justification, rejects papal supremacy, and was established by law as Protestant in England. It also keeps bishops, liturgy, and a sacramental piety that set it apart from most other Protestant families. When an Anglican says “we are both catholic and reformed,” that is not a dodge. It is the church describing itself the way it has for centuries. To see how this fits in the larger story, start with [what is Protestantism](/protestantism/what-is-protestantism).",
      },
    ],
  },
  {
    pillar: "protestantism",
    slug: "are-baptists-protestant",
    title: "Are Baptists Protestant? Is Baptist the Same as Protestant?",
    description:
      "Yes, Baptists are Protestant, but Baptist and Protestant are not the same thing. Where Baptists came from, and why some Baptists still reject the label.",
    keywords:
      "are baptists protestant, is baptist protestant, is baptist the same as protestant, baptist successionism, trail of blood baptist history, landmark baptists, do baptists consider themselves protestant",
    published: "2026-11-29",
    updated: "2026-11-29",
    updateNote: "New article: whether Baptists are Protestant and the successionist debate.",
    readMinutes: 6,
    sources: [
      { label: "Britannica — Baptist", url: "https://www.britannica.com/topic/Baptist" },
      { label: "Southern Baptist Convention — The Baptist Faith and Message 2000", url: "https://bfm.sbc.net/bfm2000/" },
      { label: "Southern Baptist Convention — What We Do", url: "https://www.sbc.net/about/what-we-do/" },
      {
        label: "Pew Research Center — America’s Changing Religious Landscape (2015)",
        url: "https://www.pewresearch.org/religion/2015/05/12/americas-changing-religious-landscape/",
      },
    ],
    faq: [
      {
        q: "Do Baptists consider themselves Protestant?",
        a: "Most do. Major Baptist bodies, Baptist historians, and survey researchers all classify Baptists as Protestants, and most Baptists in the pews would agree. A minority, especially in Landmark and some independent Baptist circles, say Baptists predate the Reformation and so were never protesters against Rome, but that view is not held by most Baptist scholars.",
      },
      {
        q: "When did the Baptist church start?",
        a: "Historians date the first Baptist congregation to 1609, when English Separatist John Smyth baptized himself and others in Amsterdam. Thomas Helwys brought part of that group back to England in 1612 and founded the first Baptist church on English soil. A separate Calvinistic stream, the Particular Baptists, emerged in London in the 1630s.",
      },
      {
        q: "What is the Trail of Blood?",
        a: "The Trail of Blood is a 1931 booklet by Baptist pastor J. M. Carroll. It argues that true churches holding Baptist principles have existed in an unbroken line since Jesus, under names such as Montanists, Donatists, Paulicians, Albigenses, Waldenses, and Anabaptists. Historians point out that many of these groups held beliefs Baptists would reject, so the chain does not hold up.",
      },
      {
        q: "Are Baptists the same as Anabaptists?",
        a: "No, although they share some convictions. Both practice believer’s baptism and stress a gathered church of committed disciples. Anabaptists, such as Mennonites, arose in Switzerland in 1525 and usually hold to pacifism and refuse oaths. Baptists arose among English Puritan Separatists about 1609. Some early Baptists had contact with Dutch Mennonites, but historians see the two as distinct movements.",
      },
      {
        q: "What makes Baptists different from other Protestants?",
        a: "Baptists baptize only those who profess faith, usually by full immersion, rather than infants. They also stress the autonomy of the local congregation, a regenerate church membership, the priesthood of every believer, and religious liberty with separation of church and state. Most other core beliefs, such as salvation by grace through faith and the authority of Scripture, are shared with other Protestants.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Yes, Baptists are Protestant. They emerged from English Puritan Separatism in the early 1600s, hold the core Reformation beliefs in Scripture’s authority and salvation by grace through faith, and are counted as Protestant by historians and researchers. A minority of Baptists argue they predate the Reformation through an unbroken line of churches, but most Baptist historians reject that claim.",
      },
      {
        type: "ul",
        items: [
          "Origin: John Smyth’s congregation in Amsterdam (1609) and Thomas Helwys’s church near London (1612).",
          "Roots: the English Reformation and Puritan Separatism, the most Protestant wing of the Church of England.",
          "Shared Protestant beliefs: Scripture alone, grace alone, faith alone, Christ alone, the priesthood of all believers.",
          "Distinctives: believer’s baptism by immersion, local church autonomy, regenerate membership, religious liberty.",
          "Debate: Landmark or successionist Baptists teach that Baptist churches go back to the apostles and are therefore not Protestant.",
        ],
      },
      { type: "h2", text: "Where did Baptists come from?" },
      {
        type: "p",
        text: "Baptists grew out of the English Reformation, specifically from its most restless edge. By the late 1500s many English Puritans believed the Church of England had not reformed far enough. Some, called Separatists, left the state church to form congregations of committed believers bound together by covenant. Persecution drove a group led by John Smyth, a former Anglican clergyman, to Amsterdam. There, in 1609, Smyth concluded that baptism should follow personal faith, so he baptized himself and then the rest of the congregation.",
      },
      {
        type: "p",
        text: "Smyth later moved toward the Mennonites, but Thomas Helwys led a remnant back to England in 1612 and planted a church at Spitalfields, outside London. Helwys wrote one of the first English pleas for full religious liberty and died in prison. These early “General Baptists” held that Christ died for all people. In the 1630s a second stream, the “Particular Baptists,” formed in London with a Calvinist view of salvation; they later produced the Second London Confession (published 1677, adopted 1689), which closely follows the Presbyterian Westminster Confession. Baptist roots, in other words, run straight through Reformation Protestantism. For more on the tradition, see the [Baptist church tradition explained](/protestantism/baptist-church-tradition-explained).",
      },
      { type: "h2", text: "What Protestant beliefs do Baptists hold?" },
      {
        type: "p",
        text: "On the questions that first divided Protestants from Rome, Baptists stand squarely with the Reformers. The Southern Baptist Convention’s Baptist Faith and Message 2000, a widely used statement, calls Scripture a perfect treasure of divine instruction with God as its author, and describes salvation as a free gift received by repentance and faith in Jesus Christ. Baptists reject purgatory, papal authority, the sacrifice of the Mass, and the invocation of saints.",
      },
      {
        type: "ul",
        items: [
          "Authority: the Bible is the final authority for faith and practice; Baptists are often wary even of binding creeds.",
          "Salvation: by grace through faith in Christ, not by baptism, church membership, or good works.",
          "Ordinances: baptism and the Lord’s Supper are acts of obedience and witness, usually not called sacraments.",
          "Priesthood of believers: every Christian has direct access to God through Christ and a share in ministry.",
          "Church and state: no government should compel or punish religious belief.",
        ],
      },
      {
        type: "p",
        text: "That last point is where Baptists added something to the Protestant story. The magisterial Reformers expected the state to support one true church. Baptists such as Helwys, and later Roger Williams in Rhode Island, argued that faith must be free to be genuine. Their advocacy influenced the religious liberty protections in the United States.",
      },
      { type: "h2", text: "Why do some Baptists say they are not Protestant?" },
      {
        type: "p",
        text: "A notable minority of Baptists say they are not Protestants at all, because Baptists never belonged to the Roman Catholic Church and so never protested their way out of it. This view, called Baptist successionism, holds that true churches with Baptist convictions have existed in an unbroken chain since Jesus and John the Baptist. It gained traction in the American South in the 1850s through the Landmark movement led by J. R. Graves, and it was popularized by J. M. Carroll’s 1931 booklet The Trail of Blood, which traced Baptist principles through groups such as the Montanists, Donatists, Paulicians, Waldenses, and Anabaptists.",
      },
      {
        type: "p",
        text: "Successionism remains common in some Landmark Baptist associations and independent fundamental Baptist churches. It carries a concern worth respecting: a desire to show that the gospel never disappeared from the earth and that Baptist practice is biblical, not a seventeenth-century invention.",
      },
      { type: "h2", text: "What do historians say about the successionist claim?" },
      {
        type: "p",
        text: "Most Baptist historians, including scholars at Baptist seminaries, conclude that the documentary evidence does not support an unbroken Baptist succession. Several of the groups on Carroll’s chart held beliefs Baptists would reject. Some Paulicians held dualist views of matter, and many Waldenses and Donatists practiced infant baptism. The groups also were not connected in a demonstrable chain of churches. The earliest congregations that can be identified as Baptist, with written records, appear in 1609 and 1612.",
      },
      {
        type: "p",
        text: "Many Baptists hold a middle position sometimes called spiritual kinship. They see themselves as recovering a New Testament pattern of church life that dissenting groups across the centuries also sought, without claiming an institutional chain. That approach lets Baptists honor earlier dissenters while accepting that the Baptist movement itself was born within Reformation Protestantism.",
      },
      { type: "h2", text: "How is Baptist worship different from other Protestant churches?" },
      {
        type: "p",
        text: "Baptist worship usually centers on the sermon. Services commonly include congregational singing, Scripture reading, prayer, an offering, and often an invitation at the end for people to respond to the gospel publicly. Most Baptist churches do not follow a fixed liturgy or church calendar, although some observe Advent and Lent. The Lord’s Supper is often celebrated monthly or quarterly rather than weekly, and it is understood as a memorial and proclamation of Christ’s death rather than a means by which grace is conferred.",
      },
      {
        type: "p",
        text: "Baptism is the most visible difference. Baptist churches have a baptistery, a pool where new believers are fully immersed after professing faith. Infants are dedicated with prayer, not baptized. These practices set Baptists apart from Lutherans, Anglicans, Presbyterians, and Methodists, who baptize infants, but they do not set Baptists apart from Protestantism. The debate over baptism has always been an argument between Protestants about what Scripture teaches. For background on the ordinance itself, see [what is baptism](/protestantism/what-is-baptism).",
      },
      { type: "h2", text: "Are Baptists related to Anabaptists?" },
      {
        type: "p",
        text: "Baptists and Anabaptists are cousins, not parent and child. The Anabaptists, or “rebaptizers,” began in Zurich in 1525 when followers of Zwingli concluded that infant baptism had no basis in Scripture. Their descendants include the Mennonites, Amish, and Hutterites. Like Baptists, they practice believer’s baptism and emphasize a gathered church. Unlike most Baptists, they generally teach nonresistance and refuse to swear oaths or serve in the military.",
      },
      {
        type: "p",
        text: "Smyth’s congregation in Amsterdam did have contact with Dutch Mennonites, and some historians think that contact shaped early General Baptists. But the main line of Baptist development runs through English Puritanism. Our guide to the [Anabaptist and Mennonite tradition](/protestantism/anabaptist-mennonite-tradition-explained) covers that family, and our comparison of [infant baptism vs believer’s baptism](/protestantism/infant-baptism-vs-believers-baptism) explains the shared conviction behind both movements.",
      },
      { type: "h2", text: "Are all Baptists the same?" },
      {
        type: "p",
        text: "Not at all. Because each congregation is self-governing, Baptists vary widely. Pew Research Center’s 2014 Religious Landscape Study, published in 2015, found that Baptist denominations remain the largest group within American evangelical Protestantism, though their share of evangelicals fell from 41% in 2007 to 36% in 2014. The same study found that more than six in ten members of historically Black Protestant churches identify with Baptist denominations.",
      },
      {
        type: "ul",
        items: [
          "Southern Baptist Convention: the largest Baptist body in the U.S., a cooperative network of autonomous churches with a strong missions focus.",
          "American Baptist Churches USA: counted among mainline Protestant churches, generally more moderate.",
          "National Baptist Convention and other historically Black Baptist bodies: central to Black church life and the civil rights movement.",
          "Independent and fundamental Baptists: unaffiliated congregations, often King James Only, where successionism is more common.",
          "Reformed Baptists: Calvinist congregations that often hold the 1689 Second London Confession.",
        ],
      },
      {
        type: "p",
        text: "For a comparison with neighbors, see [Baptist vs Presbyterian](/protestantism/baptist-vs-presbyterian) and [Methodist vs Baptist](/protestantism/methodist-vs-baptist).",
      },
      { type: "h2", text: "So, are Baptists Protestant?" },
      {
        type: "p",
        text: "By origin, belief, and nearly every scholarly measure, yes. Baptists arose from the English Reformation, confess the Reformation’s gospel, and stand alongside Lutherans, Presbyterians, and Methodists in the wider Protestant family. If a Baptist friend says they are not Protestant, they are likely expressing successionist convictions or simply emphasizing that Baptists see themselves as New Testament Christians first. Both instincts are understandable. But as a matter of history, Baptists belong to the Protestant story, and many of its most influential preachers, from [Charles Spurgeon](/protestantism/charles-spurgeon-biography) to [Billy Graham](/protestantism/billy-graham-biography), were Baptists.",
      },
      {
        type: "p",
        text: "If your real question is how Baptist churches differ from Lutheran, Presbyterian, Methodist, or Anglican churches in practice, see [Baptist vs Protestant: what is the difference](/protestantism/baptist-vs-protestant).",
      },
    ],
  },
  {
    pillar: "protestantism",
    slug: "is-nondenominational-protestant",
    title: "Are Nondenominational Churches Protestant?",
    description:
      "Most nondenominational churches are Protestant in belief and roots, even without the label. Learn how to tell, and which churches are not Protestant.",
    keywords:
      "are nondenominational churches protestant, is nondenominational protestant, nondenominational christian meaning, what do nondenominational churches believe, nondenominational vs protestant",
    published: "2026-11-29",
    updated: "2026-11-29",
    updateNote: "New article: whether nondenominational churches count as Protestant.",
    readMinutes: 6,
    sources: [
      {
        label: "Pew Research Center — America’s Changing Religious Landscape (2015)",
        url: "https://www.pewresearch.org/religion/2015/05/12/americas-changing-religious-landscape/",
      },
      { label: "Pew Research Center — Religious Landscape Study", url: "https://www.pewresearch.org/religion/religious-landscape-study/" },
      { label: "Britannica — Protestantism", url: "https://www.britannica.com/topic/Protestantism" },
      {
        label: "Philip Schaff, Creeds of Christendom, Vol. III (CCEL)",
        url: "https://www.ccel.org/ccel/schaff/creeds3.iv.xvii.html",
      },
    ],
    faq: [
      {
        q: "What does nondenominational mean in Christianity?",
        a: "A nondenominational church is a congregation that is not formally part of a denomination such as the Southern Baptist Convention or the United Methodist Church. It governs itself, owns its property, and writes its own statement of faith. Many still belong to looser networks or associations that share resources, training, and church planting without the authority of a denomination.",
      },
      {
        q: "Is a nondenominational church Catholic?",
        a: "No. Nondenominational churches are not part of the Catholic Church, do not recognize the pope’s authority, and generally reject distinctively Catholic teachings such as purgatory and transubstantiation. Their beliefs and worship come almost entirely from the Protestant evangelical tradition, which is why researchers count them as Protestant.",
      },
      {
        q: "Why do nondenominational churches avoid the word Protestant?",
        a: "Many want to be known simply as Christians and followers of Jesus, not as members of a historical faction. Some worry the word sounds negative or old-fashioned, and some want to welcome people put off by denominational baggage. The avoidance is usually about branding and emphasis, not a rejection of Protestant theology.",
      },
      {
        q: "Are nondenominational churches growing?",
        a: "In the United States, yes. Pew Research Center’s Religious Landscape Study found that the share of evangelical Protestants who identify with nondenominational churches rose from 13% in 2007 to 19% in 2014, even as the share identifying with Baptist denominations declined. Many of the country’s largest churches are nondenominational.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Yes, nearly all nondenominational churches are Protestant, even if they never use the word. They teach the Bible as final authority, salvation by grace through faith, and believer’s or adult baptism, all drawn from Protestant evangelicalism. Researchers count them as Protestant. The exceptions are groups that reject core Christian doctrine such as the Trinity, which no Protestant body would recognize.",
      },
      {
        type: "ul",
        items: [
          "Definition: a self-governing congregation with no formal tie to a denomination.",
          "Beliefs: usually evangelical Protestant, often close to Baptist or Pentecostal theology.",
          "Growth: in Pew’s 2014 study, 19% of U.S. evangelicals identified with nondenominational churches, up from 13% in 2007.",
          "Networks: many belong to fellowships such as Calvary Chapel, Vineyard, or church-planting networks that function a bit like light denominations.",
          "Not Protestant: groups that deny the Trinity or add new scriptures, even if they call themselves nondenominational.",
        ],
      },
      { type: "h2", text: "What does nondenominational actually mean?" },
      {
        type: "p",
        text: "A denomination is an organized body of churches that share a name, a doctrinal standard, and some form of oversight. The Presbyterian Church in America, the Assemblies of God, and the Lutheran Church—Missouri Synod are all denominations. A nondenominational church has none of that outside structure. Its elders or pastors set doctrine, hire staff, and handle discipline locally.",
      },
      {
        type: "p",
        text: "That independence does not mean such churches float free of tradition. Every congregation has to decide how to baptize, how to celebrate the Lord’s Supper, who can preach, and how leaders are chosen. When they make those decisions, nondenominational churches nearly always draw on Protestant answers. Our profile of [independent and nondenominational churches](/protestantism/independent-nondenominational-churches) looks at how they organize and what to ask before joining one.",
      },
      { type: "h2", text: "What makes a church Protestant in the first place?" },
      {
        type: "p",
        text: "Protestantism is not a single denomination but a family of churches that trace their convictions to the sixteenth-century Reformation. Historians generally identify a few defining marks, which our guide to [core Protestant doctrines](/protestantism/core-protestant-doctrines) explains in more depth.",
      },
      {
        type: "ul",
        items: [
          "Scripture as the final authority over church tradition and leaders.",
          "Justification by grace through faith in Christ, not earned by works.",
          "The priesthood of all believers, with direct access to God through Christ.",
          "No recognition of papal authority.",
          "Acceptance of the historic Christian creeds on the Trinity and the person of Christ.",
        ],
      },
      {
        type: "p",
        text: "A church does not need to say the word Protestant or cite Martin Luther to meet these marks. Most nondenominational statements of faith affirm every one of them, often in nearly the same language as Baptist or evangelical confessions.",
      },
      { type: "h2", text: "Where did nondenominational churches come from?" },
      {
        type: "p",
        text: "Desire to move past denominational labels is not new. In the early 1800s, leaders in the Stone-Campbell movement in America urged Christians to drop human names and creeds and to be “Christians only,” which produced the Churches of Christ and related bodies (see [Restorationist churches and the Churches of Christ](/protestantism/restorationist-churches-of-christ)). Around the same time in Britain and Ireland, the Plymouth Brethren gathered believers without clergy or denominational ties.",
      },
      {
        type: "p",
        text: "The modern wave grew in the second half of the twentieth century. Independent Bible churches, the Jesus Movement and Calvary Chapel in the 1960s and 1970s, the Vineyard movement, and the seeker-sensitive megachurch model all contributed. Many of these churches were shaped by Pentecostal and charismatic renewal (see the [charismatic movement](/protestantism/charismatic-movement-protestant)), while others are close to Baptist theology without the Baptist name. Ironically, a movement that wanted to transcend denominational divisions has itself become one of the largest segments of American Protestantism.",
      },
      { type: "h2", text: "Why do nondenominational churches avoid the Protestant label?" },
      {
        type: "p",
        text: "If you ask a nondenominational pastor whether the church is Protestant, you may hear, “We’re just Christians.” There are several reasons for that answer.",
      },
      {
        type: "ul",
        items: [
          "Identity: they want to be known for Jesus, not for a sixteenth-century dispute.",
          "Outreach: denominational names can feel unfamiliar or off-putting to newcomers.",
          "Unity: avoiding labels signals a desire to welcome believers from many backgrounds.",
          "Freedom: without a denomination, a church can adapt worship style and ministry quickly.",
          "Suspicion of institutions: many members have had poor experiences with church bureaucracy or politics.",
        ],
      },
      {
        type: "p",
        text: "These are understandable instincts. But avoiding a label does not change the family resemblance. A church that preaches salvation by faith, reads the Bible as its final authority, and has no tie to Rome or the Orthodox churches is Protestant by any historical definition. That also explains how “nondenominational” sits alongside the word evangelical; see [evangelical vs Protestant](/protestantism/evangelical-vs-protestant) for how the two terms overlap.",
      },
      { type: "h2", text: "Nondenominational vs denominational churches at a glance" },
      {
        type: "ul",
        items: [
          "Authority — Nondenominational: Scripture, interpreted by local elders or pastors; Denominational: Scripture, plus a shared confession or book of discipline.",
          "Governance — Nondenominational: self-governing, often elder-led or pastor-led; Denominational: bishops, presbyteries, conferences, or conventions provide oversight.",
          "Doctrine — Nondenominational: a church-written statement of faith, usually evangelical; Denominational: a historic confession such as Augsburg, Westminster, or the Baptist Faith and Message.",
          "Baptism — Nondenominational: almost always believer’s baptism by immersion; Denominational: infant or believer’s baptism, depending on the family.",
          "Communion — Nondenominational: usually a memorial meal, often monthly; Denominational: ranges from weekly sacramental Eucharist to a memorial meal.",
          "Worship — Nondenominational: contemporary music and informal style; Denominational: anything from formal liturgy to contemporary services.",
          "Pastors — Nondenominational: trained and ordained locally or through a network; Denominational: credentialed through a denominational process.",
          "Accountability — Nondenominational: depends on local elders and any network ties; Denominational: built into the wider body’s structure and discipline.",
        ],
      },
      { type: "h2", text: "Do nondenominational churches baptize babies or take Communion?" },
      {
        type: "p",
        text: "Most nondenominational churches baptize only people old enough to profess faith, usually by immersion, and dedicate infants with prayer instead. This reflects the strong Baptist and Pentecostal influence on the movement. A few independent churches with Reformed or Anglican roots baptize infants, but they are the exception. If baptism is important to you, ask, because the answer often tells you a great deal about a church’s theological roots.",
      },
      {
        type: "p",
        text: "Nondenominational churches also celebrate the Lord’s Supper, though practices vary. Many observe it monthly or quarterly, often with individual cups and wafers passed through the congregation or picked up at stations. Most teach a memorial view in which the meal remembers Christ’s death and renews faith, the view associated with Zwingli. Both baptism and Communion are a reminder that these churches, whatever they call themselves, inherited their sacramental questions and answers from the Reformation.",
      },
      { type: "h2", text: "Are any nondenominational churches not Protestant?" },
      {
        type: "p",
        text: "Yes. The word nondenominational describes structure, not belief, so a few independent groups use it while teaching doctrines no Protestant church would accept. Groups that reject the Trinity, deny that Jesus is fully God, or treat a modern prophet’s writings as equal to Scripture are not Protestant, even if they are independent and call themselves Christian. Historic Protestantism inherited and affirms the Nicene Creed, so a denial of the Trinity places a group outside that family.",
      },
      {
        type: "p",
        text: "There are also gray areas. Some independent churches lean heavily toward prosperity teaching or claim new apostolic authority that functions like an extra-biblical rule. Most of these still see themselves as Protestant, but other Protestants debate whether their teaching honors Scripture alone. A good test is to read the church’s statement of faith and ask how it handles the Trinity, the person of Christ, the authority of Scripture, and the way of salvation.",
      },
      { type: "h2", text: "How can you tell where a nondenominational church stands?" },
      {
        type: "p",
        text: "Because there is no denominational handbook, a little homework helps. Read the church’s “What We Believe” page and look for these signals.",
      },
      {
        type: "ul",
        items: [
          "Baptism: believer’s baptism by immersion suggests Baptist roots; infant baptism is rare in nondenominational churches.",
          "Spiritual gifts: an emphasis on speaking in tongues and healing suggests Pentecostal or charismatic roots.",
          "Salvation: language about God’s sovereign choice suggests Reformed influence; language about free choice suggests Wesleyan or Arminian influence.",
          "Leadership: elder-led, pastor-led, or board-led, and whether women can serve as pastors.",
          "Networks: membership in a fellowship or church-planting network often reveals a lot about doctrine and accountability.",
        ],
      },
      {
        type: "p",
        text: "For the bigger picture of where these churches fit among Lutherans, Presbyterians, Methodists, and others, see our guide to the [main Protestant denominations](/protestantism/main-protestant-denominations-explained). The short version is simple: a nondenominational church is usually a Protestant church that has chosen not to wear a family name.",
      },
    ],
  },
  {
    pillar: "protestantism",
    slug: "why-is-it-called-protestant",
    title: "Why Are Protestants Called Protestants? Origin of the Name",
    description:
      "Protestants are named after the Protestation of 1529, when Lutheran princes protested at the Diet of Speyer. What they protested and what the word means.",
    keywords:
      "why is it called protestant, protestation at speyer 1529, meaning of the word protestant, where does the word protestant come from, diet of speyer protest",
    published: "2026-11-29",
    updated: "2026-11-29",
    updateNote: "New article: origin and meaning of the name Protestant.",
    readMinutes: 6,
    sources: [
      {
        label: "Philip Schaff, History of the Christian Church, Vol. VII — The Diet of Speyer, 1529 (CCEL)",
        url: "https://ccel.org/ccel/schaff/hcc7/hcc7.ii.viii.iv.html",
      },
      { label: "Britannica — Diets of Speyer", url: "https://www.britannica.com/topic/Diets-of-Speyer" },
      { label: "Britannica — Protestantism", url: "https://www.britannica.com/topic/Protestantism" },
      { label: "Book of Concord — The Augsburg Confession (1530)", url: "https://bookofconcord.org/augsburg-confession/" },
    ],
    faq: [
      {
        q: "What does the word Protestant mean?",
        a: "Protestant comes from the Latin protestari, meaning to declare publicly or bear witness, built from pro (forth, before) and testari (to testify). In 1529 it named those who formally declared their dissent at the Diet of Speyer. So its root sense is closer to “one who testifies openly” than to “one who complains,” though both shades are present.",
      },
      {
        q: "Who were the first Protestants?",
        a: "The first people called Protestants were six Lutheran princes, including Elector John of Saxony and Landgrave Philip of Hesse, together with fourteen imperial cities such as Strasbourg, Nuremberg, Ulm, and Constance. They signed the Protestation at the Diet of Speyer in April 1529, refusing to accept a majority decision against the reform movement.",
      },
      {
        q: "Was Protestant originally an insult?",
        a: "It began as a description from the legal language of the day, applied by others to the protesting estates. Supporters of the reform preferred to call themselves evangelical, meaning people of the gospel. Over time the label lost its narrow political meaning and was adopted, often proudly, in England, Scotland, and elsewhere as a name for all churches of the Reformation.",
      },
      {
        q: "Did Martin Luther call himself a Protestant?",
        a: "Luther did not attend the Diet of Speyer, and he did not use Protestant as his primary name for the movement. He preferred evangelical and objected to followers calling themselves Lutherans. The term Protestant spread more widely after his death in 1546, especially in England, where it became a standard name by the reign of Elizabeth I.",
      },
      {
        q: "Is Protestant the same as Reformed?",
        a: "Not exactly. Protestant is the broad umbrella for all churches that came out of the Reformation and their descendants, including Lutherans, Anglicans, Baptists, Methodists, and Pentecostals. Reformed is a narrower label for one family within Protestantism, the churches shaped by Zwingli, Calvin, and their heirs, such as Presbyterians and the Dutch Reformed.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Protestants are called Protestants because of a formal legal protest. In April 1529, at the imperial Diet of Speyer in Germany, Lutheran princes and free cities refused to accept a majority decision restricting the Reformation and issued a written Protestation. Their opponents labeled them Protestants. The Latin root, protestari, means to declare publicly or bear witness.",
      },
      {
        type: "ul",
        items: [
          "When: the second Diet of Speyer, spring 1529; the formal appeal was lodged on April 25, 1529.",
          "Who: six princes and fourteen imperial cities of the Holy Roman Empire.",
          "What they protested: a decision revoking the 1526 arrangement that let each territory handle religion according to conscience.",
          "Word origin: Latin protestari, to testify or declare openly.",
          "Preferred self-name: early reformers usually called themselves evangelical, people of the gospel.",
        ],
      },
      { type: "h2", text: "What happened at the Diet of Speyer?" },
      {
        type: "p",
        text: "The Holy Roman Empire held periodic assemblies called diets, where the emperor and the empire’s princes, bishops, and free cities met to settle common business. By the 1520s religion had become the most explosive item on the agenda. Martin Luther had been condemned at the Diet of Worms in 1521, but many rulers ignored the edict against him. At the first Diet of Speyer in 1526, the estates agreed that until a church council met, each would act in matters of religion as it hoped to answer before God and the emperor. In practice, that gave Lutheran territories room to reorganize their churches.",
      },
      {
        type: "p",
        text: "Three years later the political climate had changed. Emperor Charles V, though absent, pressed through his representatives for a firmer line. At the second Diet of Speyer in 1529 the Catholic majority voted to revoke the 1526 arrangement, stop further reforms, and protect the Mass in Lutheran lands. It also confirmed severe penalties, including death, against the Anabaptists. For the Lutheran estates, the decision threatened everything they had built. You can follow the wider sequence of events in our [Martin Luther Reformation timeline](/protestantism/martin-luther-reformation-timeline).",
      },
      { type: "h2", text: "What did the Protestation of 1529 say?" },
      {
        type: "p",
        text: "On April 19 the minority presented a formal objection, and on April 25 they lodged a legal appeal before notaries. As the historian Philip Schaff summarized it, they protested against every measure of the diet contrary to the Word of God, to their conscience, and to the decision of 1526, and appealed to the emperor, to a general or German council, and to impartial Christian judges.",
      },
      {
        type: "p",
        text: "The heart of their argument was that in matters touching God’s honor and the salvation of souls, a majority vote cannot bind the conscience. Each person must stand before God and give an account. They were not rejecting the empire, and they were not founding a new religion. They were insisting that the Word of God has a claim on conscience higher than political majorities. That idea, more than any single doctrine, is why the name fits the movement so well.",
      },
      {
        type: "ul",
        items: [
          "Elector John of Saxony.",
          "Landgrave Philip of Hesse.",
          "Margrave George of Brandenburg-Ansbach.",
          "Dukes Ernest and Francis of Brunswick-Lüneburg.",
          "Prince Wolfgang of Anhalt.",
          "Fourteen imperial cities, including Strasbourg, Nuremberg, Ulm, Constance, Reutlingen, and others.",
        ],
      },
      { type: "h2", text: "What does the word Protestant literally mean?" },
      {
        type: "p",
        text: "English speakers hear “protest” and think of marches or complaints. The Latin word behind it, protestari, had a more formal sense. It combines pro, meaning forth or before, with testari, to bear witness or testify. A protestation in sixteenth-century law was a solemn public declaration, often of dissent, made so that it would be on the record. The noun protestantes simply meant those who make such a declaration.",
      },
      {
        type: "p",
        text: "So the name carries two layers. Negatively, Protestants dissented from decisions and teachings they believed contradicted Scripture. Positively, they testified to something: that sinners are saved by grace through faith in Christ, as Scripture teaches. Many Protestant writers have stressed that second meaning. To be a Protestant, in their telling, is first to be a witness for the gospel and only second to be against anything. Our overview of [what Protestantism is](/protestantism/what-is-protestantism) explains the beliefs behind the name.",
      },
      { type: "h2", text: "Did the first Protestants agree with each other?" },
      {
        type: "p",
        text: "Not entirely, and that tension appeared almost immediately. The protesting estates included Lutheran princes and cities such as Strasbourg and Constance that leaned toward Zwingli’s views on the Lord’s Supper. Philip of Hesse hoped to unite them into a political alliance, so in October 1529 he brought Luther and Zwingli together at the Marburg Colloquy. They agreed on fourteen of fifteen articles but could not settle whether Christ’s body is truly present in the bread. At Augsburg in 1530, the Lutherans presented the Augsburg Confession, while four southern cities submitted a separate statement, the Tetrapolitan Confession.",
      },
      {
        type: "p",
        text: "There is also a sobering irony. The same diet at which the Protestants appealed to conscience reaffirmed the death penalty against Anabaptists, with the support of Lutheran as well as Catholic estates. The principle that conscience must not be forced by a majority took a long time to be applied consistently, and later Protestant groups, especially Baptists and Quakers, pressed it much further than the original protesters did.",
      },
      { type: "h2", text: "Why didn’t early Protestants call themselves Protestants?" },
      {
        type: "p",
        text: "The protesting estates and their theologians usually called their movement evangelical, from the Greek euangelion, the gospel. Luther himself disliked his followers calling themselves after him and wanted the focus to be on Christ and the gospel. In Germany today, the usual word for Lutheran and united churches is still evangelisch, not protestantisch. The Augsburg Confession of 1530, presented a year after Speyer by many of the same rulers, nowhere describes the signers as Protestants. It presents them as catholic Christians teaching what Scripture and the early church taught.",
      },
      {
        type: "p",
        text: "Protestant began as a political and legal label for a party within the empire. It took decades to become the general name for a whole branch of Christianity. Who started that larger movement is covered in [who founded Protestantism](/protestantism/who-founded-protestantism).",
      },
      { type: "h2", text: "How did Protestant become the name for a whole movement?" },
      {
        type: "p",
        text: "The word spread first through diplomacy. Rulers and ambassadors across Europe used it for the Lutheran princes and later for anyone who had broken with Rome. In England it caught on quickly. Under Edward VI and especially Elizabeth I, Protestant became the ordinary English word for the reformed faith, while Catholic writers used it to group all the dissenting churches together. By the 1600s English, Scottish, and Dutch believers used it of themselves without embarrassment.",
      },
      {
        type: "p",
        text: "The word also hardened into law. England’s Bill of Rights of 1689 and Act of Settlement of 1701 required the monarch to be Protestant, and the coronation oath still includes a promise to maintain the Protestant Reformed religion established by law. In the American colonies, Protestant became the shared identity of Puritans, Anglicans, Presbyterians, Baptists, and Quakers despite their many disputes with one another.",
      },
      { type: "h2", text: "Is Protestant a negative word?" },
      {
        type: "p",
        text: "It can sound that way, and critics have sometimes used it to suggest that Protestantism is defined only by what it rejects. Protestants themselves have rarely understood it like that. The protest at Speyer was a refusal to give up something they treasured: the freedom to preach and live by the gospel as they found it in Scripture. In that sense the word is as much a confession as a complaint. Many Protestant churches today, from Lutheran to Pentecostal, prefer to describe themselves by what they affirm, such as evangelical, Reformed, or simply Christian, while still accepting Protestant as an accurate historical name for the family they belong to.",
      },
      { type: "h2", text: "Who counts as Protestant today?" },
      {
        type: "p",
        text: "Today Protestant is the umbrella term for Christians in churches that descend from the Reformation or share its key convictions, even if they arose much later. That includes Lutherans, Reformed and Presbyterian churches, Anglicans, Baptists, Methodists, Pentecostals, and most nondenominational churches. Some of those groups are uneasy with the word. Many Lutherans prefer evangelical, some Anglicans prefer catholic and reformed, and some Baptists argue they never protested against Rome because they never belonged to it. See [are Lutherans Protestant](/protestantism/are-lutherans-protestant), [is the Anglican Church Protestant](/protestantism/is-the-anglican-church-protestant), and [are Baptists Protestant](/protestantism/are-baptists-protestant) for those debates.",
      },
      {
        type: "p",
        text: "What unites them all is the conviction the Speyer protesters put on the record nearly five hundred years ago: that the Word of God, not a majority vote or any merely human authority, must rule the conscience. Whatever name a church prefers, if it stands there, it stands in the line of the first Protestants.",
      },
    ],
  },
  {
    pillar: "protestantism",
    slug: "how-many-protestant-denominations",
    title: "How Many Protestant Denominations Are There?",
    description:
      "You may have heard there are 45,000 Protestant denominations. Here is where that figure comes from, why it misleads, and a more useful way to count.",
    keywords:
      "how many protestant denominations are there, 45000 denominations myth, number of christian denominations, protestant denomination families, why are there so many denominations",
    published: "2026-11-29",
    updated: "2026-11-29",
    updateNote: "New article: how many Protestant denominations exist and how they are counted.",
    readMinutes: 6,
    sources: [
      {
        label: "Center for the Study of Global Christianity — The Annual Statistical Table for World Christianity 2024",
        url: "https://omsc.ptsem.edu/the-annual-statistical-table",
      },
      {
        label: "Pew Research Center — Global Christianity: Christian Movements and Denominations (2011)",
        url: "https://www.pewresearch.org/religion/2011/12/19/global-christianity-movements-and-denominations/",
      },
      {
        label: "Pew Research Center — America’s Changing Religious Landscape (2015)",
        url: "https://www.pewresearch.org/religion/2015/05/12/americas-changing-religious-landscape/",
      },
      { label: "Britannica — Protestantism", url: "https://www.britannica.com/topic/Protestantism" },
    ],
    faq: [
      {
        q: "Are there really 45,000 Protestant denominations?",
        a: "No. Figures around 45,000 come from the Center for the Study of Global Christianity, long based at Gordon-Conwell Theological Seminary, and they count denominations across all of Christianity, not only Protestantism. They also count a church body in each country separately. The researchers’ own estimate in their 2024 annual table was about 47,000 Christian denominations of every kind.",
      },
      {
        q: "Where does the 33,000 denominations figure come from?",
        a: "The older 33,000 figure is usually traced to the 2001 edition of the World Christian Encyclopedia, the reference work produced by the same research team. Like later figures, it counted Christian denominations of all traditions in every country. It has often been quoted, sometimes in debates with Catholics, as if it referred to Protestant divisions alone.",
      },
      {
        q: "How many main Protestant denominations are there?",
        a: "Most historians group Protestants into roughly eight to ten major families: Lutheran, Reformed and Presbyterian, Anglican, Anabaptist, Baptist, Methodist, Pentecostal, and Restorationist, plus independent and nondenominational churches. Nearly every Protestant denomination in the world fits into one of these families or a blend of two of them.",
      },
      {
        q: "Why are there so many Protestant denominations?",
        a: "Protestants believe Scripture is the final authority but have no single central office to settle disputes, so disagreements can lead to new bodies. Language, national borders, mission history, and immigration multiply the number further. Many denominations differ mainly in governance or history rather than core beliefs, and many cooperate closely.",
      },
      {
        q: "What is the largest Protestant denomination?",
        a: "It depends on how you count. As a family, Pentecostal and charismatic Christians form one of the largest and fastest-growing groups worldwide. As single organized bodies, large national churches such as the Church of England, Lutheran churches in Scandinavia and Africa, and the Southern Baptist Convention in the U.S. are often cited, but membership figures vary by source and year.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "There is no single accurate number, because it depends on what counts as a denomination. The widely quoted 45,000 figure comes from the Center for the Study of Global Christianity and covers all Christian traditions, counting each country’s church bodies separately. Most Protestant churches fit into about eight to ten families, such as Lutheran, Reformed, Anglican, Baptist, Methodist, and Pentecostal.",
      },
      {
        type: "ul",
        items: [
          "Popular figure: 45,000 (sometimes 33,000 or 47,000), often wrongly presented as Protestant denominations alone.",
          "Source: the Center for the Study of Global Christianity (CSGC), long based at Gordon-Conwell Theological Seminary.",
          "What it counts: Christian denominations of all kinds, Catholic, Orthodox, Protestant, and Independent, in each country separately.",
          "Latest CSGC estimate: about 47,000 Christian denominations, in its 2024 annual statistical table.",
          "Better approach: count families of churches that share history and belief, roughly eight to ten for Protestants.",
        ],
      },
      { type: "h2", text: "Where does the 45,000 denominations number come from?" },
      {
        type: "p",
        text: "The figure comes from the Center for the Study of Global Christianity, a research center that for decades was based at Gordon-Conwell Theological Seminary in Massachusetts and produces the World Christian Database and the World Christian Encyclopedia. Each year the center publishes a statistical table on world Christianity. Its estimate of the number of Christian denominations has grown over time, and in its 2024 table it put the total at about 47,000. Earlier editions produced the widely quoted figures of roughly 33,000 (from the 2001 World Christian Encyclopedia) and later about 45,000.",
      },
      {
        type: "p",
        text: "This is careful research, and the center is open about its methods. The problem is not the number but the way it is used. It is often repeated, in online debates or in sermons, as if Protestants alone had split into tens of thousands of competing churches. That is not what the researchers say.",
      },
      { type: "h2", text: "Why is the 45,000 figure misleading?" },
      {
        type: "p",
        text: "There are three main reasons the big number paints a distorted picture of Protestantism.",
      },
      {
        type: "ul",
        items: [
          "It covers all of Christianity: the CSGC’s count includes Catholic, Orthodox, Protestant, and Independent bodies, not just Protestants.",
          "It counts by country: a single international communion that exists in many countries is counted as many denominations, one per country.",
          "It includes Independent churches: the CSGC treats Independents as a separate category from Protestants, and many of these are small networks or single large congregations in Africa, Asia, and Latin America.",
        ],
      },
      {
        type: "p",
        text: "Imagine counting the Anglican Communion. Its member churches in England, Nigeria, Kenya, Australia, and the United States are each separate legal bodies, so a country-by-country count records dozens of entries for what most people think of as one tradition. Many Lutheran, Baptist, and Pentecostal families work the same way. When the counting method treats national branches separately, the total climbs fast even if no one has split from anyone.",
      },
      {
        type: "p",
        text: "The figure also says little about how different these bodies are. Two Baptist conventions in neighboring countries may hold identical beliefs and share missionaries, yet they are counted as two denominations. The number measures organizational units, not theological divisions.",
      },
      { type: "h2", text: "How do historians count Protestant families?" },
      {
        type: "p",
        text: "A more useful way to understand Protestantism is to group churches into families that share a common origin, a confession or set of core beliefs, and a style of worship and governance. Pew Research Center’s 2011 report on global Christianity, analyzing CSGC data, took this approach and found that the largest distinct families within its broad Protestant category were Anglican (about 11%), Lutheran (about 10%), Baptist (9%), and Reformed/Presbyterian (7%), with many other churches independent or hard to classify. Most of the world’s Protestant churches fit into one of these groups.",
      },
      {
        type: "ul",
        items: [
          "Lutheran: from Martin Luther’s reform in Germany; liturgical, sacramental, confessional.",
          "Reformed and Presbyterian: from Zwingli, Calvin, and Knox; emphasize God’s sovereignty and elder-led government.",
          "Anglican: from the English Reformation; bishops, the Book of Common Prayer, and a catholic-and-reformed identity.",
          "Anabaptist: from the Swiss Brethren of 1525; believer’s baptism, discipleship, and often pacifism (Mennonites, Amish).",
          "Baptist: from English Separatists of the 1600s; believer’s baptism by immersion and congregational autonomy.",
          "Methodist and Wesleyan: from John and Charles Wesley’s revival in the 1700s; grace, holiness, and warm-hearted faith.",
          "Pentecostal and charismatic: from early-1900s revivals; baptism in the Holy Spirit and spiritual gifts.",
          "Restorationist and other free churches: such as the Churches of Christ, aiming to restore New Testament patterns.",
          "Independent and nondenominational: congregations without a denominational tie, usually evangelical in belief.",
        ],
      },
      {
        type: "p",
        text: "Our guide to the [main Protestant denominations](/protestantism/main-protestant-denominations-explained) explains each family in depth, and our comparison of [Baptist, Methodist, and Lutheran differences](/protestantism/baptist-methodist-lutheran-differences) shows how three of them differ in practice.",
      },
      { type: "h2", text: "How many Protestant denominations are in the United States?" },
      {
        type: "p",
        text: "No authoritative count of all American Protestant bodies exists, because many are small, independent, or loosely organized. Researchers instead group them into broad traditions. Pew Research Center’s Religious Landscape Study sorts American Protestants into evangelical, mainline, and historically Black Protestant traditions, each containing many denominations. Its 2014 data, published in 2015, found that nondenominational churches had grown from 13% of American evangelicals in 2007 to 19% in 2014, while the share of evangelicals in Baptist denominations fell from 41% to 36%.",
      },
      {
        type: "p",
        text: "In other words, a growing share of American Protestants belong to congregations with no denomination at all. If you are wondering whether those churches are really Protestant, see [are nondenominational churches Protestant](/protestantism/is-nondenominational-protestant).",
      },
      { type: "h2", text: "Are Catholics and Orthodox really just one church each?" },
      {
        type: "p",
        text: "The big denomination figure is sometimes contrasted with one unified Catholic Church. The comparison has some truth: the Catholic Church is a single communion under the pope with one catechism. But it is not a single uniform body. It is a communion of the Latin Church and 23 Eastern Catholic churches, each with its own liturgy, law, and leadership, from the Ukrainian Greek Catholic Church to the Syro-Malabar Church of India. A country-by-country count, like the CSGC’s, also counts Catholic national churches separately.",
      },
      {
        type: "p",
        text: "Eastern Orthodoxy is a family of self-governing churches, such as the Ecumenical Patriarchate, the Russian, Greek, Serbian, and Romanian churches, which share faith and sacraments but have no central office like the papacy and sometimes break communion with one another. The Oriental Orthodox churches, including the Coptic, Ethiopian, and Armenian churches, form another separate family. None of this erases real Protestant fragmentation. It does show that counting organizational units is an imperfect way to measure Christian unity. For how Protestants and Orthodox compare, see [Protestant vs Orthodox](/protestantism/protestant-vs-orthodox).",
      },
      { type: "h2", text: "Why do Protestants divide into so many denominations?" },
      {
        type: "p",
        text: "Protestants hold that Scripture is the final authority over every church office, a conviction explained in [what is sola Scriptura](/bible-study/what-is-sola-scriptura). Without a single human office empowered to settle every dispute, serious disagreements over baptism, the Lord’s Supper, church government, or moral questions can lead believers to form separate bodies. Critics see this as a weakness. Many Protestants see it as the price of taking conscience and Scripture seriously, and point out that Catholic and Orthodox Christianity have also known schisms.",
      },
      {
        type: "p",
        text: "Many divisions have nothing to do with doctrine. Language, ethnicity, national borders, slavery and race in America, immigration, and missionary history all created separate bodies with nearly identical beliefs. Over the last century, many of those bodies have merged, entered full communion, or joined cooperative councils. The ELCA, for example, was formed by a merger in 1988 and shares full communion with several other churches.",
      },
      { type: "h2", text: "Does the number of denominations matter?" },
      {
        type: "p",
        text: "The number matters less than what lies beneath it. Across nearly every Protestant family, Christians confess the same Trinity, the same Christ, the same Scriptures, and salvation by grace through faith. They baptize in the same triune name, pray the Lord’s Prayer, and recite the historic creeds. The differences are real and worth understanding, but they rest on a much larger shared foundation. For a summary of that foundation, read our guide to [core Protestant doctrines](/protestantism/core-protestant-doctrines). So the next time you hear that there are 45,000 Protestant denominations, you can gently reply that the figure counts all Christian bodies, country by country, and that most Protestants belong to fewer than a dozen families.",
      },
    ],
  },
  {
    pillar: "protestantism",
    slug: "what-bible-do-protestants-use",
    title: "What Bible Do Protestants Use? Translations Compared",
    description:
      "Protestants use a 66-book Bible but no single official translation. Compare the KJV, NIV, ESV, NKJV, CSB, NLT, and NASB and learn how to choose one.",
    keywords:
      "what bible do protestants use, best protestant bible translation, kjv vs niv vs esv, which bible translation should i read, protestant bible versions",
    published: "2026-11-29",
    updated: "2026-11-29",
    updateNote: "New article: which Bible translations Protestants use and how to choose.",
    readMinutes: 6,
    sources: [
      { label: "Britannica — King James Version", url: "https://www.britannica.com/topic/King-James-Version" },
      { label: "Crossway — ESV Translation Philosophy", url: "https://www.esv.org/translation/" },
      { label: "The NIV Bible — About the NIV", url: "https://www.thenivbible.com/about-the-niv/" },
      { label: "The Lockman Foundation — New American Standard Bible", url: "https://www.lockman.org/new-american-standard-bible-nasb/" },
      { label: "Orthodox Presbyterian Church — Westminster Confession of Faith", url: "https://www.opc.org/wcf.html" },
    ],
    faq: [
      {
        q: "Do Protestants have an official Bible?",
        a: "No. Protestants agree on the 66-book canon, but no single translation is official for all Protestant churches. Individual denominations may recommend or use one in worship, and some congregations prefer a particular version, but believers are generally free to read any faithful translation from the original Hebrew, Aramaic, and Greek.",
      },
      {
        q: "Is the King James Version the Protestant Bible?",
        a: "The King James Version, first published in 1611, was the dominant English Protestant Bible for roughly three centuries and is still widely loved. But it is one translation among many. Most Protestants today read modern versions such as the NIV or ESV, while some, especially in independent Baptist circles, hold that the KJV should be the only English Bible used.",
      },
      {
        q: "What is the most accurate Bible translation?",
        a: "Accuracy depends on what you value. Word-for-word translations such as the NASB, ESV, and NKJV stay closest to the original wording and structure. Thought-for-thought translations such as the NLT aim to convey meaning in natural English. The NIV and CSB try to balance the two. All of these are produced by teams of scholars working from the original languages.",
      },
      {
        q: "Can Protestants read a Catholic Bible?",
        a: "Yes. Catholic Bibles such as the New American Bible contain the same 66 books Protestants use plus the deuterocanonical books. Protestants may read them, though they will not treat the extra books as Scripture. Some translations, like the NRSV and the RSV, are also available in editions with or without those books.",
      },
      {
        q: "What Bible do Lutherans, Methodists, and Baptists use?",
        a: "It varies. Many LCMS congregations use the ESV, and the ELCA, Episcopal, and United Methodist churches often use the NRSV or its updated edition in worship. Southern Baptist churches commonly use the CSB, ESV, NIV, or KJV. In each case the choice is a recommendation or custom, not a rule binding every member.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Protestants use a 66-book Bible, 39 Old Testament books and 27 New Testament books, but there is no single official Protestant translation. In English, the most popular versions include the King James Version, New International Version, English Standard Version, New King James Version, Christian Standard Bible, New Living Translation, and New American Standard Bible.",
      },
      {
        type: "ul",
        items: [
          "Canon: 66 books, without the deuterocanonical books found in Catholic and Orthodox Bibles.",
          "Official translation: none for Protestantism as a whole; churches and believers choose.",
          "Most common English versions: KJV, NIV, ESV, NKJV, CSB, NLT, NASB, and in mainline churches the NRSV.",
          "Translation styles: word-for-word (formal), thought-for-thought (dynamic), or a balance of both.",
          "Other languages: the Luther Bible in German and the Reina-Valera in Spanish play a role similar to the KJV in English.",
        ],
      },
      { type: "h2", text: "Why don’t Protestants have one official Bible?" },
      {
        type: "p",
        text: "Protestants believe authority lies in the inspired text of Scripture in its original languages, Hebrew and Aramaic for the Old Testament and Greek for the New. The Westminster Confession of Faith (1646), for example, teaches that the Hebrew and Greek texts are authentic and that the Bible should be translated into the common language of every nation so people can read it for themselves. Translations are faithful servants of that original text, not replacements for it.",
      },
      {
        type: "p",
        text: "This is different from the Catholic Church’s historic approach. The Council of Trent in 1546 declared the Latin Vulgate the authentic edition for public use, though the Catholic Church today also promotes modern translations from the original languages. Protestants never named a single translation as authoritative in that way. That freedom is why so many English versions exist. For how the canon itself was settled, see [why Protestant Bibles have 66 books](/protestantism/why-protestant-bibles-have-66-books).",
      },
      { type: "h2", text: "What are the most popular Protestant Bible translations?" },
      {
        type: "p",
        text: "Here are the English translations you are most likely to find in Protestant churches today, with a word on each.",
      },
      {
        type: "ul",
        items: [
          "King James Version (KJV, 1611): commissioned by King James I, majestic and memorable, built on [William Tyndale’s](/protestantism/william-tyndale-biography) earlier work; uses older English and an older family of Greek manuscripts.",
          "New King James Version (NKJV, 1982): updates the KJV’s language while keeping its traditional underlying texts and familiar rhythm.",
          "New American Standard Bible (NASB, 1971; updated 1995 and 2020): produced by the Lockman Foundation; very literal, a favorite for close study.",
          "New International Version (NIV, 1978; revised 2011): produced by an independent Committee on Bible Translation; balances accuracy and readability and is among the most widely read modern English Bibles.",
          "English Standard Version (ESV, 2001): published by Crossway; an essentially literal revision of the 1971 RSV, popular in Reformed, Lutheran, and Baptist churches.",
          "Christian Standard Bible (CSB, 2017): successor to the Holman Christian Standard Bible; aims at an optimal balance of accuracy and readability and is widely used among Southern Baptists.",
          "New Living Translation (NLT, 1996): began as a revision of the paraphrased Living Bible but was retranslated by scholars; clear, natural English for devotional reading.",
          "New Revised Standard Version (NRSV, 1989; updated edition 2021): common in mainline churches and academic settings; editions are available with or without the deuterocanonical books.",
        ],
      },
      { type: "h2", text: "What is the difference between word-for-word and thought-for-thought?" },
      {
        type: "p",
        text: "Every translation has to decide how closely to follow the form of the original. Hebrew and Greek have different grammar, idioms, and word order from English, so no translation can be perfectly literal and perfectly natural at once. Translators sit somewhere on a spectrum.",
      },
      {
        type: "ul",
        items: [
          "Formal equivalence (word-for-word): tries to keep original wording, structure, and idioms where possible. Examples: NASB, ESV, NKJV, KJV.",
          "Balanced or optimal equivalence: keeps close to the text but smooths awkward phrases. Examples: CSB, NIV.",
          "Dynamic or functional equivalence (thought-for-thought): renders the meaning of each phrase in natural modern English. Example: NLT.",
          "Paraphrase: freer retellings by individuals, such as The Message; useful alongside a translation but not a substitute for one.",
        ],
      },
      {
        type: "p",
        text: "Neither approach is automatically more faithful. A very literal rendering can preserve important wording but sometimes obscures the meaning for a modern reader. A more dynamic rendering reads beautifully but involves more interpretation by the translators. Many pastors suggest owning one of each kind and comparing them when a passage is hard.",
      },
      { type: "h2", text: "Why do some Protestants use only the King James Version?" },
      {
        type: "p",
        text: "For nearly three hundred years the KJV was simply the English Bible for most Protestants. Its phrases shaped English literature, hymns, and everyday speech. Many Christians still memorize it because its cadence makes it easy to remember. Others prefer it because it follows the Greek text tradition known as the Textus Receptus, the printed Greek New Testament used by the Reformers.",
      },
      {
        type: "p",
        text: "A smaller movement, often called King James Onlyism, holds that the KJV is the only trustworthy English Bible and that modern versions corrupt Scripture. Most Protestant scholars, including many who love the KJV, disagree. They point out that modern translations draw on older manuscripts discovered after 1611 and that the KJV translators themselves, in their preface, encouraged consulting a variety of translations. Reading the KJV is a fine choice. Insisting that it alone is God’s Word in English is a minority view. For more on manuscripts, see [is the Bible reliable](/bible-guides/is-the-bible-reliable).",
      },
      { type: "h2", text: "Which Bible do different denominations use?" },
      {
        type: "p",
        text: "Because there is no official Protestant translation, denominations make their own choices for worship materials and recommend versions to members. These are patterns, not rules.",
      },
      {
        type: "ul",
        items: [
          "Lutheran: many LCMS congregations and publications use the ESV; the ELCA commonly uses the NRSV in worship.",
          "Anglican and Episcopal: readings often come from the NRSV or ESV; the Book of Common Prayer’s psalms use its own translation.",
          "Methodist: United Methodist resources typically use the NRSV or CEB; other Methodist bodies vary.",
          "Baptist: Southern Baptist publishers promote the CSB, while many churches use the ESV, NIV, NKJV, or KJV; independent Baptists often use the KJV exclusively.",
          "Presbyterian and Reformed: the ESV is common in the PCA and other conservative bodies; the PC(USA) often uses the NRSV.",
          "Pentecostal and nondenominational: the NIV, NLT, ESV, and NKJV are all common, often projected on screens.",
        ],
      },
      {
        type: "p",
        text: "Outside English-speaking countries, a few classic Protestant translations hold a place similar to the KJV. Luther’s German Bible (New Testament 1522, full Bible 1534) shaped the German language. The Spanish Reina-Valera, first published by [Casiodoro de Reina](/protestantism/casiodoro-de-reina-biography) in 1569 and revised by [Cipriano de Valera](/protestantism/cipriano-de-valera-biography) in 1602, is still beloved among Spanish-speaking Protestants.",
      },
      { type: "h2", text: "Do any Protestant Bibles include the Apocrypha?" },
      {
        type: "p",
        text: "Some do. The 1611 King James Version printed the Apocrypha between the Testaments, and editions of the KJV, NRSV, RSV, CEB, and ESV are available with those books included. Anglican and Lutheran churches sometimes read from them in worship, following the old Protestant view that they are useful for instruction though not for establishing doctrine. Most Protestant Bibles sold today, however, contain only the 66 books. Our companion article on [why Protestant Bibles have 66 books](/protestantism/why-protestant-bibles-have-66-books) traces that history in detail, from Jerome to the Westminster Confession.",
      },
      { type: "h2", text: "How do you choose a Bible translation?" },
      {
        type: "p",
        text: "If you are not sure where to start, a few simple questions can guide your choice.",
      },
      {
        type: "ul",
        items: [
          "What will you use it for? For detailed study, try the NASB or ESV. For reading large portions, try the NIV, CSB, or NLT.",
          "Who is reading? Younger readers and those new to the Bible often find the NLT or NIV easiest.",
          "What does your church use? Reading the same version as your pastor makes it easier to follow sermons and memorize together.",
          "Do you love traditional language? The KJV and NKJV keep the classic sound.",
          "Is it a real translation? Check that it was made by a team of scholars from the original languages, not a single person’s paraphrase.",
        ],
      },
      {
        type: "p",
        text: "Reading two translations side by side, one more literal and one more readable, is one of the simplest ways to notice details you might otherwise miss, and it guards against leaning too heavily on any one committee’s choices. Most of all, the best translation is the one you will actually read. If you need help getting started, see our guide on [how to read the Bible for beginners](/bible-guides/how-to-read-the-bible-for-beginners), and use our overview of the [66 books of the Bible](/bible-guides/66-books-of-the-bible) to find your way around.",
      },
    ],
  },
  {
    pillar: "protestantism",
    slug: "why-protestant-bibles-have-66-books",
    title: "Protestant Bible: Why It Has 66 Books and the Catholic Bible 73",
    description:
      "The Protestant Bible has 66 books, 39 in the Old Testament and 27 in the New. Why it leaves out the Apocrypha, from Jerome and Luther to Trent and Westminster.",
    keywords:
      "why do protestant bibles have 66 books, why protestants removed the apocrypha, deuterocanonical books explained, protestant vs catholic bible canon, did luther remove books from the bible",
    published: "2026-11-29",
    updated: "2026-11-29",
    updateNote: "New article: the history of the 66-book Protestant canon and the Apocrypha.",
    readMinutes: 6,
    sources: [
      { label: "Orthodox Presbyterian Church — Westminster Confession of Faith", url: "https://www.opc.org/wcf.html" },
      {
        label: "Council of Trent, Fourth Session (1546) — Decree on the Canonical Scriptures",
        url: "https://www.papalencyclicals.net/councils/trent/fourth-session.htm",
      },
      {
        label: "Catechism of the Catholic Church, §§120–130 (Vatican)",
        url: "https://www.vatican.va/archive/ENG0015/__PR.HTM",
      },
      {
        label: "Church of England — Articles of Religion (Article VI)",
        url: "https://www.churchofengland.org/prayer-and-worship/worship-texts-and-resources/book-common-prayer/articles-religion",
      },
      {
        label: "Christian History, Issue 43 — How We Got Our Bible",
        url: "https://www.christianitytoday.com/history/issues/issue-43/",
      },
    ],
    faq: [
      {
        q: "Did Martin Luther remove books from the Bible?",
        a: "Not in the sense often claimed. Luther’s 1534 German Bible still printed the Apocrypha, gathered between the Testaments with a note that they are not equal to Scripture but useful and good to read. He followed the Hebrew canon and the view of Jerome. Luther also questioned the standing of James, Hebrews, Jude, and Revelation, but kept them in his Bible.",
      },
      {
        q: "What books are in the Catholic Bible but not the Protestant Bible?",
        a: "Catholic Bibles include seven additional Old Testament books: Tobit, Judith, 1 and 2 Maccabees, Wisdom, Sirach (Ecclesiasticus), and Baruch, plus longer versions of Esther and Daniel. Catholics call them deuterocanonical, meaning a second canon. Protestants call them the Apocrypha. Orthodox Bibles include these and several more, such as 3 Maccabees and 1 Esdras.",
      },
      {
        q: "Why do Protestants reject the Apocrypha?",
        a: "Protestants follow the Hebrew Bible used by Jews in Jesus’ day, which does not contain these books. They note that the New Testament never quotes them as Scripture, that early church fathers such as Jerome treated them as useful but not canonical, and that some teachings drawn from them, such as prayers for the dead, are not found elsewhere in Scripture.",
      },
      {
        q: "Did the King James Bible have the Apocrypha?",
        a: "Yes. The original 1611 King James Version included the Apocrypha in a separate section between the Old and New Testaments, as did earlier English Protestant Bibles. Many later printings omitted it, especially after the British and Foreign Bible Society decided in the 1820s to stop funding editions that included those books.",
      },
      {
        q: "Is the Protestant Old Testament the same as the Hebrew Bible?",
        a: "Yes, in content. The Hebrew Bible, or Tanakh, contains the same writings as the Protestant Old Testament but arranges and counts them differently, totaling 24 books. For example, the twelve minor prophets form one book, and Samuel, Kings, and Chronicles are each one book. The Protestant order follows the Greek and Latin tradition instead.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Protestant Bibles have 66 books because they follow the Hebrew Bible for the Old Testament (39 books in Christian numbering) and the universally accepted 27-book New Testament. They leave out the Apocrypha, or deuterocanonical books, which Catholics and Orthodox include. The Reformers followed the Hebrew canon and Jerome’s view; the Council of Trent affirmed the longer canon in 1546.",
      },
      {
        type: "ul",
        items: [
          "Protestant canon: 39 Old Testament books + 27 New Testament books = 66.",
          "Catholic canon: 46 Old Testament books + 27 New Testament books = 73, as listed in the Catechism of the Catholic Church §120.",
          "The disputed books: Tobit, Judith, 1–2 Maccabees, Wisdom, Sirach, Baruch, and additions to Esther and Daniel.",
          "Key voices: Jerome (late 300s), Luther (1534 Bible), the Council of Trent (1546), the Thirty-Nine Articles (1571), the Westminster Confession (1646).",
          "New Testament: Protestants, Catholics, and Orthodox all accept the same 27 books.",
        ],
      },
      { type: "h2", text: "What is the difference between the Protestant and Catholic Bible?" },
      {
        type: "p",
        text: "The difference is entirely in the Old Testament. Every Protestant, Catholic, and Orthodox Bible has the same 27 books of the New Testament, from Matthew to Revelation. In the Old Testament, Catholic Bibles contain seven books that Protestant Bibles do not, plus extra chapters in Esther and Daniel. Orthodox churches accept these and several more, such as 1 Esdras, 3 Maccabees, the Prayer of Manasseh, and Psalm 151, though Orthodox churches vary somewhat among themselves.",
      },
      {
        type: "p",
        text: "Catholics call the extra books deuterocanonical, which means belonging to a second canon, a term that reflects their later acceptance rather than lesser authority. Protestants usually call them the Apocrypha, a Greek word meaning hidden. For an overview of what each book of the Protestant Bible contains, see [the 66 books of the Bible](/bible-guides/66-books-of-the-bible). For translations, see [what Bible do Protestants use](/protestantism/what-bible-do-protestants-use).",
      },
      { type: "h2", text: "Where did the extra books come from?" },
      {
        type: "p",
        text: "The deuterocanonical books were written by Jews in the centuries before Christ, some in Hebrew or Aramaic and some in Greek. They include history (1 and 2 Maccabees tell of the Jewish revolt against the Seleucid kings in the 160s BC), wisdom literature (Wisdom of Solomon and Sirach), and edifying stories (Tobit and Judith). They circulated with the Septuagint, the Greek translation of the Hebrew Scriptures widely used by Greek-speaking Jews and early Christians.",
      },
      {
        type: "p",
        text: "The Hebrew canon used by the Jewish community, however, did not include them. Protestants argue that this Hebrew collection is the Bible Jesus and the apostles called “the Scriptures.” Jesus speaks of the Law, the Prophets, and the Psalms (Luke 24:44), echoing the threefold shape of the Hebrew Bible. The New Testament quotes the Old Testament hundreds of times but never cites a deuterocanonical book with the formula “it is written,” though some New Testament passages do seem to echo themes found in them.",
      },
      { type: "h2", text: "What did the early church say about these books?" },
      {
        type: "p",
        text: "The early church was not uniform. Many Christians read the deuterocanonical books, quoted them, and used them in worship. Regional councils at Hippo (393) and Carthage (397), influenced by Augustine, listed a broader Old Testament that included most of them. Later Catholic teaching drew on that tradition.",
      },
      {
        type: "p",
        text: "Other fathers drew a sharper line. Athanasius of Alexandria, whose Easter letter of 367 is the earliest list matching our 27-book New Testament, listed a narrower Old Testament and named books such as Wisdom, Sirach, Judith, and Tobit as worth reading but not part of the canon. Jerome, who produced the Latin Vulgate around 382 to 405, studied Hebrew with Jewish teachers and argued for the Hebrew canon. In his prefaces he said the church reads books like Judith, Tobit, and Maccabees for edification but not to establish doctrine. Jerome translated some of them anyway at the request of others, and they remained in the Vulgate, which was the Western church’s Bible for a thousand years.",
      },
      { type: "h2", text: "Did Martin Luther remove books from the Bible?" },
      {
        type: "p",
        text: "This is one of the most common questions, and the answer is more nuanced than either side sometimes admits. In his complete German Bible of 1534, Luther gathered the deuterocanonical books into a separate section between the Testaments, under the heading Apocrypha. He described them as books not held equal to Holy Scripture, yet useful and good to read. He did not delete them; he reclassified them, following Jerome and the Hebrew canon.",
      },
      {
        type: "p",
        text: "Luther also raised questions about four New Testament books, James, Hebrews, Jude, and Revelation, and placed them at the end of his New Testament. He famously called James “an epistle of straw” compared to books that preach Christ more clearly. But he kept all four in his Bible, and the Lutheran church never removed them. Protestant churches have always accepted the full 27-book New Testament. Notably, Luther was not alone in his doubts about the Apocrypha. Cardinal Cajetan, a leading Catholic theologian who debated Luther, also followed Jerome’s distinction. For more on Luther himself, see the [Martin Luther biography](/protestantism/martin-luther-biography).",
      },
      { type: "h2", text: "What did the Council of Trent decide?" },
      {
        type: "p",
        text: "The Council of Trent, the Catholic Church’s response to the Reformation, addressed the canon in its fourth session on April 8, 1546. It issued a list of the books it received as sacred and canonical, including the deuterocanonical books, and pronounced an anathema on anyone who did not accept them, in their entirety, as they appear in the Latin Vulgate. This was the first time an ecumenical council of the Western church had defined the canon with such binding force.",
      },
      {
        type: "p",
        text: "The Catechism of the Catholic Church continues this teaching, listing 46 Old Testament books and 27 New Testament books in §120. From the Catholic point of view, the church recognized the canon through its living tradition and Trent formally defined it. Protestants respond that a sixteenth-century council settled a question the early church had left open. Our article on the [Counter-Reformation and the Council of Trent](/protestantism/counter-reformation-council-of-trent) covers the council’s broader work.",
      },
      { type: "h2", text: "What do Protestant confessions say about the Apocrypha?" },
      {
        type: "p",
        text: "Protestant confessions gave a range of answers, from respectful to firm.",
      },
      {
        type: "ul",
        items: [
          "Lutheran: no formal canon list in the Book of Concord; Luther’s Bible printed the Apocrypha as useful reading.",
          "Anglican: Article VI of the Thirty-Nine Articles lists the Old Testament books and says the church reads the other books for example of life and instruction of manners, but does not use them to establish any doctrine.",
          "Reformed: the Westminster Confession of Faith (1646), chapter 1, section 3, says the books commonly called Apocrypha are not of divine inspiration, are no part of the canon, and should be treated like other human writings.",
          "Belgic Confession (1561): allows the Apocrypha to be read but says no doctrine can be established from them.",
        ],
      },
      {
        type: "p",
        text: "The Anglican approach explains why the 1611 King James Version printed the Apocrypha, and why Anglican lectionaries still use some readings from it. The Westminster approach, taken up by Presbyterians and many Baptists and evangelicals, explains why most Protestant Bibles printed after the 1800s leave these books out. In 1826 the British and Foreign Bible Society decided not to fund Bibles containing the Apocrypha, and most mass-market Protestant Bibles followed.",
      },
      { type: "h2", text: "Why does the canon question matter?" },
      {
        type: "p",
        text: "The canon question matters partly because of specific doctrines. In 2 Maccabees 12, Judas Maccabeus offers a sacrifice for fallen soldiers so they might be freed from sin, a passage Catholics cite in support of praying for the dead and purgatory; see [do Protestants believe in purgatory](/protestantism/do-protestants-believe-in-purgatory). Protestants respond that since the book is not canonical, it cannot establish doctrine on its own.",
      },
      {
        type: "p",
        text: "More deeply, the canon question touches authority. Catholics believe the church, guided by the Holy Spirit, authoritatively identifies which books are Scripture. Protestants believe the church recognizes, rather than creates, the canon, and that God’s Word carries its own authority. That conviction lies behind [sola Scriptura](/bible-study/what-is-sola-scriptura). Both sides agree that the Spirit guided the church through history; they disagree on how that guidance works. Whatever your conclusion, the deuterocanonical books are worth reading as windows into Jewish faith between the Testaments. Protestants simply read them the way Jerome advised: for wisdom and history, not as the inspired Word of God.",
      },
    ],
  },
];
