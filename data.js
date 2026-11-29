/* =====================================================================
   Behind the Entry - shared data for the Timeline, Stories and Quiz.
   Account names follow Phillips, Fundamentals of Financial Accounting
   (the adjustments chapter). Year end is December 31 unless a story says otherwise.
   Each entry line: [account, "Dr" or "Cr", amount, account type, why]
   Account types: Asset, Contra-asset, Liability, Revenue, Expense
   ===================================================================== */

function money(n) { return "$" + Number(n).toLocaleString("en-US"); }

/* ---------- TIMELINE: one card per kind of adjustment ---------- */
const ADJUSTMENTS = [
  /* ===== DEFERRALS: cash moves first, the work or use happens later ===== */
  {
    id: "prepaid-rent", family: "deferral", name: "Prepaid rent",
    setup: "A shop pays $3,000 on Dec 1 for three months of rent (December, January, February).",
    bsName: "Prepaid Rent (asset)", isName: "Rent Expense recorded so far", max: 3000,
    points: [
      { date: "Dec 1", title: "Cash moves first: rent paid in advance",
        story: "The shop hands over $3,000, but it hasn't used the space yet. What it bought is a right to use the space for three months, which is an asset.",
        entry: [["Prepaid Rent", "Dr", 3000, "Asset", "The shop now owns three months of future space."],
                ["Cash", "Cr", 3000, "Asset", "Cash left the business."]],
        bs: 3000, is: 0 },
      { date: "Dec 2–30", title: "The shop uses the space (no entry yet)",
        story: "Every day the shop uses up a little of what it paid for, but nobody records anything day by day. By the end of the month the books still say $3,000 of Prepaid Rent, which is no longer true.",
        entry: null, bs: 3000, is: 0 },
      { date: "Dec 31", title: "Adjust: one month is used up", adjust: true,
        story: "December is over, so one of the three months is gone. $1,000 of the asset has turned into a cost of running the shop in December.",
        entry: [["Rent Expense", "Dr", 1000, "Expense", "December's share of rent is a cost of earning December's revenue."],
                ["Prepaid Rent", "Cr", 1000, "Asset", "Only two months of space are left, so the asset shrinks."]],
        bs: 2000, is: 1000 },
      { date: "Next Dec 31", title: "Next year-end: the rest is used up",
        story: "January and February used up the last two months. At the next year-end adjustment, that $2,000 moves into Rent Expense too, and Prepaid Rent ends at $0.",
        entry: null, bs: 0, is: 3000 }
    ]
  },
  {
    id: "supplies", family: "deferral", name: "Supplies used",
    setup: "A print shop buys $900 of paper on Dec 2. On Dec 31, a count shows $350 of paper left.",
    bsName: "Supplies (asset)", isName: "Supplies Expense", max: 900,
    points: [
      { date: "Dec 2", title: "Cash moves first: supplies bought",
        story: "The paper hasn't been used yet, so it's an asset: something the shop owns and will use later.",
        entry: [["Supplies", "Dr", 900, "Asset", "The shop owns $900 of paper."],
                ["Cash", "Cr", 900, "Asset", "Cash left the business."]],
        bs: 900, is: 0 },
      { date: "Dec 3–30", title: "Paper gets used (no entry yet)",
        story: "Customers' print jobs use up paper all month. Nobody records each sheet, so the books still say $900.",
        entry: null, bs: 900, is: 0 },
      { date: "Dec 31", title: "Adjust: count what's left", adjust: true,
        story: "The count shows $350 left, so $900 − $350 = $550 was used. The adjustment is for what was used, not what's left.",
        entry: [["Supplies Expense", "Dr", 550, "Expense", "$550 of paper was used up to earn December's revenue."],
                ["Supplies", "Cr", 550, "Asset", "Only $350 of paper is still on the shelf."]],
        bs: 350, is: 550 }
    ]
  },
  {
    id: "prepaid-insurance", family: "deferral", name: "Prepaid insurance",
    setup: "A company pays $1,200 on Oct 1 for a 12-month insurance policy ($100 per month).",
    bsName: "Prepaid Insurance (asset)", isName: "Insurance Expense recorded so far", max: 1200,
    points: [
      { date: "Oct 1", title: "Cash moves first: policy paid in advance",
        story: "The company bought 12 months of future protection. It hasn't received any of it yet, so it's an asset.",
        entry: [["Prepaid Insurance", "Dr", 1200, "Asset", "The company owns 12 months of future coverage."],
                ["Cash", "Cr", 1200, "Asset", "Cash left the business."]],
        bs: 1200, is: 0 },
      { date: "Oct–Dec", title: "Coverage is used (no entry yet)",
        story: "Each month of protection gets used up as time passes. The books still show $1,200.",
        entry: null, bs: 1200, is: 0 },
      { date: "Dec 31", title: "Adjust: three months used up", adjust: true,
        story: "October, November and December are over, so 3 × $100 = $300 of coverage is used up. Nine months ($900) are still prepaid.",
        entry: [["Insurance Expense", "Dr", 300, "Expense", "Three months of coverage were a cost of this year."],
                ["Prepaid Insurance", "Cr", 300, "Asset", "Only nine months of coverage are left."]],
        bs: 900, is: 300 }
    ]
  },
  {
    id: "depreciation", family: "deferral", name: "Depreciation",
    setup: "A bike shop buys a $24,000 repair machine on Jan 1. It should last 4 years with no residual value, so $6,000 per year.",
    bsName: "Equipment, net (book value)", isName: "Depreciation Expense recorded so far", max: 24000,
    points: [
      { date: "Jan 1, Year 1", title: "Cash moves first: equipment bought",
        story: "The machine will help earn revenue for four years. Its whole cost is paid now, so it starts as an asset.",
        entry: [["Equipment", "Dr", 24000, "Asset", "The shop owns a machine it will use for four years."],
                ["Cash", "Cr", 24000, "Asset", "Cash left the business."]],
        bs: 24000, is: 0 },
      { date: "Dec 31, Year 1", title: "Adjust: one year of use", adjust: true,
        story: "One of four years of usefulness has been used to earn this year's revenue. That share ($6,000) becomes an expense. The Equipment account keeps showing the original cost. The used-up part builds in Accumulated Depreciation, a contra-asset that's subtracted from Equipment.",
        entry: [["Depreciation Expense", "Dr", 6000, "Expense", "This year's share of the machine's cost."],
                ["Accumulated Depreciation", "Cr", 6000, "Contra-asset", "Tracks how much of the machine has been used up. Book value drops to $18,000."]],
        bs: 18000, is: 6000 },
      { date: "Dec 31, Year 2", title: "Adjust again: second year",
        story: "The same $6,000 adjustment every year. Accumulated Depreciation is now $12,000, so book value is $24,000 − $12,000 = $12,000.",
        entry: [["Depreciation Expense", "Dr", 6000, "Expense", "Year 2's share of the cost."],
                ["Accumulated Depreciation", "Cr", 6000, "Contra-asset", "Total used up so far: $12,000."]],
        bs: 12000, is: 12000 }
    ]
  },
  {
    id: "deferred-revenue", family: "deferral", name: "Deferred revenue",
    setup: "A lawn-care company collects $1,800 on Dec 1 for three months of service ($600 per month).",
    bsName: "Deferred Revenue (liability)", isName: "Service Revenue recorded so far", max: 1800,
    points: [
      { date: "Dec 1", title: "Cash moves first: customer pays in advance",
        story: "The company has the cash but hasn't done any work. It owes the customer three months of service, which is a liability, not revenue yet.",
        entry: [["Cash", "Dr", 1800, "Asset", "Cash came in."],
                ["Deferred Revenue", "Cr", 1800, "Liability", "The company owes three months of service."]],
        bs: 1800, is: 0 },
      { date: "Dec 2–30", title: "The company does the work (no entry yet)",
        story: "Each week of lawn care earns part of the money. The books still say the company owes $1,800 of service.",
        entry: null, bs: 1800, is: 0 },
      { date: "Dec 31", title: "Adjust: one month earned", adjust: true,
        story: "One month of service has been delivered, so $600 of what the company owed is now earned.",
        entry: [["Deferred Revenue", "Dr", 600, "Liability", "The company owes one month less of service."],
                ["Service Revenue", "Cr", 600, "Revenue", "December's work earned $600."]],
        bs: 1200, is: 600 }
    ]
  },

  /* ===== ACCRUALS: the work or use happens first, cash moves later ===== */
  {
    id: "accrued-wages", family: "accrual", name: "Wages earned, not yet paid",
    setup: "Employees earn $500 per day. They work Dec 29, 30 and 31, and payday is Jan 3.",
    bsName: "Salaries and Wages Payable (liability)", isName: "Salaries and Wages Expense (December)", max: 1500,
    points: [
      { date: "Dec 29–31", title: "Work happens first (no entry yet)",
        story: "Employees do three days of work in December. No cash moves, so nothing has been recorded, but the company now owes them $1,500.",
        entry: null, bs: 0, is: 0 },
      { date: "Dec 31", title: "Adjust: record what's owed", adjust: true,
        story: "The work helped earn December's revenue, so its cost belongs in December even though payday is in January.",
        entry: [["Salaries and Wages Expense", "Dr", 1500, "Expense", "Three days of December work are a December cost."],
                ["Salaries and Wages Payable", "Cr", 1500, "Liability", "The company owes employees $1,500."]],
        bs: 1500, is: 1500 },
      { date: "Jan 3", title: "Cash moves later: payday",
        story: "The company pays what it owed. This is not a new expense, because December's expense was already recorded. The payment just clears the liability.",
        entry: [["Salaries and Wages Payable", "Dr", 1500, "Liability", "The debt to employees is paid off."],
                ["Cash", "Cr", 1500, "Asset", "Cash left the business."]],
        bs: 0, is: 1500 }
    ]
  },
  {
    id: "accrued-rent", family: "accrual", name: "Rent used, not yet paid",
    setup: "A storage company uses a warehouse all of December. The $1,000 December rent is due Jan 5.",
    bsName: "Rent Payable (liability)", isName: "Rent Expense (December)", max: 1000,
    points: [
      { date: "Dec 1–31", title: "Use happens first (no entry yet)",
        story: "The company uses the warehouse all month but hasn't paid. Compare this with prepaid rent: same word \"rent,\" opposite timing.",
        entry: null, bs: 0, is: 0 },
      { date: "Dec 31", title: "Adjust: record rent owed", adjust: true,
        story: "December's space was used to earn December's revenue, so December's rent is a December cost, and the company owes it.",
        entry: [["Rent Expense", "Dr", 1000, "Expense", "December's space was used up in December."],
                ["Rent Payable", "Cr", 1000, "Liability", "The company owes the landlord $1,000."]],
        bs: 1000, is: 1000 },
      { date: "Jan 5", title: "Cash moves later: rent paid",
        story: "Paying clears the liability. There's no new expense in January for December's rent.",
        entry: [["Rent Payable", "Dr", 1000, "Liability", "The debt to the landlord is paid off."],
                ["Cash", "Cr", 1000, "Asset", "Cash left the business."]],
        bs: 0, is: 1000 }
    ]
  },
  {
    id: "accrued-interest", family: "accrual", name: "Interest owed on a loan",
    setup: "A company borrows $12,000 on Oct 1 on a one-year note at 6%. All interest is paid when the note is repaid.",
    bsName: "Interest Payable (liability)", isName: "Interest Expense recorded so far", max: 180,
    points: [
      { date: "Oct 1", title: "The loan (not an adjustment)",
        story: "Borrowing creates the Note Payable. Interest is the cost of using the money, and it builds up as time passes.",
        entry: [["Cash", "Dr", 12000, "Asset", "Borrowed cash came in."],
                ["Note Payable", "Cr", 12000, "Liability", "The company owes the $12,000 back."]],
        bs: 0, is: 0 },
      { date: "Oct–Dec", title: "Interest builds up (no entry yet)",
        story: "Every month the company uses the money, it owes more interest. Nothing is paid yet, so nothing is recorded.",
        entry: null, bs: 0, is: 0 },
      { date: "Dec 31", title: "Adjust: three months of interest", adjust: true,
        story: "$12,000 × 6% × 3/12 = $180 of interest has built up. The Note Payable doesn't change. The interest is a separate amount owed.",
        entry: [["Interest Expense", "Dr", 180, "Expense", "Using borrowed money for three months cost $180."],
                ["Interest Payable", "Cr", 180, "Liability", "The company owes $180 of interest."]],
        bs: 180, is: 180 }
    ]
  },
  {
    id: "accrued-revenue", family: "accrual", name: "Revenue earned, not yet billed",
    setup: "A consulting firm finishes $900 of work in December. It bills the client Jan 5 and collects Jan 20.",
    bsName: "Accounts Receivable (asset)", isName: "Service Revenue (December)", max: 900,
    points: [
      { date: "Dec", title: "Work happens first (no entry yet)",
        story: "The firm did the work, so it earned the revenue. No bill has gone out and no cash came in, so nothing is recorded yet.",
        entry: null, bs: 0, is: 0 },
      { date: "Dec 31", title: "Adjust: record what was earned", adjust: true,
        story: "The revenue was earned in December, so it belongs in December. The firm now has a right to collect $900.",
        entry: [["Accounts Receivable", "Dr", 900, "Asset", "The client owes the firm $900."],
                ["Service Revenue", "Cr", 900, "Revenue", "December's work earned $900."]],
        bs: 900, is: 900 },
      { date: "Jan 20", title: "Cash moves later: client pays",
        story: "Collecting the cash isn't new revenue. It turns one asset (the receivable) into another (cash).",
        entry: [["Cash", "Dr", 900, "Asset", "Cash came in."],
                ["Accounts Receivable", "Cr", 900, "Asset", "The client no longer owes anything."]],
        bs: 0, is: 900 }
    ]
  },
  {
    id: "accrued-tax", family: "accrual", name: "Income tax owed",
    setup: "A company's income tax for the year is $4,000. It will pay in April.",
    bsName: "Income Tax Payable (liability)", isName: "Income Tax Expense (this year)", max: 4000,
    points: [
      { date: "Jan–Dec", title: "Profit is earned (no entry yet)",
        story: "Earning profit all year creates a tax bill, but nothing is paid until April.",
        entry: null, bs: 0, is: 0 },
      { date: "Dec 31", title: "Adjust: record this year's tax", adjust: true,
        story: "The tax comes from this year's profit, so it's this year's expense, even though cash moves next year.",
        entry: [["Income Tax Expense", "Dr", 4000, "Expense", "Tax on this year's profit."],
                ["Income Tax Payable", "Cr", 4000, "Liability", "The company owes the government $4,000."]],
        bs: 4000, is: 4000 },
      { date: "Apr 15", title: "Cash moves later: tax paid",
        story: "Paying clears the liability. There's no new expense.",
        entry: [["Income Tax Payable", "Dr", 4000, "Liability", "The debt to the government is paid off."],
                ["Cash", "Cr", 4000, "Asset", "Cash left the business."]],
        bs: 0, is: 4000 }
    ]
  }
];

