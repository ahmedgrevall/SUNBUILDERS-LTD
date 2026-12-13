import './globals.css';
import Link from 'next/link';
import SiteHeader from './site-header';
export const metadata={title:{default:'SUNBUILDERS LTD — Explore better living',template:'%s | SUNBUILDERS LTD'},description:'Domestic construction and building project development.'};
export default function Layout({children}){return <html lang="en-GB"><body><SiteHeader/><main>{children}</main><footer className="footer"><div><strong>SUNBUILDERS LTD</strong><p>Construction & development · Company 17630319</p></div><div><Link href="/about">About</Link><Link href="/services">Services</Link><Link href="/projects">Projects</Link><Link href="/contact">Contact</Link><a href="https://find-and-update.company-information.service.gov.uk/company/17630319">Companies House ↗</a></div></footer></body></html>}