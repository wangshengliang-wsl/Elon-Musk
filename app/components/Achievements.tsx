'use client';

import {useTranslations} from 'next-intl';
import styles from './Achievements.module.css'

export default function Achievements() {
  const t = useTranslations('achievements');
  
  const achievements = [
    {
      title: t('reusable.title'),
      description: t('reusable.description'),
      icon: '🚀'
    },
    {
      title: t('starlink.title'),
      description: t('starlink.description'),
      icon: '🛰️'
    },
    {
      title: t('ev.title'),
      description: t('ev.description'),
      icon: '⚡'
    },
    {
      title: t('fsd.title'),
      description: t('fsd.description'),
      icon: '🤖'
    },
    {
      title: t('ai.title'),
      description: t('ai.description'),
      icon: '🧠'
    },
    {
      title: t('honors.title'),
      description: t('honors.description'),
      icon: '🏆'
    }
  ]

  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{t('title')}</h2>
      <div className={styles.achievementGrid}>
        {achievements.map((item, index) => (
          <div key={index} className={styles.achievementCard}>
            <div className={styles.icon}>{item.icon}</div>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.description}>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

