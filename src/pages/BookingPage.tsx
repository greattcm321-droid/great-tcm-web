import React, { useState } from 'react';
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinic';
import { DOCTORS } from '../data/doctors';
import { SPECIALTIES } from '../data/specialties';
import { useLanguage } from '../context/LanguageContext';
import { useSEO } from '../hooks/useSEO';
import { buildBookingWhatsAppUrl } from '../services/whatsapp';
import { SectionHeader } from '../components/ui/SectionHeader';

export const BookingPage: React.FC = () => {
  const { language, t, pick } = useLanguage();

  useSEO({
    title:
      language === 'zh-HK'
        ? '預約診症與聯絡我們｜上環新街 1 號地下 – 杞子中醫診所 Great TCM'
        : 'Book Consultation & Contact｜Great TCM Clinic Sheung Wan',
    description:
      language === 'zh-HK'
        ? '即時透過 WhatsApp (+852) 9056-6516 預約劉毅聰或黃歷恒註冊中醫師。診所地址：香港上環新街 1 號地下。'
        : 'Book an appointment at Great TCM Clinic (G/F, 1 New Street, Sheung Wan) via WhatsApp (+852) 9056-6516.',
  });

  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [doctorId, setDoctorId] = useState('clinic');
  const [specialtyId, setSpecialtyId] = useState(SPECIALTIES[0].id);
  const [preferredDate, setPreferredDate] = useState('');
  const [sessionSlot, setSessionSlot] = useState('morning');
  const [notes, setNotes] = useState('');

  const handleBookingSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const doctorObj = DOCTORS.find((d) => d.id === doctorId);
    const doctorName = doctorObj
      ? pick(doctorObj.name)
      : language === 'zh-HK'
        ? '由診所按症狀安排最適合醫師'
        : 'Clinic Assignment';

    const spObj = SPECIALTIES.find((s) => s.id === specialtyId);
    const specialtyName = spObj ? pick(spObj.title) : '';

    const slotLabel =
      sessionSlot === 'morning'
        ? language === 'zh-HK'
          ? '早診 (09:30 – 13:30)'
          : 'Morning (09:30 – 13:30)'
        : language === 'zh-HK'
          ? '午晚診 (15:00 – 19:30)'
          : 'Afternoon / Evening (15:00 – 19:30)';

    const url = buildBookingWhatsAppUrl({
      language,
      patientName: patientName.trim() || undefined,
      phone: phone.trim() || undefined,
      doctorName,
      specialtyName,
      preferredDate: preferredDate || undefined,
      sessionSlot: slotLabel,
      notes: notes.trim() || undefined,
    });

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          eyebrow={language === 'zh-HK' ? '預約及位置' : 'APPOINTMENTS & LOCATION'}
          title={language === 'zh-HK' ? '預約診症・聯絡杞子中醫' : 'Book Consultation & Visit Us'}
          subtitle={
            language === 'zh-HK'
              ? '填妥以下資料後點擊按鈕，系統會自動產生格式整齊的 WhatsApp 預約訊息，直接由診所姑娘為你確認診症時間。'
              : 'Complete the quick form below to open a pre-filled WhatsApp booking message directly with our clinic reception.'
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Booking Form */}
          <form
            onSubmit={handleBookingSubmit}
            className="lg:col-span-7 bg-white/95 border border-rice-border rounded-3xl p-6 sm:p-8 shadow-paper neo-corner-frame space-y-5"
          >
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-pine">
              {language === 'zh-HK' ? '快速預約表格（一鍵傳送 WhatsApp）' : 'Quick WhatsApp Booking'}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="book-name" className="block text-sm font-semibold text-pine mb-1.5">
                  {language === 'zh-HK' ? '閣下稱呼' : 'Your Name'}
                </label>
                <input
                  id="book-name"
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder={language === 'zh-HK' ? '例如：陳先生／李小姐' : 'e.g., Alex Chan'}
                  className="w-full rounded-xl border border-rice-border bg-rice/60 px-4 py-2.5 text-sm focus:border-pine focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="book-phone" className="block text-sm font-semibold text-pine mb-1.5">
                  {language === 'zh-HK' ? '聯絡電話 / WhatsApp' : 'Phone / WhatsApp'}
                </label>
                <input
                  id="book-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="9XXX XXXX"
                  className="w-full rounded-xl border border-rice-border bg-rice/60 px-4 py-2.5 text-sm focus:border-pine focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="book-doctor"
                  className="block text-sm font-semibold text-pine mb-1.5"
                >
                  {language === 'zh-HK' ? '期望醫師' : 'Preferred Practitioner'}
                </label>
                <select
                  id="book-doctor"
                  value={doctorId}
                  onChange={(e) => setDoctorId(e.target.value)}
                  className="w-full rounded-xl border border-rice-border bg-rice/60 px-3.5 py-2.5 text-sm focus:border-pine focus:outline-none"
                >
                  <option value="clinic">
                    {language === 'zh-HK' ? '由診所按症狀安排' : 'Clinic Recommendation'}
                  </option>
                  {DOCTORS.map((doc) => (
                    <option key={doc.id} value={doc.id}>
                      {pick(doc.name)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="book-specialty"
                  className="block text-sm font-semibold text-pine mb-1.5"
                >
                  {language === 'zh-HK' ? '就診專科／需求' : 'Specialty / Concern'}
                </label>
                <select
                  id="book-specialty"
                  value={specialtyId}
                  onChange={(e) => setSpecialtyId(e.target.value)}
                  className="w-full rounded-xl border border-rice-border bg-rice/60 px-3.5 py-2.5 text-sm focus:border-pine focus:outline-none"
                >
                  {SPECIALTIES.map((sp) => (
                    <option key={sp.id} value={sp.id}>
                      {pick(sp.title)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="book-date" className="block text-sm font-semibold text-pine mb-1.5">
                  {language === 'zh-HK' ? '期望預約日期' : 'Preferred Date'}
                </label>
                <input
                  id="book-date"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full rounded-xl border border-rice-border bg-rice/60 px-4 py-2.5 text-sm focus:border-pine focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="book-slot" className="block text-sm font-semibold text-pine mb-1.5">
                  {language === 'zh-HK' ? '期望時段' : 'Preferred Session'}
                </label>
                <select
                  id="book-slot"
                  value={sessionSlot}
                  onChange={(e) => setSessionSlot(e.target.value)}
                  className="w-full rounded-xl border border-rice-border bg-rice/60 px-3.5 py-2.5 text-sm focus:border-pine focus:outline-none"
                >
                  <option value="morning">
                    {language === 'zh-HK' ? '早診 (09:30 – 13:30)' : 'Morning (09:30 – 13:30)'}
                  </option>
                  <option value="afternoon">
                    {language === 'zh-HK'
                      ? '午晚診 (15:00 – 19:30)'
                      : 'Afternoon / Evening (15:00 – 19:30)'}
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="book-notes" className="block text-sm font-semibold text-pine mb-1.5">
                {language === 'zh-HK' ? '主要症狀或備註（選填）' : 'Symptoms or Notes (Optional)'}
              </label>
              <textarea
                id="book-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  language === 'zh-HK'
                    ? '簡述痛處位置、不適持續時間、是否想查詢針灸或中藥調理⋯⋯'
                    : 'Briefly describe your symptoms, duration, or preferred treatment...'
                }
                className="w-full rounded-xl border border-rice-border bg-rice/60 px-4 py-2.5 text-sm focus:border-pine focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-goji hover:bg-goji-dark text-white text-base font-semibold shadow-paper transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span>{t.common.whatsappBook}</span>
            </button>
          </form>

          {/* Clinic Contact + Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white/95 border border-rice-border rounded-3xl p-6 sm:p-7 shadow-paper space-y-4">
              <h2 className="font-serif text-xl font-bold text-pine">
                {language === 'zh-HK' ? '診所資料與交通' : 'Clinic Details & Directions'}
              </h2>

              <ul className="space-y-3.5 text-sm text-ink-muted">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-goji shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-pine">{pick(CLINIC_INFO.address)}</p>
                    <p className="text-xs text-ink-caption mt-0.5">{pick(CLINIC_INFO.mtrHint)}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-goji shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-pine">{CLINIC_INFO.phoneDisplay}</p>
                    <p className="text-xs text-ink-caption">
                      {language === 'zh-HK' ? '電話及 WhatsApp 專線' : 'Clinic Tel & WhatsApp'}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-goji shrink-0 mt-0.5" />
                  <a href={`mailto:${CLINIC_INFO.email}`} className="text-pine hover:underline">
                    {CLINIC_INFO.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-goji shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-pine">{pick(CLINIC_INFO.hours.days)}</p>
                    <p className="text-xs text-ink-muted mt-0.5">
                      {pick(CLINIC_INFO.hours.summary)}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="pt-2">
                <a
                  href={CLINIC_INFO.googleMapsShortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-goji hover:underline"
                >
                  <span>
                    {language === 'zh-HK' ? '於 Google Maps 開啟導航' : 'Open in Google Maps'}
                  </span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="bg-white border border-rice-border rounded-3xl overflow-hidden shadow-paper">
              <iframe
                title="Great TCM Clinic Sheung Wan Location Map"
                src={CLINIC_INFO.googleMapsEmbedUrl}
                className="w-full h-64 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
