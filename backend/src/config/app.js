const express = require("express");
const morgan = require("morgan");
require("dotenv").config();
const admin = require("./administration.js");
var cors = require('cors');

const routesOrganization = require("../routes/organization.router.js");
const routesUser = require("../routes/user.router.js");
const routesIndicator = require("../routes/indicator.router.js");
const routesProcess = require("../routes/process.router.js");
const routesAudit = require("../routes/audit.router.js");

require('../models/user.model.js');
require('../models/organization.model.js');
require('../models/indicator.model.js');
require('../models/factor.model.js');
require('../models/process.model.js');
require('../models/audit.model.js');
require('../models/process_indicator_factor.model.js');
require('../models/audit_process.model.js');
require('../models/audit_process_indicator.model.js');
require('../models/audit_process_matrix.model.js');
require('../models/associations.js');

const app = express();

app.use(cors({
  origin: [
    'http://localhost:5000',
    'http://localhost:5001',
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
}));

app.use(express.json()); // para application/json
app.use(express.urlencoded({ extended: true })); // para form-data o x-www-form-urlencoded
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use("/api/v2", routesOrganization);
app.use("/api/v2", routesUser);
app.use("/api/v2", routesIndicator);
app.use("/api/v2", routesProcess);
app.use("/api/v2", routesAudit);

admin.createAdminUser();

module.exports = app;