/* ---------- STORIES: click through the business event behind each entry ---------- */
const STORIES = [
  { id: "st-rent", title: "The bakery's rent",
    prompt: "On Nov 1, Bluebird Bakery paid $6,000 for six months of rent. It's now Dec 31.",
    event: "Bluebird paid for six months of space before using it. Since then, two months (November and December) have been used up.",
    timing: { first: "Cash", label: "Deferral", why: "Cash moved first (Nov 1). The use of the space happens over the next six months." },
    owns: "Bluebird still has four months of prepaid space ($4,000). The books still show $6,000 of Prepaid Rent, which is $2,000 too much.",
    accounts: [["Rent Expense", "up", "Two months of space ($1,000 each) were used to run the bakery this year."],
               ["Prepaid Rent", "down", "Two of the six months are gone, so the asset shrinks by $2,000."]],
    entry: [["Rent Expense", "Dr", 2000], ["Prepaid Rent", "Cr", 2000]],
    trap: "The word \"rent\" makes people reach for Rent Expense right away. But on Nov 1 nothing had been used, so the payment was an asset (Prepaid Rent). It only becomes an expense as the months are used." },
  { id: "st-gym", title: "The gym membership",
    prompt: "On Dec 1, Summit Gym collected $1,200 from a member for a three-month membership. It's now Dec 31.",
    event: "A member paid up front for three months of access. Summit has provided one month so far.",
    timing: { first: "Cash", label: "Deferral", why: "Cash came in first (Dec 1). The service is delivered over three months." },
    owns: "Summit still owes the member two months of access ($800). The books say it owes $1,200, which is $400 too much.",
    accounts: [["Deferred Revenue", "down", "Summit owes one month less of service."],
               ["Service Revenue", "up", "December's month of access was earned."]],
    entry: [["Deferred Revenue", "Dr", 400], ["Service Revenue", "Cr", 400]],
    trap: "\"Collected cash\" sounds like revenue. But revenue is earned by doing the work, not by getting paid. Until the gym provides the access, the cash is a debt to the member." },
  { id: "st-supplies", title: "The print shop's paper",
    prompt: "Campus Print Shop bought $900 of paper on Dec 3. On Dec 31, a count shows $350 of paper left.",
    event: "The shop used paper all month for customers' jobs. Only $350 is still on the shelf, so $550 was used.",
    timing: { first: "Cash", label: "Deferral", why: "The paper was paid for first. It's used up over time." },
    owns: "The shop owns $350 of paper, but the books still say $900.",
    accounts: [["Supplies Expense", "up", "$550 of paper was used up to do this month's print jobs."],
               ["Supplies", "down", "The asset falls from $900 to the $350 actually left."]],
    entry: [["Supplies Expense", "Dr", 550], ["Supplies", "Cr", 550]],
    trap: "The count gives you what's left ($350), but the entry is for what was used ($550). Ask what happened during the month, not just what the shelf looks like." },
  { id: "st-machine", title: "The bike shop's machine",
    prompt: "Trailhead Bikes bought a $24,000 repair machine on Jan 1. It should last 4 years with no residual value. It's now Dec 31.",
    event: "The machine helped repair bikes all year. One of its four years of usefulness has been used up.",
    timing: { first: "Cash", label: "Deferral", why: "The machine was paid for first. Its usefulness is used up over four years." },
    owns: "Trailhead still owns the machine, but a quarter of its usefulness is gone ($24,000 ÷ 4 = $6,000).",
    accounts: [["Depreciation Expense", "up", "This year's share of the machine's cost helped earn this year's revenue."],
               ["Accumulated Depreciation", "up", "This contra-asset tracks the used-up part. It's subtracted from Equipment, so the machine's book value drops to $18,000."]],
    entry: [["Depreciation Expense", "Dr", 6000], ["Accumulated Depreciation", "Cr", 6000]],
    trap: "It's tempting to credit Equipment directly. Instead, Equipment keeps the original cost and the used-up part goes in Accumulated Depreciation, so readers can see both." },
  { id: "st-wages", title: "The café's last week",
    prompt: "Lakeside Café's staff earn $800 per day. They worked Dec 29, 30 and 31, and will be paid on Jan 4.",
    event: "Staff did three days of work in December. The café owes them for it but hasn't paid.",
    timing: { first: "Work", label: "Accrual", why: "The work happened first (Dec 29–31). Cash moves later (Jan 4)." },
    owns: "The café owes its staff $2,400 (3 × $800). The books show nothing owed.",
    accounts: [["Salaries and Wages Expense", "up", "The work helped earn December's revenue, so its cost is a December cost."],
               ["Salaries and Wages Payable", "up", "The café owes staff $2,400 until payday."]],
    entry: [["Salaries and Wages Expense", "Dr", 2400], ["Salaries and Wages Payable", "Cr", 2400]],
    trap: "\"Paid on Jan 4\" makes it sound like a January thing. Follow the work, not the paycheck: the work was done in December." },
  { id: "st-loan", title: "The florist's loan",
    prompt: "On Sep 1, Northside Florist borrowed $10,000 on a one-year note at 6%. Interest is paid when the note is due. It's now Dec 31.",
    event: "The florist has been using the bank's money for four months (September–December). The cost of that use is interest, and it has been building up.",
    timing: { first: "Work", label: "Accrual", why: "The use of the money comes first. The interest is paid later, when the note is due." },
    owns: "The florist owes $10,000 × 6% × 4/12 = $200 of interest. The books show none.",
    accounts: [["Interest Expense", "up", "Four months of borrowing cost $200."],
               ["Interest Payable", "up", "The florist owes the bank $200 of interest."]],
    entry: [["Interest Expense", "Dr", 200], ["Interest Payable", "Cr", 200]],
    trap: "The $10,000 Note Payable is already on the books and doesn't change. The interest is a separate debt that builds up with time." },
  { id: "st-tutoring", title: "The tutoring bill",
    prompt: "Pine Street Tutoring finished $1,500 of tutoring in December but won't send the bill until Jan 5.",
    event: "Tutors did the sessions in December. The revenue was earned, but nobody has been billed.",
    timing: { first: "Work", label: "Accrual", why: "The work happened first. The bill and cash come later." },
    owns: "Pine Street has a right to collect $1,500. The books show nothing owed to it.",
    accounts: [["Accounts Receivable", "up", "Clients owe Pine Street $1,500."],
               ["Service Revenue", "up", "December's sessions earned $1,500."]],
    entry: [["Accounts Receivable", "Dr", 1500], ["Service Revenue", "Cr", 1500]],
    trap: "\"Won't send the bill\" sounds like nothing has happened yet. But revenue is earned by doing the work, and the work is done." },
  { id: "st-warehouse", title: "The warehouse rent",
    prompt: "Riverside Storage used a warehouse all of December. The $2,000 December rent is due Jan 5 and hasn't been paid.",
    event: "Riverside used a month of space and owes the landlord for it.",
    timing: { first: "Work", label: "Accrual", why: "The space was used first. Cash moves later (Jan 5)." },
    owns: "Riverside owes $2,000. The books show nothing owed.",
    accounts: [["Rent Expense", "up", "December's space was used to run the business in December."],
               ["Rent Payable", "up", "Riverside owes the landlord $2,000."]],
    entry: [["Rent Expense", "Dr", 2000], ["Rent Payable", "Cr", 2000]],
    trap: "Compare this with the bakery: both are \"rent,\" but the bakery paid first (Prepaid Rent, a deferral) and Riverside pays later (Rent Payable, an accrual). The timing decides the accounts, not the word." }
];

