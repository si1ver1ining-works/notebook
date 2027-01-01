import Script from 'next/script';
import React from 'react';

interface GoogleAnalyticsType {
    trackingId: string;
}

const GoogleAnalytics = ({ trackingId }: GoogleAnalyticsType) => (
    <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${trackingId}`} strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
            {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${trackingId}');
            `}
        </Script>
    </>
);

export default GoogleAnalytics;
