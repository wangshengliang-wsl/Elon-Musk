'use client';

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/navigation';
import { useTransition } from 'react';
import styles from './LanguageSwitcher.module.css';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const handleLanguageChange = (newLocale: string) => {
    startTransition(() => {
      router.replace(pathname, { locale: newLocale });
    });
  };

  return (
    <div className={styles.languageSwitcher}>
      <button
        className={`${styles.langButton} ${locale === 'en' ? styles.active : ''}`}
        onClick={() => handleLanguageChange('en')}
        disabled={isPending}
      >
        EN
      </button>
      <button
        className={`${styles.langButton} ${locale === 'zh' ? styles.active : ''}`}
        onClick={() => handleLanguageChange('zh')}
        disabled={isPending}
      >
        中文
      </button>
      <button
        className={`${styles.langButton} ${locale === 'ja' ? styles.active : ''}`}
        onClick={() => handleLanguageChange('ja')}
        disabled={isPending}
      >
        日本語
      </button>
    </div>
  );
}

