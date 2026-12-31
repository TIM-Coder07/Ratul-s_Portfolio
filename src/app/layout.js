import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import "./motion.css";
import "./scroll.css";

export const metadata = {
  title: "Ashikur Rahman | AI ad creator and strategist",
  description: "Ashikur Rahman turns a rough idea into a finished AI video ad, with the story, cast, scenes, voices, edit, captions and sound all done.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}