const serverless = require('serverless-http');
const app = require('../../api/index');

// Wrap Express app with serverless-http for Netlify Functions
exports.handler = serverless(app);

