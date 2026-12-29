import Container from '../components/Container';
import Seo from '../components/Seo';
import { siteConfig } from '../siteConfig';

// Keep this in step with public/Jeff_Burkhart_Resume.pdf.
const SUMMARY =
  "Engineering leader who takes teams through the shift to AI-driven development while keeping quality and people first. At ReasonOS I lead a team where AI agents write most of the code under clear rules and independent review. At Sleep Number I grew a team from 4 to 30, promoted five engineers into leadership and reached 99.9% uptime for 2.25M connected beds. First engineer at two startups, and leader of a 100+ engineer organization.";

const STRENGTHS = [
  {
    "name": "Leading people",
    "detail": "coaching managers and directors, hiring, growing leaders, resolving conflict, distributed teams"
  },
  {
    "name": "Leading change",
    "detail": "AI adoption, new operating models, bridging engineering, product and executives"
  },
  {
    "name": "AI-driven development",
    "detail": "Claude Code, Codex, MCP, agent policy, review gates, evaluation, AI spend"
  },
  {
    "name": "Platform and reliability",
    "detail": "self-service infrastructure, CI/CD, observability, incident management, DevSecOps"
  },
  {
    "name": "Modernization",
    "detail": "monolith to microservices, multi-tenant SaaS, data center to AWS"
  },
  {
    "name": "Technology",
    "detail": "AWS, Azure (AKS), GCP (GKE), Kubernetes, Terraform, Kafka/MSK, Bazel, GitHub Actions, Datadog"
  }
];

const JOBS = [
  {
    "company": "ReasonOS",
    "place": "Remote",
    "dates": "July 2025 – Present",
    "title": "Founding Head of Engineering",
    "points": [
      "Moved the team to a fully agentic SDLC with shared standards in every repository, one owner per issue, independent review and CI as the gate. Three people own the work, with 8 reverts in about 6,100 commits (0.13%).",
      "Set the policy for what agents may do: access bounded by the requester, one-time grants, tenant isolation and actions agents may never take. Security review stopped a path-traversal flaw before release.",
      "Cut merge-to-live from 10 to 12 hours with manual steps to under an hour with no human step. Pull requests merge in a median of 32 to 45 minutes.",
      "Designed a 30-task agent evaluation scored from system records, with fixed thresholds for safety, cost and accuracy. Manage AI spend as an engineering budget, matching model to risk.",
      "Partner with the founder on product vision and priorities, and turned them into a dated milestone plan with must-have and stretch scope."
    ],
    "technology": "Claude Code, Codex, Claude APIs, MCP, Bazel, Kubernetes, Azure (AKS), GCP (GKE), GitHub Actions, Argo CD"
  },
  {
    "company": "Sleep Number",
    "place": "Remote",
    "dates": "October 2020 – June 2025",
    "title": "Sr. Director, DevOps & DevSecOps",
    "points": [
      "Led directors and grew the team from 4 to 30 engineers, serving a 250-engineer organization across embedded, mobile, cloud and data science. Promoted 5 engineers into leadership roles.",
      "Improved uptime to 99.9% for 2.25M connected beds with a production engineering team, an observability platform, runbooks and a company-wide incident management process.",
      "Cut deployment time from 4 hours to 25 minutes and raised release cadence from 2 major releases a year to 10, through self-service infrastructure as code and CI/CD.",
      "Negotiated the AWS Enterprise Discount Program, owned cloud cost reporting and held AWS spend flat while the customer base grew 40%.",
      "Moved legacy monolithic services to microservices, serverless and managed services.",
      "Built access control, audit trails, secrets management and automated vulnerability management into delivery. Partnered with legal on compliance and presented engineering in ISO 27001/27017 audits."
    ],
    "technology": "AWS, ECS/Fargate, Lambda, Kafka/MSK, RDS/Aurora, Terraform, Datadog, Sumo Logic, SonarQube, Tenable"
  },
  {
    "company": "Zymergen",
    "place": "Emeryville, CA",
    "dates": "December 2016 – October 2020",
    "title": "Sr. Engineering Director, Cloud, Data Engineering and DevOps",
    "points": [
      "Led engineering managers and grew the cloud, data engineering and SRE teams from 4 to 25.",
      "Broke the monolith into microservices on Kubernetes on AWS with self-service deployment automation, and cut job runs from 12 hours to 45 minutes.",
      "Delivered an Airflow, Spark and Snowflake data platform that enabled analytics and ML for 100+ scientists who were new to working with a product engineering team."
    ],
    "technology": ""
  },
  {
    "company": "CollabNet",
    "place": "South San Francisco, CA",
    "dates": "March 2015 – November 2016",
    "title": "Sr. Engineering Director",
    "points": [
      "Led directors across a 100+ engineer organization of 13 teams in the US, Europe and India, building tools for large engineering teams.",
      "Rebuilt an established B2B platform as multi-tenant SaaS and moved it from data centers to AWS while releases went from annual to quarterly. Turned QA into a quality engineering organization."
    ],
    "technology": ""
  },
  {
    "company": "Attensity",
    "place": "Palo Alto, CA",
    "dates": "March 2014 – February 2015",
    "title": "Engineering Director",
    "points": [
      "Led engineering for a platform applying NLP and sentiment analysis to 2TB+ of data a day."
    ],
    "technology": ""
  },
  {
    "company": "TiVo",
    "place": "Santa Clara, CA",
    "dates": "June 2007 – March 2013",
    "title": "Engineering Director, Server Engineering; Director, Media Advertising Services",
    "points": [
      "Led engineering managers across the 60-person Server Engineering organization and established its production engineering function. Cut partner deployments from 8 weeks to 2 days.",
      "Led the 12-engineer team that delivered personalized recommendations to 1M+ users."
    ],
    "technology": ""
  }
];

