import Link from "next/link";
import GcxScope from "./ui/GcxScope";

// RCM Transformation as a Service — homepage overview (from mock-up v3, Dec 2026)
export default function RCMServices() {
  return (
    <GcxScope>
<section id="rcm-services" aria-labelledby="rcm-services-title">
  <div className="container">
    <div className="svc-intro fade-up">
      <div>
        <div className="eyebrow">RCM Transformation as a Service</div>
        <h2 className="section-headline" id="rcm-services-title" style={{marginBottom: '0'}}>Improve Revenue Cycle Performance With the Systems You Already Have.</h2>
      </div>
      <p className="lead">G&amp;C Capital helps healthcare finance leaders and RCM business owners make collections more predictable, modernize workflows, and measure the financial impact of every change. <strong>Proactive, prescriptive revenue cycle management — built as a non-disruptive layer on top of your existing platforms, not a replacement for them.</strong></p>
    </div>

    <div className="audience-grid fade-up">
      <article className="audience-card">
        <div className="ac-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V8.5l8-5 8 5V21" /><path d="M9.5 21v-4.5h5V21" /><path d="M12 8v5M9.5 10.5h5" /><path d="M2.5 21h19" /></svg></div>
        <div className="ac-for">For Healthcare Providers</div>
        <h3>More Predictable Cash. Earlier Visibility Into Revenue at Risk.</h3>
        <p>For hospitals, health systems and physician groups that want to see where expected collections are at risk — and act before revenue is lost.</p>
        <ul className="check-list">
          <li>Expected vs. actual receipts by payer and site</li>
          <li>Repeat denials traced to their upstream cause</li>
          <li>Follow-up prioritized by dollars, recovery likelihood and deadlines</li>
          <li>Payer underpayments identified and routed for review</li>
        </ul>
        <Link href="/healthcare-providers" className="btn-primary">Explore Provider Services &nbsp;→</Link>
      </article>
      <article className="audience-card navy">
        <div className="ac-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l9 4.5-9 4.5-9-4.5z" /><path d="M3 12l9 4.5 9-4.5" /><path d="M3 16.5L12 21l9-4.5" /></svg></div>
        <div className="ac-for">For RCM Companies</div>
        <h3>Modernize Delivery So Growth Doesn&apos;t Strain Your Team.</h3>
        <p>For RCM and billing service founders who want to modernize legacy workflows, adopt AI where it pays back, and win larger client relationships.</p>
        <ul className="check-list">
          <li>Decide what to keep, connect and upgrade</li>
          <li>AI-assisted work queues and standardized client reporting</li>
          <li>Cost to serve and margin visibility by account</li>
          <li>New offerings that expand existing client relationships</li>
        </ul>
        <Link href="/rcm-companies" className="btn-primary">Explore RCM Company Services &nbsp;→</Link>
      </article>
    </div>

    <div className="path-wrap fade-up">
      <div className="path-head">
        <h3>How Every Engagement Works</h3>
        <p>Start with one workflow, agree on the baseline up front, and expand only where the results justify it.</p>
      </div>
      <div className="path">
        <div className="path-step"><h4>Align &amp; Baseline</h4><p>Agree on the workflow, the financial question and how performance is measured today.</p></div>
        <div className="path-step"><h4>Design</h4><p>Define what changes, who owns it, and which systems and data support it.</p></div>
        <div className="path-step"><h4>Implement &amp; Measure</h4><p>Put the change to work and compare results against the agreed baseline.</p></div>
        <div className="path-step"><h4>Decide</h4><p>Review results with finance and operations — refine, extend, or conclude.</p></div>
      </div>
    </div>

    <div className="pillars-label fade-up">
      <div className="eyebrow">One Accountable Team</div>
      <h3 style={{fontSize: '24px', color: 'var(--navy)', fontWeight: '800'}}>Four Complementary Capabilities. One Accountable Solution.</h3>
    </div>
    <div className="fade-up">
    <div className="pillars">
      <div className="pillar"><span className="p-tag">EFT</span><h4>Executive &amp; Financial Transformation</h4><p>C-suite alignment, a CFO-ready business case and a value scorecard leadership can track.</p></div>
      <div className="pillar"><span className="p-tag">RCM</span><h4>Deep RCM Expertise</h4><p>Operators who know denials, payer dynamics, prior authorization and A/R follow-up from the inside.</p></div>
      <div className="pillar"><span className="p-tag">AI</span><h4>Revenue Intelligence</h4><p>Proactive, prescriptive analytics and AI that surface revenue at risk and prioritize the next best action.</p></div>
      <div className="pillar"><span className="p-tag">IS</span><h4>Implementation &amp; Scale</h4><p>Non-disruptive integration with existing systems and disciplined execution, from one workflow to the enterprise.</p></div>
    </div>
    </div>
  </div>
</section>

<div className="section-divider"></div>


    </GcxScope>
  );
}
