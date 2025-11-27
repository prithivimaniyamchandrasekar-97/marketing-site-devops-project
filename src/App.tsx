import Header from './components/Header'
import Hero from './components/Hero'
import LogoCloud from './components/LogoCloud'
import Services from './components/Services'
import FeatureShowcase from './components/FeatureShowcase'
import CaseStudies from './components/CaseStudies'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import BlogHighlights from './components/BlogHighlights'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import {
  navigationLinks,
  heroContent,
  stats,
  logoCloud,
  services,
  features,
  caseStudies,
  testimonials,
  pricingPlans,
  blogPosts,
  contactContent,
  footerLinks,
  socialLinks,
} from './content/siteContent'

function App() {
  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 antialiased">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-signal-radial opacity-80" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-pattern bg-grid-size opacity-30 [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-64 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.8)),repeating-linear-gradient(90deg,rgba(15,23,42,0.8),rgba(15,23,42,0.8)_40px,rgba(2,6,23,0.9)_40px,rgba(2,6,23,0.9)_80px)] opacity-60" />
      <Header links={navigationLinks} />
      <main className="mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-24 pt-32 md:px-10 lg:px-0">
        <Hero {...heroContent} stats={stats} />
        <LogoCloud logos={logoCloud} />
        <Services services={services} />
        <FeatureShowcase features={features} />
        <CaseStudies studies={caseStudies} />
        <Testimonials testimonials={testimonials} />
        <Pricing plans={pricingPlans} />
        <BlogHighlights posts={blogPosts} />
        <ContactSection {...contactContent} />
      </main>
      <Footer links={footerLinks} socials={socialLinks} />
    </div>
  )
}

export default App

