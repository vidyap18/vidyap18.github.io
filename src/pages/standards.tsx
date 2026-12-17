import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

// A page for standards, governance and AI-guardrails roles, shared by direct link. Not in the navbar.
// Everything in "What I've done" is from published portfolio pages; the approach section is my view.

type Proof = {id: string; title: string; role: string; did: ReactNode; links: {label: string; to: string}[]};

const proofs: Proof[] = [
  {
    id: 'ai-rules',
    title: 'Checks for AI answers',
    role: 'Clear quality criteria, and people overseeing what AI does.',
    did: (
      <>
        I built a Claude skill that runs seven checks before a page is published, flagging conflicting guidance,
        inconsistent terms and facts that lose meaning outside a table. I defined when writers should fix the
        documentation and when Engineering should investigate an incorrect AI answer. I also designed two rounds of AI
        evaluation; in the second, 16 reviewers from customer-facing teams graded 87 answers.
      </>
    ),
    links: [
      {label: 'Rules and guardrails for AI agents', to: '#agents'},
      {label: 'The checks and the evaluation', to: '/ai#assistant'},
    ],
  },
  {
    id: 'versions',
    title: 'Version control for documentation',
    role: 'Content that stays accurate as it changes, with a clear history.',
    did: (
      <>
        I proposed, prototyped and built versioned documentation for 16 analytics components, rebuilding more than 40
        earlier versions from Git history. I established how current and previous versions are maintained and tracked.
        A check blocks any change that would alter a published version, and the AI assistant names the version its
        answer comes from.
      </>
    ),
    links: [
      {label: 'How versioning works', to: '/ai#versioning'},
      {label: 'Try the prototype', to: '/prototypes/doc-versioning/'},
    ],
  },
  {
    id: 'release',
    title: 'Release categories and approvals',
    role: 'Consistent decisions, and an approval workflow people trust.',
    did: (
      <>
        I grouped product changes into four categories based on how they affect customers, with clear guidance for
        borderline cases. I built an AI drafting tool that requires a writer's review before publication, and product
        managers confirm each entry within two days. Customer Success sees customer-facing changes about a week before
        each release.
      </>
    ),
    links: [
      {label: 'The Release Hub', to: '/work/release-hub'},
      {label: 'How Product and Customer Success agree', to: '/program-management'},
    ],
  },
  {
    id: 'metadata',
    title: 'A consistent product roadmap',
    role: 'Standards that many owners follow, and a way to see when they don\'t.',
    did: (
      <>
        I defined four mandatory Jira fields to keep the product roadmap consistent. Every weekday morning an automated
        check compares the dashboard with Jira and flags each difference. About 190 epics carry plain-language updates
        that leadership reads in its weekly report.
      </>
    ),
    links: [
      {label: 'Try the roadmap', to: '/program-management'},
      {label: 'Full story', to: '/work/roadmap'},
    ],
  },
  {
    id: 'consumers',
    title: 'One source, many uses',
    role: 'One trusted source that many tools and teams can use.',
    did: (
      <>
        One reviewed draft, made from a Jira ticket and its code changes, feeds the user guide, the release note,
        in-product help and the release video. The same docs answer the AI assistant, a Claude skill used across the
        company, and a docs assistant inside the product that I prototyped. It all runs on the docs-as-code platform I
        moved our docs to, with preview reviews and a checklist for each page type. The same system now holds the
        rules and guardrails our AI agents follow.
      </>
    ),
    links: [
      {label: 'One change, every format', to: '/ai#pipeline'},
      {label: 'Rules for AI agents', to: '#agents'},
    ],
  },
];

const lifecycle = [
  ['Intake', 'Start with the standards that cause the most rework, exceptions or review time.'],
  ['Classify', 'Separate rules, recommendations, guidance and context. Only rules and recommendations become checks.'],
  ['Break down', 'One testable statement per rule, with where it applies, how serious it is and where it came from.'],
  ['AI drafts', 'AI proposes rules and flags conflicts, duplicates and ambiguity across standards.'],
  ['Validate', 'Owners and subject-matter experts approve or reject each draft, and every decision is recorded.'],
  ['Publish', 'Versioned, with effective dates. Every tool that checks content reads the same rule set.'],
  ['Monitor', 'Exceptions and overrides go back to the rule owner, so rules improve instead of being worked around.'],
  ['Retire', 'Superseded rules are deprecated with a reason, never silently deleted.'],
];

const principles = [
  ['Automate what software can check', 'Each rule says whether software checks it or a reviewer has to judge it.'],
  ['AI drafts, accountable people decide', 'Nothing AI proposes is authoritative until its owner approves it.'],
  ['Every rule traces back to its source', 'Each rule keeps its source document, section, version and approver.'],
  ['One rule set, many consumers', 'No consumer-specific logic in the core, so the next tool can use the same rules.'],
];

