// `https://api.frankfurter.app/latest?amount=100&from=EUR&to=USD`

import React, { useEffect } from "react";

export default function App() {
  const [amount, setAmount] = React.useState(0);
  const [fromCurrency, setFromCurrency] = React.useState("EUR");
  const [toCurrency, setToCurrency] = React.useState("USD");
  const [result, setResult] = React.useState(null);
  const [isLoading, setIsLoading] = React.useState(false);

  useEffect(
    function () {
      async function fetchData() {
        setIsLoading(true);

        if (amount === 0) return;

        if (fromCurrency === toCurrency) {
          setResult(amount);
          return;
        }

        fetch(
          `https://api.frankfurter.app/latest?amount=${amount}&from=${fromCurrency}&to=${toCurrency}`
        )
          .then((res) => res.json())
          .then((data) => {
            if (data.rates && data.rates[toCurrency]) {
              setResult(data.rates[toCurrency]);
            } else {
              setResult("Error: Invalid currency pair");
            }
          })
          .catch(() => {
            setResult("Error: Failed to fetch data");
          });
        setIsLoading(false);
      }

      if (fromCurrency === toCurrency) {
        setResult(amount);
        return;
      }
      fetchData();
    },
    [amount, fromCurrency, toCurrency]
  );

  function handleSelectFromCurrency(event) {
    setFromCurrency(event.target.value);
  }

  function handleSelectToCurrency(event) {
    setToCurrency(event.target.value);
  }

  function handleAmountChange(event) {
    setAmount(Number(event.target.value));
  }

  return (
    <div>
      <input
        type="text"
        value={amount}
        onChange={(e) => handleAmountChange(e)}
        disabled={isLoading}
      />
      <select onClick={(e) => handleSelectFromCurrency(e)}>
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <select
        onChange={(e) => {
          handleSelectToCurrency(e);
        }}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <p>{result}</p>
    </div>
  );
}
