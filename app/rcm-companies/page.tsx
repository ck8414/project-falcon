import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import GcxScope from "@/components/ui/GcxScope";

export const metadata: Metadata = {
  title: "RCM Transformation for RCM Companies | G&C Capital Holdings",
  description: "G&C Capital helps RCM founders modernize legacy systems, put AI and analytics to work in delivery, improve account margins and grow existing client relationships.",
};

// Ported from mock-up v3 (rcm-companies.html), Dec 2026
export default function RCMCompaniesPage() {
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
        <span aria-current="page">RCM Companies</span>
      </nav>
      <div className="audience-switch" role="navigation" aria-label="Choose audience">
        <Link href="/healthcare-providers">Healthcare Providers</Link>
        <Link href="/rcm-companies" aria-current="page">RCM Companies</Link>
      </div>
      <div className="hero-eyebrow"><span></span>RCM Transformation as a Service &nbsp;|&nbsp; RCM Companies<span></span></div>
      <h1 className="hero-headline" id="page-title">Modernize Your RCM Business So <span className="gold-phrase">Growth Doesn&apos;t Strain Delivery.</span></h1>
      <p className="hero-sub">G&amp;C Capital helps RCM founders and owners see where legacy systems are holding the business back, identify practical uses for AI and analytics, and build a modernization plan around client commitments and delivery economics.</p>
      <div className="hero-btns">
        <a href="#contact" className="btn-primary">Discuss Your Modernization Priorities &nbsp;→</a>
        <a href="#ai-delivery" className="btn-ghost">See Where AI Helps</a>
      </div>
    </div>
  </div>
  <div className="focus-bar">
    <div className="container">
      <div className="focus-item"><div className="fi-k">Focus 01</div><div className="fi-t">Client Reporting</div><div className="fi-d">Consistent measures across accounts</div></div>
      <div className="focus-item"><div className="fi-k">Focus 02</div><div className="fi-t">Work Queues</div><div className="fi-d">Prioritized by dollars and deadlines</div></div>
      <div className="focus-item"><div className="fi-k">Focus 03</div><div className="fi-t">Billing Rework</div><div className="fi-d">Fewer repeat corrections</div></div>
      <div className="focus-item"><div className="fi-k">Focus 04</div><div className="fi-t">Account Margins</div><div className="fi-d">Cost to serve, by client</div></div>
    </div>
  </div>
</section>

<section className="sec-white" aria-labelledby="systems">
  <div className="container">
    <div className="about-grid fade-up">
      <div>
        <div className="eyebrow">Systems &amp; Workflows</div>
        <h2 className="about-headline" id="systems">Decide What to Keep, Connect, and Upgrade.</h2>
        <div className="about-quote">
          <p>&quot;Growth should make each new account easier to serve — not more expensive.&quot;</p>
        </div>
      </div>
      <div>
        <p className="about-body">As claim volumes grow, time spent reconciling data, checking claim status and producing client reports can make each new account more expensive to serve. Those pressures are often hard to see in headline revenue and margin figures.</p>
        <p className="about-body">G&amp;C helps you map work across billing platforms, clearinghouses, client systems and internal queues. We evaluate where reporting, an integration or a workflow change could help — and where an upgrade would justify the investment.</p>
        <p className="about-body">Each proposed change has a business case, a delivery owner and a way to measure success, sequenced around client deadlines, reporting cycles and your team&apos;s capacity.</p>
      </div>
    </div>
    <div className="kcu fade-up">
      <div className="kcu-item"><div className="kcu-verb">Keep<span>.</span></div><div className="kcu-sub">What&apos;s working</div><p>Platforms, processes and team strengths that already deliver for clients stay in place. Optimization, not replacement.</p></div>
      <div className="kcu-item"><div className="kcu-verb">Connect<span>.</span></div><div className="kcu-sub">Where data breaks down</div><p>Integrations and shared reporting across billing platforms, clearinghouses, client systems and internal work queues.</p></div>
      <div className="kcu-item"><div className="kcu-verb">Upgrade<span>.</span></div><div className="kcu-sub">Where it pays back</div><p>System or workflow investments made only where a clear business case — and a delivery owner — justify them.</p></div>
    </div>
  </div>
</section>

<section className="sec-light" id="ai-delivery" aria-labelledby="ai-title">
  <div className="container">
    <div className="sec-head fade-up">
      <div className="eyebrow">AI &amp; Analytics in Delivery</div>
      <h2 className="section-headline" id="ai-title">Put AI and Analytics to Work Where They Improve Delivery.</h2>
      <p className="lead">Every improvement is evaluated against client service levels and the cost of doing the work — and people stay in the loop where judgment matters.</p>
    </div>
    <div className="wf-grid two fade-up">
      <article className="wf-card">
        <span className="wf-num" aria-hidden="true">01</span>
        <h3><span>◆</span> Client Reporting</h3>
        <p>Standardize measures across accounts. Design dashboards that help account leaders explain performance and identify which payer or workflow is driving a change.</p>
        <div className="wf-measure"><div className="m-k">What we measure</div><div className="m-v">Reporting effort, accuracy and time to resolve client questions</div></div>
      </article>
      <article className="wf-card">
        <span className="wf-num" aria-hidden="true">02</span>
        <h3><span>◆</span> Growing Work Queues</h3>
        <p>Evaluate AI-assisted prioritization using dollars at stake, recovery likelihood and filing deadlines. Define which tasks can be automated and where staff judgment matters.</p>
        <div className="wf-measure"><div className="m-k">What we measure</div><div className="m-v">Dollars resolved per staff hour, overdue work and turnaround time</div></div>
      </article>
      <article className="wf-card">
        <span className="wf-num" aria-hidden="true">03</span>
        <h3><span>◆</span> Repeat Billing Rework</h3>
        <p>Use claims and denial data to isolate recurring issues by client or payer. Assess whether earlier flags or changes to front-end checks reduce downstream corrections.</p>
        <div className="wf-measure"><div className="m-k">What we measure</div><div className="m-v">Repeat denials, manual touches per claim and rework hours</div></div>
      </article>
      <article className="wf-card">
        <span className="wf-num" aria-hidden="true">04</span>
        <h3><span>◆</span> Account Margins</h3>
        <p>Analyze delivery cost by client, service and workflow. Identify where a workflow change, automation or a clearer scope of service could improve margins.</p>
        <div className="wf-measure"><div className="m-k">What we measure</div><div className="m-v">Cost per claim, client margin and service-level performance</div></div>
      </article>
    </div>
  </div>
</section>

<section className="sec-navy" aria-labelledby="growth-title">
  <div className="container">
    <div className="sec-head fade-up">
      <div className="eyebrow">Grow Existing Relationships</div>
      <h2 className="section-headline-white" id="growth-title">Give Existing Clients a Reason to Buy More.</h2>
      <p className="lead">G&amp;C helps founders evaluate which capabilities could become distinct, measurable offerings — giving your team a clearer business case for expanding existing relationships and pursuing larger accounts.</p>
    </div>
    <div className="offer-grid fade-up">
      <div className="offer"><span className="trend-icon">◆</span><h3>Denial Prevention</h3><p>Front-end checks and early flags that stop repeat denials before claims go out — packaged as a distinct service with its own measures.</p></div>
      <div className="offer"><span className="trend-icon">◆</span><h3>Underpayment Review</h3><p>Systematic comparison of expected and paid reimbursement, with discrepancies routed for review and recovery.</p></div>
      <div className="offer"><span className="trend-icon">◆</span><h3>Executive Revenue Cycle Reporting</h3><p>CFO-level dashboards that explain performance by payer, site and workflow — and make your value visible to the client&apos;s leadership.</p></div>
    </div>
    <div className="offer-define fade-up">
      <div><strong>What the client receives</strong>A clearly scoped service with defined deliverables and a regular performance review.</div>
      <div><strong>What it costs to deliver</strong>Staffing, technology and effort mapped up front, so the offering protects your margins.</div>
      <div><strong>How both sides measure results</strong>Shared measures agreed in advance, so value is visible at renewal.</div>
    </div>
  </div>
</section>

<section className="sec-white" aria-labelledby="approach-title">
  <div className="container">
    <div className="sec-head fade-up">
      <div className="eyebrow">How an Engagement Works</div>
      <h2 className="section-headline" id="approach-title">Start With One Client or Workflow.</h2>
      <p className="lead">Prove the change where it matters most, then roll it out to the clients and workflows that will benefit.</p>
    </div>
    <div className="steps-grid four fade-up">
      <div className="step-card">
        <div className="step-num">1</div>
        <div className="step-title">Align &amp; Baseline</div>
        <p className="step-desc">Document volumes, staff effort, delivery cost and the service levels you have committed to.</p>
      </div>
      <div className="step-card">
        <div className="step-num">2</div>
        <div className="step-title">Design a Focused Change</div>
        <p className="step-desc">Define the new workflow, its data and system dependencies, and when people review exceptions.</p>
      </div>
      <div className="step-card">
        <div className="step-num">3</div>
        <div className="step-title">Implement &amp; Measure</div>
        <p className="step-desc">Compare productivity or margin with the baseline and check the effect on quality and client service.</p>
      </div>
      <div className="step-card">
        <div className="step-num">4</div>
        <div className="step-title">Decide Where to Expand</div>
        <p className="step-desc">Document what worked and determine which other clients or workflows could benefit.</p>
      </div>
    </div>
    <div className="example-box fade-up">
      <span className="ex-tag">Example</span>
      <div>
        <h3>A follow-up team facing higher claim volumes</h3>
        <p>We could help select one client queue and assess whether ranking claims by value, recovery likelihood and filing deadline gives the team a better way to prioritize work. Compare cash recovered, staff effort and service levels before rolling the approach out to other accounts.</p>
      </div>
    </div>
  </div>
</section>

<section className="sec-light" aria-labelledby="partner-title">
  <div className="container">
    <div className="partner-band fade-up">
      <div>
        <div className="eyebrow">Thinking Beyond Modernization</div>
        <h2 id="partner-title">For Founders Weighing What Comes Next.</h2>
      </div>
      <div>
        <p>Some founders want to modernize and keep building independently — and we are glad to help them do exactly that. Others are also thinking about succession, liquidity or a long-term partner who will protect the team and client relationships they have built.</p>
        <p>G&amp;C Capital partners with founder-led RCM companies through flexible structures that can let founders stay involved in future growth. Either conversation starts the same way: with a clear view of the business today.</p>
        <a href="#contact" className="btn-outline-navy" style={{marginTop: '8px'}}>Start a Confidential Conversation &nbsp;→</a>
      </div>
    </div>
    <div style={{marginTop: '40px'}}>
    <div className="crosslink fade-up">
      <div>
        <div className="cl-k">◆ For Healthcare Providers</div>
        <h3>Lead Revenue Cycle at a Provider Organization?</h3>
        <p>See how G&amp;C helps hospitals, health systems and physician groups make cash more predictable.</p>
      </div>
      <Link href="/healthcare-providers" className="btn-primary">Explore Provider Services &nbsp;→</Link>
    </div>
    </div>
  </div>
</section>


      </GcxScope>
      <Contact
        banner=<>Ready to Modernize <span style={{ color: "#C4973C" }}>Without Disrupting Delivery</span>?</>
        heading="Where Is Your Delivery Model Making Growth Harder?"
        intro="Bring one issue — manual follow-up, inconsistent client reporting, or the cost of serving a growing account. In a 20-minute discussion, we will talk through what is driving it and where to start."
        defaultInquiry="RCM Company Modernization"
        submitLabel="Request a 20-Minute Conversation →"
      />
      <Footer />
    </>
  );
}
