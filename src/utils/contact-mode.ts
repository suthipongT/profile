type ContactMode =
  | { mode: 'off' | 'mock'; accessKey?: undefined }
  | { mode: 'preview-live' | 'production-live'; accessKey: string };

type ContactConfig = {
  development: boolean;
  preview: boolean;
  origin: string | undefined;
  base: string;
  mode: string | undefined;
  previewLive: string | undefined;
  productionLive: string | undefined;
  previewKey: string | undefined;
  productionKey: string | undefined;
};

export function resolveContactMode(config: ContactConfig): ContactMode {
  const { development, preview } = config;
  const canMock = development || preview;
  const mode = config.mode ?? (canMock ? 'mock' : 'off');
  if (mode === 'off') return { mode };
  if (mode === 'mock' && canMock) return { mode };

  const base = config.base.replace(/\/$/, '');
  const previewKey = config.previewKey?.trim();
  const productionKey = config.productionKey?.trim();
  const accessKey = preview ? previewKey : productionKey;
  const keysAreSeparate = !(previewKey && productionKey && previewKey.toLowerCase() === productionKey.toLowerCase());
  const optIn = preview
    ? config.previewLive === 'true' && base === '/profile-preview'
    : config.productionLive === 'true' && base === '/profile';

  if (mode === 'live' && !development && config.origin === 'https://suthipongt.github.io'
      && optIn && keysAreSeparate && accessKey && /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(accessKey)) {
    return { mode: preview ? 'preview-live' : 'production-live', accessKey };
  }

  throw new Error('Invalid contact configuration. Live mode requires the hosted environment, its explicit opt-in, and its own form identifier.');
}
