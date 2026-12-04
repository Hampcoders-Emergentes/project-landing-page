interface ImportMetaEnv {
  readonly PUBLIC_WEBAPP_URL?: string;
  readonly PUBLIC_DEMO_ENDPOINT?: string;
  readonly PUBLIC_API_HEALTH_URL?: string;
  readonly PUBLIC_SUPPORT_PHONE?: string;
  readonly PUBLIC_SALES_EMAIL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
