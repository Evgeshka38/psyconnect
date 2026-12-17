export interface BookingFormValues {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
}

export interface AppointmentPayload {
  name: string;
  email: string;
  phone: string;
  date: string;
  psychologistId: string;
}
