# How we write, and how we prove what we say

Read by the daily writer (`daily.md`). In December 2026 two readers wrote to our sister site guidecatholic.com: one said a page sounded like a machine, and a priest corrected a date. Both were right. These rules exist so that neither happens here. The checker applies part of them; you apply all of them.

# Part 1. Write like a person who knows the subject

Before writing, answer three questions for yourself: who is reading, what do they want to know, and what do I know now that they do not? If you cannot answer the third, you have not read enough. Go back to the sources.

**The first sentence answers the reader.** Someone who asks "When is the Feast of the Holy Family?" gets the date first. Do not describe the reader ("Catholics who seek..."), the subject's importance or what the page will do. Each section starts the same way, with a fact, an answer or something to do.

**Bad.** This paragraph was on a sister site:

> Catholics approaching Christmas solemnity and octave home prayer need clarity before sentiment. Stephen's blood follows Bethlehem's song. The Roman Rite already orders the season; home prayer should echo the altar, not compete with it. John's love follows Stephen's courage.

It has 40 words and no information. A reader who did not know who Stephen was still does not. Every sentence is a slogan: "X before Y", "X follows Y", "X orders Y", "X, not Y".

**Good.** The same subject, told to someone:

> The day after Christmas the vestments are red, because December 26 is the feast of St. Stephen, the first Christian to be killed for his faith. He was one of the seven men chosen to help the apostles care for widows in Jerusalem. As he was being stoned he prayed for the men who were killing him (Acts 7), as Jesus had done on the cross.

More pairs:

| Bad | Good |
| --- | --- |
| Depth beats a cluttered checklist. | Choose one of these prayers and keep it all week. |
| Holy Family is anchored in Scripture and living Tradition. | Luke says that Jesus went back to Nazareth with Mary and Joseph and was subject to them (Luke 2:51). |
| Receive the Eucharist as medicine, not reward. | You do not have to deserve Communion. You do need to be free of mortal sin, so go to confession first if you are not. |
| The mystery is stable; the believer is not. | (Cut it. It says nothing the reader can use.) |
| Eucharist means thanksgiving before turkey or tamales. | "Eucharist" comes from the Greek word for thanksgiving. |

**Habits the checker refuses**

- "X before Y", "X beats Y", "X's this follows Y's that": say who did what, and why it matters.
- "X, not Y", "not just X but Y", "rather than Y": at most three times in a page, and only to correct a mistake people really make.
- Two short halves around a semicolon: at most twice in a page.
- Three or more sentences of seven words or fewer in a row.
- Openings that give nothing: "Few feasts...", "There is something...", "Throughout history...", "This guide explains...".
- Figures that hide the lack of a fact: "echo the altar", "a stream older than", "invites us to reflect", "reminds us that", "deeply rooted", "timeless".
- The same sentence twice in a page, or a sentence that would fit any other verse, church or person if you changed the name.

**An improved page is one text.** The rules of this part apply to every paragraph of it, also to the ones you did not write, and the checker reads them all. A long page may have a few more contrasts and balanced halves, one for every 400 words. The checker knows only some patterns: read each old paragraph aloud too, and rewrite the ones made for effect ("Their journey is ours: to seek, to find, to worship"; "What star has God given me?"). Keep Scripture, liturgical texts, the Catechism, prayers and facts already proven as they are.

**Read it aloud.** The checker finds only patterns it knows. After it prints OK, read the whole text as if to a friend after church. Rewrite any sentence you would not say to them, and any sentence after which they would ask "meaning what?". Do not replace one trick with another to pass the check.

**Prayers** are another kind of text: they may be short, balanced and repeated. The checker leaves out paragraphs that speak to God or end in Amen. The text around a prayer follows the rules above.

# Part 2. Prove every fact, in a separate step

Writing and checking are two jobs. Finish the text first. Then stop being the writer: you are now an editor who trusts nothing in it.

**What needs a proof:** every date and year, person, council, confession and its article, what a church teaches or practices, number of members, percentage, meaning of a Greek or Hebrew word, and quotation.

1. `npm run -s daily facts` prints the sentences without a proof. Also look for facts it did not notice.
2. For each one **open the source again, now**. Do not rely on memory, on your notes, or on a search result's summary.
3. Read the sentences around the one you will copy. Does the page say what our sentence says, with the same subject, the same place and the same time? If it says less, make our sentence say less.
   "He joined the Dominicans in 1222" is not proven by "he had returned from Italy in 1222": the year is there, and the event is another. A rule "in the United States" is not proven by the general law: it needs a source of the United States.
4. Write the proof in the field `facts`, a list, of `daily/new.json`, `daily/improve.json` or `daily/renew.json`. It never appears on the site:

```json
{
  "claim": "The Augsburg Confession teaches that children are to be baptized.",
  "source": "https://bookofconcord.org/augsburg-confession/of-baptism/",
  "evidence": "through Baptism is offered the grace of God, and that children are to be baptized",
  "scope": "one church or confession"
}
```

