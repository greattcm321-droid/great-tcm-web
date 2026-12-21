import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinic';
import { DOCTORS } from '../data/doctors';
import { SPECIALTIES } from '../data/specialties';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/useSEO';
import { buildBookingWhatsAppUrl } from '../services/whatsapp';
import { SectionHeader } from '../components/ui/SectionHeader';
import { BookingModule } from '../components/BookingModule';

export const BookingPage: React.FC = () => {
  const { language, t, pick } = useLanguage();

  usePageMeta({
    title:
      language === 'zh-HK'
        ? '預約診症與聯絡我們｜上環新街 1 號地下 – 杞子中醫診所 Great TCM'
        : 'Book Consultation & Contact｜Great TCM Clinic Sheung Wan',
    description:
      language === 'zh-HK'
        ? '即時透過 WhatsApp (+852) 9056-6516 預約劉毅聰或黃歷恒註冊中醫師。診所地址：香港上環新街 1 號地下。'
        : 'Book an appointment at Great TCM Clinic (G/F, 1 New Street, Sheung Wan) via WhatsApp (+852) 9056-6516.',
    canonicalPath: '/booking',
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
    <div className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <SectionHeader
          eyebrow={language === 'zh-HK' ? '預約及交通指引' : 'APPOINTMENTS & LOCATION'}
          title={language === 'zh-HK' ? '預約診症・聯絡杞子中醫' : 'Book Consultation & Visit Us'}
          subtitle={
            language === 'zh-HK'
              ? '填妥以下資料後點擊送出，系統會產生格式整齊的 WhatsApp 預約訊息，由診所職員即時確認診症時段。'
              : 'Complete the quick form below to open a pre-filled WhatsApp booking message with our clinic reception.'
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Clean Editorial Booking Form */}
          <div className="lg:col-span-7 space-y-12">
          <form
            onSubmit={handleBookingSubmit}
            className="border-t border-hairline pt-8 space-y-6"
          >
            <h2 className="font-serif text-2xl font-medium text-sumi">
              {language === 'zh-HK' ? '預約表格（一鍵傳送 WhatsApp）' : 'Quick WhatsApp Booking'}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="book-name" className="block text-sm font-medium text-sumi mb-1.5">
                  {language === 'zh-HK' ? '閣下稱呼' : 'Your Name'}
                </label>
                <input
                  id="book-name"
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder={language === 'zh-HK' ? '例如：陳先生／李小姐' : 'e.g., Alex Chan'}
                  className="w-full border border-hairline bg-washi px-4 py-2.5 text-sm text-sumi focus:border-sumi focus:outline-none min-h-[44px]"
                />
              </div>
              <div>
                <label htmlFor="book-phone" className="block text-sm font-medium text-sumi mb-1.5">
                  {language === 'zh-HK' ? '聯絡電話 / WhatsApp' : 'Phone / WhatsApp'}
                </label>
                <input
                  id="book-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="9XXX XXXX"
                  className="w-full border border-hairline bg-washi px-4 py-2.5 text-sm text-sumi focus:border-sumi focus:outline-none min-h-[44px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="book-doctor"
                  className="block text-sm font-medium text-sumi mb-1.5"
                >
                  {language === 'zh-HK' ? '期望醫師' : 'Preferred Practitioner'}
                </label>
                <select
                  id="book-doctor"
                  value={doctorId}
                  onChange={(e) => setDoctorId(e.target.value)}
                  className="w-full border border-hairline bg-washi px-3.5 py-2.5 text-sm text-sumi focus:border-sumi focus:outline-none min-h-[44px]"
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
                  className="block text-sm font-medium text-sumi mb-1.5"
                >
                  {language === 'zh-HK' ? '就診專科／需求' : 'Specialty / Concern'}
                </label>
                <select
                  id="book-specialty"
                  value={specialtyId}
                  onChange={(e) => setSpecialtyId(e.target.value)}
                  className="w-full border border-hairline bg-washi px-3.5 py-2.5 text-sm text-sumi focus:border-sumi focus:outline-none min-h-[44px]"
                >
                  {SPECIALTIES.map((sp) => (
                    <option key={sp.id} value={sp.id}>
                      {pick(sp.title)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="book-date" className="block text-sm font-medium text-sumi mb-1.5">
                  {language === 'zh-HK' ? '期望預約日期' : 'Preferred Date'}
                </label>
                <input
                  id="book-date"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full border border-hairline bg-washi px-4 py-2.5 text-sm text-sumi focus:border-sumi focus:outline-none min-h-[44px]"
                />
              </div>
              <div>
                <label htmlFor="book-slot" className="block text-sm font-medium text-sumi mb-1.5">
                  {language === 'zh-HK' ? '期望時段' : 'Preferred Session'}
                </label>
                <select
                  id="book-slot"
                  value={sessionSlot}
                  onChange={(e) => setSessionSlot(e.target.value)}
                  className="w-full border border-hairline bg-washi px-3.5 py-2.5 text-sm text-sumi focus:border-sumi focus:outline-none min-h-[44px]"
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
              <label htmlFor="book-notes" className="block text-sm font-medium text-sumi mb-1.5">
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
                className="w-full border border-hairline bg-washi px-4 py-3 text-sm text-sumi focus:border-sumi focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center px-6 py-4 bg-roast hover:bg-persimmon text-sumi-light text-sm sm:text-base tracking-[0.14em] transition-colors min-h-[48px]"
            >
              {t.common.whatsappBook}
            </button>
          </form>

          {/* Online slot booking module, below the WhatsApp booking button */}
          <BookingModule />
          </div>

          {/* Clinic Info + Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-clay border border-hairline p-6 sm:p-8 space-y-5">
              <h2 className="font-serif text-xl font-medium text-sumi">
                {language === 'zh-HK' ? '診所資料與交通' : 'Clinic Details & Directions'}
              </h2>

              <dl className="divide-y divide-hairline border-t border-hairline text-sm">
                <div className="py-3.5 space-y-0.5">
                  <dt className="text-xs text-sumi-caption">
                    {language === 'zh-HK' ? '地址' : 'Address'}
                  </dt>
                  <dd className="text-sumi font-medium">{pick(CLINIC_INFO.address)}</dd>
                  <dd className="text-xs text-sumi-stone">{pick(CLINIC_INFO.mtrHint)}</dd>
                </div>
                <div className="py-3.5 space-y-0.5">
                  <dt className="text-xs text-sumi-caption">WhatsApp / Tel</dt>
                  <dd className="text-sumi font-medium">{CLINIC_INFO.phoneDisplay}</dd>
                </div>
                <div className="py-3.5 space-y-0.5">
                  <dt className="text-xs text-sumi-caption">Email</dt>
                  <dd>
                    <a
                      href={`mailto:${CLINIC_INFO.email}`}
                      className="text-sumi hover:text-persimmon transition-colors"
                    >
                      {CLINIC_INFO.email}
                    </a>
                  </dd>
                </div>
                <div className="py-3.5 space-y-0.5">
                  <dt className="text-xs text-sumi-caption">
                    {language === 'zh-HK' ? '應診時間' : 'Opening Hours'}
                  </dt>
                  <dd className="text-sumi">{pick(CLINIC_INFO.hours.days)}</dd>
                  <dd className="text-xs text-sumi-stone">{pick(CLINIC_INFO.hours.summary)}</dd>
                </div>
              </dl>

              <a
                href={CLINIC_INFO.googleMapsShortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-sumi hover:text-persimmon border-b border-hairline hover:border-persimmon pb-0.5 transition-colors"
              >
                <span>
                  {language === 'zh-HK' ? '於 Google Maps 開啟導航' : 'Open in Google Maps'}
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="border border-hairline overflow-hidden bg-clay">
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
