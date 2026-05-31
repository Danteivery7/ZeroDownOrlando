import {
  ArrowRight,
  BadgeDollarSign,
  Banknote,
  BriefcaseBusiness,
  Building2,
  Calculator,
  Check,
  ChevronDown,
  CircleDollarSign,
  FileText,
  HandCoins,
  Home,
  KeyRound,
  Landmark,
  Mail,
  Menu,
  Phone,
  Play,
  ShieldCheck,
  SunMedium,
  Users,
  X,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";

type RouteId = "home" | "funding" | "calculator" | "homes" | "agents" | "apply";

type Benefit = {
  title: string;
  body: string;
  icon: LucideIcon;
};

type Faq = {
  question: string;
  answer: string;
};

const LOGO_SRC = "/assets/zero-down-orlando-logo.png";
const REACH_BASE = "https://reachsolar.com";
const E_ESTATE_LINK = "https://e-estate.co/join/614982774359";
const CALCULATOR_LINK = "https://projects.anthonydeloatch.com/calculator";
const REACH_QUALIFY_LINK =
  "https://app.homecentralnow.com/reach/zerodown?affiliate_id=2223898&affiliate_name=Dante%20Ivery&affiliate_email=danteivery88@gmail.com&affiliate_phone=+19414167233&affiliate_type=Affiliate";

const ESCAPE_ENDPOINT = "https://jqvcyatrxnorkseatwhn.functions.supabase.co/escape-submit";
const ESCAPE_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpxdmN5YXRyeG5vcmtzZWF0d2huIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg2MDA5NDQsImV4cCI6MjA5NDE3Njk0NH0.9SfW213HuJN02L5v2mS4f-T0-E9Omgj7Qk2Q_4fuB44";
const MAX_FILE_BYTES = 9 * 1024 * 1024;

const getRoute = (): RouteId => {
  const route = window.location.hash.replace(/^#\/?/, "").split("?")[0] as RouteId;
  if (["funding", "calculator", "homes", "agents", "apply"].includes(route)) return route;
  return "home";
};

const reachAsset = (path: string) => (path.startsWith("http") ? path : `${REACH_BASE}${path}`);

const stats = [
  { value: "$500K", label: "Funding potential" },
  { value: "0%", label: "Down payment path" },
  { value: "7-15", label: "Business-day funding" },
  { value: "Orlando", label: "Local market focus" },
];

const fundingPrograms = [
  {
    tag: "Program 01",
    title: "5 or 7-Year Term Loans",
    rate: "Rates 9-15% with fixed monthly payments",
    bullets: [
      "Full liquidity immediately",
      "No minimum time in business",
      "No assets or collateral required",
      "No upfront fees or down payment",
      "No prepayment penalty",
      "Funding in 7-15 business days",
    ],
    requirement:
      "680+ personal credit on all 3 bureaus and 2 years of personal tax returns showing $50,000+ taxable income.",
  },
  {
    tag: "Program 02",
    title: "Business Credit Card Program",
    rate: "0% interest for 6-12 months",
    bullets: [
      "Stated income",
      "No minimum time in business",
      "No upfront fees",
      "Reports only to the business",
      "Revolving access for fast deals",
    ],
    requirement: "700+ personal credit scores on all 3 bureaus and an established business entity.",
  },
];

const processSteps = [
  {
    step: "Step 01",
    title: "Get Funded",
    body:
      "Qualify for up to $500,000 in unsecured capital with no collateral and no upfront fees. Approved files can fund in 7-15 business days.",
  },
  {
    step: "Step 02",
    title: "Deploy",
    body:
      "Put capital to work through the E-Estate active-income strategy, or use the solar homeownership path to get into a home with less cash upfront.",
  },
  {
    step: "Step 03",
    title: "Own",
    body:
      "Build ownership, protect your cash, and use zero-down strategies to move faster toward income, equity, and optional work.",
  },
];

const buyerBenefits: Benefit[] = [
  {
    title: "Zero out-of-pocket costs",
    body: "Solar incentives plus zero-down financing can dramatically reduce the cash needed to buy.",
    icon: CircleDollarSign,
  },
  {
    title: "Instant monthly savings",
    body: "Utility savings can offset ownership costs from day one.",
    icon: Zap,
  },
  {
    title: "Build equity faster",
    body: "Instead of renting, buyers get into a home sooner and begin building wealth.",
    icon: Building2,
  },
  {
    title: "Keep your cash",
    body: "Furniture, moving costs, emergencies, and savings can stay in your pocket.",
    icon: ShieldCheck,
  },
  {
    title: "Long-term energy control",
    body: "Owned solar helps reduce exposure to rising utility rates over time.",
    icon: SunMedium,
  },
  {
    title: "Increase home value",
    body: "Solar systems can increase property value and make a home easier to sell.",
    icon: Home,
  },
];

const reachImages = [
  {
    src: "/assets/10e21eb5-a2e9-4cc5-2e28-cec08b374300.avif",
    alt: "Real estate agent handing keys to a new home buyer",
  },
  {
    src: "/assets/912dde89-e62e-4f55-6563-8fbb34ed2b00.avif",
    alt: "Happy homeowners walking in their backyard",
  },
  {
    src: "/assets/77d2da04-4fd9-4399-6a45-535890483200.webp",
    alt: "Couple celebrating a new home purchase",
  },
  {
    src: "/assets/48098334-2283-4e87-be7a-74ba35dd8900.avif",
    alt: "Family enjoying a weekend at home",
  },
  {
    src: "/assets/79d8d774-135b-4a70-10b4-77517a5e3b00.avif",
    alt: "Couple moving into a new house",
  },
  {
    src: "/assets/8971fc35-6eae-4ea4-6676-226710be3800.avif",
    alt: "Real estate broker agent",
  },
];

const homeSteps = [
  {
    title: "Submit your info",
    body: "Get pre-qualified with a lender and start your journey to homeownership.",
    icon: FileText,
  },
  {
    title: "Connect with a specialist",
    body: "Work with an experienced real estate specialist who understands zero-down solar deals.",
    icon: Users,
  },
  {
    title: "Find your home",
    body: "Choose your dream home and submit your electric bill for a custom solar design.",
    icon: KeyRound,
  },
  {
    title: "Get approved and close",
    body: "Complete your mortgage approval process and close on your new home.",
    icon: Landmark,
  },
  {
    title: "Enjoy your dream home",
    body: "Move in with lower costs and no money out of pocket. Start building equity today.",
    icon: Home,
  },
];

const faqs: Faq[] = [
  {
    question: "How does solar eliminate the down payment?",
    answer:
      "The down payment can be included in the cost of solar, and when combined with the rate buydown, it can lower the overall monthly payment. That means you can purchase with zero down while potentially paying less each month than you would have otherwise.",
  },
  {
    question: "Do I need perfect credit?",
    answer:
      "No. Many approvals start at 600+ depending on the loan type. FHA loans typically require a minimum of 580, while conventional loans may require 620 or higher.",
  },
  {
    question: "Do real estate agents get compensated?",
    answer:
      "Yes. Agents can enroll in the partner program and receive compensation for successful referrals, with co-branded marketing materials, lead tracking, and dedicated support.",
  },
  {
    question: "Can this be used for new construction?",
    answer:
      "Yes. New construction homes are often ideal because solar can be integrated during the building process, maximizing efficiency and value.",
  },
  {
    question: "Does solar affect my mortgage?",
    answer:
      "Solar savings can help lower debt-to-income ratios because reduced utility expenses can leave more disposable income, strengthening the application.",
  },
  {
    question: "What happens if I sell the home later?",
    answer:
      "The solar system is owned outright and can increase home value. Future buyers benefit from lower electric bills with no loan to assume or transfer paperwork.",
  },
  {
    question: "Is there a separate solar loan?",
    answer:
      "No. There is no separate solar loan, no extra monthly payment, and no additional debt to manage. The solar is included in the home purchase and paid off at closing.",
  },
  {
    question: "How much can I save with solar?",
    answer:
      "Most homeowners save $100-$300 per month on utility bills, with additional savings possible through mortgage rate buydown and available incentives.",
  },
  {
    question: "What if my home does not get enough sun?",
    answer:
      "A solar specialist performs a site analysis before moving forward. If the property is not ideal for solar, you will know upfront and can explore alternatives.",
  },
  {
    question: "How long does the process take?",
    answer:
      "Pre-qualification takes about 60 seconds. Solar design usually takes 1-2 weeks, while the mortgage process follows standard timelines of about 30-45 days.",
  },
];

const testimonials = [
  "We bought our home with zero down thanks to the solar program. Our monthly payment is actually lower than renting.",
  "As a realtor, I doubled my buyer pool with this program. It is an absolute game changer for first-time buyers.",
  "The solar savings made our mortgage approval possible. We are building equity instead of paying rent.",
];

const App = () => {
  const [route, setRoute] = useState<RouteId>(getRoute);
  const [menuOpen, setMenuOpen] = useState(false);
  const [welcomeOpen, setWelcomeOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRoute());
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.localStorage.getItem("zeroDownWelcomed") === "1";
    } catch {
      seen = false;
    }
    if (seen) return;
    const timer = window.setTimeout(() => setWelcomeOpen(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  const closeWelcome = () => {
    setWelcomeOpen(false);
    try {
      window.localStorage.setItem("zeroDownWelcomed", "1");
    } catch {
      // Local storage is optional for the welcome modal.
    }
  };

  const page = useMemo(() => {
    if (route === "funding") return <FundingPage />;
    if (route === "calculator") return <CalculatorPage />;
    if (route === "homes") return <HomesPage />;
    if (route === "agents") return <AgentsPage />;
    if (route === "apply") return <ApplyPage />;
    return <HomePage />;
  }, [route]);

  return (
    <div className="site-shell">
      <Header route={route} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      {page}
      <Footer />
      {welcomeOpen ? <WelcomeModal onClose={closeWelcome} /> : null}
    </div>
  );
};

const Header = ({
  route,
  menuOpen,
  setMenuOpen,
}: {
  route: RouteId;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}) => {
  const links: Array<{ route: RouteId; label: string }> = [
    { route: "home", label: "Home" },
    { route: "funding", label: "Funding" },
    { route: "calculator", label: "Calculator" },
    { route: "homes", label: "Zero Down Homes" },
    { route: "agents", label: "Agents" },
  ];

  return (
    <header className="site-nav">
      <a className="brand-lockup" href="#/">
        <img src={LOGO_SRC} alt="Zero Down Orlando" />
      </a>
      <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Primary navigation">
        {links.map((link) => (
          <a key={link.route} className={route === link.route ? "active" : ""} href={link.route === "home" ? "#/" : `#/${link.route}`}>
            {link.label}
          </a>
        ))}
        <a className="nav-cta" href="#/apply">
          Apply
          <ArrowRight size={15} />
        </a>
      </nav>
      <button className="menu-btn" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </header>
  );
};

const HomePage = () => (
  <main>
    <section className="hero hero-home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow eyebrow-cream">Zero Down Orlando</div>
          <h1>Your Orlando zero-down home and funding plan.</h1>
          <p className="hero-lede">
            Start small, start big, or buy with zero down. We connect buyers and builders with funding, solar savings, and real
            ownership paths built around the ZeroDownOrlando brand.
          </p>
          <ul className="hero-strip">
            <li>Zero-down home purchase path</li>
            <li>Up to $500,000 funding review</li>
            <li>Solar-powered affordability program</li>
          </ul>
          <div className="hero-actions">
            <a className="btn btn-gold" href="#/apply">
              See If I Qualify
            </a>
            <a className="btn btn-ghost" href="#/homes">
              View Zero Down Homes
            </a>
          </div>
        </div>
        <div className="hero-logo-panel" aria-label="Zero Down Orlando brand mark">
          <img src={LOGO_SRC} alt="Zero Down Orlando" />
        </div>
      </div>
    </section>

    <StatsBand />

    <section className="section paper">
      <div className="container">
        <SectionHead eyebrow="Start small or start big" title="Three ways into ownership" lede="No barrier to entry. Come in light, run the numbers, or use the funding and zero-down home plan to move at scale." />
        <div className="split-cards">
          <FeatureCard
            icon={Home}
            title="Buy a zero-down home"
            body="Use the solar-powered homeownership program to reduce upfront costs, lower monthly expenses, and keep more cash available for moving, furniture, and reserves."
            cta="Explore Homes"
            href="#/homes"
          />
          <FeatureCard
            icon={Banknote}
            title="Fund up to $500,000"
            body="Submit a funding package for unsecured capital options, including term loans and business credit card programs that can support real estate moves."
            cta="Apply for Funding"
            href="#/funding"
          />
          <FeatureCard
            icon={Calculator}
            title="Run the E-Estate calculator"
            body="Use the Active-Phase Income Planner to estimate starting capital, monthly contributions, reinvestment strategy, and projected income milestones."
            cta="Open Calculator"
            href="#/calculator"
          />
        </div>
      </div>
    </section>

    <section className="section paper-deep">
      <div className="container">
        <SectionHead
          eyebrow="Learn before you earn"
          title="Business credit plus investment strategy"
          lede="The same education stack from the original funnel is here, now wrapped inside ZeroDownOrlando."
          dark
        />
        <div className="learn-grid">
          <article className="learn-card">
            <div className="eyebrow eyebrow-cream">Fund the Money</div>
            <h3>Business credit, mastered</h3>
            <p>
              A free live masterclass on accessing up to $300,000 in 0% intro-APR business credit and using it like a
              line of credit for real estate.
            </p>
            <ul>
              <li>Learn how business credit approvals work</li>
              <li>Understand what lenders want to see</li>
              <li>Use capital without upfront fees</li>
            </ul>
            <a className="btn btn-gold btn-block" href="https://www.fundandgrow.com/webinar-registration/davidivery" target="_blank" rel="noreferrer">
              Register for the Free Masterclass
            </a>
          </article>
          <article className="learn-card">
            <div className="eyebrow eyebrow-cream">Grow the Money</div>
            <h3>The investment strategy</h3>
            <p>
              A free 5-lesson mini-course on filtering investments, using leverage responsibly, and building cash flow.
            </p>
            <ul>
              <li>Filter out bad investments quickly</li>
              <li>Fund investments for momentum</li>
              <li>Identify what actually pays you</li>
            </ul>
            <a className="btn btn-gold btn-block" href="https://tardus.com/ap_minicourse?refaccid=003tn00000lwlpuyaa" target="_blank" rel="noreferrer">
              Start the Free Mini-Course
            </a>
          </article>
        </div>
      </div>
    </section>

    <section className="section paper">
      <div className="container media-feature">
        <div>
          <div className="eyebrow">Copied Into The Site</div>
          <h2 className="h-page">Zero-down homes, powered by solar savings</h2>
          <p className="lede">
            The REACH zero-down home program is integrated as part of ZeroDownOrlando, with the same videos, images,
            qualification flow, buyer content, and agent partner messaging.
          </p>
          <div className="hero-actions">
            <a className="btn btn-gold" href="#/homes">
              Open the Home Program
            </a>
            <a className="btn btn-outline" href="#/agents">
              Agent Partner Page
            </a>
          </div>
        </div>
        <img className="feature-photo" src={reachAsset("/assets/79d8d774-135b-4a70-10b4-77517a5e3b00.avif")} alt="Couple moving into a new home" />
      </div>
    </section>
  </main>
);

const FundingPage = () => (
  <main>
    <PageHero
      eyebrow="The Capital Engine"
      title="Get funded. Deploy. Own."
      body="A ZeroDownOrlando version of the original funding funnel: unsecured capital options, E-Estate access, an earnings calculator, and a document upload package."
      primary="Apply for Funding"
      primaryHref="#/apply"
      secondary="Run the Calculator"
      secondaryHref="#/calculator"
    />
    <section className="section paper">
      <div className="container">
        <SectionHead eyebrow="How we fund your move" title="Two unsecured programs" lede="Pick one or stack both, depending on your credit profile, tax documents, and target amount." />
        <ProgramGrid />
      </div>
    </section>
    <StepsSection />
    <CalculatorSection />
    <FundingFormSection />
  </main>
);

const CalculatorPage = () => (
  <main>
    <PageHero
      eyebrow="E-Estate Calculator"
      title="Estimate your active income potential."
      body="This is the E-Estate Active-Phase Income Planner, embedded clearly inside ZeroDownOrlando and available to open full-screen whenever you want."
      primary="Open Full Calculator"
      primaryHref={CALCULATOR_LINK}
      secondary="Apply for Funding"
      secondaryHref="#/apply"
    />
    <CalculatorSection standalone />
  </main>
);

const HomesPage = () => (
  <main>
    <section className="hero hero-homes">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow eyebrow-cream">Zero-Down Homeownership</div>
          <h1>Buy your next home with zero down payment.</h1>
          <p className="hero-lede">
            Unlock federal solar incentives to reduce mortgage costs, eliminate the down payment barrier, and get into a
            new home faster through the ZeroDownOrlando solar savings path.
          </p>
          <div className="hero-actions">
            <a className="btn btn-gold" href="#qualify">
              Check Eligibility
            </a>
            <a className="btn btn-ghost" href="#videos">
              Watch Videos
            </a>
          </div>
        </div>
        <div className="video-teaser">
          <Play size={36} />
          <span>Full breakdown from PRMI</span>
        </div>
      </div>
    </section>

    <section className="section paper" id="videos">
      <div className="container">
        <SectionHead eyebrow="Watch these videos" title="Learn how zero down works" lede="The original REACH page videos are embedded here inside the ZeroDownOrlando experience." />
        <div className="video-grid">
          <VideoFrame title="Full breakdown from PRMI" src="https://player.vimeo.com/video/1153047537?h=8f32690de2&title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479" />
          <VideoFrame title="Happy homeowners living the dream" src="https://player.vimeo.com/video/1188536175?h=6d6a83ac43&title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479" />
        </div>
      </div>
    </section>

    <section className="section paper-deep">
      <div className="container">
        <SectionHead eyebrow="5 simple steps" title="Zero-down home ownership" lede="A streamlined process to help buyers move into a new home with no upfront cash required." dark />
        <div className="timeline-grid">
          {homeSteps.map((step) => (
            <article className="timeline-card" key={step.title}>
              <step.icon size={24} />
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="section paper">
      <div className="container image-collage">
        {reachImages.map((image) => (
          <img key={image.src} src={reachAsset(image.src)} alt={image.alt} />
        ))}
      </div>
    </section>

    <section className="section paper">
      <div className="container">
        <SectionHead eyebrow="For Buyers" title="Why zero-down solar homeownership makes sense" lede="Keep your cash for what matters while building equity from day one." />
        <BenefitGrid benefits={buyerBenefits} />
      </div>
    </section>

    <section className="section paper-deep">
      <div className="container media-feature reverse">
        <img className="feature-photo" src={reachAsset("/assets/8cabdb4a-d435-4524-e877-6eb14efd7e00.webp")} alt="Digital property search interface" />
        <div>
          <div className="eyebrow eyebrow-cream">Solar Advantage</div>
          <h2 className="h-page">Why solar makes zero-down possible</h2>
          <p className="lede dark-lede">
            Modern solar programs combine zero-down installation, a 30% federal tax credit, utility savings, increased
            appraisal value, lower monthly expenses, and location-specific rebates.
          </p>
          <div className="formula">
            Solar incentives + reduced monthly costs + increased home equity = buyers can enter a home with little or no
            upfront cash.
          </div>
        </div>
      </div>
    </section>

    <QualifySection />
    <FaqSection />
  </main>
);

const AgentsPage = () => (
  <main>
    <PageHero
      eyebrow="For Agents and Partners"
      title="Sell more homes by eliminating the down payment obstacle."
      body="The REACH partner message is now packaged for ZeroDownOrlando: more qualified buyers, faster sales, cleaner owned-solar closings, and a local Orlando-facing brand."
      primary="Partner With Us"
      primaryHref="#/apply"
      secondary="View Home Program"
      secondaryHref="#/homes"
    />
    <section className="section paper">
      <div className="container">
        <div className="agent-grid">
          <FeatureCard icon={Users} title="Buyers qualify who previously could not" body="Expand your buyer pool instantly by removing the down payment barrier." cta="Open Buyer Flow" href="#/homes" />
          <FeatureCard icon={BadgeDollarSign} title="Homes sell faster" body="Reduce days on market with a compelling zero-down offer." cta="Check Eligibility" href="#/apply" />
          <FeatureCard icon={Home} title="Easier resale later" body="Owned solar increases home value with no loans to transfer or complicated paperwork." cta="Learn Solar Advantage" href="#/homes" />
          <FeatureCard icon={BriefcaseBusiness} title="Marketing advantage" body="Co-branded funnels, marketing support, and a differentiated local offer for your market." cta="Contact Dante" href="#contact" />
        </div>
      </div>
    </section>
    <section className="section paper-deep">
      <div className="container">
        <SectionHead eyebrow="Partner With Us" title="Referral partners and licensed agents" lede="Join the Reach Homeownership Education and Referral Program with compliant training, approved marketing assets, and tracking." dark />
        <div className="split-cards">
          <article className="dark-card">
            <HandCoins size={28} />
            <h3>Referral Partner</h3>
            <p>Ideal for loan officers, solar reps, educators, influencers, and community partners who want to refer buyers and earn through qualified connections.</p>
          </article>
          <article className="dark-card">
            <Landmark size={28} />
            <h3>Licensed Real Estate Agent</h3>
            <p>For licensed agents who want a powerful differentiator: help buyers overcome the down payment barrier and close more transactions.</p>
          </article>
        </div>
      </div>
    </section>
    <QualifySection compact />
  </main>
);

const ApplyPage = () => (
  <main>
    <PageHero
      eyebrow="Pre-Qualification"
      title="Choose your ZeroDownOrlando path."
      body="Apply for unsecured funding, check zero-down home eligibility, or do both. The page keeps the original upload flow and the REACH qualification form together."
      primary="Funding Package"
      primaryHref="#funding-package"
      secondary="Home Eligibility"
      secondaryHref="#qualify"
    />
    <FundingFormSection />
    <QualifySection />
  </main>
);

const StatsBand = () => (
  <section className="stats-band paper" aria-label="ZeroDownOrlando highlights">
    <div className="container stats-grid">
      {stats.map((item) => (
        <div className="stat-cell" key={item.label}>
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  </section>
);

const SectionHead = ({ eyebrow, title, lede, dark = false }: { eyebrow: string; title: string; lede?: string; dark?: boolean }) => (
  <div className="section-head">
    <div className={dark ? "eyebrow eyebrow-cream" : "eyebrow"}>{eyebrow}</div>
    <h2 className="h-page">{title}</h2>
    {lede ? <p className={dark ? "lede dark-lede" : "lede"}>{lede}</p> : null}
  </div>
);

const PageHero = ({
  eyebrow,
  title,
  body,
  primary,
  primaryHref,
  secondary,
  secondaryHref,
}: {
  eyebrow: string;
  title: string;
  body: string;
  primary: string;
  primaryHref: string;
  secondary: string;
  secondaryHref: string;
}) => (
  <section className="page-hero paper-deep">
    <div className="container">
      <img className="page-hero-logo" src={LOGO_SRC} alt="Zero Down Orlando" />
      <div className="eyebrow eyebrow-cream">{eyebrow}</div>
      <h1>{title}</h1>
      <p>{body}</p>
      <div className="hero-actions">
        <a className="btn btn-gold" href={primaryHref} target={primaryHref.startsWith("http") ? "_blank" : undefined} rel={primaryHref.startsWith("http") ? "noreferrer" : undefined}>
          {primary}
        </a>
        <a className="btn btn-ghost" href={secondaryHref} target={secondaryHref.startsWith("http") ? "_blank" : undefined} rel={secondaryHref.startsWith("http") ? "noreferrer" : undefined}>
          {secondary}
        </a>
      </div>
    </div>
  </section>
);

const FeatureCard = ({
  icon: Icon,
  title,
  body,
  cta,
  href,
}: {
  icon: LucideIcon;
  title: string;
  body: string;
  cta: string;
  href: string;
}) => (
  <article className="feature-card">
    <Icon size={28} />
    <h3>{title}</h3>
    <p>{body}</p>
    <a href={href}>
      {cta}
      <ArrowRight size={16} />
    </a>
  </article>
);

const ProgramGrid = () => (
  <div className="programs">
    {fundingPrograms.map((program) => (
      <article className="program-card" key={program.title}>
        <span>{program.tag}</span>
        <h3>{program.title}</h3>
        <p className="program-rate">{program.rate}</p>
        <ul>
          {program.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
        <div className="requirement">
          <strong>Requirements</strong>
          <p>{program.requirement}</p>
        </div>
      </article>
    ))}
  </div>
);

const StepsSection = () => (
  <section className="section paper">
    <div className="container">
      <SectionHead eyebrow="The System" title="Get funded. Deploy. Own." lede="Three moves to make ownership and income more reachable." />
      <div className="steps">
        {processSteps.map((step) => (
          <article className="step-card" key={step.step}>
            <span>{step.step}</span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const CalculatorSection = ({ standalone = false }: { standalone?: boolean }) => (
  <section className={standalone ? "section paper-deep calculator-section standalone" : "section paper-deep calculator-section"} id="calculator">
    <div className="container">
      <SectionHead
        eyebrow="Run The Numbers"
        title="E-Estate Active-Phase Income Planner"
        lede="Estimate starting capital, monthly contributions, target active income, reinvestment strategy, next-month income, and milestone timing. These are educational estimates, not guarantees."
        dark
      />
      <div className="calculator-intro-grid">
        <article>
          <Calculator size={26} />
          <h3>Inputs you can test</h3>
          <p>Starting amount, monthly contribution, target monthly income, assumption profile, and reinvestment strategy.</p>
        </article>
        <article>
          <BadgeDollarSign size={26} />
          <h3>What it projects</h3>
          <p>Milestones by month, active income, next-month preview income, active lots, and a suggested buy plan.</p>
        </article>
        <article>
          <ShieldCheck size={26} />
          <h3>Important context</h3>
          <p>Goal checks are based on active income only, using planner assumptions and heuristics for educational planning.</p>
        </article>
      </div>
      <div className="iframe-shell calculator-shell">
        <div className="calculator-topbar">
          <span>E-Estate Active-Phase Income Planner</span>
          <a href={CALCULATOR_LINK} target="_blank" rel="noreferrer">
            Open full site
            <ArrowRight size={15} />
          </a>
        </div>
        <iframe src={CALCULATOR_LINK} title="E-Estate Income Planner" loading="lazy" />
      </div>
      <a className="calculator-mobile-card" href={CALCULATOR_LINK} target="_blank" rel="noreferrer">
        <span className="calculator-mobile-icon">
          <Calculator size={26} />
        </span>
        <span>
          <strong>Open the E-Estate Income Planner</strong>
          <small>Full-screen calculator optimized for your phone</small>
        </span>
        <ArrowRight size={20} />
      </a>
      <div className="hero-actions centered">
        <a className="btn btn-gold" href={E_ESTATE_LINK} target="_blank" rel="noreferrer">
          Join E-Estate
        </a>
        <a className="btn btn-ghost" href={CALCULATOR_LINK} target="_blank" rel="noreferrer">
          Open Calculator Full Screen
        </a>
      </div>
    </div>
  </section>
);

const FundingFormSection = () => (
  <section className="apply-section paper" id="funding-package">
    <div className="container">
      <SectionHead eyebrow="Pre-Qualification" title="Qualify for up to $500,000 today" lede="Complete one package and your documents route for review." />
      <div className="apply-grid">
        <aside className="apply-aside paper-deep">
          <div className="eyebrow eyebrow-cream">Your Funding Package</div>
          <h3>Everything in one submission.</h3>
          <p>Upload the same documents required by the original funding funnel, now under the ZeroDownOrlando brand.</p>
          <ul>
            <li>For the up-to-$500K finance express path</li>
            <li>Reviewed personally, not by a call center</li>
            <li>No upfront fees, ever</li>
            <li>Response within 1 business day</li>
          </ul>
        </aside>
        <FundingForm />
      </div>
    </div>
  </section>
);

const FundingForm = () => {
  const [fileNames, setFileNames] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const onFileChange = (name: string, files: FileList | null) => {
    setFileNames((current) => ({ ...current, [name]: files?.[0]?.name ?? "No file selected" }));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const overLimit: string[] = [];
    Array.from(form.querySelectorAll<HTMLInputElement>("input[type=file]")).forEach((input) => {
      const file = input.files?.[0];
      if (file && file.size > MAX_FILE_BYTES) overLimit.push(file.name);
    });
    if (overLimit.length) {
      window.alert(`These files are over 9MB. Please attach smaller PDFs or photos:\n${overLimit.join("\n")}`);
      return;
    }

    setSending(true);
    try {
      const data = new FormData(form);
      const response = await fetch(ESCAPE_ENDPOINT, {
        method: "POST",
        headers: { apikey: ESCAPE_KEY, Authorization: `Bearer ${ESCAPE_KEY}` },
        body: data,
      });
      const result = (await response.json().catch(() => ({ ok: false }))) as { ok?: boolean };
      if (result.ok) {
        setSent(true);
      } else {
        window.alert("Something went wrong sending your package. Please try again, or email Dante directly.");
      }
    } catch {
      window.alert("Network error. Please try again, or email Dante directly.");
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="form-success">
        <div className="success-mark">
          <Check size={30} />
        </div>
        <h3>Package received.</h3>
        <p>Your ZeroDownOrlando funding package is on its way. Expect a personal response within one business day.</p>
      </div>
    );
  }

  return (
    <form className="funding-form" onSubmit={submit}>
      <input type="text" name="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden-input" />
      <input type="hidden" name="path" value="ZeroDownOrlando Funding Package" />
      <div className="form-row">
        <FormField label="First Name" name="first" required />
        <FormField label="Last Name" name="last" required />
      </div>
      <div className="form-row">
        <FormField label="Phone" name="phone" type="tel" required placeholder="(   )   -    " />
        <FormField label="Email" name="email" type="email" required />
      </div>
      <label className="field full-field">
        <span>How much funding are you seeking? <b>*</b></span>
        <select name="amount" required defaultValue="">
          <option value="" disabled>
            Select an amount
          </option>
          <option>$0 - $50,000</option>
          <option>$50,000 - $100,000</option>
          <option>$100,000 - $250,000</option>
          <option>$250,000 - $500,000</option>
        </select>
      </label>
      <FormField label="Who referred you?" name="referrer" required />
      <FileField label="Last Year's Personal Tax Return" name="tax1" fileName={fileNames.tax1} onChange={onFileChange} />
      <FileField label="The Year Before Last's Personal Tax Return" name="tax2" fileName={fileNames.tax2} onChange={onFileChange} />
      <FileField label="Your MyFICO / Credit Report" name="credit" fileName={fileNames.credit} onChange={onFileChange} />
      <p className="helper">
        Do not have your report yet?{" "}
        <a href="https://member.myscoreiq.com/industry-score-preferred.aspx?offercode=432141IF" target="_blank" rel="noreferrer">
          Pull your 3-bureau credit report here
        </a>
      </p>
      <button className="btn btn-gold btn-block" type="submit" disabled={sending}>
        {sending ? "Sending your package..." : "Send My Funding Package"}
      </button>
      <p className="form-disclaimer">
        By submitting, you agree to be contacted by ZeroDownOrlando about your funding request. Your documents are
        transmitted securely and used only to evaluate your pre-qualification.
      </p>
    </form>
  );
};

const FormField = ({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) => (
  <label className="field">
    <span>
      {label} {required ? <b>*</b> : null}
    </span>
    <input type={type} name={name} required={required} placeholder={placeholder} />
  </label>
);

const FileField = ({
  label,
  name,
  fileName,
  onChange,
}: {
  label: string;
  name: string;
  fileName?: string;
  onChange: (name: string, files: FileList | null) => void;
}) => (
  <label className="field file-field">
    <span>
      {label} <b>*</b>
    </span>
    <span className="file-control">
      <input type="file" name={name} accept=".pdf,.jpg,.jpeg,.png,.heic" required onChange={(event) => onChange(name, event.currentTarget.files)} />
      <span>
        Attach PDF or image
        <small>{fileName ?? "No file selected"}</small>
      </span>
      <strong>{fileName ? "Change" : "Choose"}</strong>
    </span>
  </label>
);

const VideoFrame = ({ title, src }: { title: string; src: string }) => (
  <div className="video-frame">
    <iframe src={src} title={title} allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" allowFullScreen />
    <h3>{title}</h3>
  </div>
);

const BenefitGrid = ({ benefits }: { benefits: Benefit[] }) => (
  <div className="benefit-grid">
    {benefits.map((benefit) => (
      <article className="benefit-card" key={benefit.title}>
        <benefit.icon size={24} />
        <h3>{benefit.title}</h3>
        <p>{benefit.body}</p>
      </article>
    ))}
  </div>
);

const QualifySection = ({ compact = false }: { compact?: boolean }) => (
  <section className={compact ? "section paper qualify compact" : "section paper qualify"} id="qualify">
    <div className="container qualify-grid">
      <div>
        <div className="eyebrow">See If You Qualify</div>
        <h2 className="h-page">Zero-down home purchase eligibility</h2>
        <p className="lede">
          Answer a few quick questions to find out if you are eligible. No credit impact, 100% free, and no obligation.
        </p>
        <ul className="check-list">
          <li>Checking eligibility will not affect your score</li>
          <li>Quick and easy qualification process</li>
          <li>Free consultation with zero pressure</li>
        </ul>
      </div>
      <div className="iframe-shell qualify-shell">
        <iframe src={REACH_QUALIFY_LINK} title="ZeroDownOrlando home purchase qualification" loading="lazy" />
      </div>
    </div>
  </section>
);

const FaqSection = () => {
  const [open, setOpen] = useState(0);

  return (
    <section className="section paper" id="faq">
      <div className="container narrow">
        <SectionHead eyebrow="Got Questions?" title="We have answers" lede="Everything you need to know about zero-down solar home purchases." />
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <article className="faq-item" key={faq.question}>
              <button type="button" onClick={() => setOpen(open === index ? -1 : index)} aria-expanded={open === index}>
                <span>{faq.question}</span>
                <ChevronDown className={open === index ? "rotated" : ""} size={22} />
              </button>
              {open === index ? <p>{faq.answer}</p> : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="footer paper-deep" id="contact">
    <div className="container footer-grid">
      <div>
        <img className="footer-logo" src={LOGO_SRC} alt="Zero Down Orlando" />
        <p>Zero-down homes, solar savings, and funding pathways for Orlando buyers and partners.</p>
      </div>
      <div className="contact-card">
        <img src={reachAsset("/img/avatar.jpg")} alt="Dante Ivery" />
        <div>
          <strong>Dante Ivery</strong>
          <span>REACH Field Rep</span>
          <a href="tel:19414167233">
            <Phone size={15} />
            (941) 416-7233
          </a>
          <a href="mailto:danteivery88@gmail.com">
            <Mail size={15} />
            danteivery88@gmail.com
          </a>
        </div>
      </div>
    </div>
    <div className="container">
      <div className="disclaimer">
        This is not an offer, solicitation, or inducement to buy or sell any financial product, investment, or service.
        Funding is subject to underwriting, credit approval, and program terms. Solar, mortgage, utility, tax, and income
        results vary. Consult licensed financial, tax, legal, mortgage, and real estate professionals before making decisions.
      </div>
      <p className="copyright">© 2026 ZeroDownOrlando. All rights reserved.</p>
    </div>
  </footer>
);

const WelcomeModal = ({ onClose }: { onClose: () => void }) => (
  <div className="welcome-overlay" role="dialog" aria-modal="true" aria-labelledby="welcome-title">
    <div className="welcome-card paper-deep">
      <button className="welcome-x" type="button" onClick={onClose} aria-label="Close welcome modal">
        <X size={22} />
      </button>
      <img src={LOGO_SRC} alt="Zero Down Orlando" />
      <div className="eyebrow eyebrow-cream">ZeroDownOrlando</div>
      <h2 id="welcome-title">Welcome to the rest of your ownership plan.</h2>
      <p>Your zero-down home, funding, and solar savings path starts here.</p>
      <button className="btn btn-gold" type="button" onClick={onClose}>
        Let's Begin
      </button>
    </div>
  </div>
);

export default App;
