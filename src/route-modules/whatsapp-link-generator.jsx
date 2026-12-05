import SeoPage from '../pages/SeoPage';
import WhatsAppLinkTool from '../components/tools/WhatsAppLinkTool';
import page from '../content/seo-pages/whatsapp-link-generator.js';
export default function Route() {
  return (
    <SeoPage lang="ar" page={page}>
      <WhatsAppLinkTool lang="ar" />
    </SeoPage>
  );
}
