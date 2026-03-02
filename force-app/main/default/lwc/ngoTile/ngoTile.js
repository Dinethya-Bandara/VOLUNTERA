import { LightningElement, api } from 'lwc';

export default class OpportunityCard extends LightningElement {
    @api name;

    handleFindOpportunities() {
        // You can customize this behavior (e.g., navigation)
        const event = new CustomEvent('findopportunity', {
            detail: { name: this.name }
        });
        this.dispatchEvent(event);
    }
}
