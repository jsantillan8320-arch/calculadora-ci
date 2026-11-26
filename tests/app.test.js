const request = require('supertest');
const app = require('../src/app');

describe('API', () => {
  test('GET / responde 200', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body.mensaje).toMatch(/funcionando/);
  });
  test('GET /calcular/sumar?a=2&b=3 devuelve 5', async () => {
    const res = await request(app).get('/calcular/sumar?a=2&b=3');
    expect(res.body.resultado).toBe(5);
  });
  test('operación inválida devuelve 404', async () => {
    const res = await request(app).get('/calcular/potencia?a=2&b=3');
    expect(res.statusCode).toBe(404);
  });
});
