import type { ProtestantArticle } from "../../articleTypes";

/** Reformation and revival events in the English-speaking and French worlds: English Reformation, Puritans, Great Awakenings, Huguenots. */
export const wave2EventsB: ProtestantArticle[] = [
  {
    pillar: "protestantism",
    slug: "english-reformation",
    title: "English Reformation: Henry VIII to Elizabeth I",
    description:
      "How England broke from Rome: Henry VIII’s Act of Supremacy, Cranmer’s Prayer Book, Mary I’s burnings, and the Elizabethan Settlement that shaped Anglicanism.",
    keywords:
      "english reformation, henry viii break with rome, act of supremacy 1534, thomas cranmer book of common prayer, elizabethan religious settlement",
    published: "2026-11-29",
    updated: "2026-11-29",
    updateNote: "New article: the English Reformation from Henry VIII to Elizabeth I.",
    readMinutes: 6,
    sources: [
      {
        label: "Britannica — Act of Supremacy (England, 1534)",
        url: "https://www.britannica.com/topic/Act-of-Supremacy-England-1534",
      },
      {
        label: "Britannica — Thomas Cranmer",
        url: "https://www.britannica.com/biography/Thomas-Cranmer-archbishop-of-Canterbury",
      },
      {
        label: "Christian History Magazine, Issue 48 — Thomas Cranmer and the English Reformation",
        url: "https://christianhistoryinstitute.org/magazine/issue/thomas-cranmer-and-the-english-reformation",
      },
      {
        label: "The Church of England — Book of Common Prayer",
        url: "https://www.churchofengland.org/prayer-and-worship/worship-texts-and-resources/book-common-prayer",
      },
      { label: "John Foxe, Book of Martyrs (CCEL)", url: "https://ccel.org/ccel/foxe/martyrs" },
    ],
    faq: [
      {
        q: "Did Henry VIII start the Church of England just to get a divorce?",
        a: "His wish to end his marriage to Catherine of Aragon was the trigger, not the whole story. Royal resentment of papal power, English anticlericalism, Lollard memories, and Lutheran books smuggled from the Continent were already in the air. Henry used them to claim headship of the church, yet he stayed largely Catholic in doctrine until his death in 1547.",
      },
      {
        q: "Was Henry VIII a Protestant?",
        a: "Not in belief. He rejected the pope’s authority and closed the monasteries, but he defended the Mass, priestly celibacy, and private confession. His Six Articles of 1539 punished people who denied transubstantiation. England became clearly Protestant in doctrine only under his son Edward VI and, in a more lasting way, under Elizabeth I.",
      },
      {
        q: "Why is Mary I called “Bloody Mary”?",
        a: "Mary restored Catholic worship and reunited England with Rome in 1554. Under revived heresy laws, hundreds of Protestants were burned between 1555 and 1558, including bishops Latimer, Ridley, and Cranmer. John Foxe recorded their stories in his Book of Martyrs, and that book fixed the nickname in English memory for centuries.",
      },
      {
        q: "What was the Elizabethan Settlement?",
        a: "It was the religious arrangement passed by Parliament in 1559 and filled out in the 1560s. Elizabeth became Supreme Governor of the church, a revised Book of Common Prayer was required in every parish, and the Thirty-Nine Articles later defined doctrine. It kept bishops and set liturgy while teaching Protestant theology.",
      },
      {
        q: "Is the Church of England Catholic or Protestant?",
        a: "Its formularies, the Thirty-Nine Articles and the Prayer Book, are Reformation documents that teach justification by faith and the supremacy of Scripture. Yet it kept bishops, a set liturgy, and many ancient customs, so Anglicans often describe themselves as both Catholic and Reformed. Different parishes lean evangelical or Anglo-Catholic.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "The English Reformation was the sixteenth-century break between the Church of England and the papacy, followed by a slow, contested turn toward Protestant doctrine. It began when Henry VIII made himself head of the English church in 1534, swung back and forth under Edward VI and Mary I, and settled under Elizabeth I.",
      },
      {
        type: "ul",
        items: [
          "Dates: roughly 1527 (Henry’s annulment crisis) to 1563–1571 (the Thirty-Nine Articles)",
          "Place: England and Wales, with ripple effects in Ireland and Scotland",
          "Key people: Henry VIII, Thomas Cranmer, Thomas Cromwell, William Tyndale, Edward VI, Mary I, Elizabeth I",
          "Key documents: Act of Supremacy (1534), Book of Common Prayer (1549, 1552, 1559), Thirty-Nine Articles",
          "Outcome: a national church independent of Rome, Protestant in its formal teaching, episcopal in its government",
        ],
      },
      { type: "h2", text: "Why did the English Reformation happen?" },
      {
        type: "p",
        text: "The short answer is a king’s marriage; the long answer is a century of pressure. Henry VIII had married Catherine of Aragon, his late brother’s widow, in 1509. By the late 1520s they had a daughter, Mary, but no surviving son, and Henry had fallen for Anne Boleyn. He became convinced that the marriage broke Leviticus 20:21 and asked Pope Clement VII to annul it. Clement, under the shadow of Catherine’s nephew, Emperor Charles V, delayed for years.",
      },
      {
        type: "p",
        text: "Meanwhile, other forces were at work. The followers of [John Wycliffe](/protestantism/john-wycliffe-biography), the Lollards, had kept a quiet tradition of English Scripture and suspicion of clerical wealth alive. Scholars at Cambridge met to read Martin Luther’s writings. Most important, [William Tyndale](/protestantism/william-tyndale-biography) printed an English New Testament in 1526 and smuggled copies into England, where bishops burned them. Many lay people resented church courts and fees. Henry did not share the reformers’ theology, but he was glad to use their arguments against Rome.",
      },
      { type: "h2", text: "What did the Act of Supremacy of 1534 do?" },
      {
        type: "p",
        text: "Henry and his minister Thomas Cromwell used Parliament to cut the legal threads to Rome one at a time. The Act in Restraint of Appeals (1533) stopped cases from going to the pope. Thomas Cranmer, newly made Archbishop of Canterbury, then declared the king’s first marriage void, and Anne Boleyn was crowned queen. The Act of Supremacy of 1534 declared the king “the only supreme head in earth of the Church of England.” Refusing the oath that followed became treason, and Sir Thomas More and Bishop John Fisher were executed in 1535 for refusing it.",
      },
      {
        type: "p",
        text: "Between 1536 and 1540 the monasteries were dissolved and their lands sold, which gave many gentry families a lasting stake in the break with Rome. In 1538 every parish was ordered to buy an English Bible, and the Great Bible of 1539, built largely on Tyndale’s translation, was chained in churches for anyone to read. Tyndale himself had been strangled and burned near Brussels in 1536, praying, as Foxe reports, that the Lord would open the King of England’s eyes.",
      },
      {
        type: "p",
        text: "Yet Henry remained a conservative in doctrine. The Six Articles of 1539 upheld transubstantiation, clerical celibacy, and private Masses, and evangelicals were burned under them. When Henry died in 1547, England had a church without a pope, but not yet a Protestant one.",
      },
      { type: "h2", text: "Who was Thomas Cranmer and what was the Book of Common Prayer?" },
      {
        type: "p",
        text: "Thomas Cranmer (1489–1556) was the quiet scholar at the center of the story. As archbishop under Henry, he moved cautiously; under the boy king Edward VI (reigned 1547–1553), whose regents favored reform, he moved quickly. Images were removed, priests were allowed to marry, and the chalice was given to the laity.",
      },
      {
        type: "p",
        text: "Cranmer’s great work was the Book of Common Prayer. The 1549 edition put the whole of public worship, from morning prayer to Holy Communion to burial, into dignified English for the first time. It was still moderate enough that some read it in a Catholic sense. The 1552 revision was more clearly Reformed: the altar became a table, prayers for the dead were removed, and the words at Communion stressed feeding on Christ “in thy heart by faith, with thanksgiving.” Cranmer also drafted the Forty-Two Articles of 1553, the ancestor of the [Thirty-Nine Articles](/protestantism/thirty-nine-articles). His rhythmic prose still shapes English worship and wedding vows.",
      },
      { type: "h2", text: "What happened under Mary I?" },
      {
        type: "p",
        text: "Edward died at fifteen in 1553. After a failed attempt to crown his Protestant cousin Lady Jane Grey, Henry’s Catholic daughter Mary I took the throne. She restored the Latin Mass, married Philip II of Spain, and in 1554 England was formally reconciled with Rome under Cardinal Reginald Pole. Many Catholics welcomed the change; for them it was a homecoming, not a persecution.",
      },
      {
        type: "p",
        text: "For Protestants, it was a fiery trial. Heresy laws were revived, and from 1555 to 1558 hundreds of men and women, many of them ordinary artisans and laborers, were burned. Hugh Latimer and Nicholas Ridley died together at Oxford in 1555. Cranmer, broken by imprisonment, signed several recantations, then withdrew them on the day of his execution in March 1556 and held the hand that had signed them into the flames first. Other Protestants fled to Geneva, Frankfurt, and Zurich. There, exiles such as [John Knox](/protestantism/john-knox-biography) absorbed the teaching of [John Calvin](/protestantism/john-calvin-biography), and English scholars produced the Geneva Bible of 1560.",
      },
      { type: "h2", text: "What was the Elizabethan Settlement?" },
      {
        type: "p",
        text: "When Mary died in 1558, her half-sister Elizabeth I inherited a divided country. Parliament passed a new Act of Supremacy in 1559, naming the queen “Supreme Governor” rather than Supreme Head, a title that was easier for consciences to accept. An Act of Uniformity required a slightly softened version of the 1552 Prayer Book in every parish. In 1563 the bishops approved the Thirty-Nine Articles, which Parliament gave legal force in 1571.",
      },
      {
        type: "p",
        text: "The settlement was Protestant in doctrine, teaching that Scripture contains all things necessary to salvation and that we are justified by faith only. But it kept bishops, vestments, set prayers, and a church calendar. Pope Pius V excommunicated Elizabeth in 1570, and Catholic worship was pushed underground; priests trained abroad risked execution. On the other side, many returning exiles thought the reform was only half done. Their campaign to purify the church gave rise to the [Puritans](/protestantism/who-were-the-puritans).",
      },
      { type: "h2", text: "What changed for ordinary English Christians?" },
      {
        type: "ul",
        items: [
          "Worship in English: the Prayer Book and the English Bible replaced Latin services, so congregations understood every word.",
          "Preaching and catechism: sermons and memorized catechisms became central to parish life.",
          "Fewer holy days and images: shrines, pilgrimages, and many saints’ days disappeared.",
          "Married clergy: the vicarage family became a fixture of English village life.",
          "Communion: received in both kinds, with the bread and the cup given to the people.",
          "A long memory of suffering: Foxe’s Book of Martyrs sat beside the Bible in many churches and homes.",
        ],
      },
      { type: "h2", text: "Was the English Reformation popular?" },
      {
        type: "p",
        text: "It depended on where you lived and when. London, Kent, and East Anglia, with their trade links to the Continent, had early Protestant circles. The north and west were more attached to the old ways. In 1536 the Pilgrimage of Grace, a large rising in Yorkshire and Lincolnshire, protested the closing of monasteries, and in 1549 the Prayer Book Rebellion in Devon and Cornwall objected to the new English service. Both were put down by force. Over two generations of preaching, Bible reading, and simple familiarity, however, the Prayer Book became beloved, and by the end of Elizabeth’s long reign most English people thought of themselves as Protestant.",
      },
      { type: "h2", text: "How did the English Reformation differ from Luther’s Reformation?" },
      {
        type: "p",
        text: "In Germany, the Reformation began with a theologian’s protest, the [Ninety-Five Theses](/protestantism/ninety-five-theses), and spread through preaching before princes adopted it. In England, the political break came first and the theology followed, shaped by Cranmer, by the Marian exiles, and by Reformed thinkers from Zurich and Geneva. England also never produced a single founding theologian; its identity rests on a prayer book, a set of articles, and a national church. That is why historians still debate whether the English Reformation was imposed from above or welcomed from below. The honest answer is both, at different times and places.",
      },
      { type: "h2", text: "Why does the English Reformation matter today?" },
      {
        type: "p",
        text: "Nearly every English-speaking Protestant owes something to it. The Anglican Communion, including the Episcopal Church in the United States, grew directly from Elizabeth’s church (see the [Anglican and Episcopal tradition](/protestantism/anglican-episcopal-tradition-explained)). The Puritans, Baptists, Congregationalists, and Methodists all began as movements inside or alongside it. Tyndale’s phrasing passed into the King James Bible, and Cranmer’s prayers still shape how millions pray. The era is also a sober reminder that Christians of every side used the state’s sword against conscience, a lesson that eventually helped shape modern ideas of religious liberty.",
      },
    ],
  },
  {
    pillar: "protestantism",
    slug: "who-were-the-puritans",
    title: "Who Were the Puritans? Beliefs and History",
    description:
      "The Puritans wanted to finish reforming the Church of England. Learn what they believed, how they differed from the Pilgrims, and which myths are false.",
    keywords:
      "who were the puritans, puritan beliefs, pilgrims vs puritans, westminster assembly, puritan writers bunyan owen baxter",
    published: "2026-11-29",
    updated: "2026-11-29",
    updateNote: "New article: who the Puritans were, what they believed, and myths about them.",
    readMinutes: 6,
    sources: [
      { label: "Britannica — Puritanism", url: "https://www.britannica.com/topic/Puritanism" },
      { label: "Britannica — Westminster Assembly", url: "https://www.britannica.com/event/Westminster-Assembly" },
      {
        label: "Christian History Magazine, Issue 41 — The American Puritans",
        url: "https://christianhistoryinstitute.org/magazine/issue/the-american-puritans",
      },
      { label: "John Bunyan, The Pilgrim’s Progress (CCEL)", url: "https://ccel.org/ccel/bunyan/pilgrim" },
      { label: "John Owen — works and biography (CCEL)", url: "https://ccel.org/ccel/owen" },
    ],
    faq: [
      {
        q: "What is the difference between Pilgrims and Puritans?",
        a: "Both were English Reformed Protestants, but the Pilgrims were Separatists who believed the Church of England was beyond repair and left it. They founded Plymouth in 1620. Most Puritans stayed inside the national church hoping to reform it, and the larger Massachusetts Bay Colony of 1630 was founded by non-separating Puritans. Plymouth merged into Massachusetts in 1691.",
      },
      {
        q: "Did the Puritans ban Christmas?",
        a: "Yes, in a sense. Puritans found no biblical command to observe December 25 and disliked the drunken revelry that marked it. England’s Puritan-led Parliament suppressed Christmas observance in the 1640s and 1650s, and Massachusetts fined people for keeping it from 1659 until the law was repealed in 1681.",
      },
      {
        q: "Were the Puritans against fun and pleasure?",
        a: "Much less than the stereotype suggests. Puritans drank beer and wine, enjoyed music outside worship, wrote love poetry, and praised married intimacy as God’s good gift. They opposed drunkenness, gambling, and Sunday sports, and they could be strict and intrusive. But joylessness was not their ideal; they wrote constantly about delight in God.",
      },
      {
        q: "What denominations came from the Puritans?",
        a: "Puritanism fed several families of churches: Presbyterians, who follow the Westminster Standards; Congregationalists, whose descendants include the United Church of Christ and conservative Congregational fellowships; and Particular Baptists, whose 1689 confession borrows heavily from Westminster. Evangelical Anglicans also claim part of the Puritan heritage.",
      },
      {
        q: "What books by Puritans are worth reading today?",
        a: "Good starting points are John Bunyan’s The Pilgrim’s Progress, Richard Sibbes’s The Bruised Reed, Richard Baxter’s The Reformed Pastor, John Owen’s The Mortification of Sin, and Thomas Watson’s A Body of Divinity. The poems of Anne Bradstreet and Edward Taylor show the movement’s gentler, devotional side.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "The Puritans were English Protestants of the late 1500s and 1600s who believed the Church of England had stopped halfway in its Reformation. They wanted to “purify” its worship, leadership, and members by Scripture. Their movement shaped English politics, founded New England, and produced some of Protestantism’s most loved devotional books.",
      },
      {
        type: "ul",
        items: [
          "When: roughly the 1560s to the early 1700s",
          "Where: England, Scotland’s allies, and New England",
          "Theology: Reformed (Calvinist), with a strong stress on personal conversion and holy living",
          "Key people: William Perkins, Richard Sibbes, John Owen, Richard Baxter, John Bunyan, John Winthrop, Anne Bradstreet",
          "Key documents: the Westminster Confession of Faith (1646) and Larger and Shorter Catechisms (1647)",
          "Legacy: Presbyterian, Congregational, and Baptist churches, and a lasting influence on American culture",
        ],
      },
      { type: "h2", text: "Why were they called Puritans?" },
      {
        type: "p",
        text: "“Puritan” began as an insult in the 1560s, a jab at people who seemed holier-than-thou. It grew out of the Elizabethan Settlement that closed the [English Reformation](/protestantism/english-reformation). Many clergy had spent Mary I’s reign in Geneva or Zurich, and they came home expecting a church reformed after the Continental model. Instead, Elizabeth kept bishops, surplices, kneeling at Communion, the sign of the cross in baptism, and a fixed Prayer Book. To the reformers, these were leftovers of Rome with no warrant in Scripture.",
      },
      {
        type: "p",
        text: "The first battle, the Vestiarian Controversy of the 1560s, was over clergy robes. Soon the debate widened to church government. In 1572 the Admonition to Parliament attacked bishops outright, and Thomas Cartwright at Cambridge argued for a presbyterian system of elders. Elizabeth suppressed both. Most Puritans therefore worked patiently from inside the church, through preaching, lectureships, and godly households.",
      },
      { type: "h2", text: "What did the Puritans believe?" },
      {
        type: "p",
        text: "In doctrine, Puritans stood in the [Reformed and Calvinist tradition](/protestantism/reformed-calvinist-tradition-explained). What set them apart was not a new theology but an intensity about applying it. Key emphases included:",
      },
      {
        type: "ul",
        items: [
          "Scripture rules worship: the “regulative principle” held that churches should worship only in ways God commands in the Bible.",
          "Grace and conversion: salvation is God’s free gift, but a true believer should be able to describe a real change of heart.",
          "Covenant: God relates to his people through covenants, an idea traced in [covenant theology](/protestantism/covenant-theology-vs-dispensationalism).",
          "Preaching: the plain, practical sermon was the high point of worship.",
          "The Lord’s Day: Sunday was a day of rest, worship, and family instruction.",
          "Calling: every honest job, from farmer to magistrate, could be done for God’s glory.",
          "The household: the family was a “little church,” with daily prayer and catechism.",
        ],
      },
      { type: "h2", text: "What was the Westminster Assembly?" },
      {
        type: "p",
        text: "Under James I and especially Charles I, pressure on Puritans grew. Archbishop William Laud enforced ceremonies and punished nonconforming ministers, and tensions over religion and royal power exploded into the English Civil War in 1642. In 1643 Parliament called an assembly of divines to Westminster Abbey to reform the church, with Scottish commissioners attending after England and Scotland signed the Solemn League and Covenant.",
      },
      {
        type: "p",
        text: "Over the next several years the Westminster Assembly produced a Directory for Public Worship, the [Westminster Confession of Faith](/protestantism/westminster-confession-of-faith) (1646), and the Larger and Shorter Catechisms (1647). The Shorter Catechism opens with its famous question about the chief end of man, answering that it is “to glorify God, and to enjoy him for ever.” England’s Puritan moment did not last: after Oliver Cromwell’s Protectorate, the monarchy returned in 1660, and the 1662 Act of Uniformity forced many Puritan ministers out of their pulpits. But Scotland adopted the Westminster Standards, and they remain the doctrinal backbone of [Presbyterian churches](/protestantism/presbyterian-church-tradition-explained) worldwide.",
      },
      { type: "h2", text: "Pilgrims vs Puritans at a glance" },
      {
        type: "ul",
        items: [
          "Relationship to the Church of England — Pilgrims: separated from it as a false church; Puritans: stayed in it, hoping to reform it.",
          "Arrival in America — Pilgrims: Mayflower, Plymouth, 1620; Puritans: Massachusetts Bay, 1630, then the Great Migration of the 1630s.",
          "Size — Pilgrims: a small colony of farmers and craftspeople; Puritans: a much larger colony with ministers, merchants, and university men.",
          "Path to America — Pilgrims: exile in Leiden in the Netherlands first; Puritans: direct from England.",
          "Leaders — Pilgrims: William Bradford, William Brewster; Puritans: John Winthrop, John Cotton, Thomas Hooker.",
          "Theology — Pilgrims: Reformed; Puritans: Reformed. The two groups agreed on most doctrine.",
          "Church order — Both: gathered congregations governed locally by covenant, the root of Congregationalism.",
          "Fate — Pilgrims: Plymouth was absorbed into Massachusetts in 1691; Puritans: their institutions, including Harvard (1636), endured.",
        ],
      },
      { type: "h2", text: "What happened to the Puritans in New England?" },
      {
        type: "p",
        text: "On the voyage in 1630, John Winthrop urged the settlers to be “as a city upon a hill,” echoing Matthew 5:14. The Puritans built towns around meetinghouses, founded Harvard to train ministers, and required towns to support schools so children could read Scripture. Churches admitted full members after they gave an account of God’s work in their souls.",
      },
      {
        type: "p",
        text: "The record is mixed. New England Puritans banished dissenters such as Roger Williams, who went on to found Rhode Island and later helped form the first Baptist church in America, and Anne Hutchinson. Quakers were whipped, and four were hanged in Boston. Wars with Native peoples, especially King Philip’s War (1675–1676), were brutal, though missionaries like John Eliot translated the Bible into the Massachusett language. The Salem witch trials of 1692 remain the darkest chapter; several of the judges and jurors later publicly repented. By the 1700s Puritan New England was becoming Congregationalist New England, and it would be stirred again in the [Great Awakening](/protestantism/great-awakening).",
      },
      { type: "h2", text: "Who were the great Puritan writers?" },
      {
        type: "p",
        text: "Puritanism is often remembered by its laws, but its lasting gift is its books. Readers still return to them because they combine careful theology with honest attention to the inner life.",
      },
      {
        type: "ul",
        items: [
          "William Perkins (1558–1602): the Cambridge preacher who taught a generation how to preach plainly.",
          "Richard Sibbes (1577–1635): The Bruised Reed, a tender book on Christ’s patience with weak believers.",
          "John Owen (1616–1683): Oxford leader and theologian; The Mortification of Sin and Communion with God.",
          "Richard Baxter (1615–1691): pastor of Kidderminster; The Reformed Pastor and The Saints’ Everlasting Rest.",
          "John Bunyan (1628–1688): a tinker and Baptist preacher, jailed for unlicensed preaching, who wrote The Pilgrim’s Progress (1678).",
          "Anne Bradstreet (c. 1612–1672): New England’s first published poet, writing of marriage, loss, and faith.",
          "Thomas Watson (c. 1620–1686): A Body of Divinity, a warm exposition of the Shorter Catechism.",
        ],
      },
      { type: "h2", text: "What are the common myths about the Puritans?" },
      {
        type: "p",
        text: "H. L. Mencken famously defined Puritanism as the haunting fear that someone, somewhere, may be happy. It is a good joke and poor history. Puritans did not dress only in black; that was formal wear, and everyday clothes came in many colors. The buckled hats are a later invention. They brewed and drank beer, and the Mayflower carried it. They celebrated marital love openly; Puritan sermons warned husbands who neglected their wives. Their real faults lay elsewhere: a willingness to use civil law to enforce religion, harshness toward dissenters, and at times an anxious introspection about whether one was truly saved.",
      },
      { type: "h2", text: "How did the Puritans worship?" },
      {
        type: "p",
        text: "A Puritan Sunday centered on the Word. Meetinghouses were plain, with the pulpit, not an altar, at the front. Services included long prayers, Scripture reading, psalm singing without instruments, and a sermon that might run an hour or more, often followed by a second service in the afternoon. Many families then reviewed the sermon at home and catechized their children. The Lord’s Supper was celebrated with seriousness, and believers prepared for it by self-examination. In New England the Bay Psalm Book (1640), the first book printed in British North America, gave congregations metrical psalms to sing. Puritans also kept days of fasting in hard times and days of thanksgiving after deliverance, a habit that fed later American Thanksgiving traditions.",
      },
      { type: "h2", text: "Why do the Puritans matter today?" },
      {
        type: "p",
        text: "Their churches live on in Presbyterian, [Congregational](/protestantism/congregational-church-tradition-explained), and Reformed Baptist bodies, including those that hold the [1689 London Baptist Confession](/protestantism/london-baptist-confession-1689). Their ideals of literacy, covenanted community, and accountable leaders helped shape American public life. And their books keep reaching new readers, reminding modern Christians that sound doctrine is meant to be lived, prayed, and enjoyed.",
      },
    ],
  },
  {
    pillar: "protestantism",
    slug: "great-awakening",
    title: "The Great Awakening: First and Second Explained",
    description:
      "What were the First and Second Great Awakenings? Meet Edwards, Whitefield, Wesley, and Finney, and see how revival reshaped churches, missions, and abolition.",
    keywords:
      "great awakening, first great awakening, second great awakening, jonathan edwards george whitefield revival, charles finney camp meetings",
    published: "2026-11-29",
    updated: "2026-11-29",
    updateNote: "New article: the First and Second Great Awakenings explained.",
    readMinutes: 6,
    sources: [
      { label: "Britannica — Great Awakening", url: "https://www.britannica.com/event/Great-Awakening" },
      { label: "Britannica — Second Great Awakening", url: "https://www.britannica.com/topic/Second-Great-Awakening" },
      {
        label: "Christian History Magazine, Issue 8 — Jonathan Edwards and the Great Awakening",
        url: "https://christianhistoryinstitute.org/magazine/issue/jonathan-edwards-and-the-great-awakening",
      },
      {
        label: "Jonathan Edwards, A Treatise Concerning Religious Affections (CCEL)",
        url: "https://ccel.org/ccel/edwards/affections",
      },
      { label: "Charles G. Finney — works (CCEL)", url: "https://ccel.org/ccel/finney" },
    ],
    faq: [
      {
        q: "What was the main message of the Great Awakening?",
        a: "Revival preachers insisted that being baptized, attending church, and living respectably were not enough. Each person needed a new birth, a personal turning from sin and trust in Christ, along with a felt experience of God’s grace. They preached it urgently, often outdoors, and to everyone regardless of class, race, or denomination.",
      },
      {
        q: "Was Jonathan Edwards’s sermon “Sinners in the Hands of an Angry God” typical of his preaching?",
        a: "No. Edwards preached it at Enfield, Connecticut, in July 1741, and it became famous because of its vivid images and the strong response. Most of his sermons dwelt on the beauty of God, the excellency of Christ, and the joy of true religion. His writing on love and divine glory is far larger than his writing on judgment.",
      },
      {
        q: "How did the Great Awakening affect the American Revolution?",
        a: "Historians debate it. The revivals crossed colonial borders, gave ordinary people practice in challenging established authorities, and built shared intercolonial experiences around figures like Whitefield. Some scholars see these as preparing the ground for independence; others think the link is overstated. It is fair to say the Awakening influenced the culture but did not cause the Revolution.",
      },
      {
        q: "What were camp meetings?",
        a: "Camp meetings were outdoor revivals lasting several days, common on the American frontier from about 1800. Families traveled by wagon, camped in the woods, and heard preachers from morning to night. The 1801 meeting at Cane Ridge, Kentucky, drew huge crowds. Methodists especially adopted the camp meeting as a regular part of church life.",
      },
      {
        q: "Was there a Third Great Awakening?",
        a: "Some historians use that label for revival and reform from the late 1850s into the early 1900s, including the 1857–1858 prayer meeting revival, D. L. Moody’s campaigns, and the Social Gospel. Others dispute whether it counts as a single awakening. The term is less settled than the First and Second.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "The Great Awakenings were waves of Protestant revival in Britain and America. The First Great Awakening (c. 1730s–1740s) centered on Jonathan Edwards, George Whitefield, and John Wesley. The Second (c. 1790s–1840s) brought camp meetings and Charles Finney. Both stressed the new birth, and both reshaped churches, missions, and social reform.",
      },
      {
        type: "ul",
        items: [
          "First Great Awakening: roughly 1730s–1740s, in the American colonies and Britain",
          "Second Great Awakening: roughly 1790s–1840s, especially New England, the frontier, and upstate New York",
          "Key people: Jonathan Edwards, George Whitefield, John and Charles Wesley, Gilbert Tennent, Barton Stone, Charles Finney",
          "Key events: Northampton revival (1734–1735), Whitefield’s colonial tour (1739–1740), Cane Ridge camp meeting (1801)",
          "Outcomes: evangelicalism as a movement, explosive Methodist and Baptist growth, new colleges, missionary societies, and reform campaigns",
        ],
      },
      { type: "h2", text: "Why did the Great Awakening happen?" },
      {
        type: "p",
        text: "By the early 1700s many colonial churches felt spiritually flat. Second- and third-generation New Englanders often attended church without claiming a conversion of their own, and in other colonies church life was thin on the ground. At the same time, Protestant [Pietism](/protestantism/pietist-tradition-evangelical-protestantism) from Germany and the Moravians were teaching that faith must be heartfelt, not merely formal. Cheap printing, newspapers, and growing transatlantic trade let news of revival travel quickly. Preachers such as Theodore Frelinghuysen among Dutch Reformed settlers in New Jersey and Gilbert Tennent among Presbyterians were already calling people to conversion in the 1720s and 1730s.",
      },
      { type: "h2", text: "What happened in the First Great Awakening?" },
      {
        type: "p",
        text: "In 1734–1735, a revival broke out in Northampton, Massachusetts, under its pastor [Jonathan Edwards](/protestantism/jonathan-edwards-biography). His account, A Faithful Narrative of the Surprising Work of God (1737), was read on both sides of the Atlantic and became a template for later revivals.",
      },
      {
        type: "p",
        text: "In England, a young Anglican clergyman named [George Whitefield](/protestantism/george-whitefield-biography) began preaching in the open air to coal miners near Bristol in 1739. That same year he urged his friend [John Wesley](/protestantism/john-wesley-biography), whose heart had been “strangely warmed” at a meeting on Aldersgate Street in May 1738, to try field preaching. Wesley reluctantly agreed, and the Methodist movement took off. Charles Wesley supplied the hymns.",
      },
      {
        type: "p",
        text: "Whitefield crossed to America in 1739 and toured the colonies from Georgia to New England in 1739–1740. His dramatic voice could reach enormous outdoor crowds; Benjamin Franklin, a skeptic who became his friend and printer, tested how far it carried in Philadelphia. In 1741, Edwards preached “Sinners in the Hands of an Angry God” at Enfield, Connecticut, and listeners cried out in distress. Revival spread among Congregationalists, Presbyterians, Baptists, and, notably, among enslaved and free Black Americans, many of whom first embraced Christianity in this era.",
      },
      { type: "h2", text: "Why was the Great Awakening controversial?" },
      {
        type: "p",
        text: "Not everyone welcomed it. Critics such as the Boston minister Charles Chauncy argued that fainting, shouting, and emotional outbursts were enthusiasm, not grace. Some revivalists, like James Davenport, did encourage excess and even book burning. Supporters, the “New Lights,” were sometimes harsh about “unconverted” ministers. Congregationalists split into Old Lights and New Lights, and Presbyterians divided into Old Side and New Side in 1741 before reuniting in 1758.",
      },
      {
        type: "p",
        text: "Edwards tried to steer between both camps. In Religious Affections (1746) he argued that strong feelings prove nothing either way; the real marks of grace are love for God’s holiness, humility, and a changed life. The revival also exposed theological differences: Whitefield was a Calvinist and Wesley an Arminian, and the two friends publicly disagreed over predestination, a debate explored in [Calvinism vs. Arminianism](/protestantism/calvinism-vs-arminianism).",
      },
      { type: "p", text: "In Britain, the same years brought the Evangelical Revival. Wesley’s societies spread through England, Howell Harris and Daniel Rowland led revival in Wales, and a remarkable awakening came to Cambuslang in Scotland in 1742, where Whitefield preached to vast crowds. Many historians treat these British and American movements as one transatlantic awakening linked by letters, magazines, and traveling preachers." },
      { type: "h2", text: "What was the Second Great Awakening?" },
      {
        type: "p",
        text: "After the Revolution, many church leaders worried that deism and frontier life were draining the young republic of faith. Revival returned in several streams. At Yale, President Timothy Dwight’s preaching led to student conversions in the early 1800s. On the frontier, Presbyterian, Methodist, and Baptist preachers held outdoor sacramental gatherings that grew into camp meetings. The most famous, at Cane Ridge, Kentucky, in August 1801, hosted by Barton W. Stone, drew crowds far larger than any nearby town, with preaching around the clock and intense physical responses.",
      },
      {
        type: "p",
        text: "Methodist circuit riders under Bishop Francis Asbury carried the message on horseback to scattered settlements, and Baptist farmer-preachers planted churches wherever families settled. In western New York, revivals came so often that the region became known as the “burned-over district.”",
      },
      { type: "h2", text: "Who was Charles Finney and what were his “new measures”?" },
      {
        type: "p",
        text: "Charles Grandison Finney (1792–1875) was a lawyer converted in 1821 who became the era’s best-known evangelist. His revivals in upstate New York, especially in Rochester in 1830–1831, drew national attention. Finney used “new measures”: protracted meetings held night after night, the “anxious bench” where seekers came forward, women praying aloud in mixed meetings, and direct, lawyer-like appeals to the will. In Lectures on Revivals of Religion (1835) he argued that a revival is not a miracle but the right use of God-given means.",
      },
      {
        type: "p",
        text: "That claim alarmed many Reformed theologians, who believed revival depends wholly on God’s sovereign grace and who saw in Finney a drift from Calvinist teaching. The debate between “revival” as God’s surprising work and “revivalism” as a method still echoes in evangelical churches.",
      },
      { type: "h2", text: "First vs Second Great Awakening at a glance" },
      {
        type: "ul",
        items: [
          "Timing — First: c. 1730s–1740s; Second: c. 1790s–1840s.",
          "Setting — First: established colonial towns and British cities; Second: frontier settlements, colleges, and growing northern towns.",
          "Leading figures — First: Edwards, Whitefield, the Wesleys, Tennent; Second: Dwight, Stone, Asbury, Finney.",
          "Theology — First: mostly Calvinist, with Wesley’s Arminian wing; Second: increasingly Arminian, stressing human choice.",
          "Methods — First: itinerant and outdoor preaching; Second: camp meetings, protracted meetings, the anxious bench.",
          "Biggest winners — First: New Light Congregationalists, Presbyterians, Baptists; Second: Methodists and Baptists.",
          "Social fruit — First: new colleges and wider evangelical networks; Second: missions, Bible and tract societies, temperance, and abolition.",
        ],
      },
      { type: "h2", text: "How did the Great Awakenings change American churches?" },
      {
        type: "p",
        text: "The revivals created what we now call evangelicalism: a cross-denominational movement centered on conversion, the Bible, the cross, and active faith. They shifted the religious map. Methodists, a tiny group at the Revolution, became the largest American denomination by the mid-1800s, and Baptists were not far behind (see the [Methodist and Wesleyan tradition](/protestantism/methodist-wesleyan-tradition-explained)). The Second Awakening also produced the Stone-Campbell [Restoration movement](/protestantism/restorationist-churches-of-christ). New religious movements outside historic Protestant orthodoxy, such as the Latter-day Saints, also arose in the same burned-over region.",
      },
      {
        type: "p",
        text: "Black Christians built their own institutions. Richard Allen, converted under Methodist preaching, founded the African Methodist Episcopal Church as an independent denomination in 1816, a foundation of the [historically Black Protestant tradition](/protestantism/historically-black-protestant-tradition). The First Awakening helped launch colleges such as the College of New Jersey (Princeton) in 1746.",
      },
      { type: "h2", text: "How did revival lead to missions and abolition?" },
      {
        type: "p",
        text: "Converts wanted to act. In 1806 students at Williams College, sheltering from a storm by a haystack, prayed and committed themselves to foreign missions; their zeal led to the American Board of Commissioners for Foreign Missions in 1810, and Adoniram and Ann Judson sailed for Asia in 1812. Inspired in part by William Carey in Britain, Americans formed Bible, tract, and Sunday school societies. Finney’s converts, including Theodore Dwight Weld, became leading abolitionists, and Oberlin College, where Finney later taught, admitted Black and women students. Revival did not make every Christian an opponent of slavery; churches in the South largely defended it, and major denominations split over the issue in the 1840s. But the conviction that a converted heart must hate injustice gave abolition much of its moral fire.",
      },
      { type: "h2", text: "Why do the Great Awakenings matter today?" },
      {
        type: "p",
        text: "Whenever a church holds an evangelistic service, sings a hymn by Charles Wesley, gives an altar call, or sends missionaries abroad, it is drawing on the Great Awakenings. They also leave honest questions: how to welcome deep emotion without manipulating it, and how to keep God’s grace, not technique, at the center. Edwards’s counsel still helps here: judge a revival not by its noise but by its fruit.",
      },
    ],
  },
  {
    pillar: "protestantism",
    slug: "huguenots",
    title: "Who Were the Huguenots? French Protestants",
    description:
      "The Huguenots were French Calvinists who survived massacre, war, and exile. Learn about St Bartholomew’s Day, the Edict of Nantes, and their global diaspora.",
    keywords:
      "who were the huguenots, huguenots french protestants, st bartholomew's day massacre 1572, edict of nantes 1598, revocation of the edict of nantes, huguenot diaspora",
    published: "2026-11-29",
    updated: "2026-11-29",
    updateNote: "New article: who the Huguenots were and why they scattered across the world.",
    readMinutes: 6,
    sources: [
      { label: "Britannica — Huguenot", url: "https://www.britannica.com/topic/Huguenot" },
      {
        label: "Britannica — Massacre of Saint Bartholomew’s Day",
        url: "https://www.britannica.com/event/Massacre-of-Saint-Bartholomews-Day",
      },
      { label: "Britannica — Edict of Nantes", url: "https://www.britannica.com/event/Edict-of-Nantes" },
      {
        label: "Musée protestant — The Edict of Nantes (1598)",
        url: "https://museeprotestant.org/en/notice/the-edict-of-nantes-1598/",
      },
      { label: "The Huguenot Society of Great Britain and Ireland", url: "https://www.huguenotsociety.org.uk/" },
    ],
    faq: [
      {
        q: "Where does the word “Huguenot” come from?",
        a: "No one knows for certain. The most common theory links it to the German Eidgenossen, “confederates,” the name for Swiss allies of Geneva, filtered through French. Another story ties it to a ghostly King Hugo said to haunt Tours at night, where Protestants met secretly. It began as a nickname used by opponents.",
      },
      {
        q: "Were the Huguenots Calvinists?",
        a: "Yes. French Protestantism drew its theology, church order, and many of its first pastors from John Calvin’s Geneva. The French Confession of Faith of 1559, adopted again at La Rochelle in 1571, was based on a draft by Calvin. Huguenot churches were governed by consistories and synods, a presbyterian system.",
      },
      {
        q: "How many Huguenots died in the St Bartholomew’s Day Massacre?",
        a: "Exact numbers are unknown. Killing began in Paris on August 24, 1572, and spread to other cities over the following weeks. Historians’ estimates differ widely, from a few thousand in Paris to many thousands across France. Whatever the figure, the massacre shattered Huguenot trust in the crown.",
      },
      {
        q: "Are there still Huguenots in France today?",
        a: "Yes. Their descendants form much of French Protestantism today, especially in the Cévennes, Alsace, and parts of the south and west. The main Reformed and Lutheran churches united in 2013 as the United Protestant Church of France. Protestants are a small minority, but they have long been prominent in public life.",
      },
      {
        q: "Am I descended from Huguenots?",
        a: "Many English, Dutch, German, South African, and American families are. Clues include French surnames, sometimes anglicized, and family ties to places like Spitalfields in London, New Rochelle in New York, Charleston in South Carolina, or Franschhoek in South Africa. Huguenot societies in Britain and the United States help with genealogy.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "The Huguenots were French Protestants of the Reformed, or Calvinist, tradition. From the 1550s they formed a large, persecuted minority in Catholic France. They endured the St Bartholomew’s Day Massacre of 1572, won limited toleration in the Edict of Nantes of 1598, and scattered across the world when it was revoked in 1685.",
      },
      {
        type: "ul",
        items: [
          "When: from the 1530s, organized as churches from about 1555",
          "Where: France, especially the south, west, and cities like La Rochelle, Nîmes, and Montauban",
          "Key people: John Calvin, Theodore Beza, Jeanne d’Albret, Admiral Gaspard de Coligny, Henry IV",
          "Key events: French Wars of Religion (1562–1598), St Bartholomew’s Day (1572), Edict of Nantes (1598), Revocation (1685)",
          "Outcome: a major refugee diaspora to the Netherlands, Britain, Germany, Switzerland, South Africa, and the American colonies",
        ],
      },
      { type: "h2", text: "How did Calvin shape the Huguenots?" },
      {
        type: "p",
        text: "Protestant ideas reached France early, through humanist scholars and Luther’s books. But the French king Francis I turned hostile after the Affair of the Placards in 1534, when posters attacking the Mass appeared overnight, even on the door of his bedchamber. Among those who fled was a young lawyer from Noyon named [John Calvin](/protestantism/john-calvin-biography). He dedicated his Institutes of the Christian Religion (1536) to Francis, defending French evangelicals as loyal subjects, not rebels.",
      },
      {
        type: "p",
        text: "From Geneva, Calvin trained and sent pastors back into France, often at great personal risk, and corresponded with congregations meeting in secret. By 1559 French churches were strong enough to hold their first national synod in Paris, adopting the French Confession of Faith and a presbyterian church order. Nobles joined in large numbers, including Jeanne d’Albret, Queen of Navarre, and the Bourbon and Coligny families. That noble support made the Huguenots a political force, which in turn made them a threat in the eyes of the crown and the Catholic League.",
      },
      { type: "p", text: "Huguenot piety had a distinct flavor. Congregations sang the metrical psalms of Clément Marot and Theodore Beza, published in the Genevan Psalter of 1562, and those tunes became battle songs and marks of identity. Psalm 68, “Let God arise,” was known as the Huguenot battle hymn. Families read the Bible at home, and elders of the consistory watched over morals, settled disputes, and cared for the poor." },
      { type: "h2", text: "What were the French Wars of Religion?" },
      {
        type: "p",
        text: "In March 1562, troops of the Catholic Duke of Guise attacked Protestants worshiping in a barn at Wassy, killing dozens. The incident set off a series of eight civil wars that lasted until 1598, interrupted by brief truces. Both sides committed atrocities: Huguenot iconoclasts smashed statues and sometimes killed priests, while Catholic mobs and armies massacred Protestant communities. Religion, noble rivalries, and control of a weak monarchy, led by the queen mother Catherine de’ Medici and her sons, were tangled together.",
      },
      { type: "h2", text: "What happened on St Bartholomew’s Day in 1572?" },
      {
        type: "p",
        text: "In August 1572, Huguenot nobles flooded into Paris for a wedding meant to bring peace: the Protestant Henry of Navarre was marrying the king’s Catholic sister, Marguerite of Valois. Four days later, on August 22, an assassin wounded Admiral Coligny, the Huguenots’ most respected leader. Fearing a Protestant revenge, King Charles IX and his council agreed to strike first.",
      },
      {
        type: "p",
        text: "Before dawn on August 24, St Bartholomew’s Day, soldiers killed Coligny and other leaders, and Parisian mobs then turned on Protestant neighbors. Bodies were thrown into the Seine. Over the next weeks, the killing spread to Lyon, Rouen, Toulouse, Bordeaux, and other towns. Estimates of the dead vary widely. In Rome, Pope Gregory XIII ordered a Te Deum and had a medal struck, believing a Huguenot plot had been foiled; Catholic historians today view the massacre as a grave wrong. Henry of Navarre survived by professing Catholicism under duress, and later returned to Protestantism. For many Huguenots, the lesson was that the crown could not be trusted, and some began writing political theories of resistance to tyranny.",
      },
      { type: "h2", text: "What was the Edict of Nantes?" },
      {
        type: "p",
        text: "Through a tangle of deaths, Henry of Navarre became the heir to the throne and was crowned Henry IV. Unable to win over Catholic Paris, he converted to Catholicism in 1593; the line “Paris is well worth a Mass” is attributed to him, probably apocryphally. In April 1598 he issued the Edict of Nantes. It granted Huguenots freedom of conscience throughout France, public worship in specified towns and noble households, equal access to public offices and universities, special law courts, and a number of fortified towns as security.",
      },
      {
        type: "p",
        text: "The edict was not modern religious freedom; Catholicism remained the state religion, and Protestant worship was barred from Paris itself. But it was one of Europe’s boldest experiments in letting two confessions live under one king, comparable in spirit to the [Peace of Augsburg](/protestantism/peace-of-augsburg) in Germany. It did not last. After Henry IV was assassinated in 1610, Cardinal Richelieu besieged the Huguenot stronghold of La Rochelle (1627–1628), and the Peace of Alès in 1629 stripped the Huguenots of their fortified towns and political power while leaving their worship legal.",
      },
      { type: "h2", text: "Why was the Edict of Nantes revoked in 1685?" },
      {
        type: "p",
        text: "Louis XIV wanted “one king, one law, one faith.” Through the 1670s and 1680s, Protestant churches were closed and professions barred to Huguenots. In the dragonnades, soldiers were billeted in Protestant homes and allowed to abuse families until they converted. Officials reported mass conversions, and in October 1685 the king issued the Edict of Fontainebleau, declaring the Edict of Nantes no longer needed. Pastors had to leave France within two weeks or convert. Lay Protestants were forbidden to emigrate, and those caught fleeing could be sent to the galleys.",
      },
      {
        type: "p",
        text: "Many conformed outwardly and kept their faith in secret. In the mountains of the Cévennes, the Camisards rose in armed revolt from 1702. Others built the “Church of the Desert,” worshiping in remote valleys and caves. Women were held for decades in the Tower of Constance at Aigues-Mortes, where Marie Durand is remembered for the word résister (resist) scratched into its stone. Limited legal toleration returned only with the Edict of Versailles in 1787, and full civil equality came with the French Revolution.",
      },
      { type: "h2", text: "Where did the Huguenots go?" },
      {
        type: "p",
        text: "The great exodus, which Huguenots called the Refuge, spread French Protestant families across the Protestant world. Their arrival gave English the word “refugee,” from the French réfugié.",
      },
      {
        type: "ul",
        items: [
          "The Dutch Republic: the largest single destination, where French-speaking Walloon churches already existed.",
          "England and Ireland: silk weavers settled in Spitalfields in London; others went to Canterbury, Norwich, and Dublin.",
          "Brandenburg-Prussia: the Great Elector’s Edict of Potsdam (1685) invited refugees, who shaped Berlin’s economy and churches.",
          "Switzerland and Geneva: often a first stop before further travel.",
          "South Africa: Huguenots arrived at the Cape in 1688 and helped found the wine country around Franschhoek.",
          "North America: New Rochelle in New York, Charleston in South Carolina, and Manakin Town in Virginia, among others.",
        ],
      },
      {
        type: "p",
        text: "Refugee families included the ancestors of Paul Revere, whose father was born Apollos Rivoire, and of the American statesman John Jay. Within a few generations most Huguenot exiles had joined local Reformed, [Presbyterian](/protestantism/presbyterian-church-tradition-explained), Dutch Reformed, or Anglican congregations, so their story became part of the wider [Reformed and Calvinist tradition](/protestantism/reformed-calvinist-tradition-explained).",
      },
      { type: "h2", text: "What did the Huguenots give the countries that welcomed them?" },
      {
        type: "p",
        text: "Huguenot refugees were often skilled craftspeople, merchants, soldiers, and professionals, and their loss hurt France’s economy. They brought silk weaving, fine silversmithing, watchmaking, papermaking, and banking to their new homes. In Britain and the Netherlands, Huguenot officers served in the armies that opposed Louis XIV. In the Netherlands, they joined the Walloon churches that had earlier welcomed refugees from the Spanish Netherlands, a community shaped by the [Belgic Confession](/protestantism/belgic-confession). Their French churches survived for generations in London, Berlin, Amsterdam, and Charleston, where the French Protestant (Huguenot) Church still holds services.",
      },
      { type: "h2", text: "Why do the Huguenots matter today?" },
      {
        type: "p",
        text: "The Huguenots are a lasting reminder of the cost of faith under hostile power and of the mixed motives that pulled religion and politics together during the [Protestant Reformation](/protestantism/protestant-reformation-history-guide). Their story also tells how a persecuted minority’s skills and convictions blessed the nations that took them in. For Protestants today, especially in places where believers are a minority, the Huguenot word résister still speaks: hold fast to Christ, quietly and faithfully, even when the law turns against you.",
      },
    ],
  },
];
