import { LightningElement, api, wire } from 'lwc';
import getProjects from '@salesforce/apex/ProjectController.getProjects';
import { NavigationMixin } from 'lightning/navigation';

export default class Project_List extends NavigationMixin(LightningElement) {
    @api ngoId;
    projects = [];
    ngoName = 'All Projects';

    @wire(getProjects, { ngoId: '$ngoId' })
    wiredProjects({ data, error }) {
        if (data) {
            this.projects = data;
            if (data.length > 0 && data[0].NGO__r) {
                this.ngoName = data[0].NGO__r.Name;
            }
        } else if (error) {
            console.error('Error retrieving projects:', error);
        }
    }

    handleSeeMore(event) {
        const projectId = event.detail;
        this[NavigationMixin.Navigate]({
            type: 'standard__navItemPage',
            attributes: {
                componentName: 'detail_page'
            },
            state: {
                Project_ID__c: projectId
            }
        });
    }
}
