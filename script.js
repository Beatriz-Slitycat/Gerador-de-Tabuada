document.addEventListener('DOMContentLoaded', () => {
  // Seleção de elementos do DOM
  const numberInput = document.getElementById('number-input');
  const limitSelect = document.getElementById('limit-select');
  const customLimitInput = document.getElementById('custom-limit-input');
  
  const resultSection = document.getElementById('result-section');
  const emptyState = document.getElementById('empty-state');
  const resultTitle = document.getElementById('result-title');
  const multiplicationList = document.getElementById('multiplication-list');
  
  const copyBtn = document.getElementById('copy-btn');
  const clearBtn = document.getElementById('clear-btn');

  // --- Funções Auxiliares ---
  function formatNumber(num) {
    // Evita imprecisões de ponto flutuante (ex: 2.5 * 3 = 7.500000000000001)
    return Number.isInteger(num) ? num.toString() : parseFloat(num.toFixed(4)).toString();
  }

  function getMaxLimit() {
    if (limitSelect.value === 'custom') {
      const customVal = parseInt(customLimitInput.value, 10);
      return customVal && customVal > 0 ? Math.min(customVal, 500) : 10;
    }
    return parseInt(limitSelect.value, 10);
  }

  // --- Geração da Tabuada ---
  function generateTable() {
    const rawValue = numberInput.value.trim();

    if (rawValue === '' || isNaN(Number(rawValue))) {
      resultSection.classList.add('hidden');
      emptyState.classList.remove('hidden');
      return;
    }

    const baseNumber = parseFloat(rawValue);
    const maxLimit = getMaxLimit();

    resultTitle.textContent = `Tabuada do ${formatNumber(baseNumber)}`;
    multiplicationList.innerHTML = '';

    const fragment = document.createDocumentFragment();

    for (let i = 1; i <= maxLimit; i++) {
      const product = baseNumber * i;
      const li = document.createElement('li');
      
      li.innerHTML = `
        <span>${formatNumber(baseNumber)} × ${i}</span>
        <span class="result-value">= ${formatNumber(product)}</span>
      `;
      
      fragment.appendChild(li);
    }

    multiplicationList.appendChild(fragment);
    emptyState.classList.add('hidden');
    resultSection.classList.remove('hidden');
  }

  // --- Event Listeners ---
  numberInput.addEventListener('input', generateTable);

  limitSelect.addEventListener('change', () => {
    if (limitSelect.value === 'custom') {
      customLimitInput.classList.remove('hidden');
      customLimitInput.focus();
    } else {
      customLimitInput.classList.add('hidden');
    }
    generateTable();
  });

  customLimitInput.addEventListener('input', generateTable);

  // Copiar resultados
  copyBtn.addEventListener('click', () => {
    const lines = Array.from(multiplicationList.querySelectorAll('li')).map((li) => {
      return li.textContent.replace(/\s+/g, ' ').trim();
    });

    const textToCopy = `${resultTitle.textContent}\n\n${lines.join('\n')}`;

    navigator.clipboard.writeText(textToCopy).then(() => {
      const originalText = copyBtn.textContent;
      copyBtn.textContent = 'Copiado!';
      setTimeout(() => {
        copyBtn.textContent = originalText;
      }, 1800);
    });
  });

  // Limpar tudo
  clearBtn.addEventListener('click', () => {
    numberInput.value = '';
    resultSection.classList.add('hidden');
    emptyState.classList.remove('hidden');
    numberInput.focus();
  });
});