import * as fs from 'fs';

function parseMatrix(content: string): number[][] {
  return content.trim().split('\n').map(row =>
    row.trim().split(/\s+/).map(Number)
  );
}

function isSquare(matrix: number[][]): boolean {
  return matrix.every(row => row.length === matrix.length);
}

function sum(a: number, b: number): number {
  return a + b;
}

function multiply(a: number, b: number): number {
  return a * b;
}

function multiplyMatrices(A: number[][], B: number[][]): { result: number[][], steps: string } {
  const n = A.length;
  const result = Array.from({ length: n }, () => Array(n).fill(0));
  let steps = '';

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      let value = 0;
      for (let k = 0; k < n; k++) {
        const partial = multiply(A[i][k], B[k][j]);
        steps += `(${A[i][k]} x ${B[k][j]}) = ${partial}\n`;
        value = sum(value, partial);
      }
      result[i][j] = value;
    }
  }

  return { result, steps };
}

const content = fs.readFileSync('matriz.txt', 'utf8');
const matrix = parseMatrix(content);

if (!isSquare(matrix)) {
  console.error('Matriz não é quadrada.');
  process.exit(1);
}

const { result, steps } = multiplyMatrices(matrix, matrix);

console.log('Matriz de Entrada:', matrix);
console.log('Matriz Resultante:', result);
console.log('Passo a Passo:\n' + steps);
