import type { ContentBlock } from "../articleTypes";

type Section = { h2: string; p: string };

function sections(pairs: Section[]): ContentBlock[] {
  return pairs.flatMap(({ h2, p }) => [
    { type: "h2" as const, text: h2 },
    { type: "p" as const, text: p },
  ]);
}

/** Slug-specific longform only — every heading and paragraph is unique to this URL. */
export const CHRISTIAN_LIVING_LONGFORM: Record<string, ContentBlock[]> = {
  "christian-family-life-biblical-guide": sections([
    {
      h2: "Deuteronomy 6 in a hurried suburb",
      p: "Believers in America absorb a strong individualism. Worship around the kitchen table answers the cult of self-sufficiency with a sense of covenant belonging. Begin from your real starting point, not the polished version other parents post online.",
    },
    {
      h2: "Family worship with spilled juice on the floor",
      p: "Imagine a Friday evening at seven: phones in a basket, lamps low, a teen rolling eyes, a toddler knocking over a cup. You still read eight verses of Luke. It counts. The Reformers never guaranteed refined silence—just steady, faithful repetition.",
    },
    {
      h2: "Praying honestly over overdue notices",
      p: "Money pressure can split a marriage, so family devotions must never turn into a show that hides the foreclosure warning on the counter. Pray plainly about the bills. That is why churches have deacons. Children learn real faith watching parents weep without turning on God.",
    },
    {
      h2: "Two-language worship in Korean and Latino homes",
      p: "Immigrant households often blend Spanish and English in their prayers, and Korean families may learn the Westminster catechism in both languages. Assuming English is the only proper tongue hurts fellow believers. Welcoming others means being patient with language.",
    },
    {
      h2: "When church leaders need to step inside",
      p: "Discipline reaches into the household when pornography or physical abuse is being hidden. Elders should come and visit. Children discover that their safety matters, because the gospel guards bodies too.",
    },
    {
      h2: "Quiet kitchens after the kids move out",
      p: "Once the children leave, the house can feel hollow; set up a monthly dinner with your grown kids. A grandparent’s faith outlasts any career. Tell the stories of how God provided before memory loss erases the details.",
    },
    {
      h2: "A prayer board on the fridge",
      p: "List prayer needs on the refrigerator door. Mark answered ones with bright markers. Children notice that God hears.",
    },
    {
      h2: "Quick blessings for single parents",
      p: "A worn-out single parent has not failed. A ten-second blessing at the front door is better than guilt about missing the hymn.",
    },
    {
      h2: "Holiday peacemaking among grown siblings",
      p: "Grown siblings can turn Christmas into a battlefield—sort things out before December. Take turns hosting fairly.",
    },
    {
      h2: "Long-distance faithfulness at home",
      p: "Family life is a long race of obedience, not a picture-perfect board online.",
    },
  ]),
  "growing-faith-in-hard-seasons": sections([
    {
      h2: "Edwards and Lewis knew empty wells",
      p: "Spiritual dryness marks whole chapters of Christian biography. Edwards felt numb; Lewis cared for a dying wife. You are not broken goods—you are a human being.",
    },
    {
      h2: "Count mercies without pretending",
      p: "Write down ten signs of God’s grace without denying the pain, even when your feelings scoff at the list.",
    },
    {
      h2: "Sing while your heart feels frozen",
      p: "Music gets past numb emotions. Off-key singing still counts.",
    },
    {
      h2: "One park, four seasons of hope",
      p: "Creation preaches—walk the same park each week and watch the seasons echo resurrection.",
    },
    {
      h2: "Fasting that confesses need",
      p: "Fasting announces your dependence while the cupboard mocks you.",
    },
    {
      h2: "Pray the psalms of complaint",
      p: "Learn the lament psalms by heart until your grievances turn into prayers.",
    },
    {
      h2: "Groups where “I hate this” is allowed",
      p: "Forced cheerfulness in small groups shuts sufferers up; look for one friend who lets you say \"I hate this\" and then sits quietly with you.",
    },
    {
      h2: "Taking insulin is not doubt",
      p: "Medication is not unbelief, any more than insulin is.",
    },
    {
      h2: "Communion even when it feels flat",
      p: "Come back to the Lord’s Supper each week even when it seems flavorless—Christ meets you there regardless of feeling.",
    },
    {
      h2: "When the thorn stays",
      p: "Some hard seasons pass; some thorns stay. Either way, they teach that Christ is enough.",
    },
  ]),
  "biblical-wisdom-for-relationships": sections([
    {
      h2: "Lonely with a thousand online friends",
      p: "America’s loneliness crisis reaches church members whose friend lists run into the thousands. Commit each year to two in-person friendships.",
    },
    {
      h2: "Put roommate agreements in writing",
      p: "Before moving in, roommates should sign an agreement covering bills, guests, and quiet hours.",
    },
    {
      h2: "Listen at work before you speak",
      p: "Witness on the job starts with months of listening before any proclaiming.",
    },
    {
      h2: "Accountability on dating apps",
      p: "Using dating apps calls for a trusted friend who reviews the profiles with you.",
    },
    {
      h2: "Discretion for engaged friends",
      p: "Bridesmaids and groomsmen who counsel the couple agree to keep confidences.",
    },
    {
      h2: "Property-line disputes and peacemakers",
      p: "Arguments with neighbors over fences damage your witness; a mediator costs far less than a lawsuit.",
    },
    {
      h2: "Driving newcomers to the DMV",
      p: "New immigrant neighbors often need a ride to the DMV; friendship comes before pamphlets.",
    },
    {
      h2: "Forgiving colleagues without strings",
      p: "Forgive coworkers without expecting a career favor in return.",
    },
    {
      h2: "Blocking trolls is not cowardice",
      p: "Block the trolls; staying silent is not a failure of nerve.",
    },
    {
      h2: "Budget time for people",
      p: "Friendships take time—plan the hours the way you plan money.",
    },
  ]),
  "everyday-discipleship-christian-life": sections([
    {
      h2: "A prayer when the alarm rings",
      p: "Monday worship starts with a prayer at the alarm.",
    },
    {
      h2: "A lunch walk with no earbuds",
      p: "Now and then, take a midday walk without a podcast—notice the world God loves.",
    },
    {
      h2: "Truthful expense reports",
      p: "An honest expense report pleases the Lord more than a big offering paid for with pilfered supplies.",
    },
    {
      h2: "Labor disputes without reflexive loyalties",
      p: "Strikes raise moral questions; ask God for wisdom instead of picking a side by default.",
    },
    {
      h2: "Deep roots at one charity",
      p: "Serve every quarter at the same charity so relationships can grow deep.",
    },
    {
      h2: "Yard sales for missions",
      p: "Audit your belongings yearly; a yard sale can fund missionaries.",
    },
    {
      h2: "Check the news once a day",
      p: "Read the headlines once daily; outrage is not a fruit of the Spirit.",
    },
    {
      h2: "Rest on the Lord’s Day",
      p: "A Sunday afternoon nap is a gift, not sloth.",
    },
    {
      h2: "A nightly review",
      p: "At day’s end, ask: where did I see Christ today?",
    },
    {
      h2: "Rest as obedience",
      p: "Get eight hours of sleep—exhaustion proclaims no good news.",
    },
  ]),
  "christian-marriage-biblical-principles": sections([
    {
      h2: "Postpone the wedding when warning signs appear",
      p: "When red flags show up, a longer engagement is wise; it takes courage to delay.",
    },
    {
      h2: "The rehearsal as pastoral care",
      p: "A wedding rehearsal is shepherding, not stage production.",
    },
    {
      h2: "Money talks over coffee",
      p: "Meet monthly about the budget over coffee, not with accusations at midnight.",
    },
    {
      h2: "Written limits with in-laws",
      p: "Put boundaries with in-laws in writing, and sign them if necessary.",
    },
    {
      h2: "Infertility without easy promises",
      p: "Couples facing infertility need the church’s prayers, not a guaranteed miracle every Sunday.",
    },
    {
      h2: "Giving names to children lost in miscarriage",
      p: "Grieving a miscarriage often means naming the child who was lost.",
    },
    {
      h2: "Software for accountability",
      p: "For many recovering from pornography, accountability software is not optional.",
    },
    {
      h2: "Holding hands in the hospital",
      p: "Elderly spouses clasp hands by a hospital bed; the covenant becomes visible.",
    },
    {
      h2: "Divorce questions belong with elders",
      p: "Grounds for divorce call for a panel of elders, not opinions from online forums.",
    },
    {
      h2: "Remarriage that honors the children’s past",
      p: "A second marriage respects what came before without erasing the children’s history.",
    },
  ]),
  "faith-and-mental-health": sections([
    {
      h2: "988 signs in church restrooms",
      p: "The 988 lifeline saves lives—post the number in church restroom stalls.",
    },
    {
      h2: "A counselor directory in the foyer",
      p: "A list of therapists in the church foyer lowers stigma.",
    },
    {
      h2: "Antidepressants alongside prayer",
      p: "Prayer and Prozac work side by side.",
    },
    {
      h2: "Sabbaticals for worn-out pastors",
      p: "Exhausted pastors need extended rest, not ovations.",
    },
    {
      h2: "Equipping parents on teen anxiety",
      p: "Widespread teen anxiety calls for training evenings for parents.",
    },
    {
      h2: "Anxiety disorder or the Spirit’s conviction?",
      p: "Telling GAD apart from conviction takes skilled discernment.",
    },
    {
      h2: "Hallucinations need a psychiatrist",
      p: "Seeing or hearing things that are not there needs psychiatric care right away.",
    },
    {
      h2: "Monthly groups after a suicide",
      p: "Survivors of suicide loss can gather in a support group every month.",
    },
    {
      h2: "Verses beside therapy assignments",
      p: "Memorize Scripture alongside your counseling homework.",
    },
    {
      h2: "Christ understands mind and soul",
      p: "Our hope: Christ knows both the brain and the soul.",
    },
  ]),
  "teaching-kids-the-bible-at-home": sections([
    {
      h2: "Wiggly toddlers are fine",
      p: "Little ones squirm—allow it.",
    },
    {
      h2: "Act out parables with props",
      p: "Grade-schoolers can act out parables using towels and flashlights.",
    },
    {
      h2: "Welcome teenage questions",
      p: "Teens question it all—treat their questions as a good sign.",
    },
    {
      h2: "Treats for memorizing Scripture",
      p: "Memory charts can reward verses with ice cream rather than only money.",
    },
    {
      h2: "Catechism with grandparents by video",
      p: "Grandparents can lead catechism over a video call.",
    },
    {
      h2: "VBS supports, never substitutes",
      p: "Vacation Bible School backs up parents in summer; it does not take their place.",
    },
    {
      h2: "Classical music at homework time",
      p: "Playing classical music during homework helps build focus.",
    },
    {
      h2: "Violent games and talking about evil",
      p: "Restrict shooter games, and talk about evil from Scripture when tragic news hits.",
    },
    {
      h2: "Psalms in the college care package",
      p: "Tuck a few Psalms into care packages for college students.",
    },
    {
      h2: "Saying sorry for harsh religion",
      p: "Grown children value an apology for a heavy-handed religious upbringing.",
    },
  ]),
  "bible-verses-about-forgiveness": sections([
    {
      h2: "Pray Psalm 51 before you confront",
      p: "Before confronting anyone, pray through Psalm 51.",
    },
    {
      h2: "Letters to an abuser you never send",
      p: "Write an unsent letter to the person who abused you, handing your bitterness to God.",
    },
    {
      h2: "The Lord’s Table after a feud",
      p: "When a family conflict ends, mark it by sharing communion.",
    },
    {
      h2: "Joseph waited years for reunion",
      p: "Joseph’s reconciliation took years—there is no calendar shortcut.",
    },
    {
      h2: "Seventy times seven is not arithmetic",
      p: "Jesus’ “seventy times seven” is an exaggeration aimed at anyone keeping a tally.",
    },
    {
      h2: "Elders as mediators when churches divide",
      p: "Church splits call for mediation by elders.",
    },
    {
      h2: "Forgiving leaders without blind trust",
      p: "You can forgive national leaders without trusting them naively.",
    },
    {
      h2: "Conversations about cosigned loans",
      p: "Forgiveness talks over a cosigned student loan.",
    },
    {
      h2: "Careful reunions for adoptees",
      p: "Adult adoptees should approach reunions with care.",
    },
    {
      h2: "How much you were forgiven",
      p: "God pardoned you at a boundless price—keep that scale in view.",
    },
  ]),
  "bible-verses-for-grief": sections([
    {
      h2: "Funerals that point to Christ",
      p: "A funeral message should lift up Jesus, not present the deceased as a savior.",
    },
    {
      h2: "Wind beside the grave",
      p: "A breeze at the graveside recalls that every breath is a gift.",
    },
    {
      h2: "Anniversary meals for widows",
      p: "Host dinners for widows on their anniversaries.",
    },
    {
      h2: "Drawings from grieving children",
      p: "Let children draw pictures of the one who died for a memorial wall.",
    },
    {
      h2: "Grief is not a contest",
      p: "Don’t measure one loss against another.",
    },
    {
      h2: "Hospice chaplains and pastors together",
      p: "Hospice chaplains work hand in hand with local pastors.",
    },
    {
      h2: "Groups after a sudden death",
      p: "Support groups for sudden loss run for eight weeks.",
    },
    {
      h2: "Verse cards for the pocket",
      p: "Mourners can carry Scripture printed on small cards.",
    },
    {
      h2: "Lament during Holy Week",
      p: "Holy Week lament services follow the pattern of Good Friday.",
    },
    {
      h2: "Let tears come before Easter",
      p: "Resurrection hope never cancels tears.",
    },
  ]),
  "bible-verses-about-marriage-and-love": sections([
    {
      h2: "Preach covenant before the kiss",
      p: "A wedding sermon should explain the covenant before the couple kisses.",
    },
    {
      h2: "Writing vows from Scripture",
      p: "Compose your own vows after studying the Bible together.",
    },
    {
      h2: "Mentors for engaged couples",
      p: "Engaged couples meet with mentors once a month.",
    },
    {
      h2: "Song of Songs in premarital class",
      p: "Read the Song of Solomon with maturity in premarital classes.",
    },
    {
      h2: "Open finances before the ring",
      p: "Be transparent about money before buying rings.",
    },
    {
      h2: "Purity with a partner in accountability",
      p: "Keep purity commitments with someone holding you accountable.",
    },
    {
      h2: "Interfaith couples and future children",
      p: "Couples of different faiths should talk about children before paying a venue deposit.",
    },
    {
      h2: "Reread Ephesians 5 each year",
      p: "Read Ephesians 5 again on every anniversary.",
    },
    {
      h2: "Colossians 3 at bedtime",
      p: "In conflict, read Colossians 3 before going to sleep.",
    },
    {
      h2: "A marriage the neighbors notice",
      p: "Love in a marriage shows Christ to the neighbors who are watching.",
    },
  ]),
};
