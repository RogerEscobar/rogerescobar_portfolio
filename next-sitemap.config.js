/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://rogerescobar.vercel.app",
  changefreq: "monthly",
  priority: 0.7,
  exclude: ["/experiments"], // placeholder, no indexar todavía

  // Prioridades por página
  additionalPaths: async (config) => [
    { loc: "/", priority: 1.0, changefreq: "monthly" },
    { loc: "/projects", priority: 0.9, changefreq: "monthly" },
    { loc: "/projects/emtelco", priority: 0.8, changefreq: "monthly" },
    { loc: "/projects/kioscos", priority: 0.8, changefreq: "monthly" },
    {
      loc: "/projects/el-arte-de-liderar",
      priority: 0.8,
      changefreq: "monthly",
    },
    { loc: "/projects/euno", priority: 0.8, changefreq: "monthly" },
    { loc: "/about", priority: 0.6, changefreq: "yearly" },
  ],
};
