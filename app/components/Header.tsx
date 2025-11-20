'use client';

import {useTranslations} from 'next-intl';
import styles from './Header.module.css'
import LanguageSwitcher from './LanguageSwitcher';

export default function Header() {
  const t = useTranslations('header');
  
  return (
    <header className={styles.header}>
      <LanguageSwitcher />
      <div className={styles.overlay}>
        <div className="container">
          <h1 className={styles.title}>{t('title')}</h1>
          <p className={styles.subtitle}>{t('subtitle')}</p>
          <div className={styles.tagline}>
            <span>{t('companies.spacex')}</span>
            <span>{t('companies.tesla')}</span>
            <span>{t('companies.x')}</span>
            <span>{t('companies.xai')}</span>
            <span>{t('companies.neuralink')}</span>
          </div>
        </div>
      </div>
    </header>
  )
}

