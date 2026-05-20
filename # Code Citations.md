# Code Citations

## License: MIT
https://github.com/pmndrs/zustand/blob/d57072caf5e56b6b9974d4f79a01467063565d67/docs/guides/nextjs.md

```
===FILE: package.json===
{
  "name": "engidocs-portal",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev -p 4028",
    "build": "next build",
    "start": "next dev -p 4028",
    "lint": "next lint",
    "lint:fix": "next lint --fix",
    "format": "prettier --write \"src/**/*.{ts,tsx,css,md,json}\"",
    "serve": "next start",
    "type-check": "tsc --noEmit"
  },
  "dependencies": {
    "@dhiwise/component-tagger": "^1.0.10",
    "@heroicons/react": "^2.2.0",
    "@tailwindcss/forms": "^0.5.10",
    "@tailwindcss/typography": "^0.5.16",
    "next": "14.2.0",
    "react": "18.2.0",
    "react-dom": "18.2.0",
    "recharts": "^2.15.2"
  },
  "devDependencies": {
    "@eslint/eslintrc": "^3",
    "@netlify/plugin-nextjs": "^5.11.1",
    "@types/node": "^20",
    "@types/react": "18.2.45",
    "@types/react-dom": "18.2.0",
    "@typescript-eslint/eslint-plugin": "^8.29.0",
    "@typescript-eslint/parser": "^8.29.0",
    "autoprefixer": "10.4.2",
    "eslint": "^9",
    "eslint-config-next": "^15.2.4",
    "eslint-config-prettier": "^10.1.1",
    "eslint-plugin-prettier": "^5.2.6",
    "postcss": "8.4.8",
    "prettier": "^3.5.3",
    "tailwindcss": "3.4.6",
    "tailwindcss-animate": "^1.0.7",
    "typescript": "^5"
  }
}
===END===

===FILE: next.config.mjs===
const nextConfig = {
  productionBrowserSourceMaps: true,
  distDir: process.env.DIST_DIR || '.next',
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'images.pexels.com' },
      { protocol: 'https', hostname: 'images.pixabay.com' },
    ],
  },
  async redirects() {
    return [
      { source: '/', destination: '/engineer-dashboard', permanent: false },
    ];
  },
  webpack(config, { dev }) {
    config.module.rules.push({
      test: /\.(jsx|tsx)$/,
      exclude: [/node_modules/],
      use: [{ loader: '@dhiwise/component-tagger/nextLoader' }],
    });
    if (dev) {
      config.watchOptions = { ignored: /* WATCH_IGNORED_PATHS env */ };
    }
    return config;
  },
};

export default nextConfig;
===END===

===FILE: tsconfig.json===
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./src/*"] }
  }
}
===END===

===FILE: tailwind.config.js===
// TODO: Partial specification in doc. Full config not provided. Requires manual implementation based on design system in Section 2.2-2.7.
===
```


## License: MIT
https://github.com/CAFECA-IO/KnowledgeManagement/blob/5dcd8cc0373caea067ad4abde79129ec891df9e2/survey/PreCommit.md

```
===FILE: package.json===
{
  "name": "engidocs-portal",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev -p 4028",
    "build": "next build",
    "start": "next dev -p 4028",
    "lint": "next lint",
    "lint:fix": "next lint --fix",
    "format": "prettier --write \"src/**/*.{ts,tsx,css,md,json}\"",
    "serve": "next start",
    "type-check": "tsc --noEmit"
  },
  "dependencies": {
    "@dhiwise/component-tagger": "^1.0.10",
    "@heroicons/react": "^2.2.0",
    "@tailwindcss/forms": "^0.5.10",
    "@tailwindcss/typography": "^0.5.16",
    "next": "14.2.0",
    "react": "18.2.0",
    "react-dom": "18.2.0",
    "recharts": "^2.15.2"
  },
  "devDependencies": {
    "@eslint/eslintrc": "^3",
    "@netlify/plugin-nextjs": "^5.11.1",
    "@types/node": "^20",
    "@types/react": "18.2.45",
    "@types/react-dom": "18.2.0",
    "@typescript-eslint/eslint-plugin": "^8.29.0",
    "@typescript-eslint/parser": "^8.29.0",
    "autoprefixer": "10.4.2",
    "eslint": "^9",
    "eslint-config-next": "^15.2.4",
    "eslint-config-prettier": "^10.1.1",
    "eslint-plugin-prettier": "^5.2.6",
    "postcss": "8.4.8",
    "prettier": "^3.5.3",
    "tailwindcss": "3.4.6",
    "tailwindcss-animate": "^1.0.7",
    "typescript": "^5"
  }
}
===END===

===FILE: next.config.mjs===
const nextConfig = {
  productionBrowserSourceMaps: true,
  distDir: process.env.DIST_DIR || '.next',
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'images.pexels.com' },
      { protocol: 'https', hostname: 'images.pixabay.com' },
    ],
  },
  async redirects() {
    return [
      { source: '/', destination: '/engineer-dashboard', permanent: false },
    ];
  },
  webpack(config, { dev }) {
    config.module.rules.push({
      test: /\.(jsx|tsx)$/,
      exclude: [/node_modules/],
      use: [{ loader: '@dhiwise/component-tagger/nextLoader' }],
    });
    if (dev) {
      config.watchOptions = { ignored: /* WATCH_IGNORED_PATHS env */ };
    }
    return config;
  },
};

export default nextConfig;
===END===

===FILE: tsconfig.json===
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./src/*"] }
  }
}
===END===

===FILE: tailwind.config.js===
// TODO: Partial specification in doc. Full config not provided. Requires manual implementation based on design system in Section 2.2-2.7.
===
```


