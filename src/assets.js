/**
 * Markenzeichen. Die Dateien werden vom Bundler eingebunden, im
 * Einzeldatei-Build landen sie als Data-URI direkt im HTML, sodass die
 * Anwendung ohne Server und ohne Begleitdateien läuft.
 */
import heidi from './assets/heidi-logo.png';
import viandar from './assets/viandar-berg.png';
import viandarLogo from './assets/viandar-logo.png';
import eduid from './assets/switch-edu-id.png';
import bund from './assets/logo-bund.webp';
import dvs from './assets/logo-dvs.webp';
import didas from './assets/logo-didas.webp';
// Bildschirme der Heidi Wallet, Personendaten unkenntlich gemacht
import heidi_start from './assets/heidi-wallet/start.webp';
import heidi_nachweise from './assets/heidi-wallet/nachweise.webp';
import heidi_signaturen from './assets/heidi-wallet/signaturen.webp';
import heidi_sign_request from './assets/heidi-wallet/sign-request.webp';
import heidi_sign_done from './assets/heidi-wallet/sign-done.webp';

export default {
  heidi,
  viandar,
  viandarLogo,
  eduid,
  bund,
  dvs,
  didas,
  heidi_start,
  heidi_nachweise,
  heidi_signaturen,
  heidi_sign_request,
  heidi_sign_done,
};
