import Script from 'next/script';

const DEFAULT_GTM_ID = 'GTM-MZ6L9Q6Q';

type GoogleTagManagerProps = {
  gtmId?: string;
};

/**
 * Loads Google Tag Manager and initializes `window.dataLayer` / `gtag`
 * using Next.js `Script` with `afterInteractive` to avoid blocking rendering.
 */
export function GoogleTagManager({
  gtmId = process.env.NEXT_PUBLIC_GTM_ID ?? DEFAULT_GTM_ID,
}: GoogleTagManagerProps) {
  if (!gtmId) {
    return null;
  }

  return (
    <>
      <Script id="gtag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        `}
      </Script>
      <Script
        id="gtm-script"
        src={`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`}
        strategy="afterInteractive"
      />
    </>
  );
}
