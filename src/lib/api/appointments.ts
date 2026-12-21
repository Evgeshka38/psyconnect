import { api } from './api';
import type { AppointmentPayload } from '@/types/appointment';

export async function createAppointment(payload: AppointmentPayload): Promise<void> {
  await api.post('/appointments', payload);
}
