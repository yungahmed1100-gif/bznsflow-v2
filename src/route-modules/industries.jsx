import SeoPage from '../pages/SeoPage';
import { INDUSTRIES_HUB, SECTOR_PAGES } from '../content/seo-pages/industries.js';
const childPages = INDUSTRIES_HUB.children.map(path => SECTOR_PAGES[path.split('/').pop()]);
export default function Route() {
  return <SeoPage lang="ar" page={INDUSTRIES_HUB} childPages={childPages} />;
}
