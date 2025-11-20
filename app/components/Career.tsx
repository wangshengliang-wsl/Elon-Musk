'use client';

import {useTranslations} from 'next-intl';
import styles from './Career.module.css'

export default function Career() {
  const t = useTranslations('career');
  
  const careerData = [
    {
      year: t('zip2.period'),
      company: t('zip2.company'),
      position: t('zip2.position'),
      achievements: [
        t('zip2.achievement1'),
        t('zip2.achievement2')
      ]
    },
    {
      year: t('paypal.period'),
      company: t('paypal.company'),
      position: t('paypal.position'),
      achievements: [
        t('paypal.achievement1'),
        t('paypal.achievement2')
      ]
    },
    {
      year: t('spacex.period'),
      company: t('spacex.company'),
      position: t('spacex.position'),
      achievements: [
        t('spacex.achievement1'),
        t('spacex.achievement2'),
        t('spacex.achievement3')
      ]
    },
    {
      year: t('tesla.period'),
      company: t('tesla.company'),
      position: t('tesla.position'),
      achievements: [
        t('tesla.achievement1'),
        t('tesla.achievement2')
      ]
    },
    {
      year: t('openai.period'),
      company: t('openai.company'),
      position: t('openai.position'),
      achievements: [
        t('openai.achievement1')
      ]
    },
    {
      year: t('boring.period'),
      company: t('boring.company'),
      position: t('boring.position'),
      achievements: [
        t('boring.achievement1'),
        t('boring.achievement2')
      ]
    },
    {
      year: t('twitter.period'),
      company: t('twitter.company'),
      position: t('twitter.position'),
      achievements: [
        t('twitter.achievement1'),
        t('twitter.achievement2')
      ]
    },
    {
      year: t('xai.period'),
      company: t('xai.company'),
      position: t('xai.position'),
      achievements: [
        t('xai.achievement1'),
        t('xai.achievement2')
      ]
    }
  ]

  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{t('title')}</h2>
      <div className={styles.careerGrid}>
        {careerData.map((item, index) => (
          <div key={index} className={styles.careerCard}>
            <div className={styles.cardHeader}>
              <div className={styles.year}>{item.year}</div>
              <h3 className={styles.company}>{item.company}</h3>
              <p className={styles.position}>{item.position}</p>
            </div>
            <div className={styles.achievements}>
              {item.achievements.map((achievement, i) => (
                <div key={i} className={styles.achievement}>
                  <span className={styles.bullet}>▸</span>
                  <span>{achievement}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

