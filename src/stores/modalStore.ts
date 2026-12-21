import { create } from 'zustand';
import type { PsychologistPreview } from '@/types/psychologist';

type ModalType = 'login' | 'register' | 'booking';

interface ModalState {
  activeModal: ModalType | null;
  selectedPsychologist: PsychologistPreview | null;

  openModal: (modal: 'login' | 'register') => void;
  openBooking: (psychologist: PsychologistPreview) => void;
  closeModal: () => void;
}

export const useModalStore = create<ModalState>((set) => ({
  activeModal: null,
  selectedPsychologist: null,

  openModal: (modal) =>
    set({
      activeModal: modal,
      selectedPsychologist: null,
    }),

  openBooking: (psychologist) =>
    set({
      activeModal: 'booking',
      selectedPsychologist: psychologist,
    }),

  closeModal: () =>
    set({
      activeModal: null,
      selectedPsychologist: null,
    }),
}));
