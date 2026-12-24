// Set defaults in JavaScript so npm start also works on Windows.
process.env.NODE_ENV = "production";
process.env.NODE_PORT ||= "8004";
require("../server.js");