/* ---------- QUIZ: pick the business event, then the accounts tied to it ----------
   Each event option has its own entry (what you'd record if that story were true).
   entry: [debitAccount, creditAccount] or null for "no adjusting entry".
   Credit only when the right event AND the right accounts are both chosen. */
const QUIZ = [
  { id: "q-insurance",
    prompt: "On Oct 1, Hilltop Dental paid $1,200 for a 12-month insurance policy. It's now Dec 31.",
    events: [
      { text: "Three months of coverage it paid for in advance have now been used up.", entry: ["Insurance Expense", "Prepaid Insurance"], correct: true },
      { text: "Hilltop owes its insurer for coverage it hasn't paid for yet.", entry: ["Insurance Expense", "Insurance Payable"] },
      { text: "Hilltop paid for insurance this year, so the whole payment is this year's expense.", entry: ["Insurance Expense", "Cash"] }
    ],
    explain: "Paid first, used over time: a deferral. Three of twelve months ($300) are used, so Insurance Expense goes up and Prepaid Insurance goes down. Adjusting entries never touch Cash." },
  { id: "q-lawn",
    prompt: "On Nov 1, Crest Landscaping collected $3,000 in advance for six months of lawn care. It's now Dec 31.",
    events: [
      { text: "Two of the six months of lawn care the customer paid for have now been provided.", entry: ["Deferred Revenue", "Service Revenue"], correct: true },
      { text: "The customer still owes Crest for lawn care already provided.", entry: ["Accounts Receivable", "Service Revenue"] },
      { text: "Crest received the cash this year, so all $3,000 is this year's revenue.", entry: ["Cash", "Service Revenue"] }
    ],
    explain: "Cash first, work later: a deferral. Two months ($1,000) of service were delivered, so Crest owes less (Deferred Revenue down) and earned revenue (Service Revenue up)." },
  { id: "q-housekeeping",
    prompt: "Harbor Hotel's housekeepers earned $1,800 for the last week of December. Payday is Jan 6.",
    events: [
      { text: "The housekeepers already did the work in December but haven't been paid.", entry: ["Salaries and Wages Expense", "Salaries and Wages Payable"], correct: true },
      { text: "Nothing has happened yet, because no cash has moved.", entry: null },
      { text: "The hotel paid its housekeepers in advance for January.", entry: ["Prepaid Wages", "Cash"] }
    ],
    explain: "Work first, cash later: an accrual. December's work is a December expense, and the hotel owes $1,800 until payday." },
  { id: "q-toner",
    prompt: "On Dec 31, Maple Copy Center counts $250 of toner on hand. Its Supplies account shows $1,000.",
    events: [
      { text: "$750 of toner was used up during the period.", entry: ["Supplies Expense", "Supplies"], correct: true },
      { text: "Maple bought $250 of toner on Dec 31.", entry: ["Supplies", "Cash"] },
      { text: "Maple owes its supplier $750 for toner.", entry: ["Supplies Expense", "Accounts Payable"] }
    ],
    explain: "The books say $1,000 but only $250 is left, so $750 was used. Supplies Expense goes up by $750 and Supplies goes down by $750." },
  { id: "q-treadmills",
    prompt: "Granite Gym bought $30,000 of treadmills on Jan 1. They should last 5 years with no residual value. It's now Dec 31.",
    events: [
      { text: "One year of the treadmills' usefulness was used up to earn this year's revenue.", entry: ["Depreciation Expense", "Accumulated Depreciation"], correct: true },
      { text: "The treadmills lost value, so the gym lowers its Equipment account.", entry: ["Depreciation Expense", "Equipment"] },
      { text: "The gym still owes the seller for the treadmills.", entry: ["Equipment", "Accounts Payable"] }
    ],
    explain: "Depreciation spreads the cost over the years the asset is used ($30,000 ÷ 5 = $6,000 per year). It isn't about market value. Equipment keeps its cost, and the used-up part goes in Accumulated Depreciation." },
  { id: "q-interest-earned",
    prompt: "On Oct 1, Copperline Co. lent a supplier $8,000 at 6%. All interest will be collected when the loan is repaid next year. It's now Dec 31.",
    events: [
      { text: "Copperline earned three months of interest it hasn't collected yet.", entry: ["Interest Receivable", "Interest Revenue"], correct: true },
      { text: "Copperline owes interest on money it borrowed.", entry: ["Interest Expense", "Interest Payable"] },
      { text: "No interest is earned until the cash is collected.", entry: null }
    ],
    explain: "Copperline is the lender, so interest is revenue for it. It was earned over three months ($8,000 × 6% × 3/12 = $120), and the cash comes later: an accrual." },
  { id: "q-tax",
    prompt: "Fairway Golf's income tax for this year is $4,500. It will be paid in March.",
    events: [
      { text: "This year's profit created a tax bill that Fairway owes but hasn't paid.", entry: ["Income Tax Expense", "Income Tax Payable"], correct: true },
      { text: "Taxes aren't an expense until they're paid in March.", entry: null },
      { text: "Fairway pays its taxes now, so the payment is this year's expense.", entry: ["Income Tax Expense", "Cash"] }
    ],
    explain: "The tax comes from this year's profit, so it's this year's expense. Cash moves in March, so record a liability now: an accrual." },
  { id: "q-plumbing",
    prompt: "Brightside Plumbing finished a $1,100 repair on Dec 30 and will send the bill on Jan 3.",
    events: [
      { text: "The repair was done in December. The customer will pay later.", entry: ["Accounts Receivable", "Service Revenue"], correct: true },
      { text: "The customer paid in advance for the repair.", entry: ["Deferred Revenue", "Service Revenue"] },
      { text: "Revenue isn't earned until the bill is sent.", entry: null }
    ],
    explain: "The work is done, so the revenue is earned in December. Brightside has a right to collect, so Accounts Receivable goes up." },
  { id: "q-theater",
    prompt: "On Dec 15, Lilac Theater sold $5,000 of tickets for a show on Jan 20. It's now Dec 31.",
    events: [
      { text: "The theater has the cash but still owes the show, so none of the revenue is earned yet.", entry: null, correct: true },
      { text: "About half the time until the show has passed, so half the revenue is earned.", entry: ["Deferred Revenue", "Ticket Revenue"] },
      { text: "Selling the tickets earned the revenue.", entry: ["Cash", "Ticket Revenue"] }
    ],
    explain: "Revenue is earned when the show happens, not as time passes or when tickets are sold. The $5,000 stays in Deferred Revenue until Jan 20, so no adjusting entry is needed on Dec 31." },
  { id: "q-landlord",
    prompt: "On Dec 1, Oakridge Properties received $4,500 from a tenant for December, January and February rent. It's now Dec 31.",
    events: [
      { text: "One of the three months of rent collected in advance has now been earned.", entry: ["Deferred Revenue", "Rent Revenue"], correct: true },
      { text: "Oakridge paid rent in advance for its own office.", entry: ["Rent Expense", "Prepaid Rent"] },
      { text: "The tenant still owes December's rent.", entry: ["Rent Receivable", "Rent Revenue"] }
    ],
    explain: "Oakridge is the landlord, so rent is revenue for it. The tenant paid first and December's month has been provided, so Deferred Revenue goes down and Rent Revenue goes up by $1,500." }
];

