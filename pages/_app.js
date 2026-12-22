import '@fontsource-variable/dm-sans';
import '@fontsource/caveat';
import '../styles/globals.css';
import '../styles/bootstrap-custom.scss';
import '../styles/layout.scss';
import '../styles/card.scss';
import '../styles/portfolio.scss';
import { config } from '@fortawesome/fontawesome-svg-core';

config.autoAddCss = false; // Tell Font Awesome to skip adding the CSS automatically since it's being imported above

function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />;
}

export default MyApp;
