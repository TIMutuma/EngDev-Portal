import React from 'react';
import '../styles/index.css';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata = {
  title: 'EngiDocs Portal',
  description: 'Engineering Document Management Portal',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          src="https://rocket.new/rocket-web.js"
          async
          defer
        ></script>
        <script
          src="https://rocket.new/rocket-shot.js"
          async
          defer
        ></script>
      </body>
    </html>
  );
}
