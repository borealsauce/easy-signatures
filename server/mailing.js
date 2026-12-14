// Postal address shown in the footer of marketing and lifecycle emails (CAN-SPAM). Override with MAIL_POSTAL_ADDRESS if it ever changes.
export const MAIL_ADDRESS = 'Easy Digital Signatures, 7914 Calle Jalisco, Carlsbad, CA 92009'
export function postalAddress() { return String(process.env.MAIL_POSTAL_ADDRESS || '').trim() || MAIL_ADDRESS }
