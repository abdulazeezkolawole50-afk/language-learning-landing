import { useEffect, useMemo, useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const CONTACT = {
  whatsappNumber: "+14102183875",
  phoneDisplay: "+14102183875",
  phoneHref: "+14102183875",
  email: "kathleencharles39@gmail.com",
};

const languagesOffered = [
  "English",
  "Italian",
  "Spanish",
  "French",
  "German",
  "Portuguese",
];

const content = {
  en: {
    seo: {
      title: "Multilingual Language Lessons | English, Italian, Spanish, French, German & Portuguese",
      description:
        "Learn English, Italian, Spanish, French, German, and Portuguese through personalized online language coaching.",
    },
    nav: {
      home: "Home",
      about: "About",
      sessions: "Sessions",
      pricing: "Pricing",
      contact: "Contact",
    },
    hero: {
      eyebrow: "Multilingual Language Coaching",
      title:
        "Learn English, Italian, Spanish, French, German & Portuguese with confidence.",
      text:
        "Personalized language sessions designed to help you speak naturally, think faster, and communicate with confidence — whether you're learning for travel, work, exams, or personal growth.",
      apply: "Apply Now",
      book: "Book a Session",
      trust1: "6 Languages",
      trust2: "Beginner to Advanced",
      trust3: "1:1 Online Coaching",
    },
    about: {
      eyebrow: "About the Method",
      title: "A modern approach to learning multiple languages effectively.",
      text1:
        "Learning a language is not about memorizing rules — it's about building real communication skills. Our sessions are designed to help you speak, understand, and respond naturally across multiple languages.",
      text2:
        "Whether you're learning English, Italian, Spanish, French, German, or Portuguese, each session focuses on conversation, correction, listening, and real-life scenarios to accelerate your progress.",
      cards: [
        {
          title: "Multilingual Expertise",
          text: "Learn up to 6 languages with structured and guided sessions tailored to your goals.",
        },
        {
          title: "Real Communication Focus",
          text: "We prioritize speaking, listening, and confidence — not just theory.",
        },
        {
          title: "Flexible & Personalized",
          text: "Lessons adapt to your level, schedule, and learning style.",
        },
      ],
    },
    sessions: {
      eyebrow: "Language Sessions",
      title: "Structured sessions across 6 global languages.",
      items: [
        {
          title: "Conversation Practice",
          text: "Build fluency and confidence in real-life conversations across any language you choose.",
          points: ["Real scenarios", "Pronunciation", "Confidence"],
        },
        {
          title: "Grammar & Structure",
          text: "Understand the foundation of each language with clear explanations and guided exercises.",
          points: ["Tenses", "Sentence structure", "Corrections"],
        },
        {
          title: "Exam & Professional Prep",
          text: "Prepare for exams, interviews, and professional communication in multiple languages.",
          points: ["Mock sessions", "Writing support", "Speaking drills"],
        },
      ],
    },
    pricing: {
      eyebrow: "Pricing",
      title: "Simple packages for steady language progress.",
      note: "Choose a plan based on your current level, target language, and learning goal.",
      plans: [
        {
          name: "Starter",
          price: "€1000",
          period: "/ session",
          description: "Best for a first trial or light weekly support.",
          features: ["45-minute session", "Level check", "Personal feedback", "Practice task"],
          cta: "Start with Starter",
        },
        {
          name: "Growth",
          price: "€4000",
          period: "/ 4 sessions",
          description: "Best for students who want consistent improvement.",
          features: ["4 guided sessions", "Custom practice plan", "Weekly corrections", "Progress tracking"],
          cta: "Choose Growth",
          popular: "Popular",
        },
        {
          name: "Intensive",
          price: "€8000",
          period: "/ 8 sessions",
          description: "Best for exams, interviews, relocation, or fast progress.",
          features: ["8 focused sessions", "Exam/interview drills", "Priority scheduling", "Study roadmap"],
          cta: "Go Intensive",
        },
      ],
    },
    contact: {
      eyebrow: "Apply Now / Contact Us",
      title: "Ready to start learning a new language?",
      text: "Send your details, choose your target language, and tell us your current level. You can also message directly on WhatsApp.",
      name: "Full Name",
      email: "Email Address",
      language: "Language You Want to Learn",
      level: "Current Level",
      package: "Preferred Package",
      message: "Your Message",
      send: "Send Application",
      sending: "Sending...",
      success: "Your message has been sent successfully.",
      error: "Something went wrong. Please try WhatsApp or email directly.",
      missingConfig:
        "EmailJS is not configured yet. Add your service ID, template ID, and public key in the .env file.",
      whatsapp: "Message on WhatsApp",
      call: "Call Now",
      mail: "Send Email",
      levels: ["Beginner", "Elementary", "Intermediate", "Advanced", "Not sure"],
    },
    footer: {
      text: "Multilingual coaching for English, Italian, Spanish, French, German, and Portuguese learners.",
      rights: "All rights reserved.",
    },
  },

  it: {
    seo: {
      title: "Lezioni Multilingue | Inglese, Italiano, Spagnolo, Francese, Tedesco e Portoghese",
      description:
        "Impara inglese, italiano, spagnolo, francese, tedesco e portoghese con lezioni online personalizzate.",
    },
    nav: {
      home: "Home",
      about: "Chi Sono",
      sessions: "Lezioni",
      pricing: "Prezzi",
      contact: "Contatti",
    },
    hero: {
      eyebrow: "Coaching Linguistico Multilingue",
      title:
        "Impara inglese, italiano, spagnolo, francese, tedesco e portoghese con sicurezza.",
      text:
        "Lezioni personalizzate per aiutarti a parlare in modo naturale, pensare più velocemente e comunicare con sicurezza — per viaggi, lavoro, esami o crescita personale.",
      apply: "Candidati Ora",
      book: "Prenota una Lezione",
      trust1: "6 Lingue",
      trust2: "Da Principiante ad Avanzato",
      trust3: "Coaching 1:1 Online",
    },
    about: {
      eyebrow: "Il Metodo",
      title: "Un approccio moderno per imparare più lingue in modo efficace.",
      text1:
        "Imparare una lingua non significa solo memorizzare regole, ma sviluppare vere capacità comunicative. Le lezioni sono progettate per aiutarti a parlare, capire e rispondere naturalmente.",
      text2:
        "Che tu stia studiando inglese, italiano, spagnolo, francese, tedesco o portoghese, ogni sessione è focalizzata su conversazione, correzione, ascolto e situazioni reali.",
      cards: [
        {
          title: "Competenza Multilingue",
          text: "Impara fino a 6 lingue con un metodo strutturato e guidato.",
        },
        {
          title: "Comunicazione Reale",
          text: "Parlare e capire sono la priorità, non solo teoria.",
        },
        {
          title: "Lezioni Personalizzate",
          text: "Adattate al tuo livello, ritmo, orari e obiettivi.",
        },
      ],
    },
    sessions: {
      eyebrow: "Sessioni Linguistiche",
      title: "Lezioni strutturate in 6 lingue globali.",
      items: [
        {
          title: "Conversazione",
          text: "Migliora la fluidità e la sicurezza con conversazioni reali nella lingua che scegli.",
          points: ["Situazioni reali", "Pronuncia", "Sicurezza"],
        },
        {
          title: "Grammatica e Struttura",
          text: "Comprendi le basi di ogni lingua con spiegazioni semplici ed esercizi guidati.",
          points: ["Tempi verbali", "Struttura", "Correzioni"],
        },
        {
          title: "Preparazione Esami e Lavoro",
          text: "Preparati per esami, colloqui e comunicazione professionale in più lingue.",
          points: ["Simulazioni", "Scrittura", "Esercizi orali"],
        },
      ],
    },
    pricing: {
      eyebrow: "Prezzi",
      title: "Pacchetti semplici per progressi costanti.",
      note: "Scegli un piano in base al tuo livello, alla lingua scelta e al tuo obiettivo.",
      plans: [
        {
          name: "Starter",
          price: "€1000",
          period: "/ lezione",
          description: "Ideale per una prova o un supporto settimanale leggero.",
          features: ["Lezione da 45 minuti", "Valutazione livello", "Feedback personale", "Compito pratico"],
          cta: "Inizia con Starter",
        },
        {
          name: "Growth",
          price: "€4000",
          period: "/ 4 lezioni",
          description: "Ideale per chi vuole migliorare con costanza.",
          features: ["4 lezioni guidate", "Piano personalizzato", "Correzioni settimanali", "Monitoraggio progressi"],
          cta: "Scegli Growth",
          popular: "Popolare",
        },
        {
          name: "Intensive",
          price: "€8000",
          period: "/ 8 lezioni",
          description: "Ideale per esami, colloqui, trasferimenti o progressi rapidi.",
          features: ["8 lezioni mirate", "Preparazione esami/colloqui", "Priorità negli orari", "Roadmap di studio"],
          cta: "Scegli Intensive",
        },
      ],
    },
    contact: {
      eyebrow: "Candidati Ora / Contattaci",
      title: "Pronto a iniziare una nuova lingua?",
      text: "Invia i tuoi dati, scegli la lingua che vuoi imparare e indica il tuo livello attuale. Puoi anche scrivere direttamente su WhatsApp.",
      name: "Nome Completo",
      email: "Indirizzo Email",
      language: "Lingua che vuoi imparare",
      level: "Livello Attuale",
      package: "Pacchetto Preferito",
      message: "Il tuo Messaggio",
      send: "Invia Richiesta",
      sending: "Invio...",
      success: "Il tuo messaggio è stato inviato con successo.",
      error: "Qualcosa è andato storto. Prova WhatsApp o email direttamente.",
      missingConfig:
        "EmailJS non è ancora configurato. Aggiungi service ID, template ID e public key nel file .env.",
      whatsapp: "Scrivi su WhatsApp",
      call: "Chiama Ora",
      mail: "Invia Email",
      levels: ["Principiante", "Elementare", "Intermedio", "Avanzato", "Non lo so"],
    },
    footer: {
      text: "Coaching multilingue per studenti di inglese, italiano, spagnolo, francese, tedesco e portoghese.",
      rights: "Tutti i diritti riservati.",
    },
  },
};

function App() {
  const [lang, setLang] = useState("en");
  const [status, setStatus] = useState("idle");
  const [selectedPlan, setSelectedPlan] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const formRef = useRef(null);

  const t = content[lang];

  const whatsappText = useMemo(() => {
    const message =
      lang === "en"
        ? "Hello, I would like to apply for a multilingual language session."
        : "Ciao, vorrei candidarmi per una lezione linguistica multilingue.";

    return encodeURIComponent(message);
  }, [lang]);

  const whatsappUrl = `https://wa.me/${CONTACT.whatsappNumber}?text=${whatsappText}`;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.seo.title;

    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) {
      descriptionTag.setAttribute("content", t.seo.description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute("content", t.seo.title);
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute("content", t.seo.description);
    }
  }, [lang, t.seo.title, t.seo.description]);

  const handleSendEmail = async (event) => {
    event.preventDefault();

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey ="2vr6SQqe6ZhGMEjCI"
    
    console.log("SERVICE:", serviceId);
    console.log("TEMPLATE:", templateId);
    console.log("PUBLIC:", publicKey);

    if (!serviceId || !templateId || !publicKey) {
      setStatus("missing-config");
      return;
    }

    try {
      setStatus("sending");

      await emailjs.sendForm(serviceId, templateId, formRef.current, {
        publicKey,
      });

      setStatus("success");
      formRef.current.reset();
      setSelectedPlan("");
      setSelectedLanguage("");
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
    }
  };

  const scrollToContact = (planName = "") => {
    setSelectedPlan(planName);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="site">
      <header className="navbar">
        <a href="#home" className="brand">
          <span className="brandMark">L</span>
          <span>
            Lingua<span>Coach</span>
          </span>
        </a>

        <nav className="navLinks" aria-label="Main navigation">
          <a href="#home">{t.nav.home}</a>
          <a href="#about">{t.nav.about}</a>
          <a href="#sessions">{t.nav.sessions}</a>
          <a href="#pricing">{t.nav.pricing}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>

        <div className="languageSwitch" aria-label="Language switcher">
          <button
            className={lang === "en" ? "active" : ""}
            onClick={() => setLang("en")}
            type="button"
          >
            EN
          </button>
          <button
            className={lang === "it" ? "active" : ""}
            onClick={() => setLang("it")}
            type="button"
          >
            IT
          </button>
        </div>
      </header>

      <section id="home" className="hero section">
        <div className="heroContent">
          <p className="eyebrow">{t.hero.eyebrow}</p>
          <h1>{t.hero.title}</h1>
          <p className="heroText">{t.hero.text}</p>

          <div className="languagePills">
            {languagesOffered.map((language) => (
              <span key={language}>{language}</span>
            ))}
          </div>

          <div className="heroActions">
            <button className="primaryBtn" onClick={() => scrollToContact()} type="button">
              {t.hero.apply}
            </button>
            <a className="secondaryBtn" href={whatsappUrl} target="_blank" rel="noreferrer">
              {t.hero.book}
            </a>
          </div>

          <div className="trustRow">
            <span>{t.hero.trust1}</span>
            <span>{t.hero.trust2}</span>
            <span>{t.hero.trust3}</span>
          </div>
        </div>

      
      </section>

      <section id="about" className="section splitSection">
        <div>
          <p className="eyebrow">{t.about.eyebrow}</p>
          <h2>{t.about.title}</h2>
        </div>

        <div className="sectionText">
          <p>{t.about.text1}</p>
          <p>{t.about.text2}</p>
        </div>
      </section>

      <section className="featureGrid sectionTight">
        {t.about.cards.map((card) => (
          <article className="infoCard" key={card.title}>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </article>
        ))}
      </section>

      <section id="sessions" className="section">
        <div className="sectionHeader">
          <p className="eyebrow">{t.sessions.eyebrow}</p>
          <h2>{t.sessions.title}</h2>
        </div>

        <div className="sessionsGrid">
          {t.sessions.items.map((item, index) => (
            <article className="sessionCard" key={item.title}>
              <span className="number">0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>

              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="pricing" className="section pricingSection">
        <div className="sectionHeader">
          <p className="eyebrow">{t.pricing.eyebrow}</p>
          <h2>{t.pricing.title}</h2>
          <p>{t.pricing.note}</p>
        </div>

        <div className="pricingGrid">
          {t.pricing.plans.map((plan) => (
            <article className={`priceCard ${plan.popular ? "popular" : ""}`} key={plan.name}>
              {plan.popular && <span className="popularTag">{plan.popular}</span>}

              <h3>{plan.name}</h3>

              <div className="price">
                <strong>{plan.price}</strong>
                <span>{plan.period}</span>
              </div>

              <p>{plan.description}</p>

              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <button type="button" onClick={() => scrollToContact(plan.name)}>
                {plan.cta}
              </button>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="section contactSection">
        <div className="contactInfo">
          <p className="eyebrow">{t.contact.eyebrow}</p>
          <h2>{t.contact.title}</h2>
          <p>{t.contact.text}</p>

          <div className="contactButtons">
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              {t.contact.whatsapp}
            </a>
            <a href={`tel:${CONTACT.phoneHref}`}>{t.contact.call}</a>
            <a href={`mailto:${CONTACT.email}`}>{t.contact.mail}</a>
          </div>

          <div className="contactDetails">
            <p>
              <strong>WhatsApp:</strong> {CONTACT.phoneDisplay}
            </p>
            <p>
              <strong>Email:</strong> {CONTACT.email}
            </p>
          </div>
        </div>

        <form ref={formRef} className="contactForm" onSubmit={handleSendEmail}>
          <label>
            {t.contact.name}
            <input name="user_name" type="text" placeholder={t.contact.name} required />
          </label>

          <label>
            {t.contact.email}
            <input name="user_email" type="email" placeholder="student@email.com" required />
          </label>

          <label>
            {t.contact.language}
            <select
              name="target_language"
              value={selectedLanguage}
              onChange={(event) => setSelectedLanguage(event.target.value)}
              required
            >
              <option value="" disabled>
                {t.contact.language}
              </option>
              {languagesOffered.map((language) => (
                <option value={language} key={language}>
                  {language}
                </option>
              ))}
            </select>
          </label>

          <label>
            {t.contact.level}
            <select name="user_level" defaultValue="" required>
              <option value="" disabled>
                {t.contact.level}
              </option>
              {t.contact.levels.map((level) => (
                <option value={level} key={level}>
                  {level}
                </option>
              ))}
            </select>
          </label>

          <label>
            {t.contact.package}
            <select
              name="selected_package"
              value={selectedPlan}
              onChange={(event) => setSelectedPlan(event.target.value)}
            >
              <option value="">{t.contact.package}</option>
              {t.pricing.plans.map((plan) => (
                <option value={plan.name} key={plan.name}>
                  {plan.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            {t.contact.message}
            <textarea name="message" rows="5" placeholder={t.contact.message} required />
          </label>

          <button className="primaryBtn fullBtn" type="submit" disabled={status === "sending"}>
            {status === "sending" ? t.contact.sending : t.contact.send}
          </button>

          {status === "success" && <p className="formMessage success">{t.contact.success}</p>}
          {status === "error" && <p className="formMessage error">{t.contact.error}</p>}
          {status === "missing-config" && (
            <p className="formMessage error">{t.contact.missingConfig}</p>
          )}
        </form>
      </section>

      <footer className="footer">
        <div>
          <a href="#home" className="brand footerBrand">
            <span className="brandMark">L</span>
            <span>
              Lingua<span>Coach</span>
            </span>
          </a>
          <p>{t.footer.text}</p>
        </div>

        <div className="footerLinks">
          <a href={`mailto:${CONTACT.email}`}>Email</a>
        </div>

        <p className="copyright">
          © {new Date().getFullYear()} LinguaCoach. {t.footer.rights}
        </p>
      </footer>
    </main>
  );
}

export default App;