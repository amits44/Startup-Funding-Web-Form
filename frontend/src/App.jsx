import React, { useState } from 'react';

const SECTIONS = [
  { number: 1, label: 'Basic Info' },
  { number: 2, label: 'Overview' },
  { number: 3, label: 'Product' },
  { number: 4, label: 'Market' },
  { number: 5, label: 'Traction' },
  { number: 6, label: 'Financials' },
  { number: 7, label: 'Funding' },
  { number: 8, label: 'Team' },
  { number: 9, label: 'FSV Fit' },
  { number: 10, label: 'Documents' },
  { number: 11, label: 'Compliance' },
];

const initialForm = {
  // S1
  startup_name: '', website_url: '', founder_name: '', contact_email: '',
  contact_number: '', linkedin_profile: '', headquarters_location: '', year_of_incorporation: '',
  // S2
  problem_statement: '', solution_overview: '', industry: '', business_model: '', current_stage: '',
  // S3
  core_product: '', tech_stack: '', usp: '', ip_patents: '', demo_link: '',
  // S4
  target_market: '', customer_segment: '', key_competitors: '', competitive_advantage: '',
  // S5
  current_revenue: '', growth_rate: '', num_customers: '', key_partnerships: '', achievements: '',
  // S6
  funding_raised: '', existing_investors: '', burn_rate: '', runway: '', revenue_projections: '',
  // S7
  amount_raising: '', funding_stage: '', equity_offered: '', use_of_funds: '',
  // S8
  founder_background: '', core_team: '', advisors: '',
  // S9
  why_fsv: '', fsv_value_add: '', open_to_mentorship: '',
  // S10
  pitch_deck: null, financial_model: null, product_demo: null, additional_docs: null,
  // S11
  company_registered: '', legal_issues: '', legal_issues_explanation: '', consent: false,
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --ink: #0f1117;
    --ink2: #3a3d4a;
    --muted: #7a7f91;
    --border: #e0e3ed;
    --surface: #f9fafc;
    --accent: #1a4fc4;
    --accent-light: #e8eef9;
    --gold: #c9973a;
    --success: #1a8c5e;
    --error: #c93a3a;
    --radius: 10px;
    --shadow: 0 2px 24px rgba(15,17,23,0.08);
  }

  body { background: var(--surface); font-family: 'DM Sans', sans-serif; color: var(--ink); }

  .wrapper {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 2rem 1rem 4rem;
    background: linear-gradient(160deg, #f0f3fb 0%, #fafbfd 60%, #f5f0e8 100%);
  }

  .card {
    width: 100%;
    max-width: 680px;
    background: #fff;
    border-radius: 18px;
    box-shadow: var(--shadow);
    padding: 2.5rem 2.5rem 2rem;
    border: 1px solid var(--border);
  }

  .brand { text-align: center; margin-bottom: 2rem; }
  .brand-logo {
    display: inline-block;
    font-family: 'Playfair Display', serif;
    font-size: 1.75rem;
    font-weight: 700;
    color: var(--ink);
    letter-spacing: -0.5px;
  }
  .brand-logo span { color: var(--gold); }
  .brand-sub { font-size: 0.8rem; color: var(--muted); margin-top: 0.3rem; letter-spacing: 0.05em; text-transform: uppercase; }

  /* Step nav */
  .step-nav {
    display: flex;
    gap: 0;
    margin-bottom: 2rem;
    overflow-x: auto;
    padding-bottom: 4px;
    scrollbar-width: none;
  }
  .step-nav::-webkit-scrollbar { display: none; }
  .step-dot {
    display: flex;
    flex-direction: column;
    align-items: center;
    flex: 1;
    min-width: 52px;
    cursor: default;
  }
  .step-dot-circle {
    width: 28px; height: 28px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.7rem; font-weight: 600;
    background: var(--border);
    color: var(--muted);
    transition: all 0.2s;
    position: relative;
    z-index: 1;
  }
  .step-dot.done .step-dot-circle { background: var(--accent); color: #fff; }
  .step-dot.active .step-dot-circle { background: var(--gold); color: #fff; box-shadow: 0 0 0 4px rgba(201,151,58,0.2); }
  .step-dot-label { font-size: 0.6rem; color: var(--muted); margin-top: 4px; text-align: center; white-space: nowrap; }
  .step-dot.active .step-dot-label { color: var(--gold); font-weight: 600; }
  .step-dot.done .step-dot-label { color: var(--accent); }
  .step-connector {
    flex: 1; height: 2px; background: var(--border);
    margin-top: 13px; min-width: 8px;
    transition: background 0.2s;
  }
  .step-connector.done { background: var(--accent); }

  /* Section heading */
  .section-heading {
    font-family: 'Playfair Display', serif;
    font-size: 1.15rem;
    font-weight: 600;
    color: var(--ink);
    border-left: 3px solid var(--gold);
    padding-left: 0.75rem;
    margin-bottom: 1.5rem;
  }

  /* Fields */
  .field { margin-bottom: 1.1rem; }
  .field label { display: block; font-size: 0.82rem; font-weight: 500; color: var(--ink2); margin-bottom: 0.35rem; }
  .field label .opt { font-weight: 400; color: var(--muted); font-size: 0.75rem; margin-left: 4px; }
  .field input, .field select, .field textarea {
    width: 100%; padding: 0.55rem 0.8rem;
    border: 1px solid var(--border); border-radius: var(--radius);
    font-family: 'DM Sans', sans-serif; font-size: 0.9rem; color: var(--ink);
    background: #fff; outline: none;
    transition: border-color 0.15s, box-shadow 0.15s;
  }
  .field input:focus, .field select:focus, .field textarea:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(26,79,196,0.08);
  }
  .field textarea { resize: vertical; min-height: 80px; }
  .field input[type="file"] { padding: 0.4rem; font-size: 0.82rem; cursor: pointer; }

  .field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
  @media (max-width: 520px) { .field-row { grid-template-columns: 1fr; } }

  /* Checkbox / radio group */
  .radio-group { display: flex; gap: 1rem; flex-wrap: wrap; }
  .radio-label { display: flex; align-items: center; gap: 0.4rem; font-size: 0.88rem; color: var(--ink2); cursor: pointer; }
  .checkbox-label { display: flex; align-items: flex-start; gap: 0.6rem; font-size: 0.85rem; color: var(--ink2); cursor: pointer; line-height: 1.4; }
  .checkbox-label input { margin-top: 2px; accent-color: var(--accent); width: 15px; height: 15px; flex-shrink: 0; }

  /* Error */
  .error-banner {
    background: #fef2f2; border: 1px solid #fca5a5; color: var(--error);
    border-radius: 8px; padding: 0.75rem 1rem; margin-bottom: 1.25rem; font-size: 0.85rem;
  }

  /* Buttons */
  .btn-row { display: flex; justify-content: space-between; align-items: center; margin-top: 2rem; padding-top: 1.25rem; border-top: 1px solid var(--border); }
  .btn-back {
    background: var(--surface); color: var(--ink2); border: 1px solid var(--border);
    border-radius: 8px; padding: 0.6rem 1.4rem; font-family: 'DM Sans', sans-serif;
    font-size: 0.88rem; font-weight: 500; cursor: pointer; transition: background 0.15s;
  }
  .btn-back:hover { background: var(--border); }
  .btn-next {
    background: var(--accent); color: #fff; border: none;
    border-radius: 8px; padding: 0.65rem 1.75rem; font-family: 'DM Sans', sans-serif;
    font-size: 0.9rem; font-weight: 600; cursor: pointer; transition: background 0.15s, opacity 0.15s;
  }
  .btn-next:hover { background: #1340a0; }
  .btn-next:disabled { opacity: 0.6; cursor: not-allowed; }
  .btn-submit { background: var(--gold); }
  .btn-submit:hover { background: #b5832e; }

  /* Progress text */
  .progress-text { font-size: 0.78rem; color: var(--muted); }

  /* Success */
  .success-box { text-align: center; padding: 2.5rem 1rem; }
  .success-icon { font-size: 3.5rem; margin-bottom: 1rem; }
  .success-title { font-family: 'Playfair Display', serif; font-size: 1.6rem; font-weight: 700; color: var(--success); }
  .success-sub { color: var(--ink2); font-size: 0.95rem; margin-top: 0.6rem; line-height: 1.6; }
  .score-badge {
    display: inline-block; margin-top: 1.5rem;
    background: var(--accent-light); border: 1px solid #b3c6f0;
    border-radius: 12px; padding: 0.9rem 2rem;
    color: var(--accent); font-weight: 700; font-size: 1.1rem;
  }
  .score-badge span { font-size: 0.78rem; font-weight: 400; display: block; color: var(--muted); margin-top: 2px; }
`;

function Field({ label, name, type = 'text', value, onChange, required, placeholder, optional, children }) {
  return (
    <div className="field">
      <label>{label}{optional && <span className="opt">(optional)</span>}</label>
      {children || (
        <input type={type} name={name} value={value} onChange={onChange}
          required={required} placeholder={placeholder} />
      )}
    </div>
  );
}

function Textarea({ label, name, value, onChange, required, placeholder, optional, rows = 3 }) {
  return (
    <div className="field">
      <label>{label}{optional && <span className="opt">(optional)</span>}</label>
      <textarea name={name} value={value} onChange={onChange}
        required={required} placeholder={placeholder} rows={rows} />
    </div>
  );
}

function Select({ label, name, value, onChange, required, optional, options }) {
  return (
    <div className="field">
      <label>{label}{optional && <span className="opt">(optional)</span>}</label>
      <select name={name} value={value} onChange={onChange} required={required}>
        <option value="">— Select —</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

export default function StartupFundingForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [dealScore, setDealScore] = useState(null);

  const handle = (e) => {
    const { name, value, type, checked, files } = e.target;
    setError('');
    if (type === 'checkbox') setFormData(f => ({ ...f, [name]: checked }));
    else if (type === 'file') setFormData(f => ({ ...f, [name]: files[0] || null }));
    else setFormData(f => ({ ...f, [name]: value }));
  };

  const next = () => setStep(s => Math.min(s + 1, 11));
  const prev = () => setStep(s => Math.max(s - 1, 1));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.consent) { setError('Please confirm your consent to proceed.'); return; }
    setLoading(true); setError('');
    try {
      const payload = {
        startup_name: formData.startup_name,
        founder_name: formData.founder_name,
        contact_email: formData.contact_email,
        contact_number: formData.contact_number,
        website_url: formData.website_url,
        industry: formData.industry,
        current_stage: formData.current_stage,
        amount_raising: parseFloat(formData.amount_raising) || 0,
        ...(formData.linkedin_profile && { linkedin_profile: formData.linkedin_profile }),
        ...(formData.headquarters_location && { headquarters_location: formData.headquarters_location }),
        ...(formData.year_of_incorporation && { year_of_incorporation: parseInt(formData.year_of_incorporation) }),
      };
      const res = await fetch('http://localhost:8000/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || `Server error: ${res.status}`);
      }
      const data = await res.json();
      if (data.status === 'success') { setDealScore(data.deal_score); setStep(12); }
      else throw new Error('Unexpected server response.');
    } catch (err) {
      setError(err.message || 'Submission failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAction = (e) => {
    if (step === 11) handleSubmit(e);
    else { e.preventDefault(); next(); }
  };

  const isSuccess = step === 12;

  return (
    <>
      <style>{css}</style>
      <div className="wrapper">
        <div className="card">
          <div className="brand">
            <div className="brand-logo">FSV <span>Capital</span></div>
            <div className="brand-sub">Startup Funding Application</div>
          </div>

          {!isSuccess && (
            <div className="step-nav">
              {SECTIONS.map((s, i) => (
                <React.Fragment key={s.number}>
                  {i > 0 && <div className={`step-connector${step > s.number ? ' done' : ''}`} />}
                  <div className={`step-dot${step === s.number ? ' active' : step > s.number ? ' done' : ''}`}>
                    <div className="step-dot-circle">
                      {step > s.number ? '✓' : s.number}
                    </div>
                    <div className="step-dot-label">{s.label}</div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          )}

          {error && <div className="error-banner">{error}</div>}

          {isSuccess ? (
            <div className="success-box">
              <div className="success-icon">Great</div>
              <div className="success-title">Application Submitted!</div>
              <div className="success-sub">Our investment team will review your application<br />and reach out within 5–7 business days.</div>
              {dealScore !== null && (
                <div className="score-badge">
                  Deal Score: {dealScore} / 100
                  <span>Preliminary assessment by FSV Capital</span>
                </div>
              )}
            </div>
          ) : (
            <form onSubmit={handleAction}>

              {/* SECTION 1 */}
              {step === 1 && (
                <>
                  <div className="section-heading">1. Basic Information</div>
                  <div className="field-row">
                    <Field label="Startup Name" name="startup_name" value={formData.startup_name} onChange={handle} required />
                    <Field label="Website URL" name="website_url" type="url" value={formData.website_url} onChange={handle} required placeholder="https://" />
                  </div>
                  <Field label="Founder Name" name="founder_name" value={formData.founder_name} onChange={handle} required placeholder="e.g. Jane Doe, John Smith" />
                  <div className="field-row">
                    <Field label="Contact Email" name="contact_email" type="email" value={formData.contact_email} onChange={handle} required />
                    <Field label="Contact Number" name="contact_number" type="tel" value={formData.contact_number} onChange={handle} required placeholder="+91 98765 43210" />
                  </div>
                  <Field label="LinkedIn Profile" name="linkedin_profile" type="url" value={formData.linkedin_profile} onChange={handle} optional placeholder="Founder & Company LinkedIn" />
                  <div className="field-row">
                    <Field label="Headquarters Location" name="headquarters_location" value={formData.headquarters_location} onChange={handle} optional placeholder="City, Country" />
                    <Field label="Year of Incorporation" name="year_of_incorporation" type="number" value={formData.year_of_incorporation} onChange={handle} optional placeholder="e.g. 2021" />
                  </div>
                </>
              )}

              {/* SECTION 2 */}
              {step === 2 && (
                <>
                  <div className="section-heading">2. Startup Overview</div>
                  <Textarea label="Problem Statement" name="problem_statement" value={formData.problem_statement} onChange={handle} placeholder="What problem are you solving?" />
                  <Textarea label="Solution Overview" name="solution_overview" value={formData.solution_overview} onChange={handle} placeholder="Describe your product/service" />
                  <div className="field-row">
                    <Select label="Industry / Sector" name="industry" value={formData.industry} onChange={handle}
                      options={['Fintech','AI','Blockchain','SaaS','DeepTech','Healthtech','Edtech','Cleantech','E-commerce','Other']} />
                    <Select label="Business Model" name="business_model" value={formData.business_model} onChange={handle}
                      options={['B2B','B2C','B2B2C','Marketplace','SaaS','D2C','Other']} />
                  </div>
                  <Select label="Current Stage" name="current_stage" value={formData.current_stage} onChange={handle}
                    options={['Idea','MVP','Early Revenue','Growth Stage','Scaling']} />
                </>
              )}

              {/* SECTION 3 */}
              {step === 3 && (
                <>
                  <div className="section-heading">3. Product & Technology</div>
                  <Textarea label="Core Product Description" name="core_product" value={formData.core_product} onChange={handle} placeholder="Describe your core product in detail" />
                  <Field label="Technology Stack" name="tech_stack" value={formData.tech_stack} onChange={handle} optional placeholder="AI, Blockchain, Cloud, APIs, etc." />
                  <Textarea label="Unique Value Proposition (USP)" name="usp" value={formData.usp} onChange={handle} placeholder="What makes you different?" rows={2} />
                  <Field label="IP / Patents" name="ip_patents" value={formData.ip_patents} onChange={handle} optional placeholder="Describe any IP or patents held" />
                  <Field label="Demo Link / Product Video" name="demo_link" type="url" value={formData.demo_link} onChange={handle} optional placeholder="https://demo.yourstartup.com" />
                </>
              )}

              {/* SECTION 4 */}
              {step === 4 && (
                <>
                  <div className="section-heading">4. Market Opportunity</div>
                  <Textarea label="Target Market (TAM / SAM / SOM)" name="target_market" value={formData.target_market} onChange={handle} placeholder="e.g. TAM $50B, SAM $5B, SOM $500M" rows={2} />
                  <Field label="Customer Segment" name="customer_segment" value={formData.customer_segment} onChange={handle} placeholder="Who is your primary customer?" />
                  <Textarea label="Key Competitors" name="key_competitors" value={formData.key_competitors} onChange={handle} placeholder="List your main competitors" rows={2} />
                  <Textarea label="Competitive Advantage" name="competitive_advantage" value={formData.competitive_advantage} onChange={handle} placeholder="What gives you an edge over competitors?" rows={2} />
                </>
              )}

              {/* SECTION 5 */}
              {step === 5 && (
                <>
                  <div className="section-heading">5. Traction & Metrics</div>
                  <div className="field-row">
                    <Field label="Current Revenue" name="current_revenue" value={formData.current_revenue} onChange={handle} optional placeholder="Monthly / Annual" />
                    <Field label="Growth Rate (%)" name="growth_rate" type="number" value={formData.growth_rate} onChange={handle} optional placeholder="e.g. 25" />
                  </div>
                  <Field label="Number of Customers / Users" name="num_customers" value={formData.num_customers} onChange={handle} optional placeholder="e.g. 1,200 users" />
                  <Textarea label="Key Partnerships" name="key_partnerships" value={formData.key_partnerships} onChange={handle} optional placeholder="Any strategic partnerships or integrations?" rows={2} />
                  <Textarea label="Notable Achievements / Awards" name="achievements" value={formData.achievements} onChange={handle} optional placeholder="Grants, press, accelerators, awards, etc." rows={2} />
                </>
              )}

              {/* SECTION 6 */}
              {step === 6 && (
                <>
                  <div className="section-heading">6. Financials</div>
                  <div className="field-row">
                    <Field label="Funding Raised Till Date" name="funding_raised" value={formData.funding_raised} onChange={handle} optional placeholder="e.g. $250,000" />
                    <Field label="Existing Investors" name="existing_investors" value={formData.existing_investors} onChange={handle} optional placeholder="Names or firms" />
                  </div>
                  <div className="field-row">
                    <Field label="Burn Rate (monthly)" name="burn_rate" value={formData.burn_rate} onChange={handle} optional placeholder="e.g. $15,000/mo" />
                    <Field label="Runway (months)" name="runway" type="number" value={formData.runway} onChange={handle} optional placeholder="e.g. 12" />
                  </div>
                  <Textarea label="Revenue Projections (next 3 years)" name="revenue_projections" value={formData.revenue_projections} onChange={handle} optional placeholder="Year 1: $X, Year 2: $Y, Year 3: $Z" rows={2} />
                </>
              )}

              {/* SECTION 7 */}
              {step === 7 && (
                <>
                  <div className="section-heading">7. Funding Requirement</div>
                  <div className="field-row">
                    <Field label="Amount Raising (USD / INR)" name="amount_raising" type="number" value={formData.amount_raising} onChange={handle} placeholder="e.g. 500000" />
                    <Select label="Funding Stage" name="funding_stage" value={formData.funding_stage} onChange={handle} 
                      options={['Pre-seed','Seed','Series A','Series B','Series C','Bridge']} />
                  </div>
                  <Field label="Equity Offered (%)" name="equity_offered" type="number" value={formData.equity_offered} onChange={handle} optional placeholder="e.g. 10" />
                  <Textarea label="Use of Funds" name="use_of_funds" value={formData.use_of_funds} onChange={handle}  placeholder="Product, GTM, Hiring, Expansion, etc." rows={2} />
                </>
              )}

              {/* SECTION 8 */}
              {step === 8 && (
                <>
                  <div className="section-heading">8. Team</div>
                  <Textarea label="Founder Background" name="founder_background" value={formData.founder_background} onChange={handle} placeholder="Education, prior experience, domain expertise" />
                  <Textarea label="Core Team Members" name="core_team" value={formData.core_team} onChange={handle} placeholder="Name – Role – Background" rows={3} />
                  <Textarea label="Advisors / Mentors" name="advisors" value={formData.advisors} onChange={handle} optional placeholder="Name – Expertise / Affiliation" rows={2} />
                </>
              )}

              {/* SECTION 9 */}
              {step === 9 && (
                <>
                  <div className="section-heading">9. Strategic Fit with FSV Capital</div>
                  <Textarea label="Why do you want to partner with FSV Capital?" name="why_fsv" value={formData.why_fsv} onChange={handle} placeholder="Tell us what excites you about FSV Capital" />
                  <Textarea label="How can FSV Capital add value beyond funding?" name="fsv_value_add" value={formData.fsv_value_add} onChange={handle} placeholder="Network, expertise, market access, etc." />
                  <div className="field">
                    <label>Are you open to mentorship / cohort programs?</label>
                    <div className="radio-group">
                      {['Yes', 'No'].map(opt => (
                        <label key={opt} className="radio-label">
                          <input type="radio" name="open_to_mentorship" value={opt}
                            checked={formData.open_to_mentorship === opt} onChange={handle} />
                          {opt}
                        </label>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* SECTION 10 */}
              {step === 10 && (
                <>
                  <div className="section-heading">10. Documents Upload</div>
                  <div className="field">
                    <label>Pitch Deck (PDF) <span className="opt">(required)</span></label>
                    <input type="file" name="pitch_deck" accept=".pdf" onChange={handle} />
                  </div>
                  <div className="field">
                    <label>Financial Model <span className="opt">(optional)</span></label>
                    <input type="file" name="financial_model" accept=".pdf,.xlsx,.xls,.csv" onChange={handle} />
                  </div>
                  <div className="field">
                    <label>Product Demo / Screenshots <span className="opt">(optional)</span></label>
                    <input type="file" name="product_demo" accept=".pdf,.png,.jpg,.jpeg,.zip" onChange={handle} />
                  </div>
                  <div className="field">
                    <label>Additional Documents <span className="opt">(optional)</span></label>
                    <input type="file" name="additional_docs" onChange={handle} />
                  </div>
                  <p style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: '0.5rem' }}>
                    Note: File uploads are stored locally for now. Backend integration for file storage can be added via S3/GCS.
                  </p>
                </>
              )}

              {/* SECTION 11 */}
              {step === 11 && (
                <>
                  <div className="section-heading">11. Compliance & Declaration</div>
                  <div className="field">
                    <label>Is the company registered?</label>
                    <div className="radio-group">
                      {['Yes', 'No'].map(opt => (
                        <label key={opt} className="radio-label">
                          <input type="radio" name="company_registered" value={opt}
                            checked={formData.company_registered === opt} onChange={handle} required />
                          {opt}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="field">
                    <label>Any Legal Issues?</label>
                    <div className="radio-group">
                      {['No', 'Yes'].map(opt => (
                        <label key={opt} className="radio-label">
                          <input type="radio" name="legal_issues" value={opt}
                            checked={formData.legal_issues === opt} onChange={handle} required />
                          {opt}
                        </label>
                      ))}
                    </div>
                  </div>
                  {formData.legal_issues === 'Yes' && (
                    <Textarea label="Please explain the legal issues" name="legal_issues_explanation"
                      value={formData.legal_issues_explanation} onChange={handle} required rows={3} />
                  )}
                  <div className="field" style={{ marginTop: '1rem' }}>
                    <label className="checkbox-label">
                      <input type="checkbox" name="consent" checked={formData.consent} onChange={handle} />
                      I consent to FSV Capital sharing my application information with its investment partners, advisors, and due diligence teams for evaluation purposes.
                    </label>
                  </div>
                </>
              )}

              <div className="btn-row">
                <span>
                  {step > 1 && (
                    <button type="button" className="btn-back" onClick={prev}>← Back</button>
                  )}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span className="progress-text">{step} of 11</span>
                  <button type="submit" className={`btn-next${step === 11 ? ' btn-submit' : ''}`} disabled={loading}>
                    {loading ? 'Submitting…' : step === 11 ? 'Submit Application' : 'Next →'}
                  </button>
                </div>
              </div>

            </form>
          )}
        </div>
      </div>
    </>
  );
}