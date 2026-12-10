/* The short answer for the cards of act IV: for each point of the skeleton, the note to write on the
   exam paper and the line to say out loud, then one example. `points` follows the card's `say` list.
   Each pair is [note, line]. Formulas stay in the notes: the lines say them in words. */
(function (root) {
  "use strict";
  var DATA = (root.ZV_DATA = root.ZV_DATA || {});

  DATA.answers = Object.assign({}, DATA.answers, {
    /* Room 8: keeping score */
    "I-08": {
      points: [
        ["Purpose: true and fair view. Object: economic events. Functions: record, inform, control.",
          "The purpose of accounting is a true and fair view of the firm's assets, financial position and results. Its object is the economic events that change assets, liabilities, equity, income and expenses. Its functions are recording, informing, control and a basis for tax and decisions."],
        ["Rules: Accounting Act (Act C of 2000), IFRS, double entry, 14 principles.",
          "The rules are the Accounting Act of 2000, in line with EU directives, and IFRS for listed groups. Firms use double-entry bookkeeping and their own accounting policy. There are fourteen principles, such as going concern, consistency, matching, prudence and accruals."],
        ["Annual, simplified, consolidated. Under 2 of 3: assets HUF 2 bn, sales HUF 4 bn, 50 staff.",
          "The main types are the annual report, the simplified annual report for smaller firms and the consolidated report for groups. A firm may use the simplified one if it stays under two of three size limits for two years."],
        ["Annual report: balance sheet + P&L account + notes (with cash flow).",
          "The annual report has a balance sheet, a profit and loss account and notes. The cash-flow statement sits inside the notes. A business report is prepared beside the annual report."],
        ["Draw: assets = equity + liabilities. Balance sheet: one day. P&L: the year.",
          "The balance sheet shows assets, equity and liabilities on one day. The profit and loss account shows the income, the expenses and the result of the year. The notes explain the figures, and the business report shows performance, risks and outlook."],
        ["Total-cost: by nature (class 5). Turnover-cost: by function (classes 6, 7).",
          "The profit and loss account has two formats. The total-cost method lists expenses by nature: material, staff and depreciation. The turnover-cost method lists them by function and shows a gross profit, and both give the same operating result."],
        ["Operating result + financial result = profit before tax. Minus tax = profit after tax.",
          "The operating result plus the result of financial transactions gives profit before tax. Minus tax, we get profit after tax. Income and expenses are booked when they are earned or incurred, not when cash moves."]
      ],
      example: ["Credit sale in December: revenue this year, receivable. Cash in January.",
        "For example, goods sold on credit in December are revenue in this year's profit and loss account. They are a receivable in the balance sheet, although the cash arrives in January."]
    },
    "I-09": {
      points: [
        ["Fixed: intangible, tangible, financial. Current: stock, receivables, securities, cash.",
          "Fixed assets are intangible assets, tangible assets and financial investments. Current assets are inventories, receivables, securities and cash. A third group is prepaid expenses and accrued income."],
        ["Fixed: serves more than 1 year. Current: less. The purpose decides.",
          "In accounting, fixed assets serve the business for more than a year, and current assets for less. The purpose decides, not the object. A car is stock for a dealer and a fixed asset for a taxi firm."],
        ["Fixed: many cycles, value passes bit by bit. Current: one cycle, all at once.",
          "Economically, a fixed asset takes part in many production cycles and passes its value on bit by bit. A current asset is used up in one cycle and passes its whole value at once."],
        ["Net working capital = current assets - current liabilities.",
          "Net working capital is current assets minus current liabilities. We need enough liquidity to pay on time, no idle capital, and long-term sources for long-lived assets. The levers are inventory, receivables, cash and payables."],
        ["Liquidity: pay debts when due. Current, quick and cash ratios.",
          "Liquidity is the ability to pay debts when they fall due. We measure it with the current ratio, the quick ratio and the cash ratio. A profitable firm can still fail for lack of liquidity, but too much liquidity lowers profitability."],
        ["Depreciation: cost spread over useful life. Planned or extraordinary.",
          "Depreciation spreads an asset's cost over its useful life, to express wear and obsolescence. It is a cost without a cash payment. Planned depreciation follows a plan, and extraordinary depreciation is booked when the value falls permanently."],
        ["Methods: straight-line, degressive, performance-based. Land: none planned.",
          "The methods are straight-line, degressive and performance-based. Depreciation is an expense in the profit and loss account, and it lowers the asset's book value. Land gets no planned depreciation."]
      ],
      example: ["Machine 10 m, residual 1 m, 5 years: (10 - 1) ÷ 5 = 1.8 m a year.",
        "For example, a machine costs 10 million and will be worth 1 million after five years. With the straight-line method, depreciation is 1.8 million a year."]
    },
    "I-10": {
      points: [
        ["Value: asset-based, income-based (DCF), market-based (multiples).",
          "There are three ways to value a company. The asset-based way asks what it owns, and the income-based way discounts what it will earn. The market-based way uses multiples of similar firms, and the purpose of the valuation decides the method."],
        ["Contribution margin = revenue - variable costs.",
          "The contribution margin is revenue minus variable costs. It shows what a product contributes to covering fixed costs and profit. It guides product-mix, break-even and special-order decisions."],
        ["Coverage = revenue - direct costs. Covers overheads and profit.",
          "The coverage amount is revenue or production value minus direct costs. It is what is left to cover overheads and profit. It equals the contribution margin when the direct costs are exactly the variable costs."],
        ["EBIT: before interest and tax. EBITDA: + depreciation and amortisation.",
          "EBIT is earnings before interest and tax: the result of operations, whatever the financing. EBITDA adds back depreciation and amortisation, so it roughly shows the cash from operations. It is used to compare firms and as a base for valuation."],
        ["Net income: left for the owners after all costs, interest, tax.",
          "Net income is what is left for the owners after all costs, interest and tax. In farm business economics, net income is production value minus production cost."],
        ["NPV = PV of cash flows - investment. ROA = profit ÷ total assets.",
          "Net present value is the present value of future cash flows minus the investment. Above zero, value is created. Return on assets is profit divided by total assets, and it shows how efficiently the assets are used."],
        ["Contribution margin - fixed costs = EBIT. EBIT - interest - tax = net income.",
          "They connect like a ladder. Contribution margin minus fixed costs gives EBIT, and EBITDA minus depreciation also gives EBIT. EBIT minus interest and tax gives net income, and net income over assets gives ROA."]
      ],
      example: ["Sales 100 - variable 60 = margin 40. 40 - fixed 25 = EBIT 15. Net 10. ROA 10 ÷ 200 = 5%.",
        "For example, sales are 100 and variable costs are 60, so the contribution margin is 40. Fixed costs are 25, so EBIT is 15. After interest and tax, net income is 10, and with assets of 200, ROA is 5 percent."]
    },
    "II-13": {
      points: [
        ["Investment: resources now, benefits over years. Real or financial.",
          "Investment means committing resources now for benefits over several years. Real investment buys capacity, and financial investment buys securities. Investments are large, long-term, hard to reverse and risky."],
        ["Plan: need, alternatives, cash flows (outlay, yearly flows, residual value).",
          "In planning, we identify the need, list the alternatives and estimate the cash flows. Then we evaluate, decide, finance, carry out and review."],
        ["Static (no time value): payback period, average rate of return.",
          "Static methods ignore the time value of money. The payback period is the time until the yearly net cash flows repay the investment. The average rate of return is the average yearly profit divided by the investment."],
        ["Dynamic: NPV > 0, IRR > required rate, profitability index > 1.",
          "Dynamic methods discount: net present value is the discounted cash flows minus the outlay, and we accept above zero. The internal rate of return is the rate where NPV is zero, and it must beat the required rate. The profitability index must be above one."],
        ["One project: all three agree. Ranking projects: NPV decides.",
          "For a single project, the three dynamic measures say the same thing. When we rank projects, they can disagree, and then NPV decides."],
        ["Cash-flow statement: operating, investing, financing.",
          "The cash-flow statement shows where cash came from and where it went, in three parts: operating, investing and financing. It shows liquidity, because profit is not cash."],
        ["Draw: PV = FV ÷ (1 + r) to the power n. Perpetuity = payment ÷ r.",
          "Future value is present value times one plus r, to the power n, which is compounding. Present value is future value divided by the same factor, which is discounting. This makes money at different dates comparable."],
        ["Discount rate = risk-free rate + risk premium. A firm uses its WACC.",
          "The discount rate is the required return, which is the opportunity cost of capital. It is a risk-free rate, such as the government bond yield, plus a risk premium. A firm uses its weighted average cost of capital."]
      ],
      example: ["1,000 today, 400 a year × 3 years at 10%: PV 994.7, NPV -5. Reject.",
        "For example, we invest 1,000 today for 400 a year over three years, at 10 percent. The present values add up to 994.7, so NPV is minus 5 and we reject. But the payback period is only 2.5 years."]
    },
    "I-06": {
      points: [
        ["Statistics: collect, organise, analyse, interpret mass data.",
          "Statistics collects, organises, analyses and interprets data on mass phenomena. Descriptive statistics summarises, and inferential statistics concludes from a sample to the whole population. In business, it turns data into information for market research, quality control, forecasting and risk."],
        ["Frequency: absolute, relative, cumulative. Draw a histogram.",
          "A frequency distribution shows how often each value or class occurs. We give absolute, relative and cumulative frequencies, and we draw a histogram."],
        ["Means: arithmetic, harmonic, geometric, quadratic. Mode. Median. Quartiles.",
          "The main mean is the arithmetic mean, simple or weighted. The mode is the most frequent value, and the median is the middle value. Quartiles cut the ordered data into four equal parts."],
        ["Spread: range, variance, standard deviation. CV = st. dev. ÷ mean.",
          "Dispersion is measured by the range, the interquartile range, the variance and the standard deviation. The standard deviation is the typical distance from the mean. The coefficient of variation divides it by the mean, to compare different scales."],
        ["Long right tail: mean > median > mode. Pearson: (mean - mode) ÷ st. dev.",
          "Skewness shows whether one tail is longer. With a long right tail, the mean is above the median, and the median is above the mode. Pearson's indicator is the mean minus the mode, divided by the standard deviation."],
        ["Base ratio: vs one fixed period. Chain ratio: vs the previous period.",
          "For time series, base ratios compare every period with one fixed period, and chain ratios with the previous period. The average rate of change is the geometric mean of the chain ratios. A stock series uses the chronological mean, and a flow series the arithmetic mean."],
        ["Series = trend + seasonal + cyclical + random. Forecast: extend the trend.",
          "A time series is split into trend, seasonal, cyclical and random parts. We find the trend with moving averages or by fitting a line with least squares. A forecast extends the trend and adds the seasonal effect, with a margin of error."]
      ],
      example: ["9 earn 400, boss 4,000: mean 760, median 400. Skewed to the right.",
        "For example, in a firm of ten, nine people earn 400 and the boss earns 4,000. The mean of 760 misleads, and the median of 400 shows the typical pay. The distribution is skewed to the right."]
    }
  });
})(typeof window !== "undefined" ? window : globalThis);
