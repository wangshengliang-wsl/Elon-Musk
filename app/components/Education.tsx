'use client';

import {useTranslations} from 'next-intl';
import styles from './Education.module.css'

export default function Education() {
  const t = useTranslations('education');
  
  const educationData = [
    {
      year: t('period1'),
      school: t('school1'),
      degree: t('degree1')
    },
    {
      year: t('period2'),
      school: t('school2'),
      degree: t('degree2')
    },
    {
      year: t('period3'),
      school: t('school3'),
      degree: t('degree3')
    }
  ]

  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{t('title')}</h2>
      <div className={styles.timeline}>
        {educationData.map((item, index) => (
          <div key={index} className={styles.timelineItem}>
            <div className={styles.timelineMarker}></div>
            <div className={styles.timelineContent}>
              <div className={styles.year}>{item.year}</div>
              <h3 className={styles.school}>{item.school}</h3>
              <p className={styles.degree}>{item.degree}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

