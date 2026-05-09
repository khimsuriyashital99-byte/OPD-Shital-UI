import { Injectable } from '@angular/core';
import { Appointment, Consultation, Patient } from './models';

@Injectable({
  providedIn: 'root'
})
export class OpdService {
  private patients: Patient[] = [];
  private appointments: Appointment[] = [];
  private consultations: Consultation[] = [];
  private nextPatientId = 1;
  private nextAppointmentId = 1;
  private nextConsultationId = 1;

  getAvailableDoctors(): string[] {
    return ['Dr. Mehta', 'Dr. Rao', 'Dr. Kapoor', 'Dr. Kumar'];
  }

  addPatient(patient: Omit<Patient, 'id' | 'createdAt'>): Patient {
    const newPatient: Patient = {
      ...patient,
      id: this.nextPatientId++,
      createdAt: new Date().toISOString()
    };
    this.patients.unshift(newPatient);
    return newPatient;
  }

  getPatients(): Patient[] {
    return [...this.patients];
  }

  searchPatients(query: string): Patient[] {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return this.getPatients();
    }
    return this.patients.filter(p =>
      p.name.toLowerCase().includes(normalized) || p.phone.includes(normalized)
    );
  }

  bookAppointment(appointment: Omit<Appointment, 'id' | 'status' | 'patientName'>): Appointment {
    const patient = this.patients.find(p => p.id === appointment.patientId);
    const newAppointment: Appointment = {
      ...appointment,
      id: this.nextAppointmentId++,
      status: 'Booked',
      patientName: patient ? patient.name : 'Unknown'
    };
    this.appointments.unshift(newAppointment);
    return newAppointment;
  }

  getAppointments(): Appointment[] {
    return [...this.appointments];
  }

  getTodayAppointments(): Appointment[] {
    const today = new Date().toISOString().slice(0, 10);
    return this.appointments.filter(a => a.date === today);
  }

  getPendingAppointments(): Appointment[] {
    return this.appointments.filter(a => a.status === 'Booked');
  }

  getAppointmentById(id: number): Appointment | undefined {
    return this.appointments.find(a => a.id === id);
  }

  completeConsultation(appointmentId: number, vitals: string, notes: string): Consultation | undefined {
    const appointment = this.getAppointmentById(appointmentId);
    if (!appointment || appointment.status === 'Completed') {
      return undefined;
    }
    const consultation: Consultation = {
      id: this.nextConsultationId++,
      appointmentId,
      patientId: appointment.patientId,
      vitals,
      notes,
      completedAt: new Date().toISOString()
    };
    this.consultations.unshift(consultation);
    appointment.status = 'Completed';
    appointment.consultationId = consultation.id;
    return consultation;
  }

  getConsultations(): Consultation[] {
    return [...this.consultations];
  }

  getConsultationsForPatient(patientId: number): Consultation[] {
    return this.consultations.filter(c => c.patientId === patientId);
  }

  getConsultationByAppointmentId(appointmentId: number): Consultation | undefined {
    return this.consultations.find(c => c.appointmentId === appointmentId);
  }
}
