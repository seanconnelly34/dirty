const phone = "15146548705";
const whatsapp = `https://wa.me/${phone}`;

const services = [
  {
    number: "01",
    title: "Fence & gate repairs",
    text: "Broken welds, sagging gates, hinges, latches and small metal repairs around the property.",
  },
  {
    number: "02",
    title: "Custom metalwork",
    text: "Brackets, tabs, mounts, supports and one-off metal pieces made to fit the job.",
  },
  {
    number: "03",
    title: "Small fabrication",
    text: "Practical projects for homes, garages, yards and small businesses.",
  },
  {
    number: "04",
    title: "Truck accessories",
    text: "Custom headache racks and non-structural metal accessories. Scope is confirmed before work begins.",
  },
  {
    number: "05",
    title: "Garden & outdoor metalwork",
    text: "Planter frames, garden features, repairs and useful outdoor metal pieces.",
  },
  {
    number: "06",
    title: "General welding repairs",
    text: "Have a metal item that needs attention? Send a few photos and a short description.",
  },
];

const projects = [
  { title: "Gate & hinge repairs", tag: "Residential metalwork", kind: "gate" },
  { title: "Custom brackets", tag: "Made-to-fit components", kind: "bracket" },
  { title: "Outdoor metalwork", tag: "Garden & property", kind: "garden" },
];

function Mark() {
  return (
    <div className="brand-mark" aria-hidden="true">
      <span>DD</span>
      <i />
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Dirty Dog Welding home">
          <Mark />
          <span className="brand-copy">
            <strong>DIRTY DOG</strong>
            <small>WELDING · MONTREAL</small>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#services">Services</a>
          <a href="#work">What I do</a>
          <a href="#about">About</a>
          <a className="nav-cta" href="#contact">Get a quote <span>↗</span></a>
        </nav>
        <a className="mobile-cta" href="#contact">Get a quote ↗</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" />
        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-dot" /> MONTREAL & SURROUNDING AREAS</div>
          <h1>GOOD METAL.<br /><em>GOOD WORK.</em><br />NO NONSENSE.</h1>
          <p className="hero-lede">
            Welding repairs and small custom metalwork for homes, garages and local businesses.
          </p>
          <div className="hero-actions">
            <a className="button button-orange" href={`${whatsapp}?text=${encodeURIComponent("Hi Dirty Dog Welding, I'd like to ask about a welding job.")}`} target="_blank" rel="noreferrer">
              Talk about your job <span>↗</span>
            </a>
            <a className="text-link" href="#services">See services <span>↓</span></a>
          </div>
          <div className="hero-foot">
            <span>REPAIRS</span><b>·</b><span>FABRICATION</span><b>·</b><span>METALWORK</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Decorative abstract welding sparks illustration">
          <div className="art-ring ring-one" />
          <div className="art-ring ring-two" />
          <div className="art-plate plate-one" />
          <div className="art-plate plate-two" />
          <div className="art-spark spark-one" />
          <div className="art-spark spark-two" />
          <div className="art-spark spark-three" />
          <div className="art-stamp">DDW<span>514</span></div>
          <div className="art-caption">BUILT TO<br />BE USEFUL.</div>
        </div>
        <div className="hero-bottomline"><span>INDEPENDENT WELDING SERVICE</span><span>EST. MONTREAL, QC</span></div>
      </section>

      <section className="intro-strip">
        <p>SMALL JOB OR CUSTOM PIECE — <strong>LET’S GET IT SORTED.</strong></p>
        <a href="#contact">Tell me what you need <span>↗</span></a>
      </section>

      <section className="section services-section" id="services">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-dot" /> WHAT I CAN HELP WITH</div>
            <h2>WELDING THAT<br /><em>GETS IT DONE.</em></h2>
          </div>
          <p className="section-note">Focused on practical repairs and small fabrication jobs. Send photos first and I’ll let you know if it’s a good fit.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span>
              <div className="service-arrow">↗</div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
        <p className="scope-note">I do not take on structural steel, load-bearing work, safety-critical railings or vehicle restraint systems.</p>
      </section>

      <section className="work-section" id="work">
        <div className="section work-inner">
          <div className="eyebrow"><span className="eyebrow-dot" /> THE KIND OF WORK</div>
          <div className="work-heading">
            <h2>MADE TO FIT.<br /><em>MADE TO LAST.</em></h2>
            <p>Every job is different. Here are examples of the types of projects I’m interested in taking on.</p>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className={`project-card project-${project.kind}`} key={project.kind}>
                <div className="project-visual">
                  {project.kind === "gate" && <div className="visual-gate"><i /><i /><i /><i /><i /><i /><b /></div>}
                  {project.kind === "bracket" && <div className="visual-bracket"><i /><b /><span /><span /></div>}
                  {project.kind === "garden" && <div className="visual-garden"><i /><i /><b /><span /></div>}
                  <span className="concept-label">ILLUSTRATIVE CONCEPT</span>
                </div>
                <div className="project-meta"><div><h3>{project.title}</h3><p>{project.tag}</p></div><span>0{index + 1}</span></div>
              </article>
            ))}
          </div>
          <p className="concept-disclaimer">These are illustrative concepts, not photographs of completed customer projects.</p>
        </div>
      </section>

      <section className="about-section section" id="about">
        <div className="about-left">
          <div className="eyebrow"><span className="eyebrow-dot" /> THE APPROACH</div>
          <h2>STRAIGHT<br />TALK. SOLID<br /><em>WORK.</em></h2>
        </div>
        <div className="about-right">
          <p className="about-lede">You explain the problem. I’ll take a look, ask the right questions and give you a clear answer about what can be done.</p>
          <div className="about-points">
            <div><span>01</span><p><strong>Send a few photos</strong><br />Show me the item, the damage and where the work is located.</p></div>
            <div><span>02</span><p><strong>Get a straightforward reply</strong><br />I’ll confirm whether it’s a job I can take on and discuss next steps.</p></div>
            <div><span>03</span><p><strong>Agree on the job</strong><br />Price and scope are confirmed before work starts.</p></div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-inner">
          <div>
            <div className="eyebrow"><span className="eyebrow-dot" /> LET’S TALK METAL</div>
            <h2>GOT A JOB?<br /><em>LET’S HEAR IT.</em></h2>
            <p className="contact-lede">Send a message with a couple of photos, what needs fixing or making, and where you’re located.</p>
          </div>
          <div className="contact-panel">
            <div className="contact-panel-top"><span>DIRECT CONTACT</span><span className="online-dot" /> <small>WHATSAPP</small></div>
            <a className="whatsapp-button" href={`${whatsapp}?text=${encodeURIComponent("Hi Dirty Dog Welding, I have a welding job to discuss. My location is: ")}`} target="_blank" rel="noreferrer">
              Message on WhatsApp <span>↗</span>
            </a>
            <div className="contact-details">
              <span>PHONE / WHATSAPP</span>
              <a href="tel:+15146548705">514 654 8705</a>
            </div>
            <div className="contact-details">
              <span>SERVICE AREA</span>
              <p>Montreal & surrounding areas, Quebec</p>
            </div>
            <p className="contact-small">WhatsApp opens with a message ready for you to edit. You choose whether to send it. You can attach photos directly in WhatsApp.</p>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top"><Mark /><span className="brand-copy"><strong>DIRTY DOG</strong><small>WELDING · MONTREAL</small></span></a>
        <span>© {new Date().getFullYear()} DIRTY DOG WELDING</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
