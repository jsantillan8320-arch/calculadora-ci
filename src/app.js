const express = require('express');
const { sumar, restar, multiplicar, dividir } = require('./calculadora');

const app = express();
const operaciones = { sumar, restar, multiplicar, dividir };

app.get('/', (req, res) => {
  res.json({ mensaje: 'API Calculadora funcionando', operaciones: Object.keys(operaciones) });
});

app.get('/calcular/:operacion', (req, res) => {
  const fn = operaciones[req.params.operacion];
  const a = Number(req.query.a);
  const b = Number(req.query.b);
  if (!fn) return res.status(404).json({ error: 'Operación no válida' });
  if (Number.isNaN(a) || Number.isNaN(b)) return res.status(400).json({ error: 'Parámetros a y b deben ser números' });
  try {
    res.json({ operacion: req.params.operacion, a, b, resultado: fn(a, b) });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

module.exports = app;