/* ---------- MORE PRACTICE QUIZZES (same format as QUIZ above) ---------- */
const QUIZ_2 = [
  { id: "q2-ads",
    prompt: "On Nov 1, Sunrise Salon paid $900 for three months of online ads (November–January). It's now Dec 31.",
    events: [
      { text: "Two of the three months of ads it paid for in advance have now run.", entry: ["Advertising Expense", "Prepaid Advertising"], correct: true },
      { text: "Sunrise owes the ad company for ads that already ran.", entry: ["Advertising Expense", "Advertising Payable"] },
      { text: "Sunrise paid for the ads this year, so the whole $900 is this year's expense.", entry: ["Advertising Expense", "Cash"] }
    ],
    explain: "Paid first, used over time: a deferral. Two of three months ($600) have been used, so Advertising Expense goes up and Prepaid Advertising goes down. $300 stays prepaid for January." },
  { id: "q2-cooks",
    prompt: "Copper Kettle's cooks earn $1,200 for a five-day week, paid every Friday. Dec 31 is a Wednesday, and they worked Monday through Wednesday.",
    events: [
      { text: "The cooks worked three days in December and haven't been paid for them yet.", entry: ["Salaries and Wages Expense", "Salaries and Wages Payable"], correct: true },
      { text: "Wages are only recorded on payday, so there's nothing to do until Friday.", entry: null },
      { text: "The cooks were paid ahead for the whole week.", entry: ["Prepaid Wages", "Cash"] }
    ],
    explain: "Work first, cash later: an accrual. Three of five days were worked in December (3/5 × $1,200 = $720), so that cost belongs in December and is owed until Friday." },
  { id: "q2-magazine",
    prompt: "On Oct 1, River Press collected $2,400 for one-year magazine subscriptions. It's now Dec 31.",
    events: [
      { text: "Three of the twelve months of magazines customers paid for have now been delivered.", entry: ["Deferred Revenue", "Subscription Revenue"], correct: true },
      { text: "Subscribers still owe River Press for magazines already delivered.", entry: ["Accounts Receivable", "Subscription Revenue"] },
      { text: "River Press collected the cash, so the full $2,400 is revenue.", entry: ["Cash", "Subscription Revenue"] }
    ],
    explain: "Cash first, delivery later: a deferral. Three months ($600) were delivered, so River Press owes less (Deferred Revenue down) and earned revenue (Subscription Revenue up)." },
  { id: "q2-daycare",
    prompt: "Bright Kids Daycare's Supplies account shows $1,300. A Dec 31 count finds $500 of supplies left.",
    events: [
      { text: "$800 of supplies were used up during the period.", entry: ["Supplies Expense", "Supplies"], correct: true },
      { text: "$500 of supplies were used up during the period.", entry: ["Supplies Expense", "Supplies"] },
      { text: "Bright Kids still owes its supplier $800.", entry: ["Supplies", "Accounts Payable"] }
    ],
    explain: "The count shows what's left ($500), so what was used is $1,300 − $500 = $800. Notice the second choice uses the same accounts with the wrong story, which is why the story has to come first." },
  { id: "q2-van",
    prompt: "Peak Delivery bought a $40,000 van on Jan 1 of last year. It has a 5-year life and no residual value. Last year's depreciation was recorded. It's now Dec 31.",
    events: [
      { text: "Another year of the van's usefulness was used up to earn this year's revenue.", entry: ["Depreciation Expense", "Accumulated Depreciation"], correct: true },
      { text: "Depreciation was already recorded last year, so nothing is needed this year.", entry: null },
      { text: "The van is worth less now, so the Vehicles account goes down.", entry: ["Depreciation Expense", "Vehicles"] }
    ],
    explain: "Depreciation is recorded every year the asset is used ($40,000 ÷ 5 = $8,000). Vehicles keeps its cost, and Accumulated Depreciation grows to $16,000." },
  { id: "q2-sushi",
    prompt: "On Nov 1, Blue Fin Sushi borrowed $15,000 on a 6-month note at 8%. Interest is due when the note is repaid. It's now Dec 31.",
    events: [
      { text: "Two months of interest have built up on the borrowed money and haven't been paid.", entry: ["Interest Expense", "Interest Payable"], correct: true },
      { text: "The interest gets added to the amount of the note.", entry: ["Interest Expense", "Note Payable"] },
      { text: "No interest is owed until the note is repaid.", entry: null }
    ],
    explain: "Using money over time costs interest: an accrual. $15,000 × 8% × 2/12 = $200. The note stays at $15,000, and the interest is a separate amount owed in Interest Payable." },
  { id: "q2-taxprep",
    prompt: "By Dec 31, Ridge Accounting has finished $2,200 of tax-prep work for clients in December. It hasn't billed them yet.",
    events: [
      { text: "Ridge did the work in December, and the clients will pay later.", entry: ["Accounts Receivable", "Service Revenue"], correct: true },
      { text: "The clients paid in advance for the work.", entry: ["Deferred Revenue", "Service Revenue"] },
      { text: "Ridge collected its fees for the work.", entry: ["Cash", "Service Revenue"] }
    ],
    explain: "Work first, cash later: an accrual. Revenue is earned when the work is done, so record it in December along with the right to collect." },
  { id: "q2-skitrip",
    prompt: "On Dec 28, Glacier Tours collected $3,600 for a ski trip that runs Jan 10–14. It's now Dec 31.",
    events: [
      { text: "Glacier has the cash but hasn't run the trip, so none of the revenue is earned yet.", entry: null, correct: true },
      { text: "A few days have passed since the sale, so some revenue is earned.", entry: ["Deferred Revenue", "Service Revenue"] },
      { text: "Collecting the cash earned the revenue.", entry: ["Cash", "Service Revenue"] }
    ],
    explain: "Revenue is earned when the trip happens in January. The $3,600 stays in Deferred Revenue, so no adjusting entry is needed on Dec 31." },
  { id: "q2-electric",
    prompt: "Westside Diner used $640 of electricity in December. The bill arrives Jan 10.",
    events: [
      { text: "The diner used electricity in December that it hasn't paid for.", entry: ["Utilities Expense", "Utilities Payable"], correct: true },
      { text: "There's no expense until the bill arrives.", entry: null },
      { text: "The diner paid for its electricity in advance.", entry: ["Prepaid Utilities", "Cash"] }
    ],
    explain: "Use first, cash later: an accrual. December's electricity helped earn December's revenue, so it's a December expense, and the diner owes $640." },
  { id: "q2-plaza",
    prompt: "Maple Plaza's tenant hasn't paid December's $2,000 rent, which was due Dec 1. It's now Dec 31.",
    events: [
      { text: "Maple Plaza provided December's space and hasn't collected the rent yet.", entry: ["Rent Receivable", "Rent Revenue"], correct: true },
      { text: "The tenant paid December's rent in advance.", entry: ["Deferred Revenue", "Rent Revenue"] },
      { text: "Maple Plaza owes rent for its own space.", entry: ["Rent Expense", "Rent Payable"] }
    ],
    explain: "Maple Plaza is the landlord, so rent is revenue for it. It provided the space first and the cash comes later: an accrual. Rent Receivable and Rent Revenue go up by $2,000." }
];

