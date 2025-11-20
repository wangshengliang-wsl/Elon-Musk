'use client';

import {useTranslations} from 'next-intl';
import styles from './Skills.module.css'

export default function Skills() {
  const t = useTranslations('skills');
  
  const skills = [
    t('skill1'),
    t('skill2'),
    t('skill3'),
    t('skill4'),
    t('skill5'),
    t('skill6')
  ]

  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{t('title')}</h2>
      <div className={styles.skillsContainer}>
        {skills.map((skill, index) => (
          <div key={index} className={styles.skillTag}>
            <span className={styles.skillNumber}>{String(index + 1).padStart(2, '0')}</span>
            <span className={styles.skillName}>{skill}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

