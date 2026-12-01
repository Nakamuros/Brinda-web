import { CONTACT, LEGAL, PENDING, SHOW_PENDING } from './config';

export interface InfoColumn {
  id?: string;
  title: string;
  text: string;
  /** Segunda línea opcional (p. ej. "Solo delivery"). */
  note?: string;
  pending: boolean;
  href?: string;
}

/** Enlace al chat de BRINDA con un mensaje prellenado; vacío si no hay número. */
export function whatsappLink(message: string = CONTACT.whatsappMessage): string {
  return CONTACT.whatsappNumber
    ? `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`
    : '';
}

/**
 * Columnas de zonas, horario, dirección y contacto. En producción solo se incluyen las que tienen datos reales;
 * los marcadores "Por confirmar" aparecen únicamente en desarrollo (SHOW_PENDING).
 */
export function buildColumns(): InfoColumn[] {
  const whatsapp = whatsappLink();
  const all: InfoColumn[] = [
    { title: 'Zonas de entrega', text: CONTACT.zones || CONTACT.zonesIntro, pending: false },
    { title: 'Horario', text: CONTACT.hours || PENDING, pending: !CONTACT.hours },
    {
      title: 'Dirección',
      text: LEGAL.provider.address,
      note: CONTACT.addressNote,
      pending: false,
    },
    {
      id: 'contacto',
      title: 'Contacto',
      text: whatsapp ? `WhatsApp ${CONTACT.phoneDisplay}` : PENDING,
      pending: !whatsapp,
      href: whatsapp || undefined,
    },
  ];
  return all.filter((c) => !c.pending || SHOW_PENDING);
}

/** Con más de la columna de zonas hay sección propia; si no, las zonas van en la franja "Próximamente". */
export const HAS_INFO_SECTION = buildColumns().length > 1;
