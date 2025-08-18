module.exports = ({ env }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  // url:env('', 'https://strapi-app-pe2.herokuapp.com'),
  admin: {
    auth: {
      secret: env('ADMIN_JWT_SECRET', '99d2bb8047588fa1006fc0437011b513'),
      serveAdminPanel: false,
    },
  },
});
