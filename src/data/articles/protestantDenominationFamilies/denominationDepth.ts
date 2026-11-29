import type { ContentBlock } from "../../articleTypes";

/**
 * Extra sections appended to denomination family guides—unique per slug (no shared footer).
 */
export const DENOMINATION_FAMILY_DEPTH: Record<string, ContentBlock[]> = {
  "lutheran-church-tradition-explained": [
    { type: "h2", text: "The Book of Concord in the pew" },
    {
      type: "p",
      text: "Confirmation students still memorize Small Catechism answers on the Creed, the Lord's Prayer, and the sacraments. The Formula of Concord ended sixteenth-century quarrels over Christ's presence and the will after justification. A guest pastor may preach Romans while quoting Luther on Galatians, and confessional hearers expect the sermon to agree with the documents he has subscribed, not merely sound similar.",
    },
    { type: "h2", text: "Law and gospel in rhythm" },
    {
      type: "p",
      text: "Lutheran sermons move from law that accuses to gospel that promises, so hearers meet Christ for sinners instead of vague moralism. ELCA parishes may stress public witness; LCMS educators stress inerrancy in training pastors. Both keep weekly communion in many congregations, which surprises visitors who think only Rome does that.",
    },
    {
      type: "p",
      text: "Set Lutheran justification beside [core Protestant doctrines](/protestantism/core-protestant-doctrines), and compare its hymns with grace teaching in the [Methodist Wesleyan](/protestantism/methodist-wesleyan-tradition-explained) family.",
    },
  ],
  "reformed-calvinist-tradition-explained": [
    { type: "h2", text: "TULIP minus the caricature" },
    {
      type: "p",
      text: "The Canons of Dort set out election to console persecuted churches, not to feed pride. Dutch Reformed ministers still preach Heidelberg's first question, where misery, deliverance, and gratitude shape the Christian life. American Calvinists may argue supralapsarian order at a conference and then share the Lord's Table together.",
    },
    { type: "h2", text: "Common grace and cultural work" },
    {
      type: "p",
      text: "Abraham Kuyper's \"every square inch\" claim sent Reformed believers into universities, unions, and studios. Strict regulative-principle parishes sing only psalms, while urban plants use hymns and screens but keep expository preaching. Korean presbyteries keep multiplying as Europe's state churches shrink: one set of confessions, two demographic stories.",
    },
  ],
  "presbyterian-church-tradition-explained": [
    { type: "h2", text: "How an appeal moves" },
    {
      type: "p",
      text: "A member can appeal a session ruling to presbytery, which may examine the doctrine or discipline involved. General Assembly committees study sexuality, war, and property fights, and connectionalism moves money and ministers between small towns and seminaries. The PCA plants fast in Sun Belt suburbs, while PC(USA) churches dispute property after realignments.",
    },
    { type: "h2", text: "Formation and mission" },
    {
      type: "p",
      text: "The Westminster Shorter Catechism once taught Americans to read as it taught doctrine. Today Presbyterian Disaster Assistance and overseas partners bring relief to Haiti, Malawi, and migrant camps. Visitors might ask how elders keep the gospel clear when political petitions reach the session.",
    },
  ],
  "baptist-church-tradition-explained": [
    { type: "h2", text: "Soul competency and church democracy" },
    {
      type: "p",
      text: "Roger Williams bound religious liberty in Rhode Island to believer's baptism. Southern Baptists decide matters by messengers, and churches fund seminaries and missions through cooperative giving. An Independent Baptist storefront may refuse those boards and still preach the same text from Romans 3.",
    },
    { type: "h2", text: "Baptism and the table" },
    {
      type: "p",
      text: "Most Baptists treat believer's immersion as an ordinance rather than a regenerating sacrament. Closed communion guards a regenerate membership, while open communion welcomes all who confess Christ, so ask before you take the elements. Reformed Baptists, under the 1689 Confession, join Calvinist doctrine with believer's baptism.",
    },
    {
      type: "p",
      text: "Triangulate with [Anabaptist](/protestantism/anabaptist-mennonite-tradition-explained) peace ethics and the pattern debates among [Restorationist](/protestantism/restorationist-churches-of-christ) churches.",
    },
  ],
  "anabaptist-mennonite-tradition-explained": [
    { type: "h2", text: "The Sermon on the Mount as public ethic" },
    {
      type: "p",
      text: "Anabaptists treat love of enemies as church policy, so conscientious objection is more than private feeling. Zurich drowned Felix Manz in 1527 for rebaptizing; today Mennonite Central Committee reports on water projects in drylands, carrying the same gospel memory. Assimilated urban Mennonites write peace theology while Old Order neighbors farm without electricity.",
    },
    { type: "h2", text: "Baptism as a vow to the church" },
    {
      type: "p",
      text: "Baptism follows teaching and shared discernment, and the congregation pledges to disciple each new member. Guests should know membership means accountability: plain dress is optional, likeness to Christ is not.",
    },
  ],
  "anglican-episcopal-tradition-explained": [
    { type: "h2", text: "Lex orandi, lex credendi" },
    {
      type: "p",
      text: "How Anglicans pray each week shapes what they believe. In the Episcopal prayer book, Rite I keeps “thee” while Rite II updates the wording yet keeps Cranmer's cadence. Nigeria's Anglicans now outnumber England's, and Sydney evangelicals wear robes while holding to an inerrant Bible.",
    },
    { type: "h2", text: "A wide sacramental range" },
    {
      type: "p",
      text: "Low-church evangelicals affirm Christ's real spiritual presence; Anglo-Catholics cense the altar. Both pray the same lectionary psalms. Before visiting a TEC or ACNA parish, read its own statement on marriage and Scripture rather than assuming the Communion is uniform.",
    },
  ],
  "methodist-wesleyan-tradition-explained": [
    { type: "h2", text: "The Wesleyan quadrilateral in practice" },
    {
      type: "p",
      text: "Scripture is the norm for Methodist ethics, with tradition, reason, and experience guiding its pastoral use; scholar Albert Outler later coined the term. Conference votes shape the United Methodist Book of Discipline, and the Global Methodist Church formed when sexuality disputes broke the old connection. African members may soon outnumber Americans.",
    },
    { type: "h2", text: "Means of grace" },
    {
      type: "ul",
      items: [
        "Works of piety: prayer, fasting, the Lord's Supper, Scripture.",
        "Works of mercy: visiting prisoners, feeding the poor, the abolitionist legacy.",
        "Societies and class meetings: accountability in small groups.",
        "Sanctifying grace: love for God and neighbor deepening after justification.",
      ],
    },
  ],
  "congregational-church-tradition-explained": [
    { type: "h2", text: "From the Mayflower to the voting pew" },
    {
      type: "p",
      text: "New England Congregationalists covenanted whole towns around meetinghouses, and each church called its own pastor without a bishop. Pilgrims and Puritans differed on church purity yet both voted as congregations. Andover Seminary graduates carried voluntary societies abroad along with the gospel.",
    },
    { type: "h2", text: "The United Church of Christ now" },
    {
      type: "p",
      text: "The UCC unites Congregational, Evangelical, and Reformed streams, pairing local autonomy with national advocacy. National bodies pass resolutions, but congregations still choose their preachers. For contrast, see [Presbyterian connectionalism](/protestantism/presbyterian-church-tradition-explained).",
    },
  ],
  "moravian-church-unitas-fratrum": [
    { type: "h2", text: "Daily Texts and heart piety" },
    {
      type: "p",
      text: "Moravians still publish daily watchwords pairing an Old Testament and a New Testament verse, Pietism in pocket size. In Winston-Salem, brass bands wake the streets before the Easter sunrise service. Devotion to Christ's wounds can sound sentimental until you read of the costly missions sent from Herrnhut.",
    },
    { type: "h2", text: "Unity without empire" },
    {
      type: "p",
      text: "Early missionaries bargained with planters for access to enslaved Caribbeans, a compromised history the church now studies honestly. Love feast cups are shared with no sacramental claim, while communion remains distinct and reverent.",
    },
  ],
  "quaker-friends-church-tradition": [
    { type: "h2", text: "Testimonies as public theology" },
    {
      type: "p",
      text: "Many yearly meetings weigh decisions by SPICES: Simplicity, Peace, Integrity, Community, Equality, Stewardship. Civil rights organizer Bayard Rustin, raised among Friends, brought Quaker nonviolence into national politics. Evangelical Friends publish Scripture resources, while liberal unprogrammed meetings may reject creeds outright.",
    },
    { type: "h2", text: "Clearness committees" },
    {
      type: "p",
      text: "A member discerning marriage, career, or membership is surrounded with prayerful listening, not interrogation. Business meetings seek unity, and recorded ministers speak when the gathering senses Christ leading.",
    },
  ],
  "restorationist-churches-of-christ": [
    { type: "h2", text: "A hermeneutic of silence" },
    {
      type: "p",
      text: "Restorationists ask whether the New Testament authorizes organs, fellowship kitchens, or missionary societies. Sincere believers read silence differently: as prohibition, or as liberty. Church of Christ schools such as Harding University still teach preachers Alexander Campbell's life and thought.",
    },
    { type: "h2", text: "Invitation and baptism in one hour" },
    {
      type: "p",
      text: "In many congregations the invitation leads straight to the baptistry for immersion \"for remission of sins,\" phrasing outsiders find odd but members hear as Acts 2:38 preaching. Communion trays passed every week underline weekly gospel proclamation.",
    },
  ],
  "seventh-day-adventist-tradition": [
    { type: "h2", text: "The sanctuary teaching after 1844" },
    {
      type: "p",
      text: "Adventists teach that William Miller misread what Daniel 8:14 foretold: October 22, 1844 began Christ's cleansing ministry in a heavenly sanctuary, not his return to earth. Investigative judgment names a pre-Advent review in heaven confirming who abides in Christ. Critics find it peculiar; Adventists hear Daniel, Hebrews, and Revelation woven together. Work through [how to study a Bible passage](/bible-study/how-to-study-a-bible-passage) before arguing headlines.",
    },
    { type: "h2", text: "Ellen G. White and the Spirit of Prophecy" },
    {
      type: "p",
      text: "White's visions shaped Sabbath schools, hospital diets, and education policy. Official teaching calls her writings a lesser light leading to Scripture, not added canon. Members still debate how to apply her counsel on dress, diet, and last-day events, and pulpits vary in how often they quote her.",
    },
    { type: "h2", text: "The three angels' messages" },
    {
      type: "ul",
      items: [
        "First angel: fear God and worship the Creator (Revelation 14:6–7), linked to the Sabbath memorial.",
        "Second angel: Babylon's fall, a warning about oppressive religious systems.",
        "Third angel: warning against beast worship; the saints persevere through the final crisis.",
      ],
    },
  ],
  "pietist-tradition-evangelical-protestantism": [
    { type: "h2", text: "Collegia pietatis are everywhere" },
    {
      type: "p",
      text: "Spener wanted laypeople reading Scripture aloud together at home, not just hearing sermons. Wesley's bands, Confessing Church circles under Hitler, and suburban women's Bible studies share that impulse. Pietists distrusted dry orthodoxy yet seldom left the Protestant confessions.",
    },
    { type: "h2", text: "A narrow bridge to fundamentalism" },
    {
      type: "p",
      text: "Halle's missionaries resisted moral laxity, and the later fundamentalist-modernist fights kept Pietist biblicism but lost its warmth. Evangelicals today must tell which Pietist roots feed mission and which wither into anti-intellectualism.",
    },
  ],
  "pentecostal-church-tradition-explained": [
    { type: "h2", text: "Spirit baptism and mission" },
    {
      type: "p",
      text: "Classical Pentecostals teach tongues as the initial evidence of Spirit baptism, which empowers witness; the Assemblies of God keeps the phrase in doctrine while allowing pastoral flexibility. In healthy churches, healing lines and altar calls follow careful teaching on substitutionary atonement.",
    },
    { type: "h2", text: "The Global South's weight" },
    {
      type: "p",
      text: "Brazil's Assemblies, Nigeria's Redeemed Christian Church of God, and the Philippines' Jesus Is Lord Church dwarf the membership of historic U.S. headquarters. Immigration reshapes American worship too, with Spanish, Korean, and Haitian Creole services in one building.",
    },
  ],
  "holiness-movement-nazarene-wesleyan": [
    { type: "h2", text: "Second-blessing vocabulary" },
    {
      type: "p",
      text: "Phoebe Palmer urged seekers to lay their consecration on the altar and claim holiness by faith, a method Wesley might not recognize but one that sparked revival. The Nazarene Articles of Faith keep entire sanctification while affirming justification by grace through faith.",
    },
    { type: "h2", text: "Schools and world mission" },
    {
      type: "p",
      text: "Nazarene schools train nurses and pastors side by side, holiness put to work in service. Wesleyan congregations from the Philippines to Appalachia share holiness camps and an abolitionist memory.",
    },
  ],
  "charismatic-movement-protestant": [
    { type: "h2", text: "Keeping your label" },
    {
      type: "p",
      text: "In the 1970s Lutherans, Episcopalians, and Baptists spoke in tongues without amending denominational bylaws, while Vineyard and renewal conferences supplied missing theology. Now Anglican charismatics may lift hands at Evensong and Lutheran charismatics keep lectionary preaching.",
    },
    { type: "h2", text: "Discernment within experience" },
    {
      type: "p",
      text: "Paul's order in 1 Corinthians 14 works as a manual: prophecy weighed, tongues interpreted, love above gifts. Skip exegesis and you breed novelty; flee experience and you breed dryness.",
    },
  ],
  "neo-pentecostal-tradition-explained": [
    { type: "h2", text: "Cell groups and apostolic oversight" },
    {
      type: "p",
      text: "Neo-Pentecostalism spreads through home cells, apostle-style oversight, and rapid planting; Brazil's Universal Church and African megachurches broadcast healing while navigating politics. Titles like apostle and prophet serve as leadership roles, not creedal additions.",
    },
    { type: "h2", text: "The pull of prosperity" },
    {
      type: "p",
      text: "Seed-faith giving and spectacular buildings draw seekers, but sober teachers recall that Pentecost launched mission, not material guarantees. For doctrinal guardrails, compare classical [Pentecostal](/protestantism/pentecostal-church-tradition-explained) confessions.",
    },
  ],
  "historically-black-protestant-tradition": [
    { type: "h2", text: "Freedom church institutions" },
    {
      type: "p",
      text: "Richard Allen's Mother Bethel AME and Charles Mason's COGIC rose because White Protestant doors shut. Black Baptist conventions fund their own seminaries, pension boards, and voter education. One service can hold long prayers, shouted praise, and lament.",
    },
    { type: "h2", text: "Social gospel and Scripture" },
    {
      type: "p",
      text: "Exodus liberation language shaped civil rights preaching, and Jeremiah's justice laments sit beside sermons on Pauline grace. Pew's \"Historically Black Protestant\" category groups cultural solidarity across doctrinal diversity, so read the local church's statement.",
    },
  ],
  "independent-nondenominational-churches": [
    { type: "h2", text: "Who governs behind the sign" },
    {
      type: "p",
      text: "Many nondenominational megachurches run elder boards borrowed from Baptist polity while their branding hides any affiliation. Multisite video preaching centralizes theology, so satellites inherit whatever the senior pastor teaches on baptism or spiritual gifts.",
    },
    { type: "h2", text: "Creeds out of sight" },
    {
      type: "p",
      text: "No denominational name does not mean no doctrine. Statements of faith sit on church websites, often Calvinist, charismatic, or seeker-focused. The [main Protestant denominations hub](/protestantism/main-protestant-denominations-explained) helps you name what a church actually teaches.",
    },
  ],
};

