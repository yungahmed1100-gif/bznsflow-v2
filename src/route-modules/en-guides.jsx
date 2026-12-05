import SeoPage from '../pages/SeoPage';
import { GUIDES_HUB, GUIDE_PAGES } from '../content/seo-pages/guides.js';
const childPages = GUIDES_HUB.children.map(path => GUIDE_PAGES[path.split('/').pop()]);
export default function Route() {
  return <SeoPage lang="en" page={GUIDES_HUB} childPages={childPages} />;
}
