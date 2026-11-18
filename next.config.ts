import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Два корневых layout — (en) и [lang] (поддомены языков) — значит 404 общий, отдельным файлом.
  experimental: { globalNotFound: true },
  // Ссылки Арены из приложения Brainura: /d/<КОД> (дуэль), /c/<номер> (вызов дня) и /f/<КОД> (приглашение в друзья).
  // Страница-переходник public/arena.html открывает приложение через intent://
  // или уводит в Google Play. Подробности — docs/arena_web в репозитории приложения.
  async rewrites() {
    return [
      { source: "/d/:code", destination: "/arena.html" },
      { source: "/c/:no", destination: "/arena.html" },
      { source: "/f/:code", destination: "/arena.html" },
    ];
  },
  // 301 со старого адреса brainura.vercel.app на основной домен (путь и query сохраняются).
  // 🔒 Исключения — иначе ломаются уже выпущенные версии приложения:
  //   • .well-known — Android assetlinks и iOS AASA проверяются БЕЗ следования редиректам,
  //     а в приложении зашиты App Links/applinks именно на brainura.vercel.app;
  //   • d/ c/ f/ + arena* — ссылки Арены (их перехватывает приложение);
  //   • api/ — POST чата поддержки и прочие запросы с клиента.
  async redirects() {
    return [
      {
        source: "/:path((?!\\.well-known|api/|api$|d/|c/|f/|arena).*)",
        has: [{ type: "host", value: "brainura.vercel.app" }],
        destination: "https://brainura.app/:path",
        statusCode: 301,
      },
    ];
  },
  // Universal Links iOS: файл без расширения Next отдал бы как octet-stream,
  // а Apple ждёт JSON. Team ID и bundle ID — в docs/arena_web/README.md приложения.
  async headers() {
    return [
      // 🔒 Закрытый инструмент проверки чертежей: noindex дублируется заголовком.
      {
        source: "/drawing-check",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
      {
        source: "/.well-known/apple-app-site-association",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
    ];
  },
};

export default nextConfig;