const measures = [
  'Priority standards covered',
  'Drafts validated and approved',
  'Rules reused across brands and markets',
  'Conflicts caught before publishing',
  'Exceptions after publishing',
  'Less manual checking in review',
];

export default function Standards(): ReactNode {
  return (
    <Layout
      title="Standards and guardrails"
      description="How I turn written standards into rules that people, systems and AI apply the same way: rules and guardrails for AI agents, a working prototype, evidence from my work, and my approach to digitizing standards.">
      <main className="pg sg">
        <span className="pg-eyebrow">Standards &amp; guardrails</span>
        <h1 className="pg-title">I turn written standards into rules that people, systems and AI apply the same way</h1>

        <section className="pg-section" id="agents">
          <div className="pg-sectionhead">
            <h2>Rules and guardrails for AI agents</h2>
            <p>I run the content system that tells the AI agents building in our product what is true, what to do and what never to do.</p>
          </div>
          <div className="pg-split">
            <div>
              <ul className="pg-list">
                <li><strong>One source of truth for every agent.</strong> Our product agent, and Claude through our product connector, follow the same rules and playbooks. New agents and connectors use the same source.</li>
                <li><strong>Every rule names its source.</strong> Help docs, agent skills, the connector and the code are checked against each other. Where they disagree, the code decides, and anything the code can't answer goes to a review list.</li>
                <li><strong>Guardrails a person can read.</strong> What an agent must never do, and what it must ask a person to approve first, each with the reason.</li>
                <li><strong>Tested with a real agent.</strong> Each playbook is run through the connector, and a test log records what passed and what didn't.</li>
              </ul>
            </div>
            <div className="sg-agent">
              <div className="pg-card">
                <span className="pg-eyebrow">How each product area is organized</span>
                <dl className="sg-tree">
                  <dt>index</dt><dd>What the area covers, the terms to use, and which help docs to read</dd>
                  <dt>rules</dt><dd>Exact facts and limits, each with its source</dd>
                  <dt>playbooks</dt><dd>Step-by-step instructions for one job, including how to check the result</dd>
                  <dt>guardrails</dt><dd>What an agent must never do, or must ask a person first</dd>
                  <dt>review</dt><dd>Open questions, help docs fixes, fixes for other teams, and the test log</dd>
                </dl>
              </div>
              <div className="pg-card">
                <span className="pg-eyebrow">Excerpts</span>
                <p className="sg-ex"><span className="sg-ex__k">Rule</span>Never guess a parameter name. Read the declared parameters first: a guessed name is skipped, not stored. <em>Source: connector</em></p>
                <p className="sg-ex"><span className="sg-ex__k sg-ex__k--never">Never</span>Retry after a permission error.</p>
                <p className="sg-ex"><span className="sg-ex__k sg-ex__k--ask">Ask first</span>Commit a scenario to its parent. <em>It overwrites the parent's tables, which other people may use.</em></p>
              </div>
              <p className="sg-note">The agent docs are internal; these excerpts are lightly edited.</p>
            </div>
          </div>
        </section>

        <section className="pg-section" id="try">
          <div className="pg-sectionhead">
            <h2>Try the same method on content standards</h2>
            <p>A fictional example of the method from my agent docs, applied to brand and content standards.</p>
          </div>
          <div className="pg-split">
            <figure className="pg-figure">
              <a className="pg-figlink" href="/prototypes/standards-to-rules/" target="_blank" rel="noopener">
                <img
                  src="/img/prototypes/standards-to-rules.jpg"
                  alt="Prototype: rules that each name their source, with a headline-length conflict decided by the agreed source"
                  loading="lazy"
                />
              </a>
            </figure>
            <div>
              <ol className="sg-steps">
                <li><strong>Sources:</strong> four standards with four owners, and an agreed list of which source decides each topic.</li>
                <li><strong>Terms:</strong> one name for each thing, so the same rule isn't written twice.</li>
                <li><strong>Rules:</strong> each names its source. Conflicts are decided by the agreed source, the wrong source gets a fix request, and open questions go to a review list.</li>
                <li><strong>Guardrails:</strong> what the agent must never do, and what it must ask a person first, each with the reason.</li>
                <li><strong>Test:</strong> the agent checks its own draft by market, stops on an open conflict, and every run is logged.</li>
              </ol>
            </div>
          </div>
        </section>

        <section className="pg-section" id="evidence">
          <div className="pg-sectionhead">
            <h2>What I've done</h2>
            <p>From my work leading product documentation at Lyric, an AI supply chain planning platform.</p>
          </div>
          <div className="sg-map">
            {proofs.map((p) => (
              <article key={p.title} id={p.id} className="sg-row">
                <div className="sg-row__head">
                  <h3>{p.title}</h3>
                  <p className="sg-role"><span>Why it matters</span>{p.role}</p>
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
