/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://deatransgroup.com/', // ganti sesuai domain kamu
  generateRobotsTxt: true, // otomatis buat robots.txt juga
  sitemapSize: 7000,
  changefreq: 'weekly',
  priority: 0.7,
  exclude: ['/404', '/500'], // halaman yang tidak mau diindex
};
