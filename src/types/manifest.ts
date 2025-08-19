export interface ManifestConfig {
  name: string;
  short_name: string;
  description: string;
  display: string;
  background_color: string;
  theme_color: string;
  orientation: string;
  id: string;
  categories: string[];
  lang: string;
  dir: string;
  icons: {
    src: string;
    sizes: string;
    type: string;
    purpose: string;
  }[];
}

export interface ManifestUpdateOptions {
  name?: string;
  iconUrl?: string;
}
