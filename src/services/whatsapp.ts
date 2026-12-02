import { CLINIC_INFO } from '../data/clinic';
import { Language } from '../types';

export function buildWhatsAppUrl(message: string): string {
  return `${CLINIC_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildBookingWhatsAppUrl(params: {
  language: Language;
  doctorName?: string;
  specialtyName?: string;
  patientName?: string;
  phone?: string;
  preferredDate?: string;
  sessionSlot?: string;
  notes?: string;
}): string {
  const {
    language,
    doctorName,
    specialtyName,
    patientName,
    phone,
    preferredDate,
    sessionSlot,
    notes,
  } = params;

  if (language === 'en-US') {
    const lines = ['Hello Great TCM Clinic, I would like to book a consultation:'];
    if (patientName) lines.push(`• Name: ${patientName}`);
    if (phone) lines.push(`• Contact: ${phone}`);
    if (doctorName) lines.push(`• Preferred Practitioner: ${doctorName}`);
    if (specialtyName) lines.push(`• Focus / Specialty: ${specialtyName}`);
    if (preferredDate) lines.push(`• Preferred Date: ${preferredDate}`);
    if (sessionSlot) lines.push(`• Session: ${sessionSlot}`);
    if (notes) lines.push(`• Symptoms / Notes: ${notes}`);
    return buildWhatsAppUrl(lines.join('\n'));
  }

  const lines = ['你好 杞子中醫診所，我想預約診症：'];
  if (patientName) lines.push(`• 姓名：${patientName}`);
  if (phone) lines.push(`• 聯絡電話：${phone}`);
  if (doctorName) lines.push(`• 預約醫師：${doctorName}`);
  if (specialtyName) lines.push(`• 查詢專科／項目：${specialtyName}`);
  if (preferredDate) lines.push(`• 期望日期：${preferredDate}`);
  if (sessionSlot) lines.push(`• 期望時段：${sessionSlot}`);
  if (notes) lines.push(`• 症狀或備註：${notes}`);
  return buildWhatsAppUrl(lines.join('\n'));
}

export function buildShopOrderWhatsAppUrl(params: {
  language: Language;
  items: { title: string; quantity: number; priceHkd: number }[];
  note?: string;
}): string {
  const total = params.items.reduce((sum, item) => sum + item.priceHkd * item.quantity, 0);

  if (params.language === 'en-US') {
    const itemLines = params.items.map(
      (item) => `• ${item.title} x ${item.quantity} (HK$${item.priceHkd * item.quantity})`
    );
    const lines = [
      'Hello Great TCM Goji Shop, I would like to reserve / enquire about:',
      ...itemLines,
      `Estimated Total: HK$${total}`,
    ];
    if (params.note) lines.push(`Note: ${params.note}`);
    return buildWhatsAppUrl(lines.join('\n'));
  }

  const itemLines = params.items.map(
    (item) => `• ${item.title} × ${item.quantity}（HK$${item.priceHkd * item.quantity}）`
  );
  const lines = [
    '你好 杞子商店，我想訂購／查詢以下養生產品：',
    ...itemLines,
    `預算總額：HK$${total}`,
  ];
  if (params.note) lines.push(`備註：${params.note}`);
  return buildWhatsAppUrl(lines.join('\n'));
}
