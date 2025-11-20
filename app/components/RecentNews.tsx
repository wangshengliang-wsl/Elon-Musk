'use client';

import {useTranslations} from 'next-intl';
import styles from './RecentNews.module.css'

export default function RecentNews() {
  const t = useTranslations('recentNews');
  
  const newsData = [
    {
      title: t('starship.title'),
      content: t('starship.content'),
      date: t('starship.date')
    },
    {
      title: t('xplatform.title'),
      content: t('xplatform.content'),
      date: t('xplatform.date')
    },
    {
      title: t('robotaxi.title'),
      content: t('robotaxi.content'),
      date: t('robotaxi.date')
    },
    {
      title: t('xaiExpansion.title'),
      content: t('xaiExpansion.content'),
      date: t('xaiExpansion.date')
    }
  ]

  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{t('title')}</h2>
      <p className={styles.subtitle}>{t('subtitle')}</p>
      <div className={styles.newsGrid}>
        {newsData.map((item, index) => (
          <div key={index} className={styles.newsCard}>
            <div className={styles.date}>{item.date}</div>
            <h3 className={styles.newsTitle}>{item.title}</h3>
            <p className={styles.newsContent}>{item.content}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

