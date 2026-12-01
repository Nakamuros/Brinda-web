import { CONTACT, LEGAL } from './config';
import { buildColumns, whatsappLink } from './info';

describe('info', () => {
  it('whatsappLink codifica el mensaje hacia el número de BRINDA', () => {
    expect(whatsappLink('Hola & ron')).toBe(
      `https://wa.me/${CONTACT.whatsappNumber}?text=Hola%20%26%20ron`,
    );
  });

  it('las columnas muestran zonas, horario, dirección (solo delivery) y teléfono', () => {
    const cols = buildColumns();
    const by = (t: string) => cols.find((c) => c.title === t);
    expect(by('Zonas de entrega')?.text).toBe(CONTACT.zones);
    expect(by('Horario')?.text).toBe(CONTACT.hours);
    expect(by('Dirección')).toMatchObject({ text: LEGAL.provider.address, note: CONTACT.addressNote });
    expect(by('Contacto')?.text).toContain(CONTACT.phoneDisplay);
    expect(cols.every((c) => !c.pending)).toBe(true);
  });
});
