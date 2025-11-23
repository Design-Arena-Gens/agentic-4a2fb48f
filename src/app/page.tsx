import Image from "next/image";

const stats = [
  {
    value: "99,9999 %",
    label: "Réduction microbiologique validée (log 6) sur bactéries multirésistantes",
  },
  {
    value: "10 min",
    label: "Temps moyen pour assainir un bloc opératoire de 25 m²",
  },
  {
    value: "24/7",
    label: "Accompagnement ICEEM & maintenance certifiée en Tunisie",
  },
];

const differentiators = [
  {
    title: "Technologie UV-C SteriPro",
    description:
      "Lampes UV-C de classe médicale avec capteurs 360° qui ajustent automatiquement l’intensité lumineuse pour garantir une désinfection log 6.",
  },
  {
    title: "Certification Ministère de la Santé",
    description:
      "Seul robot UV-C validé par le Ministère de la Santé tunisien, conforme à la norme ISO 15858 et aux protocoles hospitaliers.",
  },
  {
    title: "Traçabilité numérique",
    description:
      "Rapports détaillés après chaque cycle avec durée, zones traitées et niveau d’exposition pour une preuve de conformité instantanée.",
  },
];

const sectors = [
  {
    title: "Blocs opératoires",
    body:
      "Désinfection terminale entre deux interventions, réduction des infections nosocomiales et maintien d’un environnement stérile.",
  },
  {
    title: "Chambres & suites de soins",
    body:
      "Traitement rapide des surfaces et de l’air pour protéger les patients fragiles en oncologie, néonatalogie ou soins intensifs.",
  },
  {
    title: "Laboratoires & établissements médico-sociaux",
    body:
      "Sécurisation des salles blanches, laboratoires d’analyse, EHPAD et centres de rééducation sans résidus chimiques.",
  },
];

const steps = [
  {
    step: "01",
    title: "Audit sur site",
    body: "Analyse des volumes, des protocoles existants et simulation de couverture UV-C adaptée à vos parcours de soins.",
  },
  {
    step: "02",
    title: "Validation & financement",
    body: "Proposition configurée avec leasing ou achat, formation du personnel et dossier de conformité clé en main.",
  },
  {
    step: "03",
    title: "Installation & transfert de compétences",
    body: "Mise en service en 48 h, formation certifiante et intégration logicielle pour la traçabilité des cycles.",
  },
  {
    step: "04",
    title: "Suivi continu",
    body: "Maintenance préventive, remplacement des lampes, hotline technique et rapports de performance trimestriels.",
  },
];

