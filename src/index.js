//---   Core Initilization   ---//
require('dotenv').config();
require('./handlers/command_handler');
require('./handlers/command_register');

//---   Extras   ---//
const { ready } = require('./handlers/command_handler');
if (!ready) return;
require('./handlers/youtube').initialize();
require('./handlers/soundcloud').initialize();