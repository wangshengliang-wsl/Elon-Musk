'use client';

import {useTranslations} from 'next-intl';
import styles from './BasicInfo.module.css'

export default function BasicInfo() {
  const t = useTranslations('basicInfo');
  
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{t('title')}</h2>
      <div className={styles.card}>
        <div className={styles.infoGrid}>
          <div className={styles.infoItem}>
            <span className={styles.label}>{t('fullName')}</span>
            <span className={styles.value}>{t('fullNameValue')}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.label}>{t('birthDate')}</span>
            <span className={styles.value}>{t('birthDateValue')}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.label}>{t('nationality')}</span>
            <span className={styles.value}>{t('nationalityValue')}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.label}>{t('achievement')}</span>
            <span className={styles.value}>{t('achievementValue')}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

