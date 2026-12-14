import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

// A page for standards, governance and AI-guardrails roles, shared by direct link. Not in the navbar.
// Everything in "What I've done" is from published portfolio pages; the approach section is my view.

type Proof = {id: string; title: string; role: string; did: ReactNode; links: {label: string; to: string}[]};

const proofs: Proof[] = [
  {
    id: 'ai-rules',
    title: 'Rules for AI, with clear decision rights',
    role: 'Rule-writing quality criteria, finding contradictions and ambiguity, and human oversight of AI.',
    did: (
      <>
        A Claude skill applies seven rules to every page before it ships, catching conflicting guidance, a term used two
        ways and facts that lose meaning out of context. When the AI assistant answers wrongly, the rules decide who acts:
        if the page fails, the writer fixes it; if it passes, Engineering investigates. I evaluated the assistant in two
        rounds; in the second, 16 reviewers from customer-facing teams graded 87 answers.
      </>
    ),
    links: [
      {label: 'The checks and the evaluation', to: '/ai#assistant'},
      {label: 'Full story', to: '/work/ask-ai'},
    ],
  },
  {
    id: 'versions',
    title: 'A lifecycle with provenance and change control',
    role: 'A rule lifecycle from draft to retirement, with versions, sources and effective dates.',
    did: (
      <>
        I proposed, prototyped and built versioned documentation for 16 analytics components: current, earlier and
        deprecated versions, more than 40 of them rebuilt from Git history, each with the source it came from recorded. A
        pull request check blocks any change that would alter a published version, and every passage is tagged by version
        so AI answers name the release they cover.
      </>
    ),
    links: [
      {label: 'How versioning works', to: '/ai#versioning'},
      {label: 'Try the prototype', to: '/prototypes/doc-versioning/'},
    ],
  },
  {
    id: 'release',
    title: 'A taxonomy with decision rules, and an approval workflow',
    role: 'Classifying requirements, governance workflows, decision rights and human-in-the-loop review.',
    did: (
      <>
        I defined the Release Hub's four customer-impact categories, with written rules for borderline cases. AI drafts
        each entry from Jira, a writer decides its impact, and product managers confirm within two days. Customer Success
        sees customer-facing changes about a week before each release.
      </>
    ),
    links: [
      {label: 'The Release Hub', to: '/work/release-hub'},
      {label: 'How Product and Customer Success agree', to: '/program-management'},
    ],
  },
  {
    id: 'metadata',
    title: 'Required metadata, kept true across many owners',
    role: 'Metadata requirements, governance across many owners, and measures that show it works.',
    did: (
      <>
        The platform roadmap runs on four Jira fields that every product manager must set. Every weekday morning an
        automated check compares the dashboard with Jira and flags each mismatch. About 190 epics carry plain-language
        updates that leadership reads in its weekly report.
      </>
    ),
    links: [
      {label: 'Try the roadmap', to: '/program-management'},
      {label: 'Full story', to: '/work/roadmap'},
    ],
  },
  {
    id: 'consumers',
    title: 'One source, many consumers',
    role: 'One rules capability serving several consumers, including AI agents.',
    did: (
      <>
        One reviewed draft, made from a Jira ticket and its code changes, feeds the user guide, the release note, in-product
        help and the release video. The same docs answer the AI assistant, a Claude skill used across the company, and a
        docs assistant inside the product that I prototyped. It all runs on the docs-as-code platform I moved our docs to,
        with required metadata, preview reviews and a checklist for each page type.
      </>
    ),
    links: [
      {label: 'One change, every format', to: '/ai#pipeline'},
      {label: 'Help inside the product', to: '/ai#in-product'},
    ],
  },
];

const lifecycle = [
  ['Intake', 'Start with the standards that cause the most rework, exceptions or review time.'],
  ['Classify', 'Separate rules, recommendations, guidance and context. Only rules and recommendations become checks.'],
  ['Decompose', 'One testable statement per rule, with its scope, severity, what it applies to and its source.'],
  ['AI drafts', 'AI proposes rules and flags conflicts, duplicates and ambiguity across standards.'],
  ['Validate', 'Owners and subject-matter experts approve or reject each draft, and every decision is recorded.'],
  ['Publish', 'Versioned, with effective dates. Every tool that checks content reads the same rule set.'],
  ['Monitor', 'Exceptions and overrides go back to the rule owner, so rules improve instead of being worked around.'],
  ['Retire', 'Superseded rules are deprecated with a reason, never silently deleted.'],
];

const principles = [
  ['Software where it can, people where it must', 'A rule says whether software can check it, or a reviewer has to judge it.'],
  ['AI drafts, accountable people decide', 'Nothing AI proposes is authoritative until its owner approves it.'],
  ['Every rule traces to a sentence', 'Each rule keeps its source document, section, version and approver.'],
  ['One rule set, many consumers', 'No consumer-specific logic in the core, so the next tool can use the same rules.'],
];

const measures = [
  'Priority standards covered',
  'Drafts validated and approved',
  'Rules reused across brands and markets',
  'Conflicts caught before publishing',
  'Exceptions after publishing',
  'Manual interpretation removed from review',
];