## License: MIT
https://github.com/pmndrs/zustand/blob/d57072caf5e56b6b9974d4f79a01467063565d67/docs/guides/nextjs.md

```
===FILE: package.json===
{
  "name": "engidocs-portal",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev -p 4028",
    "build": "next build",
    "start": "next dev -p 4028",
    "lint": "next lint",
    "lint:fix": "next lint --fix",
    "format": "prettier --write \"src/**/*.{ts,tsx,css,md,json}\"",
    "serve": "next start",
    "type-check": "tsc --noEmit"
  },
  "dependencies": {
    "@dhiwise/component-tagger": "^1.0.10",
    "@heroicons/react": "^2.2.0",
    "@tailwindcss/forms": "^0.5.10",
    "@tailwindcss/typography": "^0.5.16",
    "next": "14.2.0",
    "react": "18.2.0",
    "react-dom": "18.2.0",
    "recharts": "^2.15.2"
  },
  "devDependencies": {
    "@eslint/eslintrc": "^3",
    "@netlify/plugin-nextjs": "^5.11.1",
    "@types/node": "^20",
    "@types/react": "18.2.45",
    "@types/react-dom": "18.2.0",
    "@typescript-eslint/eslint-plugin": "^8.29.0",
    "@typescript-eslint/parser": "^8.29.0",
    "autoprefixer": "10.4.2",
    "eslint": "^9",
    "eslint-config-next": "^15.2.4",
    "eslint-config-prettier": "^10.1.1",
    "eslint-plugin-prettier": "^5.2.6",
    "postcss": "8.4.8",
    "prettier": "^3.5.3",
    "tailwindcss": "3.4.6",
    "tailwindcss-animate": "^1.0.7",
    "typescript": "^5"
  }
}
===END===

===FILE: next.config.mjs===
const nextConfig = {
  productionBrowserSourceMaps: true,
  distDir: process.env.DIST_DIR || '.next',
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'images.pexels.com' },
      { protocol: 'https', hostname: 'images.pixabay.com' },
    ],
  },
  async redirects() {
    return [
      { source: '/', destination: '/engineer-dashboard', permanent: false },
    ];
  },
  webpack(config, { dev }) {
    config.module.rules.push({
      test: /\.(jsx|tsx)$/,
      exclude: [/node_modules/],
      use: [{ loader: '@dhiwise/component-tagger/nextLoader' }],
    });
    if (dev) {
      config.watchOptions = { ignored: /* WATCH_IGNORED_PATHS env */ };
    }
    return config;
  },
};

export default nextConfig;
===END===

===FILE: tsconfig.json===
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./src/*"] }
  }
}
===END===

===FILE: tailwind.config.js===
// TODO: Partial specification in doc. Full config not provided. Requires manual implementation based on design system in Section 2.2-2.7.
===
```


## License: MIT
https://github.com/CAFECA-IO/KnowledgeManagement/blob/5dcd8cc0373caea067ad4abde79129ec891df9e2/survey/PreCommit.md

