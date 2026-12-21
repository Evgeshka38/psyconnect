import styles from './SkeletonCard.module.css';

export default function SkeletonCard() {
  return (
    <article className={styles.card} aria-hidden="true">
      <div className={styles.topBar}>
        <div className={styles.badge} />

        <div className={styles.favorite} />
      </div>

      <div className={styles.profile}>
        <div className={styles.avatar} />

        <div className={styles.profileInfo}>
          <div className={styles.name} />

          <div className={styles.metadata}>
            <div className={styles.rating} />
            <div className={styles.experience} />
            <div className={styles.language} />
          </div>

          <div className={styles.tags}>
            <div className={styles.tag} />
            <div className={styles.tag} />
            <div className={styles.tag} />
          </div>
        </div>
      </div>

      <div className={styles.description}>
        <div className={styles.descriptionLine} />

        <div className={styles.descriptionLineShort} />
      </div>

      <div className={styles.conditions}>
        <div className={styles.condition} />
        <div className={styles.condition} />
        <div className={styles.condition} />
      </div>

      <div className={styles.footer}>
        <div className={styles.price} />

        <div className={styles.actions}>
          <div className={styles.readMore} />

          <div className={styles.bookButton} />
        </div>
      </div>
    </article>
  );
}
