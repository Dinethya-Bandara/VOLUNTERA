

import { LightningElement } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class LandingPage extends NavigationMixin(LightningElement) {
    logoUrl = '/resource/volunteraLogo';

    navigateToLanding() {
        this[NavigationMixin.Navigate]({
            type: 'standard__navItemPage',
            attributes: {
                apiName: 'create_account'
            }
        });
    }
}