```
===FILE: package.json===
{
  "name": "engidocs-portal",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev -p 4028",
    "build": "next build",
    "start": "next dev -p 4028",
    "lint": "next lint",
    "lint:fix": "next lint --fix",
    "format": "prettier --write \"src/**/*.{ts,tsx,css,md,json}\"",
    "serve": "next start",
    "type-check": "tsc --noEmit"
  },
  "dependencies": {
    "@dhiwise/component-tagger": "^1.0.10",
    "@heroicons/react": "^2.2.0",
    "@tailwindcss/forms": "^0.5.10",
    "@tailwindcss/typography": "^0.5.16",
    "next": "14.2.0",
    "react": "18.2.0",
    "react-dom": "18.2.0",
    "recharts": "^2.15.2"
  },
  "devDependencies": {
    "@eslint/eslintrc": "^3",
    "@netlify/plugin-nextjs": "^5.11.1",
    "@types/node": "^20",
    "@types/react": "18.2.45",
    "@types/react-dom": "18.2.0",
    "@typescript-eslint/eslint-plugin": "^8.29.0",
    "@typescript-eslint/parser": "^8.29.0",
    "autoprefixer": "10.4.2",
    "eslint": "^9",
    "eslint-config-next": "^15.2.4",
    "eslint-config-prettier": "^10.1.1",
    "eslint-plugin-prettier": "^5.2.6",
    "postcss": "8.4.8",
    "prettier": "^3.5.3",
    "tailwindcss": "3.4.6",
    "tailwindcss-animate": "^1.0.7",
    "typescript": "^5"
  }
}
===END===

===FILE: next.config.mjs===
const nextConfig = {
  productionBrowserSourceMaps: true,
  distDir: process.env.DIST_DIR || '.next',
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'images.pexels.com' },
      { protocol: 'https', hostname: 'images.pixabay.com' },
    ],
  },
  async redirects() {
    return [
      { source: '/', destination: '/engineer-dashboard', permanent: false },
    ];
  },
  webpack(config, { dev }) {
    config.module.rules.push({
      test: /\.(jsx|tsx)$/,
      exclude: [/node_modules/],
      use: [{ loader: '@dhiwise/component-tagger/nextLoader' }],
    });
    if (dev) {
      config.watchOptions = { ignored: /* WATCH_IGNORED_PATHS env */ };
    }
    return config;
  },
};

export default nextConfig;
===END===

===FILE: tsconfig.json===
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./src/*"] }
  }
}
===END===

===FILE: tailwind.config.js===
// TODO: Partial specification in doc. Full config not provided. Requires manual implementation based on design system in Section 2.2-2.7.
===
```


## License: unknown
https://github.com/VashonG/Kred-Kard-React-Components-Typescript/blob/d0c076af960a66a197af78fc9c1282f5fbb05141/src/index.css

```
===FILE: package.json===
{
  "name": "engidocs-portal",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev -p 4028",
    "build": "next build",
    "start": "next dev -p 4028",
    "lint": "next lint",
    "lint:fix": "next lint --fix",
    "format": "prettier --write \"src/**/*.{ts,tsx,css,md,json}\"",
    "serve": "next start",
    "type-check": "tsc --noEmit"
  },
  "dependencies": {
    "@dhiwise/component-tagger": "^1.0.10",
    "@heroicons/react": "^2.2.0",
    "@tailwindcss/forms": "^0.5.10",
    "@tailwindcss/typography": "^0.5.16",
    "next": "14.2.0",
    "react": "18.2.0",
    "react-dom": "18.2.0",
    "recharts": "^2.15.2"
  },
  "devDependencies": {
    "@eslint/eslintrc": "^3",
    "@netlify/plugin-nextjs": "^5.11.1",
    "@types/node": "^20",
    "@types/react": "18.2.45",
    "@types/react-dom": "18.2.0",
    "@typescript-eslint/eslint-plugin": "^8.29.0",
    "@typescript-eslint/parser": "^8.29.0",
    "autoprefixer": "10.4.2",
    "eslint": "^9",
    "eslint-config-next": "^15.2.4",
    "eslint-config-prettier": "^10.1.1",
    "eslint-plugin-prettier": "^5.2.6",
    "postcss": "8.4.8",
    "prettier": "^3.5.3",
    "tailwindcss": "3.4.6",
    "tailwindcss-animate": "^1.0.7",
    "typescript": "^5"
  }
}
===END===

===FILE: next.config.mjs===
const nextConfig = {
  productionBrowserSourceMaps: true,
  distDir: process.env.DIST_DIR || '.next',
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'images.pexels.com' },
      { protocol: 'https', hostname: 'images.pixabay.com' },
    ],
  },
  async redirects() {
    return [
      { source: '/', destination: '/engineer-dashboard', permanent: false },
    ];
  },
  webpack(config, { dev }) {
    config.module.rules.push({
      test: /\.(jsx|tsx)$/,
      exclude: [/node_modules/],
      use: [{ loader: '@dhiwise/component-tagger/nextLoader' }],
    });
    if (dev) {
      config.watchOptions = { ignored: /* WATCH_IGNORED_PATHS env */ };
    }
    return config;
  },
};

export default nextConfig;
===END===

===FILE: tsconfig.json===
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./src/*"] }
  }
}
===END===

===FILE: tailwind.config.js===
// TODO: Partial specification in doc. Full config not provided. Requires manual implementation based on design system in Section 2.2-2.7.
===END===

===FILE: postcss.config.js===
module.exports = { plugins: { tailwindcss: {}, autoprefixer: {} } }
===END===

===FILE: .eslintrc.json===
// TODO: Not found in doc
===END===

===FILE: .prettierrc===
// TODO: Not found in doc
===END===

===FILE: src/app/layout.tsx===
import React from 'react';
import '../styles/index.css';

export const viewport = { width: 'device-width', initialScale: 1 };
export const metadata = { title: 'EngiDocs Portal', description: 'Engineering Document Management Portal' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
===END===

===FILE: src/app/not-found.tsx===
// TODO: Component specification provided in Section 4.9, full source code not in doc
===END===

===FILE: src/styles/tailwind.css===
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  /* Primary — deep engineering blue */
  --color-primary: #1E3A8A;
  --color-primary-foreground: #FFFFFF;

  /* Secondary — slate gray */
  --color-secondary: #475569;
  --color-secondary-foreground: #FFFFFF;

  /* Accent — sky blue (interactive highlights) */
  --color-accent: #0EA5E9;
  --color-accent-foreground: #FFFFFF;

  /*
```


