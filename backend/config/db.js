const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);
const mongoose = require('mongoose');
module.exports = () => mongoose.connect(process.env.MONGO_URI);
