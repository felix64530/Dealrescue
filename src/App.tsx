import './App.css';

const contactEmail = 'contact@dealrescue.ca';
const contactUrl = `mailto:${contactEmail}`;
const interestUrl = `${contactUrl}?subject=${encodeURIComponent('Intérêt pour LenderFit')}`;

const lenderFitSteps = [
  {
    title: 'Rassembler les critères',
    description: 'Relevez le taux, le versement maximal et les conditions qui s’appliquent au véhicule.',
  },
  {
    title: 'Cibler les bons véhicules',
    description: 'Croisez ces critères avec votre inventaire pour obtenir une liste de véhicules à examiner en priorité.',
  },
  {
    title: 'Comparer les structures',
    description: 'Estimez le versement des véhicules retenus et comparez les options à valider pour le dossier.',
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
            <a className="button button-outline" href="/lenderfit">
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
        <h2>Un véhicule dans le budget</h2>
      </figcaption>

      <div className="example-criteria">
        <h3>Critères du prêteur fictif</h3>
        <dl className="example-details">
          <div>
            <dt>Taux annuel</dt>
            <dd>18,49&nbsp;%</dd>
          </div>
          <div>
            <dt>Versement maximal</dt>
            <dd>560&nbsp;$ / mois</dd>
          </div>
        </dl>
      </div>

      <div className="example-vehicle">
        <h3>Honda Civic 2022</h3>
        <dl className="example-details">
          <div>
            <dt>Prix affiché</dt>
            <dd>18&nbsp;499&nbsp;$</dd>
          </div>
          <div>
            <dt>Kilométrage</dt>
            <dd>83&nbsp;763 km</dd>
          </div>
        </dl>
        <div className="example-result">
          <div>
            <span>Versement estimé</span>
            <strong>548,16&nbsp;$ / mois</strong>
          </div>
          <span className="match">Sous le maximum</span>
        </div>
      </div>

      <p className="example-note">
        Calcul sur 48 mois, sans mise de fonds, avant taxes et frais.
        Les autres conditions du prêteur restent à vérifier.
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
              <a className="button button-primary" href={interestUrl}>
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
