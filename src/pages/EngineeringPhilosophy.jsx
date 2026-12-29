import { Link } from 'react-router-dom';
import Container from '../components/Container';
import Seo from '../components/Seo';

const SECTIONS = [
  {
    title: 'Teams',
    paragraphs: [
      'The most important thing a leader can do is create the conditions for others to do their best work. That starts with emotional safety. People can’t think clearly, take smart risks or flag problems early when they don’t feel safe.',
      'It also takes a leader who stays grounded under pressure. A non-anxious presence doesn’t mean pretending problems don’t exist. It means responding to them with clarity rather than urgency, and giving people the stability they need to solve hard things.',
    ],
    items: [
      'Listen actively, be transparent, give timely feedback and follow through on commitments',
      'Set clear priorities and clear lanes, then empower people to own the work',
      'Deal with conflict and missteps early and constructively',
      'When something goes wrong, look first for how the system failed the person',
      'Invest in leadership development and continual learning',
      'Use command and control only as a last resort',
    ],
  },
  {
    title: 'Change',
    paragraphs: [
      'I tend to arrive at inflection points: a leadership gap, a reliability crisis, a platform that hasn’t kept pace with growth, and now the move to AI. The technical work is rarely the hardest part. The harder work is helping teams regain confidence, rebuild trust across functions and find a sustainable pace after a period of strain.',
    ],
  },
  {
    title: 'AI governance',
    paragraphs: [
      'I think about governance as architecture, not a compliance exercise. It defines what systems are allowed to do, how actions are verified, and how risk surfaces early. It needs to be designed alongside the AI capability itself.',
      'Ultimately it creates enough clarity and safety that people can make good decisions inside complex environments.',
    ],
    items: [
      'Control planes and policy engines define what agents can do',
      'Identity, least privilege and verification become agent guardrails',
      'Reliability signals become safety boundaries',
      'Monitoring and automated escalation make governance operational',
    ],
  },
  {
    title: 'Systems',
    paragraphs: [
      'Reliable systems are the result of deliberate decisions, made early and maintained consistently. Most platform problems I’ve walked into weren’t caused by bad engineers. They came from systems where reliability, security and observability were afterthoughts.',
    ],
    items: [
      'Give operational requirements the same priority as functional ones',
      'Build security into delivery from the start',
      'Invest in infrastructure as code, CI/CD and observability',
      'Start a production engineering team as early as you can',
      'Address engineering debt, and manage the life span of “temporary” solutions',
      'Understand the total cost of ownership',
    ],
  },
];

export default function EngineeringPhilosophy() {
  return (
    <div className="bg-gray-50">
      <Seo
        title="How I Lead"
        description="How Jeff Burkhart thinks about teams, change, AI governance and building reliable systems."
      />
      <Container className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-4xl font-semibold tracking-tight">How I Lead</h1>
          <p className="mt-4 max-w-prose text-lg text-gray-700">
            The technical and the human are inseparable. Here is how I think about both.
          </p>
          <div className="mt-10 divide-y divide-gray-200 border-t border-gray-200">
            {SECTIONS.map(({ title, paragraphs, items }) => (
              <section key={title} className="grid gap-4 py-10 md:grid-cols-[10rem_1fr] md:gap-10">
                <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
                <div className="max-w-prose space-y-4 leading-relaxed text-gray-700">
                  {paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {items && (
                    <ul className="list-disc space-y-2 pl-5 marker:text-sand-dark">
                      {items.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>
          <Link to="/#contact" className="inline-flex rounded-2xl bg-ink px-5 py-3 text-sm font-medium text-white hover:bg-ink-light">
            Get in touch
          </Link>
        </div>
      </Container>
    </div>
  );
}
