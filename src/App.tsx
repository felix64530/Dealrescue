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
          <section className="hero home-hero">
            <div>
              <h1>
                Trouvez plus vite les véhicules qui répondent aux{' '}
                <span className="green">critères de vos prêteurs.</span>
              </h1>
              <p>
                LenderFit est un outil en développement pour aider les
                concessionnaires à repérer les véhicules admissibles dans leur
                inventaire et à comparer les options de financement.
              </p>
              <button className="primary" onClick={() => navigate('lenderfit')}>
                Découvrir LenderFit →
              </button>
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

          <section className="product home-product">
            <div className="product-icon" aria-hidden="true">LF</div>
            <div>
              <h2>Vous aimeriez essayer LenderFit ?</h2>
              <p>Écrivez-nous pour nous parler de vos besoins en concession.</p>
              <a className="secondary" href={interestUrl}>
                Manifester mon intérêt →
              </a>
            </div>
          </section>

          <section className="section">
            <div className="eyebrow">NOTRE MISSION</div>
            <h2>La technologie au service des concessionnaires.</h2>
            <p>
              Nous croyons que les professionnels du financement automobile
              devraient consacrer moins de temps aux recherches répétitives et
              davantage de temps à trouver les meilleures solutions.
            </p>
          </section>

        </main>
      ) : (
        <main>
          <section className="hero">
            <div className="eyebrow">UNE SOLUTION DEALRESCUE</div>
            <div className="product-icon">LF</div>
            <h1>
              Le bon véhicule.
              <br />
              Le bon prêteur.
              <br />
              <span className="green">La bonne structure.</span>
            </h1>
            <p>
              LenderFit est une solution indépendante en développement qui vise
              à transformer la recherche de véhicules admissibles en un
              processus rapide, intelligent et rentable.
            </p>
            <a
              className="primary link-button"
              href={interestUrl}
            >
              Manifester mon intérêt →
            </a>
          </section>

          <section className="section">
            <div className="eyebrow">COMMENT ÇA FONCTIONNERA</div>
            <h2>De l'approbation au bon véhicule.</h2>
            <div className="features">
              {[
                [
                  '01',
                  'Critères des prêteurs',
                  'Analyse des programmes de financement et des conditions d’approbation.',
                ],
                [
                  '02',
                  'Recherche intelligente',
                  'Identification des véhicules prometteurs dans l’inventaire du concessionnaire.',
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
