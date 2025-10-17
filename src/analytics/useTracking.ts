export function useTracking() {
    
    const dataLayer = (window as any).dataLayer;

    const pushToDataLayer = (eventData: Record<string, any>) => {
        if (!dataLayer) {
            console.error('dataLayer not found. GTM tracking skipped.', eventData);
            return; 
        }
        
        dataLayer.push(eventData);
        console.log('GTM Event Fired:', eventData);
    };

    const trackConversionEvent = (value: number) => {
        pushToDataLayer({
            event: 'conversion_lead', 
            event_category: 'Lead',
            event_label: 'Join_Button_Click',
            value: value,
            currency: 'USD'
        });
    };

    return {
        pushToDataLayer,
        trackConversionEvent
    };
}