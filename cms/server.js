// Start file for Node.js hosting (Hostinger). Compiles and starts Strapi.
const { createStrapi, compileStrapi } = require("@strapi/strapi");

compileStrapi()
  .then((appContext) => createStrapi(appContext).start())
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
