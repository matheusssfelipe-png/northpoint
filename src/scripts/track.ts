// Eventos de conversão do site.
// 1) Sempre vão para o dataLayer (útil para GA4/GTM).
// 2) Os eventos mapeados em site.analytics.adsConversions disparam a conversão do Google Ads.
import { site } from '../data/site';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: string, params: Record<string, string> = {}) {
  (window.dataLayer ??= []).push({ event, ...params });

  const sendTo = site.analytics.adsConversions[event];
  if (sendTo && typeof window.gtag === 'function') {
    window.gtag('event', 'conversion', {
      send_to: sendTo,
      value: 1.0,
      currency: 'BRL',
      // Garante o envio mesmo se a pessoa sair da página logo em seguida (ex.: abrir o WhatsApp).
      transport_type: 'beacon',
    });
  }
}
