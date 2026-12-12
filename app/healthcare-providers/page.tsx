import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import GcxScope from "@/components/ui/GcxScope";

export const metadata: Metadata = {
  title: "RCM Transformation for Healthcare Providers | G&C Capital Holdings",
  description: "G&C Capital helps hospitals, health systems and physician groups improve cash predictability, reduce repeat denials, identify payer underpayments and lower the cost to collect.",
};

// Ported from mock-up v3 (healthcare-providers.html), Dec 2026
export default function HealthcareProvidersPage() {
  return (
    <>
      <Navbar />
      <GcxScope as="main">
<section className="page-hero" aria-labelledby="page-title">
  <div className="hero-pattern"></div>
  <svg className="hero-diamonds" viewBox="0 0 520 520" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="260" y="30" width="300" height="300" rx="8" transform="rotate(45 260 30)" fill="none" stroke="#C4973C" strokeWidth="1.5" />
    <rect x="260" y="90" width="200" height="200" rx="5" transform="rotate(45 260 90)" fill="none" stroke="#C4973C" strokeWidth="1" />
    <rect x="260" y="150" width="100" height="100" rx="3" transform="rotate(45 260 150)" fill="#C4973C" opacity="0.08" />
    <rect x="80" y="380" width="120" height="120" rx="4" transform="rotate(45 80 380)" fill="none" stroke="#C4973C" strokeWidth="0.75" opacity="0.4" />
    <rect x="420" y="80" width="60" height="60" rx="2" transform="rotate(45 420 80)" fill="none" stroke="#C4973C" strokeWidth="0.75" opacity="0.5" />
  </svg>
  <div className="hero-content">
    <div className="hero-left">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span className="sep">◆</span>
        <Link href="/#rcm-services">RCM Transformation as a Service</Link><span className="sep">◆</span>
        <span aria-current="page">Healthcare Providers</span>
      </nav>
      <div className="audience-switch" role="navigation" aria-label="Choose audience">
        <Link href="/healthcare-providers" aria-current="page">Healthcare Providers</Link>
        <Link href="/rcm-companies">RCM Companies</Link>
      </div>
      <div className="hero-eyebrow"><span></span>RCM Transformation as a Service &nbsp;|&nbsp; Healthcare Providers<span></span></div>
      <h1 className="hero-headline" id="page-title">More Predictable Cash.<br /><span className="gold-phrase">Earlier Visibility</span><br />Into Revenue at Risk.</h1>
      <p className="hero-sub">G&amp;C Capital helps hospitals, health systems and physician groups understand what they are likely to collect, what could delay payment, and where their teams can act to protect revenue — without replacing the systems they already use.</p>
      <div className="hero-btns">
        <a href="#contact" className="btn-primary">Request a Revenue Cycle Discussion &nbsp;→</a>
        <a href="#where-we-help" className="btn-ghost">See Where We Help</a>
      </div>
    </div>
  </div>
  <div className="focus-bar">
    <div className="container">
      <div className="focus-item"><div className="fi-k">Focus 01</div><div className="fi-t">Cash Predictability</div><div className="fi-d">Expected vs. actual receipts</div></div>
      <div className="focus-item"><div className="fi-k">Focus 02</div><div className="fi-t">Preventable Denials</div><div className="fi-d">Repeat denials traced to root cause</div></div>
      <div className="focus-item"><div className="fi-k">Focus 03</div><div className="fi-t">Payer Underpayments</div><div className="fi-d">Expected vs. paid reimbursement</div></div>
      <div className="focus-item"><div className="fi-k">Focus 04</div><div className="fi-t">Cost to Collect</div><div className="fi-d">Manual touches and handoffs</div></div>
    </div>
  </div>
</section>

<section className="sec-white" aria-labelledby="visibility">
  <div className="container">
    <div className="about-grid fade-up">
      <div>
        <div className="eyebrow">Financial Visibility</div>
        <h2 className="about-headline" id="visibility">See What&apos;s Driving Collections While There&apos;s Still Time to Act.</h2>
        <div className="about-quote">
          <p>&quot;Revenue cycle management has been reactive for too long. The advantage now belongs to teams that see risk before the claim leaves the building.&quot;</p>
        </div>
        <div className="overlay-card">
          <div className="mission-label">Non-Disruptive by Design</div>
          <p>We work on top of the EHR, practice management systems and clearinghouses you already run. The goal is workflow optimization — not system replacement — so your teams see results without a disruptive implementation.</p>
        </div>
      </div>
      <div>
        <p className="about-body">A collection shortfall could reflect slower payer payments, an increase in repeat denials, or a backlog that keeps the billing team from reaching claims with an approaching deadline. Each calls for a different response.</p>
        <p className="about-body">We help finance and revenue cycle teams define the view they need. Depending on data and scope, an AI-enabled dashboard could show expected versus actual receipts, payer or site variances, and the claims or workflows behind an emerging risk.</p>
        <p className="about-body">We then determine where AI-assisted alerts, work prioritization, or a change in the workflow could help the team intervene sooner — and agree up front on how finance will measure the result.</p>
      </div>
    </div>
  </div>
</section>

<section className="sec-light" id="where-we-help" aria-labelledby="where-title">
  <div className="container">
    <div className="sec-head fade-up">
      <div className="eyebrow">Where We Can Help</div>
      <h2 className="section-headline" id="where-title">Every Priority Tied to an Outcome Finance Can Track.</h2>
      <p className="lead">We connect each operating priority to a measure your CFO and revenue cycle leaders agree on before any change is made.</p>
    </div>
    <div className="wf-grid fade-up">
      <article className="wf-card">
        <span className="wf-num" aria-hidden="true">01</span>
        <h3><span>◆</span> Cash Predictability</h3>
        <p>Compare expected and actual receipts by payer or site. Identify payment patterns and bottlenecks that could put forecast collections at risk.</p>
        <div className="wf-measure"><div className="m-k">What we measure</div><div className="m-v">Forecast accuracy and time to payment</div></div>
      </article>
      <article className="wf-card">
        <span className="wf-num" aria-hidden="true">02</span>
        <h3><span>◆</span> Preventable Denials</h3>
        <p>Trace repeat denials to drivers such as eligibility, authorization, documentation or claim quality. Assess where earlier flagging could reduce downstream rework.</p>
        <div className="wf-measure"><div className="m-k">What we measure</div><div className="m-v">Repeat denial rate and dollars tied up in denials</div></div>
      </article>
      <article className="wf-card">
        <span className="wf-num" aria-hidden="true">03</span>
        <h3><span>◆</span> Aging Receivables</h3>
        <p>Prioritize follow-up by dollars at stake, likelihood of recovery and filing deadlines — so the team works the accounts that matter most first.</p>
        <div className="wf-measure"><div className="m-k">What we measure</div><div className="m-v">Cash collected from targeted accounts and changes in aging balances</div></div>
      </article>
      <article className="wf-card">
        <span className="wf-num" aria-hidden="true">04</span>
        <h3><span>◆</span> Payer Underpayments</h3>
        <p>Where rate and remittance data are available, compare expected and actual reimbursement and route possible discrepancies for review.</p>
        <div className="wf-measure"><div className="m-k">What we measure</div><div className="m-v">Confirmed underpayments and incremental cash recovered</div></div>
      </article>
      <article className="wf-card">
        <span className="wf-num" aria-hidden="true">05</span>
        <h3><span>◆</span> Cost to Collect</h3>
        <p>Identify recurring checks, manual touches and handoffs. Evaluate where workflow changes or automation could reduce staff effort while keeping people in the loop on material decisions.</p>
        <div className="wf-measure"><div className="m-k">What we measure</div><div className="m-v">Staff time per claim and dollars resolved per hour</div></div>
      </article>
      <article className="wf-card cta-card">
        <h3>Not Sure Where to Start?</h3>
        <p>Bring one question about collections, denials or cost to collect. We will help you decide which workflow to evaluate first.</p>
        <a href="#contact" className="btn-primary">Start the Conversation &nbsp;→</a>
      </article>
    </div>
  </div>
</section>

<section className="sec-navy" aria-labelledby="dash-title">
  <div className="container">
    <div className="dash-grid">
      <div className="fade-up">
        <div className="eyebrow">From Reactive to Predictive</div>
        <h2 className="section-headline-white" id="dash-title">One View of What You Expect to Collect — and What&apos;s in the Way.</h2>
        <p className="body-white">Depending on your data and scope, we help define an AI-enabled executive view that brings revenue risk forward — so your teams act on it this week, not after month-end close.</p>
        <ul className="dash-list">
          <li><span className="dl-ico">◆</span><div><strong>Expected vs. actual receipts</strong><span>By payer, site and service line, with variances flagged early.</span></div></li>
          <li><span className="dl-ico">◆</span><div><strong>Root causes behind repeat denials</strong><span>Eligibility, authorization, documentation or claim quality.</span></div></li>
          <li><span className="dl-ico">◆</span><div><strong>Claims approaching filing deadlines</strong><span>Ranked by dollars at stake and likelihood of recovery.</span></div></li>
          <li><span className="dl-ico">◆</span><div><strong>Possible underpayments</strong><span>Paid amounts compared with contracted rates, routed for review.</span></div></li>
        </ul>
      </div>
      <div className="fade-up">
        <div className="dash" role="img" aria-label="Illustrative revenue-at-risk dashboard with sample data">
          <div className="dash-bar"><div className="dots"><i></i><i></i><i></i></div><span className="t">Revenue Performance · Month to Date</span><span className="tag">Illustrative</span></div>
          <div className="dash-body">
            <div className="kpis">
              <div className="kpi"><div className="k">Expected receipts</div><div className="v">$4.82M</div><div className="s">Forecast, all payers</div></div>
              <div className="kpi"><div className="k">Collected to date</div><div className="v">$3.96M</div><div className="s">82% of expected</div></div>
              <div className="kpi"><div className="k">Revenue at risk</div><div className="v gold">$412K</div><div className="s">Flagged for action</div></div>
            </div>
            <div className="panel">
              <h5>Collections vs. expected, by payer <span className="lg"><span><i style={{background: 'rgba(154,170,200,0.35)'}}></i>Expected</span><span><i style={{background: '#C4973C'}}></i>Actual</span></span></h5>
              <div className="bars">
                <div className="bar-row"><span>Payer A</span><div className="bar-track"><div className="bar-exp" style={{width: '92%'}}></div><div className="bar-act" style={{width: '88%'}}></div></div><span className="pct">96%</span></div>
                <div className="bar-row"><span>Payer B</span><div className="bar-track"><div className="bar-exp" style={{width: '78%'}}></div><div className="bar-act" style={{width: '61%'}}></div></div><span className="pct warn">78%</span></div>
                <div className="bar-row"><span>Medicare</span><div className="bar-track"><div className="bar-exp" style={{width: '100%'}}></div><div className="bar-act" style={{width: '98%'}}></div></div><span className="pct">98%</span></div>
                <div className="bar-row"><span>Medicaid</span><div className="bar-track"><div className="bar-exp" style={{width: '54%'}}></div><div className="bar-act" style={{width: '45%'}}></div></div><span className="pct warn">84%</span></div>
                <div className="bar-row"><span>Payer C</span><div className="bar-track"><div className="bar-exp" style={{width: '40%'}}></div><div className="bar-act" style={{width: '36%'}}></div></div><span className="pct">91%</span></div>
              </div>
            </div>
            <div className="panel">
              <h5>Prioritized alerts <span className="lg">4 open</span></h5>
              <div className="alerts">
                <div className="alert"><i className="hi"></i><span>Payer B remittances running 9 days slower than 90-day norm</span><em>Cash</em></div>
                <div className="alert"><i className="hi"></i><span>142 claims within 15 days of timely-filing limit</span><em>A/R</em></div>
                <div className="alert"><i></i><span>Site 2: repeat eligibility denials up three weeks running</span><em>Denials</em></div>
                <div className="alert"><i></i><span>38 claims paid below expected contract rate</span><em>Underpaid</em></div>
              </div>
            </div>
          </div>
          <p className="dash-note">Sample data for illustration only. Actual views depend on your data sources and engagement scope.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section className="sec-white" aria-labelledby="approach-title">
  <div className="container">
    <div className="sec-head fade-up">
      <div className="eyebrow">How an Engagement Works</div>
      <h2 className="section-headline" id="approach-title">Start With One Workflow. Measure the Impact.</h2>
      <p className="lead">Every engagement starts narrow and earns its way to scale. Finance and operations agree on the baseline before anything changes.</p>
    </div>
    <div className="steps-grid four fade-up">
      <div className="step-card">
        <div className="step-num">1</div>
        <div className="step-title">Align &amp; Baseline</div>
        <p className="step-desc">Agree on the workflow, the financial question, and how the team measures performance today.</p>
      </div>
      <div className="step-card">
        <div className="step-num">2</div>
        <div className="step-title">Design a Focused Change</div>
        <p className="step-desc">Determine what the team would do differently, who owns the work, and which systems and data could support it.</p>
      </div>
      <div className="step-card">
        <div className="step-num">3</div>
        <div className="step-title">Implement &amp; Measure</div>
        <p className="step-desc">Put the change to work and compare performance with the baseline. For collections, distinguish earlier cash receipts from incremental revenue recovered.</p>
      </div>
      <div className="step-card">
        <div className="step-num">4</div>
        <div className="step-title">Decide Where to Expand</div>
        <p className="step-desc">Review results with finance and operations, then refine the approach, extend it, or conclude the engagement.</p>
      </div>
    </div>
    <div className="example-box fade-up">
      <span className="ex-tag">Example</span>
      <div>
        <h3>Repeat denials across multiple sites</h3>
        <p>We could help identify which denial categories tie up the most dollars, isolate an upstream cause, and define a focused change at one site. Finance and operations would agree up front on how to measure repeat denials, payment timing and rework before deciding whether to extend the change to other sites.</p>
      </div>
    </div>
  </div>
</section>

<section className="sec-light" aria-labelledby="cap-title">
  <div className="container">
    <div className="sec-head center fade-up">
      <div className="eyebrow">One Accountable Team</div>
      <h2 className="section-headline" id="cap-title">Four Complementary Capabilities. One Accountable Solution.</h2>
      <p className="lead">Executive alignment, operating depth, revenue intelligence and disciplined execution — delivered as one team with one named executive relationship lead.</p>
    </div>
    <div className="fade-up"><div className="pillars">
      <div className="pillar"><span className="p-tag">EFT</span><h4>Executive &amp; Financial Transformation</h4><p>C-suite alignment, a CFO-ready business case and a value scorecard leadership can track.</p></div>
      <div className="pillar"><span className="p-tag">RCM</span><h4>Deep RCM Expertise</h4><p>Operators who know denials, payer dynamics, prior authorization and A/R follow-up from the inside.</p></div>
      <div className="pillar"><span className="p-tag">AI</span><h4>Revenue Intelligence</h4><p>Proactive, prescriptive analytics and AI that surface revenue at risk and prioritize the next best action.</p></div>
      <div className="pillar"><span className="p-tag">IS</span><h4>Implementation &amp; Scale</h4><p>Non-disruptive integration with existing systems and disciplined execution, from one workflow to the enterprise.</p></div>
    </div></div>
    <div style={{marginTop: '64px'}}>
    <div className="crosslink fade-up">
      <div>
        <div className="cl-k">◆ For RCM Companies</div>
        <h3>Run an RCM or Billing Services Company?</h3>
        <p>See how G&amp;C helps RCM businesses modernize delivery and grow existing client relationships.</p>
      </div>
      <Link href="/rcm-companies" className="btn-primary">Explore RCM Company Services &nbsp;→</Link>
    </div>
    </div>
  </div>
</section>


      </GcxScope>
      <Contact
        banner=<>Ready to See Where <span style={{ color: "#C4973C" }}>Revenue Is at Risk</span>?</>
        heading="Which Revenue Cycle Issue Would You Tackle First?"
        intro="Bring one question about collections, denials or cost to collect. In a 20-minute discussion, we will talk through where you see the opportunity and what it would take to evaluate it."
        defaultInquiry="Provider Revenue Cycle Services"
        submitLabel="Request a 20-Minute Conversation →"
      />
      <Footer />
    </>
  );
}
