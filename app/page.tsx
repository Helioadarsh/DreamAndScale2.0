import {
  ArrowRight,
  BadgeCheck,
  BookOpenCheck,
  CalendarDays,
  Check,
  CircleDollarSign,
  Clock3,
  FileCheck2,
  Landmark,
  MessageCircle,
  Network,
  ShieldCheck,
  Sparkles,
  UsersRound
} from "lucide-react";

const ctaText = "Join This Batch for ₹199";

const questionCards = [
  "Proprietorship ya Pvt Ltd - samajh nahi aata?",
  "Business start karne ke liye kitna paisa chahiye?",
  "CA actually kya karta hai?",
  "Company register karne ke baad responsibility kya hoti hai?",
  "Job ke saath business start kar sakte hain ya nahi?",
  "Bade business kaise bante hain - aur woh soch kaise aati hai?"
];

const outcomes = [
  "Whether you should start now or wait",
  "Which structure fits your stage",
  "What a CA handles, and what still stays with you",
  "How money moves in a real business",
  "Your practical next step after the session"
];

const learnCards = [
  {
    title: "When to Start",
    text: "A practical way to know when to begin, and when waiting is the smarter business decision."
  },
  {
    title: "Proprietorship vs Pvt Ltd",
    text: "A simple decision framework without legal fear or confusing terminology."
  },
  {
    title: "Truth About Capital",
    text: "How much money you really need, what is useful, and what is only noise."
  },
  {
    title: "CA vs Your Role",
    text: "What professionals can handle for you, and what you must still understand as a founder."
  },
  {
    title: "Business Money Flow",
    text: "Revenue, expenses, tax, and profit explained through a practical founder lens."
  },
  {
    title: "Founder Thinking",
    text: "How owners make decisions and move forward even when everything is not perfectly clear."
  }
];

const agenda = [
  {
    hour: "Hour 1",
    title: "Why you are stuck",
    text: "The real reason skilled people keep circling ideas instead of starting."
  },
  {
    hour: "Hour 2",
    title: "How business structure works",
    text: "Company structure, capital, CA, compliance, and responsibilities made simple."
  },
  {
    hour: "Hour 3",
    title: "How founders think",
    text: "Decision-making, roadmap clarity, and practical next steps."
  }
];

const forYou = [
  "Developers or freelancers who want to build something bigger",
  "Students who want real-world understanding beyond degrees",
  "People thinking about starting something but feeling confused",
  "First-generation founders without a business background"
];

const notForYou = [
  "Anyone looking for get-rich-quick shortcuts",
  "People who only want motivation, not clarity",
  "Anyone not serious about building something real"
];

const trustStats = [
  ["10+ years", "Developer experience"],
  ["Freelance", "Real client-work exposure"],
  ["Research", "Built from practical confusion"],
  ["Hinglish", "Simple explanations"],
  ["Non-MBA", "Made for first-generation builders"],
  ["Clarity", "Focused on decisions, not complexity"]
];

const faqs = [
  [
    "Is this a legal or CA course?",
    "No. It is a practical clarity session for business decisions. For legal, tax, and filing work, consult a qualified professional."
  ],
  [
    "Is this suitable for beginners?",
    "Yes. If you are serious about understanding business and company basics, this session is designed for you."
  ],
  [
    "Will I learn how to register a company?",
    "You will learn when, why, and how to decide the right structure. It is not a form-filling workshop."
  ],
  [
    "Is this live or recorded?",
    "This is a live online session. Recording access may be provided to registered participants if available."
  ],
  [
    "Is the session fee refundable?",
    "Since this is a low-ticket live session, the fee is non-refundable once registration is confirmed."
  ]
];

function CtaButton({ secondary = false }: { secondary?: boolean }) {
  return (
    <a className={secondary ? "button button-secondary" : "button"} href="#pricing">
      {ctaText}
      <ArrowRight size={18} />
    </a>
  );
}

