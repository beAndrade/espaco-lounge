export const businessConfig = {
  name: 'Espaço Lounge',
  fullName: 'Espaço Lounge Estúdio de Beleza',
  whatsappUrl: undefined as string | undefined,
} as const;

export type BusinessConfig = typeof businessConfig;

/** URL externa válida para CTA WhatsApp (wa.me / whatsapp.com, HTTPS). */
export function isValidWhatsappUrl(url: string | undefined): url is string {
  if (!url || !url.trim()) {
    return false;
  }

  try {
    const parsed = new URL(url.trim());

    if (parsed.protocol !== 'https:') {
      return false;
    }

    const host = parsed.hostname.toLowerCase();

    return host === 'wa.me' || host === 'api.whatsapp.com' || host.endsWith('.whatsapp.com') || host === 'whatsapp.com';
  } catch {
    return false;
  }
}

export function resolveWhatsappUrl(config: Pick<BusinessConfig, 'whatsappUrl'>): string | null {
  const candidate = typeof config.whatsappUrl === 'string' ? config.whatsappUrl : undefined;

  return isValidWhatsappUrl(candidate) ? candidate.trim() : null;
}