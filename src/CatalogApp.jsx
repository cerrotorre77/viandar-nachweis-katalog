import '@fontsource-variable/lexend';
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import './preflight.css';
import './styles.css';

/**
 * Einstieg des Katalogs, Ausgabe VIANDAR Consulting.
 *
 * Der Katalog bringt rund zwanzig eigene Seiten mit und bleibt deshalb bei
 * seinem eigenen Router. Ein HashRouter hält die Pfadhoheit beim TanStack
 * Router der Demos-App: Dort bleibt die Adresse `/ecosystem-catalog`, alles
 * dahinter steht im Fragment und führt zu keinem Neuaufbau der Route.
 *
 * Die Klasse `heidi-catalog` kapselt die mitgebrachten Styles, damit sie sich
 * mit Tailwind nicht in die Quere kommen.
 */
export default function CatalogApp() {
  return (
    <div className="heidi-catalog">
      <HashRouter>
        <App />
      </HashRouter>
    </div>
  );
}