export default function Home() {
  return (
    <main>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top">
          <span>DreamAndScale</span>
          <small>by Entremento</small>
        </a>
        <div className="nav-links">
          <a href="#story">Story</a>
          <a href="#learn">What You&apos;ll Learn</a>
          <a href="#fit">Who It&apos;s For</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </div>
        <CtaButton secondary />
      </nav>

      <section id="top" className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-content">
          <div className="kicker">
            <Sparkles size={16} />
            Live online founder clarity session
          </div>
          <h1>You have skills. Now get clarity on how to start and build a real business.</h1>
          <p>
            A focused 3-hour session for aspiring founders, professionals, students, and
            developers who want to understand company structure, capital, compliance,
            finance, and founder thinking without jargon.
          </p>
          <div className="hero-actions">
            <CtaButton />
            <a className="button ghost" href="#agenda">
              View Session Agenda
            </a>
          </div>
          <div className="quick-facts">
            <span>
              <Clock3 size={16} /> 3-hour live session
            </span>
            <span>
              <MessageCircle size={16} /> Hinglish
            </span>
            <span>
              <BookOpenCheck size={16} /> Practical examples
            </span>
          </div>
        </div>
        <aside className="hero-panel" aria-label="Founder clarity session summary">
          <p>DreamAndScale</p>
          <h2>Founder Clarity Session</h2>
          <div className="mini-grid">
            <span>
              <Network size={18} />
              Structure
            </span>
            <span>
              <CircleDollarSign size={18} />
              Capital
            </span>
            <span>
              <FileCheck2 size={18} />
              Compliance
            </span>
            <span>
              <Landmark size={18} />
              Founder Mindset
            </span>
          </div>
          <div className="price-line">
            <small>Registration price</small>
            <strong>
              <s>₹999</s> ₹199 only
            </strong>
          </div>
          <CtaButton />
        </aside>
      </section>

      <section className="band intro-band">
        <div className="section-head">
          <p>No theory. No jargon. Only practical clarity.</p>
          <h2>Confusion delays everything. Clarity starts everything.</h2>
        </div>
        <div className="question-grid">
          {questionCards.map((question) => (
            <article key={question} className="question-card">
              <Check size={18} />
              <h3>{question}</h3>
            </article>
          ))}
        </div>
        <p className="center-note">
          If these questions keep running in your mind, this session is built for you.
        </p>
      </section>

      <section className="split-section" id="story">
        <div>
          <p className="eyebrow">The real blocker</p>
          <h2>You don&apos;t have a skill problem. You have a clarity problem.</h2>
        </div>
        <div className="copy-stack">
          <p>
            Skilled people learn coding, marketing, AI, freelancing, and execution. But
            when it is time to start something of their own, the same questions come back:
            where to begin, what structure to choose, how money works, and what the first
            responsible decision should be.
          </p>
          <p>
            This session is built from that exact shift from execution to ownership. It
            turns scattered information into a practical roadmap so you can stop delaying
            and start thinking like a founder.
          </p>
        </div>
      </section>

      <section className="dark-band">
        <div className="section-head light">
          <p>After 3 hours, you will not feel confused about</p>
          <h2>Five decisions that usually keep first-time founders stuck.</h2>
        </div>
        <div className="outcome-list">
          {outcomes.map((outcome, index) => (
            <article key={outcome}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{outcome}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="section-head">
          <p>Founder reality</p>
          <h2>No one tells you this clearly enough.</h2>
        </div>
        <div className="reality-grid">
          {[
            "Clarity nahi hogi, toh action nahi hoga.",
            "Structure samjhe bina business start karna risky hai.",
            "Freelancer kamaata hai, company value banati hai.",
            "Overthinking se business start nahi hota."
          ].map((item, index) => (
            <article key={item}>
              <span>0{index + 1}</span>
              <p>{item}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="learn" className="split-section learn-section">
        <div>
          <p className="eyebrow">What you will learn</p>
          <h2>What you&apos;ll walk away with</h2>
          <p>
            The session keeps company, money, compliance, and founder decisions simple
            enough to act on.
          </p>
          <CtaButton secondary />
        </div>
        <div className="learn-grid">
          {learnCards.map((card) => (
            <article key={card.title} className="learn-card">
              <BadgeCheck size={20} />
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="fit" className="fit-section">
        <div>
          <h2>This session is for you if:</h2>
          <ul>
            {forYou.map((item) => (
              <li key={item}>
                <Check size={18} />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>This is not for you if:</h2>
          <ul>
            {notForYou.map((item) => (
              <li key={item}>
                <ShieldCheck size={18} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="agenda" className="band agenda-section">
        <div className="section-head">
          <p>Session agenda</p>
          <h2>What actually happens in 3 hours</h2>
        </div>
        <div className="agenda-grid">
          {agenda.map((item, index) => (
            <article key={item.hour}>
              <span>Part {index + 1} of 3</span>
              <h3>{item.hour}</h3>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <div className="session-meta">
          <span>
            <CalendarDays size={18} /> Date: To be announced
          </span>
          <span>
            <Clock3 size={18} /> Time: To be announced
          </span>
          <span>
            <UsersRound size={18} /> Mode: Live Online
          </span>
        </div>
      </section>

      <section id="pricing" className="pricing-section">
        <div className="pricing-copy">
          <p className="eyebrow">Dream And Scale by Entremento</p>
          <h2>Clarity that can save you months.</h2>
          <p>
            ₹199 is a small cost. The cost of staying unclear can be months or years of
            delay, overthinking, and avoidable wrong turns.
          </p>
          <div className="pill-row">
            <span>3-hour live session</span>
            <span>Hinglish examples</span>
            <span>Founder roadmap</span>
          </div>
        </div>
        <div className="price-card">
          <small>This batch price</small>
          <strong>
            <s>₹999</s> ₹199 only
          </strong>
          <p>This ₹199 price is only for this batch. The next batch is planned at ₹999.</p>
          <CtaButton />
          <p className="subtle">UPI recommended for fastest payment experience.</p>
        </div>
      </section>

      <section className="payment-section">
        <div className="section-head">
          <p>Payment confirmation</p>
          <h2>Confirm your seat on WhatsApp after payment.</h2>
        </div>
        <div className="steps">
          {["Make Payment", "Send Screenshot on WhatsApp", "Receive Confirmation"].map(
            (step, index) => (
              <article key={step}>
                <span>Step {index + 1}</span>
                <h3>{step}</h3>
              </article>
            )
          )}
        </div>
        <a
          className="whatsapp"
          href="https://wa.me/919718188166?text=Hi%2C+I+completed+payment+for+DreamAndScale+Founder+Clarity+Session.%0A%0AName%3A%0AEmail%3A%0AScreenshot+attached."
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={18} /> Confirm Payment on WhatsApp
        </a>
      </section>

      <section className="trust-section">
        <div className="section-head">
          <p>Trust</p>
          <h2>Built from real experience</h2>
        </div>
        <div className="trust-grid">
          {trustStats.map(([stat, text]) => (
            <article key={stat}>
              <strong>{stat}</strong>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="faq" className="faq-section">
        <div className="section-head">
          <p>FAQ</p>
          <h2>Common questions</h2>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="closing-section">
        <p>Dream And Scale by Entremento</p>
        <h2>Confusion se bahar niklo. Aaj clarity lo - warna phir delay hoga.</h2>
        <p>Move from &quot;I can build&quot; to &quot;I know how to start.&quot;</p>
        <CtaButton />
      </section>
    </main>
  );
}