const QUIZ_3 = [
  { id: "q3-movers",
    prompt: "On Jul 1, Cedar Movers paid $4,800 for a two-year insurance policy. It's now Dec 31.",
    events: [
      { text: "Six of the 24 months of coverage it paid for in advance have been used up.", entry: ["Insurance Expense", "Prepaid Insurance"], correct: true },
      { text: "The policy runs two years, so nothing is used up until it ends.", entry: null },
      { text: "Cedar owes its insurer for coverage it hasn't paid for.", entry: ["Insurance Expense", "Insurance Payable"] }
    ],
    explain: "Coverage is used a little every month ($4,800 ÷ 24 = $200). Six months = $1,200 moves from Prepaid Insurance to Insurance Expense." },
  { id: "q3-florist-tax",
    prompt: "Lakeview Florists owes $2,700 of income tax on this year's profit. It's due April 15.",
    events: [
      { text: "This year's profit created a tax bill that hasn't been paid yet.", entry: ["Income Tax Expense", "Income Tax Payable"], correct: true },
      { text: "The tax is paid next year, so it's next year's expense.", entry: null },
      { text: "Lakeview pays its tax now, so the payment is this year's expense.", entry: ["Income Tax Expense", "Cash"] }
    ],
    explain: "The tax comes from this year's profit, so it's this year's expense even though cash moves in April: an accrual." },
  { id: "q3-giftcards",
    prompt: "In December, Bean There Café sold $1,000 of gift cards and recorded them as Deferred Revenue. By Dec 31, customers had used $300 of the cards to buy coffee, and the café hasn't recorded that yet.",
    events: [
      { text: "The café served $300 of coffee that customers had paid for ahead of time.", entry: ["Deferred Revenue", "Sales Revenue"], correct: true },
      { text: "Selling the gift cards earned the revenue.", entry: ["Cash", "Sales Revenue"] },
      { text: "Customers owe the café for $300 of coffee.", entry: ["Accounts Receivable", "Sales Revenue"] }
    ],
    explain: "Cash first (the card), coffee later: a deferral. The $300 of coffee served is earned, so Deferred Revenue goes down and Sales Revenue goes up. The other $700 is still owed to card holders." },
  { id: "q3-note",
    prompt: "On Dec 1, Aspen Supply accepted a $6,000, three-month note from a customer at 10%. Interest is collected when the note is due. It's now Dec 31.",
    events: [
      { text: "Aspen earned one month of interest that it hasn't collected yet.", entry: ["Interest Receivable", "Interest Revenue"], correct: true },
      { text: "Aspen owes interest on money it borrowed.", entry: ["Interest Expense", "Interest Payable"] },
      { text: "The note's balance grows by the interest earned.", entry: ["Note Receivable", "Interest Revenue"] }
    ],
    explain: "Aspen is the lender, so interest is revenue. $6,000 × 10% × 1/12 = $50 earned in December and collected later: an accrual. The note stays at $6,000." },
  { id: "q3-rowers",
    prompt: "Summit Fitness bought $18,000 of rowing machines on Oct 1. They should last 5 years with no residual value. It's now Dec 31.",
    events: [
      { text: "Three months of the machines' usefulness were used up this year.", entry: ["Depreciation Expense", "Accumulated Depreciation"], correct: true },
      { text: "Depreciation starts with the first full year, so nothing is needed yet.", entry: null },
      { text: "The machines lost value, so the Equipment account goes down.", entry: ["Depreciation Expense", "Equipment"] }
    ],
    explain: "The machines helped earn revenue for three months this year. $18,000 ÷ 5 = $3,600 per year, and 3/12 of that is $900 of depreciation." },
  { id: "q3-pixel",
    prompt: "Pixel Studio rents its office for $1,500 a month, paid on the 5th of the following month. It's now Dec 31.",
    events: [
      { text: "Pixel used December's office space and hasn't paid for it yet.", entry: ["Rent Expense", "Rent Payable"], correct: true },
      { text: "Pixel paid December's rent in advance.", entry: ["Rent Expense", "Prepaid Rent"] },
      { text: "Rent isn't an expense until it's paid on Jan 5.", entry: null }
    ],
    explain: "Use first, cash later: an accrual. December's space is a December cost, and Pixel owes $1,500 until Jan 5." },
  { id: "q3-project",
    prompt: "On Dec 1, Northstar Consulting received $5,000 for a project. By Dec 31 it has completed 40% of the work.",
    events: [
      { text: "Northstar has done 40% of work the client already paid for.", entry: ["Deferred Revenue", "Service Revenue"], correct: true },
      { text: "The client owes Northstar for work already done.", entry: ["Accounts Receivable", "Service Revenue"] },
      { text: "Revenue isn't earned until the whole project is finished.", entry: null }
    ],
    explain: "Cash first, work later: a deferral. Revenue is earned as the work is done, so 40% × $5,000 = $2,000 moves from Deferred Revenue to Service Revenue." },
  { id: "q3-mowing",
    prompt: "Evergreen Lawn Care mowed lawns for $800 between Dec 20 and Dec 31. Customers are billed monthly on Jan 1.",
    events: [
      { text: "Evergreen did the mowing in December, and customers will pay later.", entry: ["Accounts Receivable", "Service Revenue"], correct: true },
      { text: "Customers paid for the mowing in advance.", entry: ["Deferred Revenue", "Service Revenue"] },
      { text: "Revenue waits until the Jan 1 bill.", entry: null }
    ],
    explain: "Work first, cash later: an accrual. The $800 was earned in December, so record it in December along with the right to collect." },
  { id: "q3-willow",
    prompt: "On Dec 31, Willow Bakery paid $3,000 for January's rent and recorded it as Prepaid Rent.",
    events: [
      { text: "Willow paid ahead for January, and none of that space has been used yet.", entry: null, correct: true },
      { text: "Part of the rent was used up on Dec 31.", entry: ["Rent Expense", "Prepaid Rent"] },
      { text: "Willow owes December's rent.", entry: ["Rent Expense", "Rent Payable"] }
    ],
    explain: "Nothing has been used yet, so the $3,000 correctly sits in Prepaid Rent. No adjusting entry is needed until January's space is used." },
  { id: "q3-welding",
    prompt: "Torch Welding's Supplies account shows $2,000. A Dec 31 count shows $2,000 of supplies on hand.",
    events: [
      { text: "The books already match what's on the shelf, so nothing was left unrecorded.", entry: null, correct: true },
      { text: "All $2,000 of supplies were used up.", entry: ["Supplies Expense", "Supplies"] },
      { text: "Torch still owes its supplier for the supplies.", entry: ["Supplies", "Accounts Payable"] }
    ],
    explain: "Supplies on hand ($2,000) equals the account balance, so none needs to be moved to Supplies Expense. Always compare the count with the books before adjusting." }
];

