/* Act IV: the business keeps score. Room 8. */
(function (root) {
  "use strict";
  var DATA = root.ZV_DATA;

  DATA.items = DATA.items.concat([
    {
      id: "I-08", code: "I/08.", part: "A", room: 8,
      title: "Accounting, reports and the profit and loss account",
      q: "Describe the purpose, object and function of accounting and the rules governing the accounting system. Describe the types of accounting statements and the content of each part. Describe the types, accounting background and structure of the profit and loss account.",
      root: "Outsiders cannot see inside a firm, so the firm must report in a common language. Accounting records every event twice, where the value came from and where it went, which is why the balance sheet always balances. The balance sheet is a photo of wealth on one day. The profit and loss account is the film of how wealth changed during the year.",
      say: [
        ["Purpose, object, function", "Purpose: a true and fair view of the firm's assets, financial position and results for owners, creditors, investors, the state and employees. Object: the economic events that change assets, liabilities, equity, income and expenses. Functions: recording, informing, control and accountability, and a basis for tax and for decisions."],
        ["Rules", "The Accounting Act (Act C of 2000), in line with EU directives, and IFRS for listed groups. Double-entry bookkeeping with a chart of accounts, the firm's own accounting policy, and fourteen principles such as going concern, completeness, consistency, matching, prudence, accruals and substance over form."],
        ["Types of reports", "The annual report, the simplified annual report for smaller firms, the consolidated annual report for groups, the simplified report for single-entry bookkeepers and the micro-entity simplified annual report. A firm may use the simplified annual report if it stays under two of three limits for two years: a balance-sheet total of HUF 2 billion, net sales of HUF 4 billion and 50 employees."],
        ["Parts", "The annual report has a balance sheet, a profit and loss account and notes, and the cash-flow statement sits inside the notes. A business report is prepared beside it. The simplified annual report has the same three parts, without a cash-flow statement and without a business report."],
        ["What each part shows", "Balance sheet on one day. Assets: A fixed assets, B current assets, C prepaid expenses and accrued income. Equity and liabilities: D equity, E provisions, F liabilities, G accrued expenses and deferred income. Profit and loss account: the income and expenses of the year and the result. Notes: explanations and the accounting policy. Business report: performance, risks and outlook."],
        ["Profit and loss formats", "The total-cost method lists expenses by nature: material, staff, depreciation, other. The turnover-cost method lists them by function: the direct cost of sales, then indirect selling and administration costs. Both give the same operating result. The total-cost method takes costs by type from account class 5 and adds capitalised own performance, such as the change in self-made stock. The turnover-cost method needs the cost-centre accounts of classes 6 and 7 and shows a gross profit line."],
        ["Structure and background", "The operating result plus the result of financial transactions gives profit before tax. Minus tax gives profit after tax. Extraordinary items have not existed since 2016. Income and expenses are booked when they are earned or incurred, not when cash moves: accruals and matching."]
      ],
      eg: "Goods sold on credit in December are revenue in this year's profit and loss account and a receivable in the balance sheet, although the cash arrives in January.",
      ask: [
        ["Why can a profitable firm run out of cash?", "Profit is measured on accruals. Cash can be stuck in receivables and stock, or spent on investment and loan repayment."],
        ["Why does the balance sheet always balance?", "Every asset was financed by somebody, the owners or the creditors. Double entry records both sides of each event."]
      ],
      links: ["I-09", "I-10", "I-20", "II-13"]
    },
    {
      id: "I-09", code: "I/09.", part: "A", room: 8,
      title: "Assets, working capital, liquidity and depreciation",
      q: "Group the company's assets! Describe the main differences between fixed and current assets from an accounting and economic point of view. What are the key requirements for working capital management and what is the importance of liquidity? The concept of depreciation, its types, accounting and depreciation methods.",
      root: "An asset is something the firm controls that will bring future benefit. One question sorts all assets: how long does it serve? Fixed assets serve for years and give up their value slowly, through depreciation. Current assets turn back into cash within a year. Liquidity is having cash when the bills fall due.",
      say: [
        ["Grouping", "Fixed assets: intangible assets (rights, software, goodwill), tangible assets (land, buildings, machinery, vehicles) and financial investments. Current assets: inventories, receivables, securities and cash. A third group is prepaid expenses and accrued income."],
        ["Accounting difference", "Fixed assets serve the business for more than a year, current assets for less. The purpose decides, not the object: a car is stock for a dealer and a fixed asset for a taxi firm."],
        ["Economic difference", "A fixed asset takes part in many production cycles, keeps its form and passes its value to the product bit by bit. A current asset is used up in one cycle and passes its whole value at once, circling from cash to materials to product to receivable and back to cash."],
        ["Working capital", "Net working capital is current assets minus current liabilities. Managing it means enough liquidity to pay on time, no idle capital that lowers the return, and long-lived assets financed from long-term sources. The levers are inventory, receivables, cash and payables, and the aim is a short cash conversion cycle."],
        ["Liquidity", "The ability to pay debts when they fall due, measured by the current ratio, the quick ratio without inventories and the cash ratio. A profitable firm can still fail for lack of liquidity, but too much liquidity lowers profitability."],
        ["Depreciation", "Spreading an asset's cost over its useful life, to express wear and obsolescence. It is a cost without a cash payment. Planned depreciation follows a plan based on cost minus residual value. Extraordinary depreciation is booked when the value falls permanently or the asset is damaged or redundant."],
        ["Methods and booking", "Straight-line (equal amounts), degressive (more in the early years), performance-based or a fixed amount. It is an expense in the profit and loss account and lowers the asset's book value. Land gets no planned depreciation, only extraordinary depreciation if its value falls. In Hungary assets under HUF 200,000 may be expensed at once."]
      ],
      eg: "A machine costs 10 million, will be worth 1 million after five years and is depreciated straight-line: 1.8 million a year.",
      ask: [
        ["Depreciation is not a cash payment. Why does it matter?", "It matches the asset's cost with the revenue it helps to earn, lowers taxable profit and keeps money in the firm to replace the asset."],
        ["Liquidity or solvency?", "Liquidity is the short-term ability to pay. Solvency means that assets exceed debts in the long term."]
      ],
      links: ["I-08", "I-10", "II-13", "II-17", "II-16"]
    },
    {
      id: "I-10", code: "I/10.", part: "A", room: 8,
      title: "Company value and profit measures",
      q: "How can you determine the value of a company? Describe the main categories of profit and loss measurement, their relationships and their use cases (contribution margin, net income, coverage, EBIT, EBITDA, NPV, ROA)",
      root: "A company is worth the cash it will generate in the future, discounted for time and risk. Book value and multiples are shortcuts to that. Each profit measure answers a different question by stopping the subtraction at a different line.",
      say: [
        ["Three ways to value", "Asset-based: what it owns, as book value, replacement value or liquidation value. Income-based: what it will earn, as discounted cash flow or capitalised earnings. Market-based: what similar firms sell for, using multiples such as price to earnings or enterprise value to EBITDA. The purpose of the valuation decides the method."],
        ["Contribution margin", "Revenue or production value minus variable costs. It shows what a product contributes to covering fixed costs and profit, and it guides product-mix, break-even and accept-the-order decisions."],
        ["Coverage", "In Hungarian business economics the coverage amount is revenue or production value minus direct costs: what is left to cover overheads and profit. It equals the contribution margin when the direct costs are exactly the variable costs. Check the exact definition in your course notes."],
        ["EBIT and EBITDA", "EBIT is earnings before interest and tax: the result of operations whatever the financing. EBITDA adds back depreciation and amortisation and is a rough measure of the cash that operations generate. It is used to compare firms and as a base for valuation and debt capacity."],
        ["Net income", "What is left for the owners after all costs, interest and tax. In farm business economics, net income is production value minus production cost."],
        ["NPV and ROA", "Net present value is the present value of future cash flows minus the investment. Above zero means value is created. Return on assets is profit divided by total assets and shows how efficiently the assets are used."],
        ["How they connect", "Contribution margin minus fixed costs gives EBIT. EBITDA minus depreciation gives EBIT. EBIT minus interest and tax gives net income. Net income over assets gives ROA. Future cash flows, discounted, give NPV and the value of the firm."]
      ],
      eg: "Sales 100, variable costs 60: contribution margin 40. Fixed costs 25, of which depreciation 5: EBIT 15 and EBITDA 20. Interest 3 and tax 2: net income 10. With assets of 200, ROA is 5%.",
      ask: [
        ["Why do investors look at EBITDA and not only net income?", "It removes the effects of financing, tax and depreciation policy, so firms can be compared. But it ignores the need to reinvest, so it is not real cash flow."],
        ["Can a firm with positive net income destroy value?", "Yes, if its return is below its cost of capital. Then economic profit and NPV are negative."]
      ],
      links: ["I-03", "I-08", "I-20", "II-13"]
    },
    {
      id: "II-13", code: "II/13.", part: "B", room: 8,
      title: "Investment appraisal and the time value of money",
      q: "What is investment? Describe the methods of investment planning, static and dynamic investment profitability ratios and their relationship. What is a cash flow statement? Describe the methods of present and future value calculation, their importance and the determination of the imputed interest rate (discount rate).",
      root: "Investing means giving up certain money today for uncertain money later. Money has a time value because it could earn a return elsewhere. So future money must be discounted at the return of the best alternative with similar risk before it is compared with today's cost.",
      say: [
        ["Investment", "Committing resources now for benefits over several years. Real investment buys new capacity, replacement or modernisation. Financial investment buys securities. Investments are large, long-term, hard to reverse and risky."],
        ["Planning", "Identify the need, list the alternatives, estimate the cash flows (initial outlay, yearly net cash flows, residual value), evaluate, decide, finance, carry out and review afterwards."],
        ["Static methods", "They ignore the time value of money. The payback period is the time until the summed yearly net cash flows repay the investment. With equal flows it is the investment divided by the yearly net cash flow. The average rate of return is the average yearly profit divided by the investment. Simple, and good for judging liquidity risk, but blind to timing and to the cash that comes after payback."],
        ["Dynamic methods", "They discount. Net present value: discounted cash flows minus the outlay, accept above zero. Internal rate of return: the discount rate at which NPV is zero, accept if it beats the required rate. Profitability index: present value of the inflows over the outlay, accept above one. There is also a discounted payback period."],
        ["How they relate", "For a single project, NPV above zero, IRR above the required rate and an index above one say the same thing. When projects are ranked against each other they can disagree, and then NPV decides."],
        ["Cash-flow statement", "It shows where cash came from and where it went in a period, in three parts: operating, investing and financing. It shows liquidity, because profit is not cash."],
        ["Present and future value", "Future value is present value times (1 + r) to the power n: compounding. Present value is future value divided by the same factor: discounting. An annuity is a level payment for n years. A perpetuity is a payment for ever and is worth the payment divided by r. This makes money at different dates comparable."],
        ["Discount rate", "The required return, which is the opportunity cost of capital: a risk-free rate such as the government bond yield, plus a risk premium. A firm uses its weighted average cost of capital. Riskier projects get a higher rate."]
      ],
      eg: "Invest 1,000 today for 400 a year over three years at 10%. The present values are 363.6, 330.6 and 300.5, in total 994.7. NPV is minus 5, so reject, although the payback period is only 2.5 years.",
      ask: [
        ["Why is NPV better than the payback period?", "It counts every cash flow and the time value of money, and it measures the value created in money."],
        ["What happens to NPV when the base rate rises?", "The discount rate rises, future cash is worth less today, and fewer projects pass. This is how monetary policy cools investment."]
      ],
      links: ["I-05", "I-10", "II-06", "I-09", "II-19"]
    },
    {
      id: "I-06", code: "I/06.", part: "A", room: 8,
      title: "Statistics for business decisions",
      q: "What is the subject and role of statistics in business decision-making? Describe the methods of statistical analysis of empirical distributions: frequency series, means, location, dispersion and asymmetry indicators. Describe the statistical methods of analysing time series: ratios, averages, trending, estimation and forecasting.",
      root: "The world produces more numbers than a mind can hold, and they vary. Statistics compresses many numbers into a few that tell you what is typical, how much things differ and whether a pattern is real. A time series is the same idea over time: a lasting direction, a repeating rhythm and noise.",
      say: [
        ["Subject and role", "Statistics collects, organises, analyses and interprets data on mass phenomena. Descriptive statistics summarises. Inferential statistics concludes from a sample to the whole population. In business it turns data into information for market research, quality control, forecasting and risk."],
        ["Frequency series", "A frequency distribution shows how often each value or class occurs, as absolute, relative and cumulative frequencies, drawn as a histogram."],
        ["Means and location", "The arithmetic mean, simple or weighted, with the harmonic, geometric and quadratic means for special cases. Location measures: the mode is the most frequent value, the median is the middle value, and quartiles and other quantiles cut the ordered data into equal parts."],
        ["Dispersion", "Range, interquartile range, variance and standard deviation, which is the typical distance from the mean. The coefficient of variation, standard deviation divided by the mean, compares spread across different scales."],
        ["Asymmetry", "Skewness shows whether one tail is longer. With a long right tail the mean lies above the median and the median above the mode, as with incomes. A long left tail gives the reverse. Pearson's indicator is the mean minus the mode, divided by the standard deviation. The quartile indicator compares how far the upper and lower quartiles lie from the median. Both are positive with a long right tail."],
        ["Time series: ratios and averages", "Base ratios compare every period with one fixed period, chain ratios with the previous period, and the product of the chain ratios gives the base ratio. The average rate of change is the geometric mean of the chain ratios. A stock series is averaged with the chronological mean, a flow series with the arithmetic mean. The average absolute change is the last value minus the first, divided by the number of data points minus one."],
        ["Trend and forecasting", "A series is split into trend, seasonal, cyclical and random parts. The trend is found by moving averages or by fitting a line or an exponential curve with least squares. A forecast extends the trend and adds the seasonal effect, with a margin of error that widens with distance."]
      ],
      eg: "In a firm of ten, nine people earn 400 and the boss earns 4,000. The mean of 760 misleads. The median of 400 shows the typical pay. The distribution is skewed to the right.",
      ask: [
        ["When do you prefer the median to the mean?", "With skewed data or outliers, such as incomes and house prices."],
        ["Why use the geometric mean for growth rates?", "Growth compounds by multiplication. The arithmetic mean would overstate it."]
      ],
      links: ["II-18", "II-06", "I-13", "II-19"]
    }
  ]);
})(typeof window !== "undefined" ? window : globalThis);
