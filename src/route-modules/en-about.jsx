import SeoPage from '../pages/SeoPage';
import page from '../content/seo-pages/about.js';
export default function Route() {
  return <SeoPage lang="en" page={page} />;
}
