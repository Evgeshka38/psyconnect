'use client';

import { useState } from 'react';
import Image from 'next/image';
import { IconUser } from '@tabler/icons-react';

import ModalOverlay from '@/components/ModalOverlay/ModalOverlay';
import BookingForm from '@/components/BookingForm/BookingForm';

import type { PsychologistPreview } from '@/types/psychologist';

import styles from './BookingModal.module.css';

interface BookingModalProps {
  psychologist: PsychologistPreview;
  onClose: () => void;
}

export default function BookingModal({ psychologist, onClose }: BookingModalProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <ModalOverlay title="Book a Session" onClose={onClose} className={styles.modal}>
      <div className={styles.psychologist}>
        <div className={styles.avatar}>
          {psychologist.avatar_url && !imageError ? (
            <Image
              src={psychologist.avatar_url}
              alt={psychologist.name}
              width={48}
              height={48}
              unoptimized
              className={styles.avatarImage}
              onError={() => setImageError(true)}
            />
          ) : (
            <IconUser size={24} aria-hidden="true" />
          )}
        </div>

        <p className={styles.name}>{psychologist.name}</p>
      </div>

      <BookingForm psychologist={psychologist} onClose={onClose} />
    </ModalOverlay>
  );
}
