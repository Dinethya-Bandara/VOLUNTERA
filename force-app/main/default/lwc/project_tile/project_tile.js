import { LightningElement, api } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class ProjectTile extends NavigationMixin(LightningElement) {
    @api projects; // Expects an array of project records

    handleSeeMore(event) {
        const projectId = event.currentTarget.dataset.id;
        this[NavigationMixin.Navigate]({
            type: 'standard__component',
            attributes: {
                componentName: 'c__detail_page' // Replace with your actual detail page LWC name
            },
            state: {
                c__projectId: projectId
            }
        });
    }
}
