import Script from "next/script";

// Consent Mode v2: in UE/UK/Svizzera il tracciamento parte "negato" finché
// l'utente non dà il consenso (il banner CMP di Google aggiorna lo stato).
const EEA = "AT,BE,BG,HR,CY,CZ,DK,EE,FI,FR,DE,GR,HU,IE,IT,LV,LT,LU,MT,NL,PL,PT,RO,SK,SI,ES,SE,IS,LI,NO,GB,CH"
  .split(",")
  .map((c) => `'${c}'`)
  .join(",");

export default function GoogleAnalytics({ id }: { id: string }) {
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('consent','default',{
            ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',
            region:[${EEA}],wait_for_update:500
          });
          // Se il visitatore ha già scelto in una visita precedente (banner cookie), riapplica
          // subito quella scelta: il default sopra riparte "negato" ad ogni caricamento pagina.
          try {
            var saved = localStorage.getItem('gfh_cookie_consent');
            if (saved === 'granted' || saved === 'denied') {
              gtag('consent','update',{ad_storage:saved,analytics_storage:saved,ad_user_data:saved,ad_personalization:saved});
            }
          } catch (e) {}
          gtag('js', new Date());
          gtag('config','${id}');
        `}
      </Script>
    </>
  );
}
