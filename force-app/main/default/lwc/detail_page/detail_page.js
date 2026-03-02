import { LightningElement, track } from 'lwc';
import getProjectById from '@salesforce/apex/ProjectController.getProjectById';
import submitFeedback from '@salesforce/apex/FeedbackController.submitFeedback';

export default class DetailPage extends LightningElement {
    @track project = {};
    @track feedback = '';
    @track volunteerId = ''; // Retrieve from session or context
    projectId = '';

    connectedCallback() {
        // Get projectId from navigation state or URL
        // this.projectId = ...;
        this.loadProject();
    }

    loadProject() {
        getProjectById({ projectId: this.projectId })
        .then(data => {
            this.project = data;
        })
        .catch(error => {
            console.error('Error loading project:', error);
        });
    }

    handleFeedbackChange(event) {
        this.feedback = event.target.value;
    }

    handleRegister() {
        if (!this.feedback) {
            alert('Please enter your feedback.');
            return;
        }
        submitFeedback({
            volunteerId: this.volunteerId,
            projectId: this.projectId,
            comments: this.feedback
        })
        .then(() => {
            alert('Registered and feedback submitted!');
            this.feedback = '';
        })
        .catch(error => {
            console.error('Error submitting feedback:', error);
            alert('Error submitting feedback');
        });
    }
}