- `claim`: the whole sentence of our text, exactly as the reader sees it, or at least most of it. It may be a list, when the text says the same thing in more than one place. A table row is one sentence: its cells joined by " | ".
- `evidence`: 4 to 70 words of the source, exactly. The checker opens the page and looks for them. It also looks there for every quotation in the sentence. A sentence with facts from two sources has two proofs.
- `scope`: `Protestants in general`, `one church or confession`, `history`, `United States`, or `meaning of the text` (what a verse or a word says).
- When our sentence has a year, a ruler or pope, a percentage or the number of a paragraph, the evidence has to contain it. If the source says "he", copy from where the name appears, or add a second proof that has the name.
- Our Bible is a source inside the project, as `/bible/john/3/`. A quotation in a paragraph that names its chapter needs no proof: the checker compares it with the World English Bible.

5. `npm run -s daily check` until it prints OK. On an improved or renewed text both commands look only at the sentences that are new or changed.

**What the checker cannot see, and you must.** It does not read headings, and a sentence without a number or a known word passes unexamined. In the rehearsal of these rules the worst error was in a table, a country with the wrong date. So check every row of a table and every item of a list by hand. On an improved text also check the old dates, tables and rules you did not write.

**If you cannot prove it, take it out.** If the text does not stand without it, do not publish it: part 4 says what to do. Never invent a source, a quotation or a number, never bend a sentence so that the checker accepts it, and never cite a page you did not open.

**Which sources.** First the confessions and catechisms on the site of a church that uses them, the denominations' own pages, the works of the Reformers and the Fathers (ccel.org, Project Gutenberg, New Advent), then Encyclopaedia Britannica, universities, museums, and Pew Research for numbers. Never Wikipedia, forums, social networks, collections of quotations, personal blogs or our sister sites. The checker cannot open a PDF: if you could read it, link it, and prove the statement with another page too. If a site refused you, do not cite it.

**Two sources for history.** When a date, an institution or a life is not in an official document, find a second source. When they disagree, tell the reader, or say only what they agree on.

# Part 3. Things that are easily confused

Ask these questions about every statement on what a church teaches, and every one that has a date. The checker asks for the `scope` because of them.

- **One church or all Protestants?** "Protestants believe" needs a source that speaks of Protestants in general. A line of the Westminster Confession proves what Presbyterians confess, and nothing about Baptists. When churches differ, name each one, with its own document.
- **Which church of that name?** The ELCA and the Missouri Synod are both Lutheran; the PC(USA), the PCA and the OPC are Presbyterian; Southern, American and Independent Baptists, the United and the Global Methodist churches do not teach the same on ordination, the Lord's Supper or marriage. Say which one the source belongs to.
- **Then or now?** A confession of 1561 or 1646 says what was confessed then. American Presbyterians revised Westminster in 1788, and churches change their rules. Say the year of the document, and use the church's own page for what it teaches today.
- **Luther, or Lutherans?** What a Reformer wrote is not always what his church confesses, and he changed his mind on some points. Give the work and the year.
- **Who said it?** Many sayings of Luther, Wesley, Spurgeon, Bonhoeffer, C. S. Lewis and Augustine are false. Without the work and the place in it, leave the quotation out.
- **What the verse says, or how a tradition reads it?** Keep apart the words, the meaning in the chapter, and the doctrine a church draws from it. For "the Greek word means", use a lexicon and name it.
- **Catholic and Orthodox teaching** only from their own documents, never from a Protestant description.
- **Members and percentages** change each year and depend on who counts. Give the number, the year and who counted.
- **History or legend?** Luther nailing the theses to the door, his "Here I stand", the origin of the Christmas tree: say what the documents show and what was told later.
- **Two people or events with one name:** the several Jameses, Marys and Henrys, the Diets of Speyer of 1526 and 1529, the first and second London confessions.

# Part 4. When a text does not pass

Everything here is automatic. Nobody is waiting to answer a question, so never stop to ask one, and never publish something unproven so as not to miss a day.

1. **Correct it and check again.** Read each problem, fix the cause, run the check again, up to five rounds.
2. **Still refused, or a fact the text depends on cannot be proven?**
   - The new one: take out that part if the text stands without it. If it does not, choose another subject and start again, at most twice.
   - The improved or renewed one: undo the change you cannot prove, and deliver the rest if it is worth delivering.
3. **The Action refused a text that passed here?** Run the check again to see what changed, correct it and deliver once more, as `claude/daily-<date>-2`.
4. **Nothing to deliver in one of the two?** Deliver the other one, and in the place of the missing one leave its `.json` with only the reason, in Portuguese:

```json
{ "skip": { "subject": "the pillar and slug of the article, or the subject of the new one", "reason": "Não achei fonte segura para a data da confissão; tentei o site da igreja e a Britannica." } }
```

The Action writes it in `daily/skipped.json` and the Control Center shows it. Do this too when both are missing: it is an acceptable day. An improved text that was skipped goes back to the queue after 30 days, a yearly one after 3, so the next run takes the following one.
