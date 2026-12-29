const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export default {
  devIndicators: false,
  basePath,
  ...(basePath
    ? { output: "export", images: { unoptimized: true } }
    : {
        async headers() {
          return [
            {
              source: "/cv-geronimo-mendez.pdf",
              headers: [
                {
                  key: "Content-Disposition",
                  value: 'attachment; filename="cv-geronimo-mendez.pdf"',
                },
              ],
            },
          ];
        },
      }),
};