// Seventh-day Adventist expansion (part 2 — kept separate to avoid one giant paragraph block)
DENOMINATION_FAMILY_DEPTH["seventh-day-adventist-tradition"].push(
  { type: "h2", text: "Sabbath from creation to final rest" },
  {
    type: "p",
    text: "Adventists root seventh-day rest in the creation Sabbath of Genesis, not merely in Israel's ceremonial law. Worship from Friday sundown to Saturday sundown shapes family time, nature walks, and church potlucks. They see Sunday observance as post-apostolic custom, not a divine change to the commandment.",
  },
  { type: "h2", text: "Conditional immortality and resurrection hope" },
  {
    type: "p",
    text: "Adventists teach that the dead sleep until the resurrection and reject eternal conscious torment, keeping hell debates alive with wider evangelicalism. Funeral sermons stress waking to Christ at the last trumpet, binding Advent hope to 1 Thessalonians 4.",
  },
  { type: "h2", text: "The health message and Loma Linda" },
  {
    type: "ul",
    items: [
      "Whole-person stewardship: the body as temple shapes diet, exercise, and rest.",
      "John Harvey Kellogg's Battle Creek sanitarium shaped the Kellogg brothers' experiments.",
      "Loma Linda, home to a major Adventist medical center, is a focal point of Blue Zone research on long life.",
      "Many members are vegetarian; few congregations require it for membership.",
    ],
  },
  { type: "h2", text: "Sabbath School and global publishing" },
  {
    type: "p",
    text: "Before the main service, classes in Accra, Manila, and Texas study the same quarterly lesson. Adventist Review, Hope Channel, and mission colleges have grown faster than some older Protestant boards, and Pathfinder clubs mix camping with creation care.",
  },
  {
    type: "p",
    text: "Locate this family on the map through [main Protestant denominations](/protestantism/main-protestant-denominations-explained), then compare baptism and Sabbath with [Baptist](/protestantism/baptist-church-tradition-explained) and [Lutheran](/protestantism/lutheran-church-tradition-explained) neighbors.",
  }
);
