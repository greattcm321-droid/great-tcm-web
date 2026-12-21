import React, { useEffect, useMemo, useState } from 'react';
import { SPECIALTIES } from '../data/specialties';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl } from '../services/whatsapp';
import {
  BookingDay,
  createBooking,
  fetchAvailability,
} from '../services/bookingApi';

const WEEKDAYS_ZH = ['日', '一', '二', '三', '四', '五', '六'];
const WEEKDAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function parseDate(dateStr: string) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export const BookingModule: React.FC = () => {
  const { language, pick } = useLanguage();
  const zh = language === 'zh-HK';

  const [days, setDays] = useState<BookingDay[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [specialtyId, setSpecialtyId] = useState(SPECIALTIES[0].id);
  const [notes, setNotes] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<{ ref: string; date: string; time: string } | null>(null);

  const load = () => {
    setLoadError(false);
    fetchAvailability()
      .then((d) => {
        setDays(d);
        const first = d.find((x) => x.morning.length + x.afternoon.length > 0);
        if (first) setSelectedDate(first.date);
      })
      .catch(() => setLoadError(true));
  };

  useEffect(load, []);

  const currentDay = useMemo(
    () => days?.find((d) => d.date === selectedDate),
    [days, selectedDate],
  );

  const errorText = (code?: string) => {
    switch (code) {
      case 'slot_taken':
        return zh
          ? '呢個時段啱啱俾人預約咗，請揀過第二個時段。'
          : 'This slot was just taken. Please choose another time.';
      case 'invalid_phone':
        return zh ? '請輸入正確嘅香港電話號碼（8 位數字）。' : 'Please enter a valid Hong Kong phone number (8 digits).';
      case 'invalid_name':
        return zh ? '請填寫姓名。' : 'Please enter your name.';
      case 'too_many_pending':
        return zh
          ? '你已有 3 個待確認預約，請等診所確認後再預約，或 WhatsApp 聯絡診所。'
          : 'You already have 3 pending bookings. Please wait for clinic confirmation or contact us on WhatsApp.';
      case 'consent_required':
        return zh ? '請先同意私隱條款。' : 'Please accept the privacy consent.';
      default:
        return zh
          ? '預約未能完成，請稍後再試，或用上面 WhatsApp 表格預約。'
          : 'Booking could not be completed. Please try again or use the WhatsApp form above.';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) {
      setErrorMsg(zh ? '請先揀日期同時間。' : 'Please choose a date and time first.');
      return;
    }
    setSubmitting(true);
    setErrorMsg('');
    try {
      const sp = SPECIALTIES.find((s) => s.id === specialtyId);
      const res = await createBooking({
        name: name.trim(),
        phone: phone.trim(),
        date: selectedDate,
        time: selectedTime,
        specialty: sp ? pick(sp.title) : '',
        notes: notes.trim(),
        consent,
      });
      if (res.ok && res.booking_ref) {
        setResult({ ref: res.booking_ref, date: res.date ?? selectedDate, time: res.time ?? selectedTime });
      } else {
        setErrorMsg(errorText(res.error));
        if (res.error === 'slot_taken') {
          setSelectedTime('');
          load();
        }
      }
    } catch {
      setErrorMsg(errorText());
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    'w-full border border-hairline bg-washi px-4 py-2.5 text-sm text-sumi focus:border-sumi focus:outline-none min-h-[44px]';
  const labelCls = 'block text-sm font-medium text-sumi mb-1.5';

  if (result) {
    const waMsg = zh
      ? `你好 杞子中醫診所，我啱啱喺網站預約咗 ${result.date} ${result.time}，預約編號 ${result.ref}，姓名 ${name}，請確認。`
      : `Hello Great TCM Clinic, I just booked online for ${result.date} ${result.time}. Booking reference ${result.ref}, name ${name}. Please confirm.`;
    return (
      <section className="border border-hairline bg-clay p-6 sm:p-8 space-y-4">
        <h2 className="font-serif text-2xl font-medium text-sumi">
          {zh ? '預約已收到，待診所確認' : 'Booking received — pending confirmation'}
        </h2>
        <p className="text-sm text-sumi leading-relaxed">
          {zh
            ? `你預約咗 ${result.date} ${result.time}，預約編號 ${result.ref}。診所職員會經 WhatsApp 同你確認，先算正式預約；如未能確認，時段會釋放。`
            : `You requested ${result.date} at ${result.time}. Reference ${result.ref}. Our staff will confirm via WhatsApp; the booking is only confirmed after that.`}
        </p>
        <a
          href={buildWhatsAppUrl(waMsg)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-6 py-3.5 bg-roast hover:bg-persimmon text-sumi-light text-sm tracking-[0.14em] transition-colors min-h-[48px]"
        >
          {zh ? 'WhatsApp 通知診所確認' : 'Notify clinic on WhatsApp'}
        </a>
      </section>
    );
  }

  return (
    <section className="border-t border-hairline pt-8 space-y-6">
      <div className="space-y-1.5">
        <h2 className="font-serif text-2xl font-medium text-sumi">
          {zh ? '網上預約（揀時段）' : 'Book Online — Choose a Time'}
        </h2>
        <p className="text-sm text-sumi-stone">
          {zh
            ? '以下係真實可預約時段。提交後診所會經 WhatsApp 確認，先算正式預約。'
            : 'Real available times below. We confirm via WhatsApp before your booking is final.'}
        </p>
      </div>

      {loadError && (
        <p className="text-sm text-persimmon">
          {zh
            ? '暫時載入唔到時段，請用上面 WhatsApp 表格預約，或稍後再試。'
            : 'Times could not be loaded. Please use the WhatsApp form above or try again later.'}
        </p>
      )}
      {!days && !loadError && (
        <p className="text-sm text-sumi-stone">{zh ? '載入時段中…' : 'Loading times…'}</p>
      )}

      {days && (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <span className={labelCls}>{zh ? '1. 揀日期' : '1. Choose a date'}</span>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {days.map((d) => {
                const dt = parseDate(d.date);
                const has = d.morning.length + d.afternoon.length > 0;
                const active = d.date === selectedDate;
                return (
                  <button
                    key={d.date}
                    type="button"
                    disabled={!has}
                    onClick={() => {
                      setSelectedDate(d.date);
                      setSelectedTime('');
                    }}
                    className={`shrink-0 w-16 py-2.5 border text-center transition-colors min-h-[56px] ${
                      active
                        ? 'bg-roast text-sumi-light border-roast'
                        : has
                          ? 'bg-washi text-sumi border-hairline hover:border-sumi'
                          : 'bg-washi text-sumi-caption border-hairline opacity-50 cursor-not-allowed'
                    }`}
                  >
                    <span className="block text-xs">
                      {zh ? `星期${WEEKDAYS_ZH[dt.getDay()]}` : WEEKDAYS_EN[dt.getDay()]}
                    </span>
                    <span className="block text-base font-medium">
                      {dt.getMonth() + 1}/{dt.getDate()}
                    </span>
                    <span className="block text-[10px]">
                      {has ? (zh ? '有位' : 'Open') : zh ? '休診／已滿' : 'Full'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className={labelCls}>{zh ? '2. 揀時間' : '2. Choose a time'}</span>
            {currentDay && currentDay.morning.length + currentDay.afternoon.length > 0 ? (
              <div className="space-y-4">
                {(
                  [
                    ['morning', zh ? '早診' : 'Morning'],
                    ['afternoon', zh ? '午晚診' : 'Afternoon / Evening'],
                  ] as const
                ).map(([key, label]) =>
                  currentDay[key].length > 0 ? (
                    <div key={key}>
                      <p className="text-xs text-sumi-caption mb-2">{label}</p>
                      <div className="flex flex-wrap gap-2">
                        {currentDay[key].map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setSelectedTime(t)}
                            className={`px-4 py-2.5 border text-sm transition-colors min-h-[44px] ${
                              selectedTime === t
                                ? 'bg-roast text-sumi-light border-roast'
                                : 'bg-washi text-sumi border-hairline hover:border-sumi'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : null,
                )}
              </div>
            ) : (
              <p className="text-sm text-sumi-stone">
                {zh ? '呢日無可預約時段，請揀其他日子或 WhatsApp 查詢。' : 'No times on this day. Please pick another day or ask on WhatsApp.'}
              </p>
            )}
          </div>

          <div>
            <span className={labelCls}>{zh ? '3. 填資料' : '3. Your details'}</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="bm-name" className={labelCls}>{zh ? '姓名' : 'Name'}</label>
                <input id="bm-name" required value={name} onChange={(e) => setName(e.target.value)}
                  placeholder={zh ? '例如：陳先生／李小姐' : 'e.g., Alex Chan'} className={inputCls} />
              </div>
              <div>
                <label htmlFor="bm-phone" className={labelCls}>{zh ? '聯絡電話 / WhatsApp' : 'Phone / WhatsApp'}</label>
                <input id="bm-phone" type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)}
                  placeholder="9XXX XXXX" className={inputCls} />
              </div>
              <div>
                <label htmlFor="bm-specialty" className={labelCls}>{zh ? '就診專科／需求' : 'Specialty / Concern'}</label>
                <select id="bm-specialty" value={specialtyId} onChange={(e) => setSpecialtyId(e.target.value)} className={inputCls}>
                  {SPECIALTIES.map((sp) => (
                    <option key={sp.id} value={sp.id}>{pick(sp.title)}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="bm-notes" className={labelCls}>{zh ? '備註（選填）' : 'Notes (optional)'}</label>
                <input id="bm-notes" value={notes} onChange={(e) => setNotes(e.target.value)}
                  placeholder={zh ? '簡述症狀或需求' : 'Briefly describe your concern'} className={inputCls} />
              </div>
            </div>
          </div>

          <label className="flex items-start gap-2.5 text-sm text-sumi cursor-pointer">
            <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              {zh
                ? '我同意診所使用以上資料處理預約，並經 WhatsApp 聯絡確認。'
                : 'I agree the clinic may use these details to handle my booking and contact me on WhatsApp to confirm.'}
            </span>
          </label>

          {errorMsg && <p className="text-sm text-persimmon">{errorMsg}</p>}

          <button type="submit" disabled={submitting || !selectedTime}
            className="w-full inline-flex items-center justify-center px-6 py-4 bg-roast hover:bg-persimmon text-sumi-light text-sm sm:text-base tracking-[0.14em] transition-colors min-h-[48px] disabled:opacity-50 disabled:cursor-not-allowed">
            {submitting
              ? zh ? '提交中…' : 'Submitting…'
              : selectedTime
                ? zh ? `預約 ${selectedDate} ${selectedTime}` : `Book ${selectedDate} ${selectedTime}`
                : zh ? '請先揀時間' : 'Choose a time first'}
          </button>
        </form>
      )}
    </section>
  );
};
