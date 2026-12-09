import { useState } from 'react';
import './App.css';

const interestUrl = 'mailto:contact@dealrescue.ca?subject=Int%C3%A9r%C3%AAt%20pour%20LenderFit';

export default function App() {
  const [page, setPage] = useState(
    window.location.pathname === '/lenderfit' ? 'lenderfit' : 'home'
  );

  function navigate(destination: string) {
    setPage(destination);
    window.history.pushState(
      {},
      '',
      destination === 'home' ? '/' : '/lenderfit'
    );
    window.scrollTo(0, 0);
  }

  return (
    <div className="website">
      <header className="header">
        <div className="brand" onClick={() => navigate('home')}>
          <div className="brand-icon">DR</div>
          <span>
            Deal<span className="green">Rescue</span>
          </span>
        </div>

        <nav>
          <button onClick={() => navigate('home')}>Accueil</button>
          <button onClick={() => navigate('lenderfit')}>LenderFit</button>
          <a href="mailto:contact@dealrescue.ca">Contact</a>
        </nav>
      </header>

      {page === 'home' ? (
        <main>
          <section className="hero">
            <h1>Des solutions pour simplifier le travail en concession.</h1>
            <p>
              DealRescue développe des outils pour les concessionnaires automobiles.
              Notre mission est de réduire le temps passé sur les tâches répétitives
              et de rendre l’information plus facile à trouver au quotidien.
            </p>
          </section>

          <section className="section">
            <h2>Partir des besoins du terrain</h2>
            <p>
              Quelles recherches ralentissent vos équipes ? Quelles informations
              faut-il vérifier plusieurs fois dans un même dossier ? Ces questions
              guident les outils que nous développons.
            </p>
          </section>

          <section className="product">
            <div className="product-icon" aria-hidden="true">LF</div>
            <div>
              <h2>Découvrez LenderFit</h2>
              <p>
                Notre premier outil, en développement, est conçu pour aider les équipes de
                financement à repérer les véhicules qui répondent aux critères
                des prêteurs.
              </p>
              <button className="secondary" onClick={() => navigate('lenderfit')}>
                Découvrir LenderFit →
              </button>
            </div>
          </section>
        </main>
      ) : (
        <main>
          <section className="hero lenderfit-hero">
            <div>
              <div className="eyebrow">LENDERFIT · EN DÉVELOPPEMENT</div>
              <h1>Trouvez les véhicules qui répondent aux critères de vos prêteurs.</h1>
              <p>
                LenderFit est conçu pour aider les équipes de financement en
                concession à croiser les critères des prêteurs avec leur inventaire.
                Le but est de repérer plus vite les véhicules à considérer et
                de comparer les options de financement pour un dossier.
              </p>
              <a className="primary" href={interestUrl}>
                Manifester mon intérêt →
              </a>
            </div>

            <figure className="inventory-example">
              <figcaption>Exemple illustratif</figcaption>
              <h2>Véhicules compatibles</h2>
              <p>Critère du prêteur fictif · 80 000 km maximum</p>
              <ul>
                <li>
                  <strong>Honda Civic 2022</strong>
                  <span>62 000 km · compatible</span>
                </li>
                <li>
                  <strong>Toyota Corolla 2021</strong>
                  <span>74 000 km · compatible</span>
                </li>
              </ul>
            </figure>
          </section>

          <section className="section">
            <div className="eyebrow">COMMENT ÇA FONCTIONNERA</div>
            <h2>Des critères du prêteur aux véhicules à considérer</h2>
            <div className="features">
              {[
                [
                  '01',
                  'Critères des prêteurs',
                  'Analyse des programmes de financement et des conditions d’approbation.',
                ],
                [
                  '02',
                  'Recherche dans l’inventaire',
                  'Repérage des véhicules qui correspondent aux critères, comme le kilométrage maximal.',
                ],
                [
                  '03',
                  'Validation financière',
                  'Évaluation des montants finançables selon les données disponibles.',
                ],
                [
                  '04',
                  'Optimisation du profit',
                  'Comparaison des structures et du potentiel de rentabilité.',
                ],
              ].map(([number, title, description]) => (
                <div className="feature" key={number}>
                  <div className="feature-number">{number}</div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>
          </section>
        </main>
      )}

      <footer>
        <strong>
          Deal<span className="green">Rescue</span>
        </strong>
        <p>Solutions technologiques pour l'industrie automobile.</p>
        <small>
          © {new Date().getFullYear()} DealRescue. Tous droits réservés.
        </small>
      </footer>
    </div>
  );
}
