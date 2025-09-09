import localFont from "next/font/local";

export const mikhak = localFont({
  src: [
    {
      path: "../public/fonts/Mikhak-v3.2/Statics/webfonts/Mikhak-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Mikhak-v3.2/Statics/webfonts/Mikhak-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-mikhak",
  display: "swap",
});
