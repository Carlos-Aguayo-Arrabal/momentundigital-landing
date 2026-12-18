export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://momentundigital.com'
export const SITE_NAME = 'MOMENTUNDIGITAL'
export const CONTACT_EMAIL = 'contacto@momentundigital.com'
export const FOUNDER_NAME = 'Carlos Aguayo'
export const ORGANIZATION_ID = `${SITE_URL}/#organization`
export const SITE_DESCRIPTION = 'Estudio de producto digital: tiendas online, webs, automatización con IA y software a medida para pequeñas empresas.'

// Perfiles públicos verificados del estudio. Añadir aquí Instagram, LinkedIn, Google Business, etc.
// solo cuando la cuenta exista y sea oficial: los agentes los usan para confirmar la identidad.
export const SOCIAL_PROFILES: string[] = ['https://cal.com/momentundigital']

// Datos exigidos por el art. 10 de la LSSI. Solo se muestran en el aviso legal cuando están rellenos.
export const LEGAL_IDENTITY: { taxId: string; address: string } = { taxId: '', address: '' }
