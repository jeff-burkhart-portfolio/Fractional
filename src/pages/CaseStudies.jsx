import { Link } from 'react-router-dom';
import Container from '../components/Container';
import Seo from '../components/Seo';

const CASES = [
  {
    title: 'Moving a team to AI-driven development',
    where: 'ReasonOS, an early-stage engineering platform',
    situation:
      'We were building a platform for safe agentic development, and wanted to work that way ourselves. The risk was speed without control: agents can produce a lot of code quickly, and not all of it should ship.',
    did: [
      'Moved the team to a fully agentic process, with shared standards, one owner per issue, independent review and automated checks',
      'Set the policy for what agents may do, including scoped access and actions they may never take',
      'Gave agents access to the platform through roughly 300 tools',
      'Designed a 30-task evaluation with fixed thresholds for safety, cost and accuracy',
    ],
    outcome: [
      'Merge to live went from 10 to 12 hours with manual steps to under an hour with none',
      'Three people own the work, with 8 reverts in about 6,100 commits',
      'Security review stopped a path-traversal flaw before release',
    ],
  },
  {
    title: 'Restoring reliability and growing the team',
    where: 'Consumer IoT platform',
    situation:
      'A platform supporting millions of connected products had growing reliability problems, long deployment cycles and tired on-call engineers. Cloud costs were rising while confidence in delivery was falling.',
    did: [
      'Grew the team from 4 to 30 engineers and promoted five into leadership',
      'Established a production engineering function, observability and incident response',
      'Rebuilt CI/CD, moved monolithic services to microservices and introduced self-service infrastructure',
      'Built security into delivery',
    ],
    outcome: [
      'Uptime improved to 99.9%',
      'Deployments went from 4 hours to 25 minutes, and major releases from 2 a year to 10',
      'AWS spend stayed flat while the customer base grew 40%',
    ],
  },
  {
    title: 'Scaling cloud, data and SRE for rapid growth',
    where: 'Deep tech company',
    situation:
      'A fast-growing company needed cloud and data platforms for compute-heavy scientific work. The team was small, and delivery risk rose with each milestone.',
    did: [
      'Grew the cloud, data engineering and SRE teams from 4 to 25',
      'Broke up the monolith and moved services to Kubernetes',
      'Built data and job pipelines for parallel computing',
    ],
    outcome: [
      'Core job runs went from 12 hours to 45 minutes',
      'More than 100 scientists gained analytics and machine learning they could rely on',
    ],
  },
  {
    title: 'Changing how 13 teams deliver',
    where: 'Enterprise software company',
    situation:
      'A global organization was shipping once a year, struggling to coordinate, and running a legacy platform in its own data centers.',
    did: [
      'Led more than 100 engineers across 13 teams in the US, Europe and India',
      'Moved the platform to AWS and rebuilt it as multi-tenant SaaS',
      'Turned QA into a quality engineering practice, with modern CI',
    ],
    outcome: ['Releases went from annual to quarterly', 'Teams became better aligned and more predictable'],
  },
  {
    title: 'Speeding up partner launches',
    where: 'Consumer media platform',
    situation:
      'The business depended on complex integrations with major partners. External deployments were slow and brittle, and they were limiting growth.',
    did: [
      'Led a server engineering organization of about 60',
      'Simplified partner releases and integration workflows',
      'Worked directly with partners on technical and delivery plans',
    ],
    outcome: ['Partner deployments went from 8 weeks to 2 days', 'Major partners came on board faster'],
  },
];

function List({ title, items }) {
  return (
    <div>
      <h3 className="font-medium text-gray-900">{title}</h3>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-700 marker:text-sand-dark">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function CaseStudies() {
  return (
    <div className="bg-gray-50">
      <Seo
        title="Case Studies"
        description="Real results from Jeff Burkhart’s work leading AI adoption, reliability, platform and organizational change."
      />
      <Container className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-4xl font-semibold tracking-tight">Case Studies</h1>
          <p className="mt-4 max-w-prose text-lg text-gray-700">
            Five situations I’ve led teams through, what we did and what changed.
          </p>
          <div className="mt-10 space-y-8">
            {CASES.map(({ title, where, situation, did, outcome }) => (
              <article key={title} className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
                <p className="mt-1 text-gray-600">{where}</p>
                <p className="mt-4 max-w-prose leading-relaxed text-gray-700">{situation}</p>
                <div className="mt-6 grid gap-8 md:grid-cols-2">
                  <List title="What we did" items={did} />
                  <List title="What changed" items={outcome} />
                </div>
              </article>
            ))}
          </div>
          <Link to="/#contact" className="mt-10 inline-flex rounded-2xl bg-ink px-5 py-3 text-sm font-medium text-white hover:bg-ink-light">
            Get in touch
          </Link>
        </div>
      </Container>
    </div>
  );
}
