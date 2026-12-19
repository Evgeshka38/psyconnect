'use client';

import { useId, useState } from 'react';
import Image from 'next/image';

import {
  IconBriefcase,
  IconChevronDown,
  IconGift,
  IconHeart,
  IconHeartFilled,
  IconWorld,
  IconStar,
  IconUser,
} from '@tabler/icons-react';

import ReviewItem from '@/components/ReviewItem/ReviewItem';

import { useFavoritesStore } from '@/stores/favoritesStore';

import type { Psychologist } from '@/types/psychologist';

import styles from './PsychologistCard.module.css';

interface PsychologistCardProps {
  psychologist: Psychologist;
  onToggleFavorite?: (psychologist: Psychologist) => void;
  onBookSession?: (psychologist: Psychologist) => void;
}

const languageCodes: Record<string, string> = {
  english: 'EN',
  ukrainian: 'UA',
  german: 'DE',
  french: 'FR',
  spanish: 'ES',
  italian: 'IT',
  polish: 'PL',
  russian: 'RU',
};

export default function PsychologistCard({
  psychologist,
  onToggleFavorite,
  onBookSession,
}: PsychologistCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const detailsId = useId();

  const isFavorite = useFavoritesStore((state) => state.ids.includes(psychologist._id));

  const {
    name,
    avatar_url,
    specialization,
    approaches,
    languages,
    price_per_hour,
    experience_years,
    rating,
    reviews,
    about,
    conditions,
    initial_consultation,
  } = psychologist;

  const formattedLanguages = languages
    .map((language) => languageCodes[language.trim().toLowerCase()] ?? language)
    .join('/');

  return (
    <article className={styles.card}>
      <div className={styles.topBar}>
        {initial_consultation && (
          <span className={styles.freeBadge}>
            <IconGift size={14} aria-hidden="true" />
            Free first session
          </span>
        )}

        <button
          type="button"
          className={`${styles.favoriteButton} ${isFavorite ? styles.favoriteActive : ''}`}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          aria-pressed={isFavorite}
          disabled={!onToggleFavorite}
          onClick={() => onToggleFavorite?.(psychologist)}
        >
          {isFavorite ? (
            <IconHeartFilled size={24} aria-hidden="true" />
          ) : (
            <IconHeart size={24} stroke={1.5} aria-hidden="true" />
          )}
        </button>
      </div>

      <div className={styles.profile}>
        <div className={styles.avatar}>
          {avatar_url && !imageError ? (
            <Image
              src={avatar_url}
              alt={name}
              width={80}
              height={80}
              unoptimized
              className={styles.avatarImage}
              onError={() => setImageError(true)}
            />
          ) : (
            <IconUser size={36} aria-hidden="true" />
          )}
        </div>

        <div className={styles.profileInfo}>
          <h2 className={styles.name}>{name}</h2>

          <ul className={styles.metadata}>
            <li className={styles.metaItem}>
              <IconStar size={14} className={styles.ratingIcon} aria-hidden="true" />

              <span className={styles.rating}>{rating.toFixed(1)}</span>
            </li>

            <li className={styles.metaItem}>
              <IconBriefcase size={14} aria-hidden="true" />

              <span>{experience_years} yrs exp.</span>
            </li>

            <li className={styles.metaItem}>
              <IconWorld size={14} aria-hidden="true" />

              <span>{formattedLanguages}</span>
            </li>
          </ul>

          <ul className={styles.specializations}>
            {specialization.map((item) => (
              <li key={item} className={styles.specialization}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className={`${styles.about} ${isExpanded ? styles.aboutExpanded : ''}`}>{about}</p>

      <ul className={styles.conditions}>
        {conditions.map((condition) => (
          <li key={condition} className={styles.condition}>
            {condition}
          </li>
        ))}
      </ul>

      <div id={detailsId} hidden={!isExpanded}>
        {isExpanded && (
          <div className={styles.details}>
            {approaches.length > 0 && (
              <div className={styles.approaches}>
                <h3 className={styles.detailsTitle}>Therapeutic Approaches</h3>

                <ul className={styles.specializations}>
                  {approaches.map((approach) => (
                    <li key={approach} className={styles.specialization}>
                      {approach}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {reviews.length > 0 && (
              <div className={styles.reviews}>
                <h3 className={styles.detailsTitle}>Reviews</h3>

                <ul className={styles.reviewList}>
                  {reviews.map((review, index) => (
                    <li key={`${review.reviewer}-${index}`}>
                      <ReviewItem review={review} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      <div className={styles.footer}>
        <p className={styles.price}>
          <span className={styles.priceValue}>${price_per_hour}</span>

          <span className={styles.priceLabel}>/ session</span>
        </p>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.readMoreButton}
            aria-expanded={isExpanded}
            aria-controls={detailsId}
            onClick={() => setIsExpanded((prev) => !prev)}
          >
            {isExpanded ? 'Read less' : 'Read more'}

            <IconChevronDown
              size={16}
              aria-hidden="true"
              className={`${styles.chevron} ${isExpanded ? styles.chevronExpanded : ''}`}
            />
          </button>

          <button
            type="button"
            className={styles.bookButton}
            disabled={!onBookSession}
            onClick={() => onBookSession?.(psychologist)}
          >
            Book a session
          </button>
        </div>
      </div>
    </article>
  );
}
