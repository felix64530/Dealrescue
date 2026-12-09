import './App.css';

const contactEmail = 'contact@dealrescue.ca';
const contactUrl = `mailto:${contactEmail}`;
const interestUrl = `${contactUrl}?subject=${encodeURIComponent('Intérêt pour LenderFit')}`;

const lenderFitSteps = [
  {
    title: 'Rassembler les critères',
    description: 'Consultez les conditions du prêteur qui concernent le véhicule, comme l’année modèle et le kilométrage maximal.',
  },
  {
    title: 'Cibler les bons véhicules',
    description: 'Croisez ces critères avec votre inventaire pour obtenir une liste de véhicules à examiner en priorité.',
  },
  {
    title: 'Comparer les structures',
    description: 'Examinez les montants finançables et les options à valider pour les véhicules retenus dans le dossier.',
  },
];

function Brand() {
  return (
    <a className="brand" href="/" aria-label="DealRescue, accueil">
      <span className="brand-mark" aria-hidden="true">DR</span>
      <span>Deal<span className="brand-accent">Rescue</span></span>
    </a>
  );
}

function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="shell home-hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Technologie pour concessionnaires automobiles</p>
            <h1>Simplifiez le travail de vos équipes en concession.</h1>
            <p className="lead">
              DealRescue conçoit des outils pour réduire le temps que vos équipes
              passent à chercher, vérifier et comparer l’information. Elles peuvent
              ainsi consacrer plus de temps à leurs dossiers et à leurs clients.
            </p>
            <div className="actions">
              <a className="button button-primary" href={contactUrl}>
                Parler de vos besoins
              </a>
              <a className="text-link" href="#notre-approche">
                Notre approche <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <img
            className="showroom-image"
            src="/dealrescue-showroom.webp"
            width="1200"
            height="900"
            fetchPriority="high"
            alt="Véhicules dans une salle d’exposition automobile"
          />
        </div>
      </section>

      <section className="section" id="notre-approche">
        <div className="shell editorial-grid">
          <div>
            <p className="eyebrow">Notre approche</p>
            <h2>Partir du travail réel de vos équipes.</h2>
          </div>
          <div className="body-copy">
            <p>
              Pour traiter un dossier, vos équipes passent souvent de l’inventaire
              aux documents des prêteurs, puis à leurs propres notes. Chaque
              vérification prend du temps qui s’accumule au fil de la journée.
            </p>
            <p>
              Nous concevons nos outils autour de ces gestes quotidiens.
              Notre premier chantier porte sur le financement automobile.
            </p>
          </div>
        </div>
      </section>

      <section className="shell home-product" aria-labelledby="home-product-title">
        <div className="product-panel">
          <div>
            <p className="eyebrow">Notre première solution</p>
            <h2 id="home-product-title">LenderFit</h2>
          </div>
          <div>
            <h3>Repérez les véhicules qui répondent aux critères de vos prêteurs.</h3>
            <p>
              En développement pour les équipes de financement en concession,
              LenderFit rapproche les conditions des prêteurs et votre inventaire
              pour vous aider à cibler les véhicules à examiner.
            </p>
            <a className="button button-light" href="/lenderfit">
              Découvrir LenderFit <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function InventoryExample() {
  return (
    <figure className="inventory-example">
      <figcaption>
        <span className="example-label">Exemple illustratif</span>
        <h2>Véhicules à examiner</h2>
      </figcaption>
      <dl className="example-criterion">
        <dt>Critère du prêteur fictif</dt>
        <dd>80&nbsp;000 km maximum</dd>
      </dl>
      <ul className="inventory-results">
        <li>
          <div><strong>Honda Civic 2022</strong><span>62&nbsp;000 km</span></div>
          <span className="match">Critère respecté</span>
        </li>
        <li>
          <div><strong>Toyota Corolla 2021</strong><span>74&nbsp;000 km</span></div>
          <span className="match">Critère respecté</span>
        </li>
      </ul>
      <p className="example-note">
        Il reste à vérifier les autres conditions du prêteur pour le dossier.
      </p>
    </figure>
  );
}

function LenderFit() {
  return (
    <>
      <section className="lenderfit-hero">
        <div className="shell lenderfit-grid">
          <div className="hero-copy">
            <p className="eyebrow">LenderFit · En développement</p>
            <h1>Repérez les véhicules qui répondent aux critères du prêteur.</h1>
            <p className="lead">
              LenderFit est conçu pour croiser les conditions d’un prêteur avec
              votre inventaire. Vos équipes peuvent ainsi cibler les véhicules
              à examiner et comparer les structures de financement possibles
              pour un dossier.
            </p>
            <div className="actions">
              <a className="button button-light" href={interestUrl}>
                Échanger sur LenderFit
              </a>
            </div>
          </div>
          <InventoryExample />
        </div>
      </section>

      <section className="shell section workflow">
        <p className="eyebrow">Fonctionnement prévu</p>
        <h2>De la condition du prêteur à la liste de véhicules.</h2>
        <ul className="workflow-list">
          {lenderFitSteps.map(({ title, description }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="product-contact">
        <div className="shell contact-grid">
          <div>
            <h2>Parlons de vos dossiers de financement.</h2>
            <p>Si vous souhaitez suivre le développement de LenderFit, écrivez-nous.</p>
          </div>
          <a className="button button-primary" href={interestUrl}>
            Manifester mon intérêt
          </a>
        </div>
      </section>
    </>
  );
}

export default function App() {
  const isLenderFit = window.location.pathname.replace(/\/$/, '') === '/lenderfit';

  return (
    <>
      <title>{isLenderFit ? 'LenderFit | DealRescue' : 'DealRescue | Technologie pour concessionnaires'}</title>
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <header className="site-header">
        <div className="shell header-grid">
          <Brand />
          <nav aria-label="Navigation principale">
            <a href="/" aria-current={isLenderFit ? undefined : 'page'}>Accueil</a>
            <a href="/lenderfit" aria-current={isLenderFit ? 'page' : undefined}>LenderFit</a>
            <a href={contactUrl}>Contact</a>
          </nav>
        </div>
      </header>

      <main id="contenu">
        {isLenderFit ? <LenderFit /> : <Home />}
      </main>

      <footer className="site-footer">
        <div className="shell footer-grid">
          <Brand />
          <a href={contactUrl}>{contactEmail}</a>
          <small>© {new Date().getFullYear()} DealRescue</small>
        </div>
      </footer>
    </>
  );
}
