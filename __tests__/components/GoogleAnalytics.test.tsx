import React from 'react';
import { render } from '@testing-library/react';
import GoogleAnalytics from '../../app/components/GoogleAnalytics';

describe('GoogleAnalytics', () => {
    const trackingId = 'G-XXXXXXXXXX';
    
    test('Google Analyticsのスクリプトが正しくレンダリングされる', () => {
        render(<GoogleAnalytics trackingId={trackingId} />);

        const scriptTag = document.querySelector(`script[src="https://www.googletagmanager.com/gtag/js?id=${trackingId}"]`);
        expect(scriptTag).toBeInTheDocument();

        const inlineScript = document.querySelector('script#google-analytics');
        expect(inlineScript).toBeInTheDocument();
        expect(inlineScript?.textContent).toContain(`gtag('config', '${trackingId}')`);
    });
});
