import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class ApiService {

    baseUrl = 'http://localhost:8080/api';

    constructor(private http: HttpClient) { }

    // Patient APIs
    getPatients() {
        return this.http.get(`${this.baseUrl}/patients`);
    }

    addPatient(data: any) {
        return this.http.post(`${this.baseUrl}/patients`, data);
    }

    searchPatients(keyword: string) {
        return this.http.get(`${this.baseUrl}/patients/search`, { params: { keyword } });
    }

    // Appointment APIs
    getAppointments() {
        return this.http.get(`${this.baseUrl}/appointments`);
    }

    addAppointment(data: any) {
        return this.http.post(`${this.baseUrl}/appointments`, data);
    }

    // Consultation APIs
    getConsultations() {
        return this.http.get(`${this.baseUrl}/consultations`);
    }

    addConsultation(data: any) {
        return this.http.post(`${this.baseUrl}/consultations`, data);
    }
}
