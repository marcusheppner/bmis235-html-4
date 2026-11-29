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
      { date: "Feb 28", title: "All three months used",
        story: "Two more monthly adjustments like December's move the rest of the asset into Rent Expense. Prepaid Rent ends at $0.",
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
