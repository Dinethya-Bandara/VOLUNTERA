import { LightningElement, track, wire } from 'lwc';
import getNGORecords from '@salesforce/apex/NGOController.getNGORecords';

export default class ngosDisplayed extends LightningElement {
    @track ngos;
    @track error;

    @wire(getNGORecords)
    wiredNGOs({ error, data }) {
        if (data) {
            this.ngos = data;
            this.error = undefined;
        } else if (error) {
            this.error = error.body.message;
            this.ngos = undefined;
        }
    }
}