## License: unknown
https://github.com/VashonG/Kred-Kard-React-Components-Typescript/blob/d0c076af960a66a197af78fc9c1282f5fbb05141/src/index.css

```
===FILE: package.json===
{
  "name": "engidocs-portal",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev -p 4028",
    "build": "next build",
    "start": "next dev -p 4028",
    "lint": "next lint",
    "lint:fix": "next lint --fix",
    "format": "prettier --write \"src/**/*.{ts,tsx,css,md,json}\"",
    "serve": "next start",
    "type-check": "tsc --noEmit"
  },
  "dependencies": {
    "@dhiwise/component-tagger": "^1.0.10",
    "@heroicons/react": "^2.2.0",
    "@tailwindcss/forms": "^0.5.10",
    "@tailwindcss/typography": "^0.5.16",
    "next": "14.2.0",
    "react": "18.2.0",
    "react-dom": "18.2.0",
    "recharts": "^2.15.2"
  },
  "devDependencies": {
    "@eslint/eslintrc": "^3",
    "@netlify/plugin-nextjs": "^5.11.1",
    "@types/node": "^20",
    "@types/react": "18.2.45",
    "@types/react-dom": "18.2.0",
    "@typescript-eslint/eslint-plugin": "^8.29.0",
    "@typescript-eslint/parser": "^8.29.0",
    "autoprefixer": "10.4.2",
    "eslint": "^9",
    "eslint-config-next": "^15.2.4",
    "eslint-config-prettier": "^10.1.1",
    "eslint-plugin-prettier": "^5.2.6",
    "postcss": "8.4.8",
    "prettier": "^3.5.3",
    "tailwindcss": "3.4.6",
    "tailwindcss-animate": "^1.0.7",
    "typescript": "^5"
  }
}
===END===

===FILE: next.config.mjs===
const nextConfig = {
  productionBrowserSourceMaps: true,
  distDir: process.env.DIST_DIR || '.next',
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'images.pexels.com' },
      { protocol: 'https', hostname: 'images.pixabay.com' },
    ],
  },
  async redirects() {
    return [
      { source: '/', destination: '/engineer-dashboard', permanent: false },
    ];
  },
  webpack(config, { dev }) {
    config.module.rules.push({
      test: /\.(jsx|tsx)$/,
      exclude: [/node_modules/],
      use: [{ loader: '@dhiwise/component-tagger/nextLoader' }],
    });
    if (dev) {
      config.watchOptions = { ignored: /* WATCH_IGNORED_PATHS env */ };
    }
    return config;
  },
};

export default nextConfig;
===END===

===FILE: tsconfig.json===
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./src/*"] }
  }
}
===END===

===FILE: tailwind.config.js===
// TODO: Partial specification in doc. Full config not provided. Requires manual implementation based on design system in Section 2.2-2.7.
===END===

===FILE: postcss.config.js===
module.exports = { plugins: { tailwindcss: {}, autoprefixer: {} } }
===END===

===FILE: .eslintrc.json===
// TODO: Not found in doc
===END===

===FILE: .prettierrc===
// TODO: Not found in doc
===END===

===FILE: src/app/layout.tsx===
import React from 'react';
import '../styles/index.css';

export const viewport = { width: 'device-width', initialScale: 1 };
export const metadata = { title: 'EngiDocs Portal', description: 'Engineering Document Management Portal' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
===END===

===FILE: src/app/not-found.tsx===
// TODO: Component specification provided in Section 4.9, full source code not in doc
===END===

===FILE: src/styles/tailwind.css===
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  /* Primary — deep engineering blue */
  --color-primary: #1E3A8A;
  --color-primary-foreground: #FFFFFF;

  /* Secondary — slate gray */
  --color-secondary: #475569;
  --color-secondary-foreground: #FFFFFF;

  /* Accent — sky blue (interactive highlights) */
  --color-accent: #0EA5E9;
  --color-accent-foreground: #FFFFFF;

  /*
```


