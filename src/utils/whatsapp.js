
import { business } from '../data/business';

export function createWhatsAppLink(message = '') {
  const defaultMessage =
    "Hello Ruwilliams Hardware, I'd like to make an enquiry.";

  const text = message || defaultMessage;

  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;
}