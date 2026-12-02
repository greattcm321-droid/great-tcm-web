import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { buildBookingWhatsAppUrl } from '../../services/whatsapp';

export const FloatingWhatsApp: React.FC = () => {
  const { language, t } = useLanguage();
  const href = buildBookingWhatsAppUrl({ language });

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.common.whatsappBook}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-pine hover:bg-pine-dark text-white shadow-elevated border border-bronze/40 transition-all duration-200 hover:-translate-y-0.5"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
      </span>
      <MessageCircle className="w-5 h-5" />
      <span className="text-sm font-medium hidden sm:inline">{t.common.whatsappBook}</span>
    </a>
  );
};