const QUIZ_4 = [
  { id: "q4-marina",
    prompt: "On Apr 1, Bayside Marina borrowed $20,000 for two years at 9%. Interest is paid every Mar 31. It's now Dec 31.",
    events: [
      { text: "Nine months of interest have built up since April 1 and haven't been paid.", entry: ["Interest Expense", "Interest Payable"], correct: true },
      { text: "Interest isn't owed until it's paid on Mar 31.", entry: null },
      { text: "The interest gets added to the note.", entry: ["Interest Expense", "Note Payable"] }
    ],
    explain: "Using the money for nine months cost $20,000 × 9% × 9/12 = $1,350. That's this year's expense, owed until Mar 31: an accrual." },
  { id: "q4-season",
    prompt: "In August, the Riverside Hawks sold $50,000 of season tickets for 10 home games. By Dec 31, 4 games have been played.",
    events: [
      { text: "Four of the ten games fans paid for in advance have now been played.", entry: ["Deferred Revenue", "Ticket Revenue"], correct: true },
      { text: "Selling the season tickets earned all the revenue.", entry: ["Cash", "Ticket Revenue"] },
      { text: "Fans still owe for games already played.", entry: ["Accounts Receivable", "Ticket Revenue"] }
    ],
    explain: "Cash first, games later: a deferral. Each game earns $5,000, so 4 games = $20,000 moves from Deferred Revenue to Ticket Revenue." },
  { id: "q4-software",
    prompt: "On Sep 1, Quill Design paid $1,200 for a 12-month software license. It's now Dec 31.",
    events: [
      { text: "Four of the twelve months of software it paid for in advance have been used.", entry: ["Software Expense", "Prepaid Software"], correct: true },
      { text: "Quill owes the software company for months already used.", entry: ["Software Expense", "Accounts Payable"] },
      { text: "The whole license is this year's expense because it was paid this year.", entry: ["Software Expense", "Cash"] }
    ],
    explain: "Paid first, used over time: a deferral. September through December is 4 months × $100 = $400 used. $800 stays prepaid." },
  { id: "q4-crew",
    prompt: "Fern Landscaping's crew earned $2,100 working Dec 28–31. Payday is Jan 7.",
    events: [
      { text: "The crew did the work in December and hasn't been paid.", entry: ["Salaries and Wages Expense", "Salaries and Wages Payable"], correct: true },
      { text: "Nothing has happened, because no cash has moved.", entry: null },
      { text: "Fern paid the crew in advance for January.", entry: ["Prepaid Wages", "Cash"] }
    ],
    explain: "Work first, cash later: an accrual. December's work is a December expense, owed until Jan 7." },
  { id: "q4-property",
    prompt: "Granite Hall owes $3,000 of property tax for this year. It will be billed and paid next February.",
    events: [
      { text: "This year's property tax is a cost of this year that hasn't been paid.", entry: ["Property Tax Expense", "Property Tax Payable"], correct: true },
      { text: "Tax isn't an expense until it's billed.", entry: null },
      { text: "Granite Hall prepaid next year's property tax.", entry: ["Prepaid Property Tax", "Cash"] }
    ],
    explain: "The tax is for this year, so it's this year's expense even though cash moves in February: an accrual." },
  { id: "q4-clinic",
    prompt: "Elm Street Clinic has owned its $300,000 building since before this year began (it used it all year). The building has a 30-year life and no residual value. It's now Dec 31.",
    events: [
      { text: "Another year of the building's usefulness was used up to run the clinic.", entry: ["Depreciation Expense", "Accumulated Depreciation"], correct: true },
      { text: "Buildings usually go up in value, so there's no depreciation.", entry: null },
      { text: "The building is worth less, so the Buildings account goes down.", entry: ["Depreciation Expense", "Buildings"] }
    ],
    explain: "Depreciation spreads cost over the years an asset is used, whatever its market value does. $300,000 ÷ 30 = $10,000 per year." },
  { id: "q4-realty",
    prompt: "Harbor Realty earned a $4,000 commission on a home sale that closed Dec 30. The commission check arrives Jan 8.",
    events: [
      { text: "Harbor earned the commission in December and will collect it later.", entry: ["Accounts Receivable", "Commission Revenue"], correct: true },
      { text: "Revenue waits until the check arrives.", entry: null },
      { text: "The commission was paid to Harbor in advance.", entry: ["Deferred Revenue", "Commission Revenue"] }
    ],
    explain: "Work first, cash later: an accrual. The sale closed in December, so the commission was earned then." },
  { id: "q4-bakery",
    prompt: "Summit Bakery's Supplies account shows $700. A Dec 31 count shows $150 left.",
    events: [
      { text: "$550 of supplies were used up during the period.", entry: ["Supplies Expense", "Supplies"], correct: true },
      { text: "$150 of supplies were used up during the period.", entry: ["Supplies Expense", "Supplies"] },
      { text: "Summit bought $150 of supplies on Dec 31.", entry: ["Supplies", "Cash"] }
    ],
    explain: "What's left is $150, so what was used is $700 − $150 = $550. The same accounts with the wrong story still miss." },
  { id: "q4-storage",
    prompt: "On Nov 1, Pine Ridge Storage collected $1,800 from a customer for six months of storage. It's now Dec 31.",
    events: [
      { text: "Two of the six months of storage the customer paid for have been provided.", entry: ["Deferred Revenue", "Service Revenue"], correct: true },
      { text: "Pine Ridge prepaid rent for its own storage space.", entry: ["Rent Expense", "Prepaid Rent"] },
      { text: "The customer still owes for storage already provided.", entry: ["Accounts Receivable", "Service Revenue"] }
    ],
    explain: "Pine Ridge received cash first and provides storage over time: a deferral. Two months = $600 earned, so Deferred Revenue goes down and Service Revenue goes up." },
  { id: "q4-radio",
    prompt: "Nova Gym ran $500 of radio ads in December. The station will bill Nova in January.",
    events: [
      { text: "The ads ran in December, and Nova hasn't paid for them yet.", entry: ["Advertising Expense", "Advertising Payable"], correct: true },
      { text: "There's no expense until the bill arrives.", entry: null },
      { text: "Nova paid for the ads in advance.", entry: ["Prepaid Advertising", "Cash"] }
    ],
    explain: "Use first, cash later: an accrual. The ads helped December's business, so they're a December expense, owed until paid." }
];

