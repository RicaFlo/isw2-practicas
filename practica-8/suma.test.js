const sumar = require('./suma');

test('debería sumar dos números correctamente', () => {
  expect(sumar(2, 3)).toBe(5);
});

test('debería sumar números negativos', () => {
  expect(sumar(-1, -1)).toBe(-2);
});