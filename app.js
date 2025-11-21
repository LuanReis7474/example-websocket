// app.js
var createError = require('http-errors');
var express = require('express');


var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();

// view engine (se você usar views)
// app.set('views', path.join(__dirname, 'views'));
// app.set('view engine', 'jade');

app.use('/', indexRouter);
app.use('/users', usersRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // response
  res.status(err.status || 500);
  // se quiser ver HTML troque por render; aqui envio JSON simples
  res.json({ message: err.message, error: res.locals.error });
});

module.exports = app;
