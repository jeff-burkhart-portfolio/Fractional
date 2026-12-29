import { Link, Navigate, useLocation } from 'react-router-dom';
import Container from '../components/Container';
import Seo from '../components/Seo';
import { siteConfig } from '../siteConfig';

const RESULTS = [
  { figure: 'Under 1 hour', text: 'from merge to live at ReasonOS, down from 10 to 12 hours' },
  { figure: '4 to 30', text: 'engineers at Sleep Number, with five promoted into leadership' },
  { figure: '99.9% uptime', text: 'across 2.25M connected beds, with AWS spend held flat' },
  { figure: '100+', text: 'engineers led across 13 teams at CollabNet' },
];

const QUOTES = [
  {
    quote:
      "I've never had a greater advocate for my goals within a company. He has an emotional intelligence that exceeds that of most engineering managers and showed great skill in finding talent and in getting that talent to work well together.",
    name: 'Mark Backman',
    role: 'Senior Software Engineer',
  },
  {
    quote:
      "He is very good at conflict resolution and can really calm things down. I've seen him build a team from scratch and grow it into a cohesive and a strong team. I would work for Jeff anytime.",
    name: 'Swaminathan Venkataraman',
    role: 'Principal Architect at Sleep Number Labs',
  },
];

// These sections used to live on the home page.
const MOVED = ['#services', '#pricing', '#faq', '#approach', '#when-to-call'];

const button = 'inline-flex justify-center rounded-2xl px-5 py-3 text-sm font-medium';
const field = 'mt-1 w-full rounded-xl border border-gray-300 px-3 py-2.5';

