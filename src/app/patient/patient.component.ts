import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';

@Component({
    selector: 'app-patient',
    templateUrl: './patient.component.html',
    styleUrls: ['./patient.component.scss']
})
export class PatientComponent implements OnInit {
    patients: any[] = [];
    genders = ['Male', 'Female', 'Other'];
    patient = {
        name: '',
        gender: 'Male',
        age: '',
        phone: ''
    };

    constructor(private api: ApiService) { }

    ngOnInit(): void {
        this.loadPatients();
    }

    savePatient() {
        this.api.addPatient(this.patient).subscribe(() => {
            this.loadPatients();
            this.patient = {
                name: '',
                gender: '',
                age: '',
                phone: ''
            };
        }, error => console.error('Error adding patient', error));
    }

    loadPatients() {
        this.api.getPatients().subscribe((res: any) => {
            this.patients = res;
        }, error => console.error('Error loading patients', error));
    }
}
