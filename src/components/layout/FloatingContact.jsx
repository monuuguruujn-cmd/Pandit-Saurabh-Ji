import { MessageCircle } from 'lucide-react';
import { createWhatsAppUrl } from '../../data/site';

export default function FloatingContact() {
  return (
    <a className="floating-whatsapp" href={createWhatsAppUrl()} target="_blank" rel="noreferrer" aria-label="WhatsApp पर संपर्क करें">
      <MessageCircle size={21} />
      <span>WhatsApp</span>
    </a>
  );
}
