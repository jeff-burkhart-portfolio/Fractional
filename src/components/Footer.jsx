import { Link } from 'react-router-dom';
import Container from './Container';
import { siteConfig } from '../siteConfig';

const link = 'hover:text-gray-900';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <Container className="py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="font-semibold tracking-tight">{siteConfig.brandName}</div>
            <p className="mt-2 max-w-xs text-sm text-gray-600">
              Leading engineering teams through the shift to AI. Based in Gig Harbor, Washington.
            </p>
          </div>

          <div className="text-sm">
            <div className="font-medium text-gray-900">Explore</div>
            <ul className="mt-3 space-y-2 text-gray-600">
              <li><Link className={link} to="/about">About</Link></li>
              <li><Link className={link} to="/how-i-lead">How I Lead</Link></li>
              <li><Link className={link} to="/case-studies">Case Studies</Link></li>
              <li><Link className={link} to="/recommendations">Recommendations</Link></li>
              <li><Link className={link} to="/fractional">Fractional and interim work</Link></li>
            </ul>
          </div>

          <div className="text-sm">
            <div className="font-medium text-gray-900">Get in touch</div>
            <ul className="mt-3 space-y-2 text-gray-600">
              <li><a className={`${link} break-all`} href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
              <li><a className={link} href={siteConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
              <li><a className={link} href="/Jeff_Burkhart_Resume.pdf" download>Download resume</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-gray-200 pt-6 text-sm text-gray-600">
          © {new Date().getFullYear()} {siteConfig.brandName}
        </div>
      </Container>
    </footer>
  );
}