const faqs = [
  {
    question: "Quels types de pathogènes le robot élimine-t-il ?",
    answer:
      "SteriPro assure une réduction log 6 (99,9999 %) sur bactéries Gram+, Gram-, spores, virus et champignons, y compris Staphylococcus aureus résistant, Clostridium difficile et coronavirus.",
  },
  {
    question: "La désinfection UV-C est-elle sécurisée pour le personnel ?",
    answer:
      "Oui. Des capteurs de présence, un radar 360° et des télécommandes verrouillent automatiquement le robot si une personne entre dans la zone d’action.",
  },
  {
    question: "Combien de cycles peut-on réaliser par jour ?",
    answer:
      "Le robot fonctionne 24/7. Une chambre standard est traitée en moins de 10 minutes, ce qui permet d’enchaîner jusqu’à 50 cycles quotidiens avec un seul appareil.",
  },
  {
    question: "Proposez-vous une démonstration ?",
    answer:
      "Nous déployons gratuitement un robot SteriPro dans votre établissement pour démontrer la performance sur vos zones critiques.",
  },
];

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-slate-950 text-slate-50">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,152,255,0.25)_0%,rgba(2,6,23,0)_55%)]" />

      <header className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 pb-24 pt-24 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-iceem-300">
            Robot UV-C certifié en Tunisie
          </div>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Désinfection log 6 des environnements critiques grâce au robot UV-C SteriPro
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            ICEEM accompagne hôpitaux, cliniques et laboratoires en Tunisie pour éliminer 99,9999 % des agents
            infectieux en moins de 10 minutes. Une solution sans chimie, validée par le Ministère de la Santé et
            traçable en temps réel.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="https://wa.me/21629905268"
              className="rounded-full bg-iceem-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/40 transition hover:bg-iceem-600 hover:shadow-sky-400/30"
            >
              Réserver une démonstration
            </a>
            <a
              href="tel:+21629905268"
              className="rounded-full border border-slate-600/70 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-iceem-500/60 hover:text-white"
            >
              +216 29 905 268
            </a>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.value} className="glass-card rounded-2xl p-6 text-left">
                <p className="text-3xl font-semibold text-white">{stat.value}</p>
                <p className="mt-2 text-sm text-slate-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="glass-card relative mt-6 w-full max-w-xl overflow-hidden rounded-3xl border border-slate-700/40 bg-slate-900/60 p-4 shadow-[0_0_120px_-20px_rgba(0,152,255,0.55)] lg:mt-0">
          <div className="rounded-[26px] border border-slate-600/40 bg-slate-900/80 p-6">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Simulation SteriPro</span>
              <span>Log 6</span>
            </div>
            <div className="mt-4 overflow-hidden rounded-2xl">
              <Image
                src="https://static.wixstatic.com/media/f2d0cd_c19ec6d870da41539ea5ef88815b89d5~mv2.jpg/v1/fill/w_1100,h_736,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/f2d0cd_c19ec6d870da41539ea5ef88815b89d5~mv2.jpg"
                alt="Robot de désinfection UV-C SteriPro en action dans un bloc opératoire"
                width={880}
                height={560}
                className="h-full w-full object-cover"
                priority
              />
            </div>
            <p className="mt-4 text-sm text-slate-300">
              Capteurs 360°, télémétrie et algorithme de dosage automatique pour éliminer efficacement les bactéries
              multirésistantes sur toutes les surfaces exposées.
            </p>
          </div>
        </div>
      </header>

      <section className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-24 sm:px-10">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-iceem-300">
              Pourquoi choisir ICEEM ?
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              Une solution éprouvée pour sécuriser vos parcours de soins
            </h2>
          </div>
          <p className="max-w-xl text-base text-slate-400">
            Notre équipe d’ingénieurs biomédicaux accompagne les établissements de santé sur tout le territoire pour
            intégrer la désinfection UV-C aux protocoles d’hygiène hospitalière, tout en respectant vos contraintes
            opérationnelles.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {differentiators.map((item) => (
            <div key={item.title} className="glass-card h-full rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-24 sm:px-10">
        <div className="glass-card overflow-hidden rounded-[32px] border border-slate-700/40">
          <div className="grid gap-0 md:grid-cols-[1.2fr_1fr]">
            <div className="p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-iceem-300">
                Applications
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                Prêt pour chaque zone critique de votre établissement
              </h2>
              <p className="mt-5 text-base text-slate-300">
                SteriPro traite l’air et les surfaces sans laisser de résidus, ce qui le rend compatible avec les
                environnements sensibles, les dispositifs médicaux et les matériaux délicats.
              </p>
              <div className="mt-8 space-y-6">
                {sectors.map((sector) => (
                  <div key={sector.title} className="rounded-2xl border border-slate-700/60 bg-slate-900/60 p-5">
                    <h3 className="text-lg font-semibold text-white">{sector.title}</h3>
                    <p className="mt-2 text-sm text-slate-300">{sector.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative border-t border-slate-700/60 md:border-l md:border-t-0">
              <Image
                src="https://static.wixstatic.com/media/f2d0cd_09f268c212fb43c2a875163a9ddb3f46~mv2.jpg/v1/fill/w_940,h_940,al_c,q_85,enc_auto/f2d0cd_09f268c212fb43c2a875163a9ddb3f46~mv2.jpg"
                alt="Application du robot UV-C dans un environnement hospitalier"
                width={940}
                height={940}
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-8 right-8 max-w-xs rounded-2xl border border-iceem-500/40 bg-slate-950/85 p-4 text-xs text-slate-200 shadow-[0_0_40px_-10px_rgba(0,152,255,0.65)]">
                <p className="font-semibold text-iceem-300">Résultats terrain</p>
                <p className="mt-2">
                  Hôpital Fatouma Bourguiba : réduction documentée de la charge microbienne sur les surfaces critiques
                  après 10 minutes de cycle.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-24 sm:px-10">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-iceem-300">
              Déploiement sur mesure
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              Un accompagnement complet, de l’audit à la maintenance
            </h2>
          </div>
          <p className="max-w-xl text-base text-slate-400">
            ICEEM propose des formules flexibles (achat, leasing, contrat de service) et assure la formation continue du
            personnel hôtelier et biomédical pour garantir l’adoption des protocoles UV-C.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {steps.map((item) => (
            <div key={item.step} className="glass-card relative overflow-hidden rounded-2xl p-6">
              <div className="absolute right-6 top-6 text-5xl font-semibold text-slate-800/70">{item.step}</div>
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-4 text-sm text-slate-300">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-24 sm:px-10">
        <div className="glass-card rounded-[32px] border border-slate-700/40 p-10">
          <div className="mb-10 max-w-3xl text-center sm:mx-auto">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-iceem-300">
              Questions fréquentes
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              Tout ce qu’il faut savoir avant d’intégrer SteriPro
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl border border-slate-700/50 bg-slate-900/60 p-6 transition hover:border-iceem-500/40"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-left text-lg font-semibold text-white">
                  {item.question}
                  <span className="text-sm font-normal text-iceem-300 transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm text-slate-300">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto w-full max-w-5xl px-6 pb-24 sm:px-10">
        <div className="glass-card rounded-[28px] border border-slate-700/40 px-8 py-10 sm:px-12 sm:py-12">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-iceem-300">
                Prendre contact
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white">
                Planifiez votre démonstration gratuite SteriPro
              </h2>
              <p className="mt-4 text-base text-slate-300">
                Nos équipes se déplacent partout en Tunisie pour réaliser une étude de cas personnalisée et vous aider à
                intégrer la désinfection UV-C dans vos procédures HSE et hygiène hospitalière.
              </p>
              <div className="mt-8 flex flex-wrap gap-4 text-sm">
                <div className="rounded-2xl border border-slate-700/60 bg-slate-900/60 p-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-iceem-300">Téléphone</p>
                  <a href="tel:+21629399919" className="mt-2 block text-lg font-semibold text-white">
                    +216 29 399 919
                  </a>
                  <a href="tel:+21629905268" className="block text-lg font-semibold text-white">
                    +216 29 905 268
                  </a>
                </div>
                <div className="rounded-2xl border border-slate-700/60 bg-slate-900/60 p-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-iceem-300">E-mail</p>
                  <a href="mailto:kd@iceem.tn" className="mt-2 block text-lg font-semibold text-white">
                    kd@iceem.tn
                  </a>
                </div>
              </div>
            </div>
            <form
              className="rounded-2xl border border-slate-700/60 bg-slate-950/70 p-6 shadow-[0_0_60px_-20px_rgba(0,152,255,0.6)]"
              action="https://formsubmit.co/kd@iceem.tn"
              method="POST"
            >
              <input type="hidden" name="_subject" value="Demande de démonstration ICEEM" />
              <input type="hidden" name="_captcha" value="false" />
              <div className="space-y-4 text-sm">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-[0.15em] text-slate-300">
                    Nom complet
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Votre nom"
                    className="mt-2 w-full rounded-xl border border-slate-700/60 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-iceem-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="structure"
                    className="block text-xs font-semibold uppercase tracking-[0.15em] text-slate-300"
                  >
                    Établissement
                  </label>
                  <input
                    id="structure"
                    name="structure"
                    type="text"
                    placeholder="Clinique, hôpital, laboratoire..."
                    className="mt-2 w-full rounded-xl border border-slate-700/60 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-iceem-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-[0.15em] text-slate-300">
                    Email professionnel
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="votre.email@domaine.com"
                    className="mt-2 w-full rounded-xl border border-slate-700/60 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-iceem-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-[0.15em] text-slate-300">
                    Téléphone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+216 ..."
                    className="mt-2 w-full rounded-xl border border-slate-700/60 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-iceem-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-[0.15em] text-slate-300">
                    Projet
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    placeholder="Zones à traiter, enjeux, délais souhaités..."
                    className="mt-2 w-full rounded-xl border border-slate-700/60 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-iceem-500 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-iceem-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-iceem-600"
                >
                  Envoyer ma demande
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-slate-800/40 bg-slate-950/80">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <div>
            <p className="text-base font-semibold text-white">ICEEM Tunisie</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-iceem-300">
              Robot de désinfection UV-C SteriPro
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://maps.app.goo.gl/nU2gdYEaHD7oKqfj6"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-iceem-300"
            >
              Tunis, Tunisie
            </a>
            <a href="mailto:kd@iceem.tn" className="transition hover:text-iceem-300">
              kd@iceem.tn
            </a>
            <a href="tel:+21629905268" className="transition hover:text-iceem-300">
              +216 29 905 268
            </a>
          </div>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} ICEEM. Tous droits réservés.
          </p>
        </div>
      </footer>
    </main>
  );
}
