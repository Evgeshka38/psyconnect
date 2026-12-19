import { IconStarFilled } from '@tabler/icons-react';

import type { Review } from '@/types/psychologist';

import styles from './ReviewItem.module.css';

interface ReviewItemProps {
  review: Review;
}

export default function ReviewItem({ review }: ReviewItemProps) {
  return (
    <article className={styles.review}>
      <div className={styles.header}>
        <div className={styles.avatar} aria-hidden="true">
          {review.reviewer.charAt(0).toUpperCase()}
        </div>

        <div className={styles.info}>
          <h4 className={styles.name}>{review.reviewer}</h4>

          <div className={styles.rating}>
            <IconStarFilled size={14} aria-hidden="true" />
            <span>{review.rating.toFixed(1)}</span>
          </div>
        </div>
      </div>

      <p className={styles.comment}>{review.comment}</p>
    </article>
  );
}