## License: unknown
https://github.com/VashonG/Kred-Kard-React-Components-Typescript/blob/d0c076af960a66a197af78fc9c1282f5fbb05141/src/index.css

```
===FILE: package.json===
{
  "name": "engidocs-portal",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev -p 4028",
    "build": "next build",
    "start": "next dev -p 4028",
    "lint": "next lint",
    "lint:fix": "next lint --fix",
    "format": "prettier --write \"src/**/*.{ts,tsx,css,md,json}\"",
    "serve": "next start",
    "type-check": "tsc --noEmit"
  },
  "dependencies": {
    "@dhiwise/component-tagger": "^1.0.10",
    "@heroicons/react": "^2.2.0",
    "@tailwindcss/forms": "^0.5.10",
    "@tailwindcss/typography": "^0.5.16",
    "next": "14.2.0",
    "react": "18.2.0",
    "react-dom": "18.2.0",
    "recharts": "^2.15.2"
  },
  "devDependencies": {
    "@eslint/eslintrc": "^3",
    "@netlify/plugin-nextjs": "^5.11.1",
    "@types/node": "^20",
    "@types/react": "18.2.45",
    "@types/react-dom": "18.2.0",
    "@typescript-eslint/eslint-plugin": "^8.29.0",
    "@typescript-eslint/parser": "^8.29.0",
    "autoprefixer": "10.4.2",
    "eslint": "^9",
    "eslint-config-next": "^15.2.4",
    "eslint-config-prettier": "^10.1.1",
    "eslint-plugin-prettier": "^5.2.6",
    "postcss": "8.4.8",
    "prettier": "^3.5.3",
    "tailwindcss": "3.4.6",
    "tailwindcss-animate": "^1.0.7",
    "typescript": "^5"
  }
}
===END===

===FILE: next.config.mjs===
const nextConfig = {
  productionBrowserSourceMaps: true,
  distDir: process.env.DIST_DIR || '.next',
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'images.pexels.com' },
      { protocol: 'https', hostname: 'images.pixabay.com' },
    ],
  },
  async redirects() {
    return [
      { source: '/', destination: '/engineer-dashboard', permanent: false },
    ];
  },
  webpack(config, { dev }) {
    config.module.rules.push({
      test: /\.(jsx|tsx)$/,
      exclude: [/node_modules/],
      use: [{ loader: '@dhiwise/component-tagger/nextLoader' }],
    });
    if (dev) {
      config.watchOptions = { ignored: /* WATCH_IGNORED_PATHS env */ };
    }
    return config;
  },
};

export default nextConfig;
===END===

===FILE: tsconfig.json===
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./src/*"] }
  }
}
===END===

===FILE: tailwind.config.js===
// TODO: Partial specification in doc. Full config not provided. Requires manual implementation based on design system in Section 2.2-2.7.
===END===

===FILE: postcss.config.js===
module.exports = { plugins: { tailwindcss: {}, autoprefixer: {} } }
===END===

===FILE: .eslintrc.json===
// TODO: Not found in doc
===END===

===FILE: .prettierrc===
// TODO: Not found in doc
===END===

===FILE: src/app/layout.tsx===
import React from 'react';
import '../styles/index.css';

export const viewport = { width: 'device-width', initialScale: 1 };
export const metadata = { title: 'EngiDocs Portal', description: 'Engineering Document Management Portal' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
===END===

===FILE: src/app/not-found.tsx===
// TODO: Component specification provided in Section 4.9, full source code not in doc
===END===

===FILE: src/styles/tailwind.css===
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  /* Primary — deep engineering blue */
  --color-primary: #1E3A8A;
  --color-primary-foreground: #FFFFFF;

  /* Secondary — slate gray */
  --color-secondary: #475569;
  --color-secondary-foreground: #FFFFFF;

  /* Accent — sky blue (interactive highlights) */
  --color-accent: #0EA5E9;
  --color-accent-foreground: #FFFFFF;

  /*
```

