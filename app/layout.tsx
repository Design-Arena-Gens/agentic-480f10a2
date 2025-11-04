export const metadata = {
  title: "Rewa Rabbits ? Grocery Delivery Image",
  description: "Generated brand image for Rewa Rabbits grocery delivery",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{
        margin: 0,
        fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica Neue, Arial, \"Apple Color Emoji\", \"Segoe UI Emoji\"",
        background: "#0b1220",
        color: "#e6e8ee"
      }}>
        {children}
      </body>
    </html>
  );
}
