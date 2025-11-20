'use client';

import {useTranslations} from 'next-intl';
import styles from './Footer.module.css'

export default function Footer() {
  const t = useTranslations('footer');
  
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.content}>
          <p className={styles.quote}>
            "{t('quote')}"
          </p>
          <p className={styles.author}>{t('author')}</p>
          <div className={styles.divider}></div>
          <p className={styles.copyright}>
            {t('copyright')}
          </p>
        </div>
      </div>
    </footer>
  )
}

