import "@fontsource/league-gothic";
import "@fontsource-variable/instrument-sans";
import "./globals.css";
import "./motion.css";
import Motion from "@/Component/Motion";
import Timeline from "@/Component/Timeline";

export const metadata = {
  title: "Ashikur Rahman | AI ad creator and strategist",
  description: "Ashikur Rahman turns a rough idea into a finished AI video ad, with the story, cast, scenes, voices, edit, captions and sound all done.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Timeline />
        <Motion />
      </body>
    </html>
  );
}