export default function Standards(): ReactNode {
  return (
    <Layout
      title="Standards and guardrails"
      description="How I turn written standards into rules that people, systems and AI apply the same way: a working prototype, evidence from my work, and my approach to digitizing standards.">
      <main className="pg sg">
        <span className="pg-eyebrow">Standards &amp; guardrails</span>
        <h1 className="pg-title">I turn written standards into rules that people, systems and AI apply the same way</h1>

        <section className="pg-section" id="try">
          <div className="pg-sectionhead">
            <h2>Try it: from a written standard to governed rules</h2>
            <p>A fictional content standard, taken through the whole lifecycle in five steps.</p>
          </div>
          <div className="pg-split">
            <figure className="pg-figure">
              <a className="pg-figlink" href="/prototypes/standards-to-rules/" target="_blank" rel="noopener">
                <img
                  src="/img/prototypes/standards-to-rules.jpg"
                  alt="Prototype: a conflict between a global and a regional headline rule, with decision options"
                  loading="lazy"
                />
              </a>
            </figure>
            <div>
              <ol className="sg-steps">
                <li><strong>Classify</strong> each sentence as a rule, a recommendation or context.</li>
                <li><strong>AI drafts</strong> structured rules, each with severity, scope, source and effective date.</li>
                <li><strong>Resolve</strong> a conflict, an ambiguity and a duplicate before anything is approved.</li>
                <li><strong>A person approves</strong> every rule; publishing waits until all are decided.</li>
                <li><strong>Check content</strong> by market. Every finding cites its rule and source section.</li>
              </ol>
            </div>
          </div>
        </section>

        <section className="pg-section" id="evidence">
          <div className="pg-sectionhead">
            <h2>What I've done, mapped to the role</h2>
            <p>From my work leading product documentation at Lyric, an AI supply chain planning platform.</p>
          </div>
          <div className="sg-map">
            {proofs.map((p) => (
              <article key={p.title} id={p.id} className="sg-row">
                <div className="sg-row__head">
                  <h3>{p.title}</h3>
                  <p className="sg-role"><span>The role asks for</span>{p.role}</p>
                </div>
                <div className="sg-row__did">
                  <p>{p.did}</p>
                  <div className="sg-links">
                    {p.links.map((l) =>
                      l.to.startsWith('/prototypes/') ? (
                        <a key={l.to} className="pg-link" href={l.to} target="_blank" rel="noopener">{l.label}</a>
                      ) : l.to.includes('#') ? (
                        <a key={l.to} className="pg-link" href={l.to}>{l.label}</a>
                      ) : (
                        <Link key={l.to} className="pg-link" to={l.to}>{l.label}</Link>
                      ),
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="pg-section" id="ownership">
          <div className="pg-sectionhead">
            <h2>Product ownership</h2>
            <p>I own the documentation roadmap and backlog, and write the requirements engineering builds from.</p>
          </div>
          <div className="pg-split">
            <figure className="pg-figure">
              <a className="pg-figlink pg-figlink--plan" href="/prototypes/docs-strategy/" target="_blank" rel="noopener">
                <img src="/img/prototypes/docs-strategy.jpg" alt="Documentation strategy page with workstreams, dates and status" loading="lazy" />
              </a>
              <figcaption>My 60-day documentation plan. Product and people names are masked.</figcaption>
            </figure>
            <div>
              <ul className="pg-list">
                <li><strong>Roadmap and backlog.</strong> A 60-day plan of four workstreams, each with goals, milestones and dates, and what waits until they're delivered.</li>
                <li><strong>Requirements.</strong> Epics, user stories and acceptance criteria for engineering, for in-product help, the Release Hub and a docs assistant inside the product.</li>
                <li><strong>Prototypes before builds.</strong> I build a working version of a plan first, so owners react to the same thing before engineering starts.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="pg-section" id="approach">
          <div className="pg-sectionhead">
            <h2>How I'd approach digitizing standards</h2>
            <p>The lifecycle I'd set up, the principles behind it, and what I'd measure.</p>
          </div>
          <ol className="sg-flow">
            {lifecycle.map(([t, d], i) => (
              <li key={t}>
                <span className="sg-flow__n">{String(i + 1).padStart(2, '0')}</span>
                <strong>{t}</strong>
                <p>{d}</p>
              </li>
            ))}
          </ol>
          <div className="sg-two">
            <div className="pg-card">
              <span className="pg-eyebrow">Principles</span>
              <ul className="sg-plain">
                {principles.map(([t, d]) => (
                  <li key={t}><strong>{t}.</strong> {d}</li>
                ))}
              </ul>
            </div>
            <div className="pg-card">
              <span className="pg-eyebrow">What I'd measure</span>
              <ul className="sg-measures">
                {measures.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="pg-section sg-close">
          <p>
            <strong>Vidya Patil</strong> · Prague, authorized to work in Czechia ·{' '}
            <a href="mailto:vidyapatil123@gmail.com">vidyapatil123@gmail.com</a> ·{' '}
            <a href="https://www.linkedin.com/in/vidyapatil18" target="_blank" rel="noopener">LinkedIn</a> ·{' '}
            <Link to="/">Full portfolio</Link>
          </p>
        </section>
      </main>
    </Layout>
  );
}