export default function Home() {
  const location = useLocation();

  if (MOVED.includes(location.hash)) {
    return <Navigate to={`/fractional${location.hash}`} replace />;
  }

  const fractional = new URLSearchParams(location.search).get('intent') === 'fit';
  const subject = fractional ? 'Website: fractional inquiry' : 'Website: message for Jeff';

  return (
    <div className="bg-gray-50">
      <Seo
        title="Leading engineering teams through the shift to AI"
        description="Jeff Burkhart leads engineering teams through the shift to AI-driven development. Background in platform, cloud and reliability, from first engineer to leading 100+."
      />

      <section className="border-b border-gray-200 bg-white">
        <Container className="pb-12 pt-12 sm:pt-16">
          <div className="grid items-center gap-10 md:grid-cols-[1fr_18rem] md:gap-16">
            <div>
              <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">
                I lead engineering teams through the shift to AI.
              </h1>
              <p className="mt-6 max-w-xl text-lg text-gray-700">
                The tools are the easy part. I help people do their best work while the ground moves, and I help engineers
                and executives understand each other.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" className={`${button} bg-ink text-white hover:bg-ink-light`}>
                  Get in touch
                </a>
                <Link to="/resume" className={`${button} border border-ink/30 text-ink hover:bg-gray-50`}>
                  View resume
                </Link>
              </div>
              <p className="mt-6 text-sm text-gray-700">
                Looking for a VP or Head of Engineering role, remote or in the Seattle area.{' '}
                <Link to="/fractional" className="underline underline-offset-4 hover:text-ink sm:inline-block">
                  Also open to fractional and interim work.
                </Link>
              </p>
            </div>
            <img
              src="/jeff-portrait.jpg"
              alt="Jeff Burkhart"
              width="720"
              height="900"
              className="aspect-[4/5] w-56 rounded-2xl object-cover md:w-72"
            />
          </div>

          <h2 className="sr-only">Results</h2>
          <dl className="mt-12 grid gap-8 border-t border-gray-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {RESULTS.map(({ figure, text }) => (
              <div key={figure}>
                <dt className="text-2xl font-semibold tracking-tight text-sand-dark">{figure}</dt>
                <dd className="mt-1 text-gray-700">{text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="bg-ink py-14 text-white sm:py-20">
        <Container>
          <figure>
            <blockquote className="max-w-4xl text-2xl font-semibold leading-snug tracking-tight sm:text-4xl sm:leading-tight">
              “Jeff provides clarity in every interaction. He effectively translates strategic priorities to actionable
              initiatives. He has a rare combination of exceptional interpersonal skills and technical depth.”
            </blockquote>
            <figcaption className="mt-6">
              <span className="font-medium text-sand">Rebecca Davidson</span>
              <span className="block text-gray-300">More than 15 years building AI and scalable software</span>
            </figcaption>
          </figure>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">AI changes the work. People decide whether it works.</h2>
              <p className="mt-4 leading-relaxed text-gray-700">
                At ReasonOS, AI agents write most of the code. Three of us own the direction, the review and the result.
                We decided what agents may do, what always needs a person, and how we would know whether it was working.
                The controls came first, and the speed followed.
              </p>
              <p className="mt-4 leading-relaxed text-gray-700">
                Many engineers are asking what this means for them. They need a leader who takes that question seriously,
                sets clear rules and stays steady.
              </p>
              <Link to="/case-studies" className="mt-6 inline-block font-medium text-ink underline underline-offset-4">
                See how we did it
              </Link>
            </div>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Where I fit best</h2>
              <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-gray-700 marker:text-sand-dark">
                <li>You want to move faster with AI without losing quality or good people.</li>
                <li>You have strong technical vision, and need someone to build and lead the team behind it.</li>
                <li>Engineering, product and leadership have stopped hearing each other.</li>
                <li>Growth has outpaced your platform, your reliability or your managers.</li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container>
          <h2 className="text-2xl font-semibold tracking-tight">What people say about working with me</h2>
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            {QUOTES.map(({ quote, name, role }) => (
              <figure key={name} className="flex flex-col">
                <blockquote className="leading-relaxed text-gray-800">“{quote}”</blockquote>
                <figcaption className="mt-4 text-sm">
                  <div className="font-medium text-gray-900">{name}</div>
                  <div className="text-gray-600">{role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
          <Link to="/recommendations" className="mt-8 inline-block font-medium text-ink underline underline-offset-4">
            Read all the recommendations
          </Link>
        </Container>
      </section>

      <section id="contact" className="py-16">
        <Container>
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Get in touch</h2>
              <p className="mt-3 max-w-md leading-relaxed text-gray-700">
                Tell me about the role, the team and what you are trying to change. I would be glad to talk.
              </p>
              <ul className="mt-6 space-y-3 text-gray-700">
                <li>
                  <a className="break-all font-medium text-ink underline underline-offset-4" href={`mailto:${siteConfig.email}`}>
                    {siteConfig.email}
                  </a>
                </li>
                <li>
                  <a className="font-medium text-ink underline underline-offset-4" href={siteConfig.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                </li>
                {siteConfig.calendarUrl && (
                  <li>
                    <a className="font-medium text-ink underline underline-offset-4" href={siteConfig.calendarUrl} target="_blank" rel="noreferrer">
                      Book a 30-minute call
                    </a>
                  </li>
                )}
              </ul>
            </div>
            <form action="https://formspree.io/f/myznydyr" method="POST" className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <input type="hidden" name="_subject" value={subject} />
              <label htmlFor="name" className="block text-sm font-medium">Name</label>
              <input id="name" name="name" autoComplete="name" className={field} required />
              <label htmlFor="email" className="mt-4 block text-sm font-medium">Email</label>
              <input id="email" name="email" type="email" autoComplete="email" className={field} required />
              <label htmlFor="message" className="mt-4 block text-sm font-medium">Message</label>
              <textarea id="message" name="message" className={`${field} h-36`} required />
              <button type="submit" className="mt-6 w-full rounded-2xl bg-ink px-4 py-3 text-sm font-medium text-white hover:bg-ink-light">
                Send message
              </button>
            </form>
          </div>
        </Container>
      </section>
    </div>
  );
}
