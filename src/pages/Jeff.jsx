import { Link } from 'react-router-dom';
import Container from '../components/Container';
import Seo from '../components/Seo';

const ROLES = [
  { company: 'ReasonOS', role: 'Founding Head of Engineering', note: 'First engineer. AI-first platform for safe agentic cloud development.' },
  { company: 'Sleep Number', role: 'Sr. Director, DevOps and DevSecOps', note: 'Platform, reliability and security for 2.25M connected beds.' },
  { company: 'Zymergen', role: 'Sr. Engineering Director', note: 'Cloud, data engineering and SRE for 100+ scientists.' },
  { company: 'CollabNet', role: 'Sr. Engineering Director', note: '100+ engineers across 13 teams in the US, Europe and India.' },
  { company: 'Attensity', role: 'Engineering Director', note: 'Language and sentiment analysis on more than 2TB of data a day.' },
  { company: 'TiVo', role: 'Engineering Director', note: 'The 60-person Server Engineering organization.' },
];

export default function Jeff() {
  return (
    <div className="bg-gray-50">
      <Seo
        title="About"
        description="Jeff Burkhart is an engineering leader based in Gig Harbor, Washington. Founding Head of Engineering at ReasonOS, previously Sleep Number, Zymergen, CollabNet and TiVo."
      />
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight">About Jeff</h1>
            <div className="mt-6 max-w-prose space-y-4 text-lg leading-relaxed text-gray-700">
              <p>
                I’m an engineering leader based in Gig Harbor, Washington. I’ve been the first engineer at two startups and
                led an organization of more than 100, so I know what a team needs at each stage.
              </p>
              <p>
                I’m often the bridge between engineers and executives. I listen, I say the hard thing kindly, and I help
                people find the version of a problem they can solve together. Years of inner work have taught me to respond
                instead of react, which matters most when things get tense.
              </p>
              <p>
                I have a strong technical background in platform, cloud and reliability. Today I build by directing and
                reviewing AI agents. My best work, though, is setting other people up to do theirs.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/Jeff_Burkhart_Resume.pdf" download className="rounded-2xl bg-ink px-5 py-3 text-sm font-medium text-white hover:bg-ink-light">
                Download resume
              </a>
              <Link to="/how-i-lead" className="rounded-2xl border border-gray-300 bg-white px-5 py-3 text-sm font-medium text-gray-900 hover:bg-gray-100">
                How I lead
              </Link>
            </div>
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Where I’ve worked</h2>
            <ul className="mt-4 divide-y divide-gray-200 border-y border-gray-200">
              {ROLES.map(({ company, role, note }) => (
                <li key={company} className="py-4">
                  <div className="font-medium text-gray-900">{company}</div>
                  <div className="text-sm text-gray-700">{role}</div>
                  <div className="mt-1 text-sm text-gray-600">{note}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </div>
  );
}
