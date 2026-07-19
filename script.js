const problem = document.querySelector('#problem');
const answer = document.querySelector('#answer');
const message = document.querySelector('#message');

function solve() {
  const typed = problem.value.trim();
  const math = typed.replaceAll('×','*').replaceAll('÷','/').replaceAll('−','-').replaceAll('^','**').replace(/\s/g,'');
  // This allows only numbers and calculator symbols; it never accepts words or code.
  if (!math || !/^[0-9.+\-*/%()]+$/.test(math)) return showError('Please use numbers and the calculator symbols.');
  try {
    const result = Function(`"use strict"; return (${math})`)();
    if (!Number.isFinite(result)) return showError('That answer is not a real number.');
    const pretty = Number.isInteger(result) ? result.toLocaleString() : Number(result.toPrecision(12)).toLocaleString();
    answer.textContent = pretty;
    message.textContent = `${typed} = ${pretty}`;
  } catch { showError('Check the problem and try again.'); }
}
function showError(text) { answer.textContent = 'Let’s fix that.'; message.textContent = text; }
document.querySelector('#solve').addEventListener('click', solve);
problem.addEventListener('keydown', event => { if (event.key === 'Enter') solve(); });
document.querySelector('.keys').addEventListener('click', event => { const key = event.target.dataset.key; if (key) problem.value += key; if (event.target.id === 'clear') problem.value = ''; problem.focus(); });
