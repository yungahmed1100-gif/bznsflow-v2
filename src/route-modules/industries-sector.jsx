import { useParams } from 'react-router';
import SeoPage from '../pages/SeoPage';
import { INDUSTRIES_HUB, SECTOR_PAGES } from '../content/seo-pages/industries.js';
export default function Route() {
  const { sector } = useParams();
  return <SeoPage lang="ar" page={SECTOR_PAGES[sector]} parent={INDUSTRIES_HUB} />;
}
