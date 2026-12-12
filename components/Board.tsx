import GcxScope from "./ui/GcxScope";

// Board & Advisors (from mock-up v3, Dec 2026).
// Names are shown only once filled in below, in card order:
// 1) M&A and Capital Relations  2) Finance, Controls & Governance
// 3) Transactions & Capital Deployment  4) Revenue Cycle Operations
const BOARD_NAMES: string[] = ["Jack Squires", "Elias Nader", "Gib Dunham", "Jeff Strauss"];

export default function Board() {
  return (
    <GcxScope>
<section id="board" aria-labelledby="board-title">
  <div className="container">
    <div className="board-head fade-up">
      <div className="eyebrow">Board &amp; Advisors</div>
      <h2 id="board-title">Governance and Advisory Leadership,<br /><em>Built for the Long Term.</em></h2>
      <p>Our board and advisors bring experience in acquisitions, financial oversight, capital markets, and healthcare revenue cycle operations. They guide G&amp;C&apos;s investment decisions and help shape how we improve and grow the businesses we partner with.</p>
      <div className="board-rule"></div>
    </div>

    <div className="board-stats fade-up">
      <div><strong>110+</strong><span>Years of combined experience</span></div>
      <div><strong>400+</strong><span>Deals sourced</span></div>
      <div><strong>$500M+</strong><span>Financial oversight</span></div>
      <div><strong>$1.4B</strong><span>Collections managed</span></div>
    </div>

    <div className="board-grid-v3 fade-up">
      <article className="bm-card">
        <div className="bm-top">
          <div className="bm-portrait"><svg viewBox="0 0 92 92" fill="none" aria-hidden="true">
            <rect x="46" y="4" width="59.4" height="59.4" rx="3" transform="rotate(45 46 4)" fill="#0D1A3A" stroke="#C4973C" strokeWidth="1.5" />
            <rect x="46" y="12" width="48" height="48" rx="2" transform="rotate(45 46 12)" stroke="#C4973C" strokeWidth="0.75" opacity="0.45" />
          </svg><span className="bm-mono">M&amp;A</span></div>
          <div>
            <div className="bm-seat">Board Member</div>
            {BOARD_NAMES[0] && <div className="bm-name">{BOARD_NAMES[0]}</div>}
            <h3>M&amp;A and Capital Relations</h3>
          </div>
        </div>
        <div className="bm-chips"><span>Capital structure</span><span>Deal origination</span><span>Valuation</span><span>Lender positioning</span></div>
        <div className="bm-metrics"><div><strong>30+</strong><span>Years scaling businesses &amp; executing M&amp;A</span></div><div><strong>12×</strong><span>Exit multiple negotiated</span></div></div>
        <p className="bm-bio">Senior consultant, operator, and board director with more than 30 years of experience scaling businesses and executing M&amp;A across industries. Career highlights include negotiating a transaction at a 12× exit multiple, 130% client expansion, and 23% regional revenue growth in an executive role at ERA Group.</p>
        <div className="bm-role"><div className="k">Role at G&amp;C</div><p>Advises on deal evaluation, financing strategy, and governance as portfolio companies grow and prepare for an eventual exit.</p></div>
      </article>
      <article className="bm-card">
        <div className="bm-top">
          <div className="bm-portrait"><svg viewBox="0 0 92 92" fill="none" aria-hidden="true">
            <rect x="46" y="4" width="59.4" height="59.4" rx="3" transform="rotate(45 46 4)" fill="#0D1A3A" stroke="#C4973C" strokeWidth="1.5" />
            <rect x="46" y="12" width="48" height="48" rx="2" transform="rotate(45 46 12)" stroke="#C4973C" strokeWidth="0.75" opacity="0.45" />
          </svg><span className="bm-mono">SA</span></div>
          <div>
            <div className="bm-seat">Senior Strategic Advisor</div>
            {BOARD_NAMES[1] && <div className="bm-name">{BOARD_NAMES[1]}</div>}
            <h3>Finance, Controls &amp; Governance</h3>
          </div>
        </div>
        <div className="bm-chips"><span>Financial controls</span><span>Audit readiness</span><span>Capital markets</span><span>Governance</span></div>
        <div className="bm-metrics"><div><strong>$500M+</strong><span>Financial oversight</span></div><div><strong>2</strong><span>Public company boards served</span></div></div>
        <p className="bm-bio">CFO and public-company board director with more than 30 years of experience across technology, finance, and global operations. Credentials include CPA, CIA, and CISA. Career experience includes executive finance leadership at QuickLogic Corporation and independent board leadership at Immersion Corporation, including audit and compensation committee chair responsibilities.</p>
        <div className="bm-role"><div className="k">Role at G&amp;C</div><p>Advises on financial controls, lender positioning, capital markets, and board governance.</p></div>
      </article>
      <article className="bm-card">
        <div className="bm-top">
          <div className="bm-portrait"><svg viewBox="0 0 92 92" fill="none" aria-hidden="true">
            <rect x="46" y="4" width="59.4" height="59.4" rx="3" transform="rotate(45 46 4)" fill="#0D1A3A" stroke="#C4973C" strokeWidth="1.5" />
            <rect x="46" y="12" width="48" height="48" rx="2" transform="rotate(45 46 12)" stroke="#C4973C" strokeWidth="0.75" opacity="0.45" />
          </svg><span className="bm-mono">IB</span></div>
          <div>
            <div className="bm-seat">Investment Banking Lead</div>
            {BOARD_NAMES[2] && <div className="bm-name">{BOARD_NAMES[2]}</div>}
            <h3>Transactions &amp; Capital Deployment</h3>
          </div>
        </div>
        <div className="bm-chips"><span>Deal sourcing</span><span>Transaction structuring</span><span>Capital deployment</span><span>Exit strategy</span></div>
        <div className="bm-metrics"><div><strong>400+</strong><span>Deals sourced</span></div><div><strong>$10B+</strong><span>Institutional platform experience</span></div></div>
        <p className="bm-bio">More than 30 years of investment experience across investment banking, private equity, and hedge funds, including service as a chief investment officer and partner. Career highlights include sourcing more than 400 deals, experience with institutional platforms exceeding $10 billion, and a reported pre-IPO investment return above 1,000%.</p>
        <div className="bm-role"><div className="k">Role at G&amp;C</div><p>Advises on deal structure, capital markets, and exit planning.</p></div>
      </article>
      <article className="bm-card">
        <div className="bm-top">
          <div className="bm-portrait"><svg viewBox="0 0 92 92" fill="none" aria-hidden="true">
            <rect x="46" y="4" width="59.4" height="59.4" rx="3" transform="rotate(45 46 4)" fill="#0D1A3A" stroke="#C4973C" strokeWidth="1.5" />
            <rect x="46" y="12" width="48" height="48" rx="2" transform="rotate(45 46 12)" stroke="#C4973C" strokeWidth="0.75" opacity="0.45" />
          </svg><span className="bm-mono">RCM</span></div>
          <div>
            <div className="bm-seat">Revenue Cycle Management Industry Lead</div>
            {BOARD_NAMES[3] && <div className="bm-name">{BOARD_NAMES[3]}</div>}
            <h3>Revenue Cycle Operations</h3>
          </div>
        </div>
        <div className="bm-chips"><span>Billing</span><span>Collections</span><span>Denial management</span><span>Operating performance</span></div>
        <div className="bm-metrics"><div><strong>$1.4B</strong><span>Collections managed, on $3B+ in charges</span></div><div><strong>25–40%</strong><span>Denial reductions in prior work</span></div></div>
        <p className="bm-bio">More than 20 years of hands-on revenue cycle leadership across provider organizations. Career highlights include managing more than $3 billion in charges and $1.4 billion in collections, reducing denials by 25% to 40% in prior work, and reducing days in accounts receivable.</p>
        <div className="bm-role"><div className="k">Role at G&amp;C</div><p>Helps assess revenue cycle operations, identify opportunities to improve performance, and support portfolio companies as they scale.</p></div>
      </article>
    </div>

    <div className="board-guides fade-up">
      <h3>How Our Board <span>Guides G&amp;C.</span></h3>
      <div className="guide-row">
        <div><strong>Investment Decisions</strong><p>Deal evaluation, valuation discipline and transaction structure.</p></div>
        <div><strong>Financial Oversight</strong><p>Controls, audit readiness, lender positioning and capital markets.</p></div>
        <div><strong>Operating Performance</strong><p>Revenue cycle expertise applied to every business we partner with.</p></div>
        <div><strong>Exit Readiness</strong><p>Governance and reporting built to institutional standards from day one.</p></div>
      </div>
    </div>

    <p className="board-caption">Career highlights reflect prior roles or engagements. Individual results vary by organization and circumstances.</p>
  </div>
</section>

<div className="section-divider"></div>


    </GcxScope>
  );
}
