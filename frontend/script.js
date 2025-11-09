async function calculate(operation) {
  const num1 = document.getElementById('num1').value;
  const num2 = document.getElementById('num2').value;

  const response = await fetch(`http://localhost:5000/${operation}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ num1: parseFloat(num1), num2: parseFloat(num2) })
  });

  const data = await response.json();
  document.getElementById('result').innerText = `Result: ${data.result}`;
}

