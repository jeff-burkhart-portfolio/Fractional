import { Link } from 'react-router-dom';
import Container from '../components/Container';
import Seo from '../components/Seo';
import { siteConfig } from '../siteConfig';

const PHASES = [
  {
    when: 'Days 1 to 30',
    title: 'Learn how your team works',
    text: 'I talk with engineers, managers and leaders, look at how work moves today, and agree with you on a few measures. Together we decide what AI may do and what always needs a person.',
  },
  {
    when: 'Days 31 to 60',
    title: 'Prove it with one or two teams',
    text: 'We put shared standards, independent review and automated checks in place, and use them on real work. We track quality alongside speed, and fix what does not hold up.',
  },
  {
    when: 'Days 61 to 90',
    title: 'Extend it and hand it over',
    text: 'We bring in more teams, coach your managers, and leave you with a way of working that your people own and can keep improving.',
  },
];

const DELIVERABLES = [
  'A clear policy for what AI tools and agents may do, and what data they may see',
  'Shared standards and review gates that apply to all code',
  'Measures for speed, quality, security and cost, compared with where you started',
  'Managers and engineers who understand the change and have had a say in it',
];

const INTERIM = [
  'Your VP or Head of Engineering has left, or is about to',
  'Reliability or on-call problems have become leadership problems',
  'Delivery, cloud costs or team health are holding back growth',
  'You need steady leadership now, while you search for the right permanent hire',
];

const FAQ = [
  {
    q: 'What does “fractional” mean in practice?',
    a: 'You get senior leadership on a predictable schedule, usually 4 to 20 hours a week. I can own outcomes, lead managers and work across teams, without a full-time hire.',
  },
  {
    q: 'Do you write code?',
    a: 'I build by directing and reviewing AI agents, and I join design and architecture reviews. My main value is leadership: setting priorities, putting good systems in place and helping other people do their best work.',
  },
  {
    q: 'What does it cost?',
    a: 'It depends on the scope and the hours. We can work that out together in a first call.',
  },
  {
    q: 'How soon can you start?',
    a: 'Usually within a couple of weeks. If things are urgent, tell me and we can talk about starting sooner.',
  },
];

const button = 'inline-flex justify-center rounded-2xl px-5 py-3 text-sm font-medium';

function ScopeButton({ className }) {
  return siteConfig.calendarUrl ? (
    <a href={siteConfig.calendarUrl} target="_blank" rel="noreferrer" className={`${button} ${className}`}>
      Let’s talk about scope
    </a>
  ) : (
    <Link to="/?intent=fit#contact" className={`${button} ${className}`}>
      Let’s talk about scope
    </Link>
  );
}

function List({ items }) {
  return (
    <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-gray-700 marker:text-sand-dark">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function Fractional() {
  return (
    <div className="bg-gray-50">
      <Seo
        title="Fractional and interim leadership"
        description="Set up safe, AI-driven engineering in 90 days with Jeff Burkhart as your fractional or interim engineering leader."
      />
      <section className="bg-ink text-white">
        <Container className="py-16 sm:py-20">
          <p className="font-medium text-sand">Fractional and interim leadership</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Get your engineers working safely with AI in 90 days
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-sand-light">
            I work with your team part-time to set up AI-driven engineering, with the rules, review gates and measures that
            make it safe. I’ve done it with my own team.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ScopeButton className="bg-sand text-ink hover:bg-sand-light" />
            <Link to="/case-studies" className={`${button} border border-white/40 text-white hover:bg-white/10`}>
              See the results
            </Link>
          </div>
        </Container>
      </section>

      <section id="approach" className="bg-white py-16">
        <Container>
          <h2 className="text-2xl font-semibold tracking-tight">How the 90 days work</h2>
          <ol className="mt-8 grid gap-10 md:grid-cols-3">
            {PHASES.map(({ when, title, text }) => (
              <li key={when} className="border-t-2 border-ink pt-4">
                <div className="text-sm text-gray-600">{when}</div>
                <h3 className="mt-1 text-lg font-semibold">{title}</h3>
                <p className="mt-2 leading-relaxed text-gray-700">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="services" className="py-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">What you’ll have at the end</h2>
              <List items={DELIVERABLES} />
            </div>
            <div id="when-to-call">
              <h2 className="text-2xl font-semibold tracking-tight">I also step in as an interim leader</h2>
              <p className="mt-4 text-gray-700">It could be a good fit if any of these sound familiar:</p>
              <List items={INTERIM} />
            </div>
          </div>
        </Container>
      </section>

      <section id="faq" className="bg-white py-16">
        <Container>
          <h2 className="text-2xl font-semibold tracking-tight">Common questions</h2>
          <dl id="pricing" className="mt-8 grid gap-x-16 gap-y-8 md:grid-cols-2">
            {FAQ.map(({ q, a }) => (
              <div key={q}>
                <dt className="font-medium text-gray-900">{q}</dt>
                <dd className="mt-2 leading-relaxed text-gray-700">{a}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <ScopeButton className="bg-ink text-white hover:bg-ink-light" />
            <Link to="/?intent=fit#contact" className={`${button} border border-gray-300 bg-white text-gray-900 hover:bg-gray-100`}>
              Send me a message
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
