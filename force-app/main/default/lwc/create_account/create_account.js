import { LightningElement, track } from 'lwc';
import createVolunteer from '@salesforce/apex/VolunteerController.createVolunteer';
import { NavigationMixin } from 'lightning/navigation';

export default class Create_account extends NavigationMixin(LightningElement) {
    @track firstName = '';
    @track lastName = '';
    @track email = '';
    @track password = '';
    @track confirmPassword = '';

    handleFirstName(event) { this.firstName = event.target.value; }
    handleLastName(event) { this.lastName = event.target.value; }
    handleEmail(event) { this.email = event.target.value; }
    handlePassword(event) { this.password = event.target.value; }
    handleConfirmPassword(event) { this.confirmPassword = event.target.value; }

    handleRegister() {
        if (this.password !== this.confirmPassword) {
            alert('Passwords do not match.');
            return;
        }
        createVolunteer({
            firstName: this.firstName,
            lastName: this.lastName,
            email: this.email,
            password: this.password
        })
        .then(() => {
            alert('Account created successfully!');
            this.firstName = '';
            this.lastName = '';
            this.email = '';
            this.password = '';
            this.confirmPassword = '';
        })
        .catch(error => {
            console.error(error);
            alert('Error creating account');
        });
    }

    handleContinue() {
    this[NavigationMixin.Navigate]({
        type: 'standard__navItemPage',
        attributes: {
            apiName: 'ngoDisplayed' // Make sure this is the *correct* Lightning App Page label API name
        }
    }, false);
}

}
