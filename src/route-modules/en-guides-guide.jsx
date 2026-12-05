import { useParams } from 'react-router';
import SeoPage from '../pages/SeoPage';
import { GUIDES_HUB, GUIDE_PAGES } from '../content/seo-pages/guides.js';
export default function Route() {
  const { guide } = useParams();
  return <SeoPage lang="en" page={GUIDE_PAGES[guide]} parent={GUIDES_HUB} />;
}
