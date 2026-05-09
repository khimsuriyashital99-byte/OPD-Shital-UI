import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../api.service';

@Component({
    selector: 'app-consultation',
    templateUrl: './consultation.component.html',
    styleUrls: ['./consultation.component.scss']
})
export class ConsultationComponent implements OnInit {
    appointments: any[] = [];
    consultations: any[] = [];
    consultationForm = this.fb.group({
        appointmentId: [null, Validators.required],
        bloodPressure: ['', Validators.required],
        temperature: ['', Validators.required],
        notes: ['', Validators.required]
    });
    alert = '';

    constructor(
        private fb: FormBuilder,
        private api: ApiService
    ) { }

    ngOnInit(): void {
        this.loadBookedAppointments();
        this.loadConsultations();
    }

    loadBookedAppointments(): void {
        this.api.getAppointments().subscribe((data: any) => {
            this.appointments = data.filter((a: any) => a.status === 'BOOKED' || a.status === 'Booked');
        }, error => console.error('Error loading appointments', error));
    }

    loadConsultations(): void {
        this.api.getConsultations().subscribe((data: any) => {
            this.consultations = data;
        }, error => console.error('Error loading consultations', error));
    }

    submit(): void {
        if (this.consultationForm.invalid) {
            this.consultationForm.markAllAsTouched();
            return;
        }

        const formValue = this.consultationForm.value;
        this.api.addConsultation({
            appointment: { id: Number(formValue.appointmentId) },
            bloodPressure: formValue.bloodPressure ?? '',
            temperature: formValue.temperature ?? '',
            notes: formValue.notes ?? ''
        }).subscribe(() => {
            this.alert = 'Consultation saved successfully.';
            this.consultationForm.reset();
            this.consultationForm.patchValue({ appointmentId: null });
            this.loadBookedAppointments();
            this.loadConsultations();
            setTimeout(() => this.alert = '', 2500);
        }, (error: any) => {
            this.alert = error?.error?.message || 'Could not save consultation. Please try again.';
            console.error('Error saving consultation', error);
        });
    }
}
