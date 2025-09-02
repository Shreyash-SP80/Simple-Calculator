let input = document.querySelector("#inputdata");
let buttons = document.querySelectorAll(".btn");
let historyToggle = document.getElementById("historyToggle");
let themeToggle = document.getElementById("themeToggle");
let historyList = document.getElementById("historyList");
let clearHistoryBtn = document.getElementById("clearHistory");
let calculationHistory = [];


historyToggle.addEventListener('click', function() {
  document.querySelector('.calculator-container').classList.toggle('show-history');
});

clearHistoryBtn.addEventListener('click', function() {
  calculationHistory = [];
  updateHistoryDisplay();
});

themeToggle.addEventListener('click', function() {
  document.body.classList.toggle('dark-theme');
  themeToggle.innerHTML = document.body.classList.contains('dark-theme')
    ? '<i class="fas fa-sun"></i>'
    : '<i class="fas fa-moon"></i>';
});

function addToHistory(calculation, result) {
  calculationHistory.unshift({ calculation, result });
  if (calculationHistory.length > 8) calculationHistory.pop();
  updateHistoryDisplay();
}

function updateHistoryDisplay() {
  historyList.innerHTML = '';
  if (calculationHistory.length === 0) {
    historyList.innerHTML = '<div class="history-empty">Your calculations will appear here</div>';
    return;
  }
  calculationHistory.forEach(item => {
    const historyItem = document.createElement('div');
    historyItem.className = 'history-item';
    historyItem.innerHTML = `
      <div class="history-calculation">${item.calculation}</div>
      <div class="history-result">= ${item.result}</div>
    `;
    historyList.appendChild(historyItem);
  });
}

for (let btn of buttons) {
  btn.addEventListener('click', function(e) {
    e.preventDefault();
    input.style.color = "white";

    if (btn.value == 'X') {
      let endPos = input.selectionEnd;
      input.value = endPos
        ? input.value.substring(0, endPos - 1) + input.value.substring(endPos)
        : input.value.substring(0, input.value.length - 1);
      if (input.value === '') input.value = '0';
    }
    else if (btn.value == 'C') {
      input.value = "0";
    }
    else if (btn.value == '=') {
      try {
        let calculation = input.value.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
        let result = eval(calculation);
        addToHistory(input.value, result);
        input.value = result;
      } catch {
        input.value = "SYNTAX ERROR";
        input.style.color = "#ff6b6b";
      }
    }
    else {
      let endPos = input.selectionEnd;
      if (input.value === '0' && btn.value !== '.' && !['+', '-', '*', '/', '%'].includes(btn.value)) {
        input.value = btn.value;
      } else {
        input.value = !endPos
          ? input.value + btn.value
          : input.value.substring(0, endPos) + btn.value + input.value.substring(endPos);
      }
    }
  });
}

document.addEventListener('keydown', function(event) {
  const key = event.key;

  if (/[\d\+\-\*\/\.\%]/.test(key)) {
    event.preventDefault();
    let endPos = input.selectionEnd;
    if (input.value === '0' && /[\d]/.test(key)) {
      input.value = key;
    } else {
      input.value = !endPos
        ? input.value + key
        : input.value.substring(0, endPos) + key + input.value.substring(endPos);
    }
  }
  else if (key === 'Enter') {
    event.preventDefault();
    try {
      let calculation = input.value.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
      let result = eval(calculation);
      addToHistory(input.value, result);
      input.value = result;
    } catch {
      input.value = "SYNTAX ERROR";
      input.style.color = "#ff6b6b";
    }
  }
  else if (key === 'Backspace') {
    event.preventDefault();
    let endPos = input.selectionEnd;
    input.value = endPos
      ? input.value.substring(0, endPos - 1) + input.value.substring(endPos)
      : input.value.substring(0, input.value.length - 1);
    if (input.value === '') input.value = '0';
  }
  else if (key === 'Escape') {
    event.preventDefault();
    input.value = "0";
  }
});

// Initialize history
updateHistoryDisplay();






