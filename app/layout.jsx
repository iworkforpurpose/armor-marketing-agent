export const metadata = {
  title: "Armor AI Marketing Agent",
  description: "AI-powered marketing strategy generation dashboard for Armor",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, background: "#0F0F0F" }}>
        {children}
      </body>
    </html>
  );
}