const heading = 'text-2xl font-semibold tracking-tight';

function Download() {
  return (
    <a
      href="/Jeff_Burkhart_Resume.pdf"
      download
      className="inline-flex justify-center rounded-2xl bg-ink px-5 py-3 text-sm font-medium text-white hover:bg-ink-light"
    >
      Download PDF
    </a>
  );
}

export default function Resume() {
  return (
    <div className="bg-white">
      <Seo
        title="Resume"
        description="Resume of Jeff Burkhart, VP / Head of Engineering: AI-driven development, platform and reliability."
      />
      <Container className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:justify-between">
            <div>
              <h1 className="text-4xl font-semibold tracking-tight">Resume</h1>
              <p className="mt-3 text-lg text-gray-700">VP / Head of Engineering</p>
              <p className="mt-1 text-gray-600">
                Gig Harbor, WA (Seattle area) ·{' '}
                <a className="inline-block underline underline-offset-4 hover:text-gray-900" href={`mailto:${siteConfig.email}`}>
                  {siteConfig.email}
                </a>
              </p>
            </div>
            <Download />
          </div>

          <p className="mt-10 max-w-prose text-lg leading-relaxed text-gray-700">{SUMMARY}</p>

          <section className="mt-12">
            <h2 className={heading}>Strengths</h2>
            <dl className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {STRENGTHS.map(({ name, detail }) => (
                <div key={name}>
                  <dt className="font-medium text-gray-900">{name}</dt>
                  <dd className="mt-1 text-gray-700">{detail.charAt(0).toUpperCase() + detail.slice(1)}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-14">
            <h2 className={heading}>Experience</h2>
            <div className="mt-5 divide-y divide-gray-200 border-t border-gray-200">
              {JOBS.map(({ company, place, dates, title, points, technology }) => (
                <article key={company} className="py-8">
                  <div className="flex flex-col gap-x-6 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-xl font-semibold tracking-tight">{company}</h3>
                    <p className="text-sm text-gray-600 sm:whitespace-nowrap">{dates}</p>
                  </div>
                  <p className="mt-1 text-gray-900">{title}</p>
                  <p className="text-sm text-gray-600">{place}</p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-gray-700 marker:text-sand-dark">
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  {technology && <p className="mt-4 text-sm text-gray-600">Technology: {technology}</p>}
                </article>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className={heading}>Education</h2>
            <p className="mt-4 text-gray-900">BA, Computer and Information Science</p>
            <p className="text-gray-700">
              University of California, Santa Cruz. College Honors and Honors in the Major.
            </p>
          </section>

          <div className="mt-12">
            <Download />
          </div>
        </div>
      </Container>
    </div>
  );
}
