var express = require('express');
var path = require('path');
var logger = require('morgan');
var bodyParser = require('body-parser');
require('dotenv').config();

var book = require('./routes/book');
var auth = require('./routes/auth');
var app = express();

/**
 * MONGOOSE CONNECTION (Handled in bin/www)
 * Keep app.js clean
 */

/**
 * MIDDLEWARES
 */
app.use(logger('dev'));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'build')));

/**
 * ROUTES
 */
app.use('/api/book', book);
app.use('/api/auth', auth);

/**
 * CATCH 404
 */
app.use(function (req, res, next) {
  res.status(404).json({ error: "Not Found" });
});

/**
 * ERROR HANDLER
 */
app.use(function (err, req, res, next) {
  res.status(err.status || 500).json({
    message: err.message,
    error: req.app.get('env') === 'development' ? err : {}
  });
});

module.exports = app;
