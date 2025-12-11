import { Head, Html, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="pt-BR" suppressHydrationWarning>
      <Head />
      <body className="antialiased bg-zinc-50 dark:bg-black text-foreground transition-colors duration-300">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
