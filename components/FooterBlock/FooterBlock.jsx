// components/Footer.jsx
import styles from './FooterBlock.module.scss';
import { useEffect } from 'react';

export default function Footer() {
  useEffect(() => {
    // Import html2pdf only on the client-side
    if (typeof window !== 'undefined') {
      import('html2pdf.js');
    }
  }, []);

  const handlePDFDownload = async () => {
    const html2pdf = (await import('html2pdf.js')).default;

    const element = document.body;

    const opt = {
      margin:       0.5,
      filename:     'kerala-tourism.pdf',
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2 },
      jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save();
  };

  return (
    <footer className={styles.footer}>
      <p>&copy; 2025 Kerala Tourism | All rights reserved</p>
      <button onClick={handlePDFDownload} className={styles.downloadBtn}>
        📄 Download as PDF
      </button>
    </footer>
  );
}
