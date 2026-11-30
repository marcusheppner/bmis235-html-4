# Behind the Entry: The Story Behind Adjusting Entries

**Name:** Marcus Heppner
**GU username:** marcusheppner
**Course:** BMIS 235 · Final

Live site (Cloudflare): https://bmis235-html-4-html-2-guide.pages.dev/

## My path
Path 2: Full build

## The problem (my own words, also at the top of the home page)
- **The problem:** I struggle with fully comprehending why certain accrual and deferral adjustments are made, especially beyond the simple account names.
- **How I know it's real:** I typically find myself googling the logic behind deferral adjustments, like prepaid rent entries, and accrual adjustments, like rent expense entries, while in class because I am unable to understand why certain accounts may be affected.
- **What "fixed" looks like:** If I can go through my last financial accounting lectures without needing to look up the answers to practice entries by understanding the business events behind accounts, then I will improve my ability to conceptualize which accounts are affected in accrual and deferral adjustments.

## My tools
- `timeline.html` + `timeline.js`: **The Timeline.** Each accrual and deferral on a timeline showing when cash moves, when the work or use happens, the journal entry at each point, and the account balances.
- `stories.html` + `stories.js`: **The Stories.** A one-sentence situation, then click through the business event, which clock moved first, what the company owns or owes, the accounts that change and why, and the entry.
- `quiz.html` + `quiz.js`: **The Quiz.** Four practice quizzes of 10 new situations each, so answers can't be memorized. Pick the business event first, and then the accounts for that event open up. Credit only when both are right. Results (quiz number, score, event score and time) are saved so I can compare attempts.
- `data.js`: all adjustments, stories and quiz questions. Account names follow my textbook, Phillips, *Fundamentals of Financial Accounting*.
- `index.html`: home page (problem, tools, Did it work?). `styles.css`: Gonzaga navy and red style.

## Did it work?
See the "Did it work?" section at the bottom of the home page (my own words).

## By hand vs by AI
**I made:**
- The problem statement, written without AI, and the "why it should help" line for each tool.
- What to build: a timeline with visuals, a click-through story page, and a quiz where the business event must be picked before the accounts open. I also asked for 4 practice quizzes so I couldn't answer from memory, attempt counts per quiz, and timing on each attempt.
- The changes that came from checking the tools against my class: adding the accrual/deferral pairing framework (asset ↔ expense, liability ↔ revenue, asset ↔ revenue, liability ↔ expense), and stating the year-end timing on every story and quiz question instead of assuming it.
- The site's look in `styles.css` (Gonzaga navy #041E42 and red #C8102E, fonts) and layout decisions such as the full-width banner under my problem statement.
- The home page's "Did it work?" section, in my own words, and the changes from my classmate test (banner placement and reviewing past quiz attempts).

**AI made:** the HTML, CSS and JavaScript for the home page layout and the three tools; the adjustment timelines, stories and 40 quiz situations with their explanations; and the code for each change I asked for (Claude Code).

**I checked it by:**
- Comparing every tool against my financial accounting lecture slides and Phillips, *Fundamentals of Financial Accounting*:
  - **Account names:** all match what my class uses, except Prepaid Software and Commission Revenue, which we never covered by name. Both work the same way as accounts we did cover, so their entries are correct.
  - **Pairing framework:** the site didn't teach the asset/liability and revenue/expense pairs from the textbook, so I had it added to the Timeline lesson, the Stories and the quiz feedback.
  - **Timing:** some quiz questions assumed when the year started. I had every story and quiz question state that the year runs Jan 1–Dec 31 with one adjustment at year-end, and fixed the questions whose start dates were unclear.
  - **Depreciation:** the partial-year depreciation question (3 of 12 months) matches how my class does it.
  - **Interest formula:** principal × rate × months/12 matches my class.
  - **Rules:** "one balance sheet account and one income statement account, never Cash" matches my slides.
- Using the tools to study and taking the practice quizzes, tracking my scores and times in My results.
- Having my roommate Carter, who is taking Financial Accounting, test the Timeline, Stories and Quiz. From his feedback I put the banner in the same place on every page and added a way to review past quiz attempts, with missed questions and weak spots.