const QUIZZES = [QUIZ, QUIZ_2, QUIZ_3, QUIZ_4];

/* Shown with every story and quiz situation, so the counting rules are stated, not assumed. */
const YEAR_NOTE = "The year runs Jan 1 – Dec 31, and the company adjusts once, at year-end (Dec 31). Count months used or earned from the date in the situation (or from Jan 1 if it started before this year) through Dec 31, and assume no adjustments were made earlier in the year.";

/* ---------- THE PAIRING FRAMEWORK (from class / Phillips) ----------
   Deferrals pair  Asset ↔ Expense      or  Liability ↔ Revenue
   Accruals pair   Asset ↔ Revenue      or  Liability ↔ Expense
   pairOf() reads the two accounts in an adjusting entry and names the pair. */
const PAIRS = {
  "deferral-asset":     { family: "Deferral", bs: "Asset",     is: "Expense", text: "Deferral: Asset ↔ Expense", how: "An asset paid for in advance is used up: the asset goes down and the expense goes up." },
  "deferral-liability": { family: "Deferral", bs: "Liability", is: "Revenue", text: "Deferral: Liability ↔ Revenue", how: "Cash received in advance is earned: the liability goes down and the revenue goes up." },
  "accrual-asset":      { family: "Accrual",  bs: "Asset",     is: "Revenue", text: "Accrual: Asset ↔ Revenue", how: "Revenue earned before cash comes in: a receivable (asset) and the revenue both go up." },
  "accrual-liability":  { family: "Accrual",  bs: "Liability", is: "Expense", text: "Accrual: Liability ↔ Expense", how: "An expense incurred before cash goes out: a payable (liability) and the expense both go up." }
};
function isIncomeAcct(a) { return /Revenue$|Expense$/.test(a) && a !== "Deferred Revenue"; }
function isLiabilityAcct(a) { return /Payable$/.test(a) || a === "Deferred Revenue"; }
function pairOf(accts) {
  if (!accts) return null;
  const is = accts.find(isIncomeAcct), bs = accts.find(function (a) { return !isIncomeAcct(a); });
  if (!is || !bs) return null;
  const liab = isLiabilityAcct(bs), rev = /Revenue$/.test(is);
  if (!liab && !rev) return PAIRS["deferral-asset"];
  if (liab && rev) return PAIRS["deferral-liability"];
  if (!liab && rev) return PAIRS["accrual-asset"];
  return PAIRS["accrual-liability"];
}
