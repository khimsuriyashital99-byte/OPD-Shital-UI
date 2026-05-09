import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';

@Component({
    selector: 'app-appointment',
    templateUrl: './appointment.component.html',
    styleUrls: ['./appointment.component.scss']
})
export class AppointmentComponent implements OnInit {
    patients: any[] = [];
    doctors = ['Dr. Mehta', 'Dr. Rao', 'Dr. Kapoor', 'Dr. Kumar'];
    appointments: any[] = [];
    appointment = {
        patient: null,
        doctorName: '',
        appointmentTime: '',
        status: 'BOOKED'
    };

    constructor(private api: ApiService) { }

    ngOnInit(): void {
        this.loadPatients();
        this.loadAppointments();
    }

    loadPatients() {
        this.api.getPatients().subscribe((res: any) => {
            this.patients = res;
        }, error => console.error('Error loading patients', error));
    }

    loadAppointments() {
        this.api.getAppointments().subscribe((res: any) => {
            this.appointments = res;
        }, error => console.error('Error loading appointments', error));
    }

    saveAppointment() {
        this.api.addAppointment(this.appointment).subscribe(() => {
            this.loadAppointments();
            this.appointment = {
                patient: null,
                doctorName: '',
                appointmentTime: '',
                status: 'BOOKED'
            };
        }, error => console.error('Error booking appointment', error));
    }
}
