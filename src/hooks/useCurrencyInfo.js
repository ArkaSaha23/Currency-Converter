import { useEffect, useState } from "react";

function useCurrencyInfo(Currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    const fetchRates = async () => {
      try {
        const responce = await fetch(
          `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${Currency}.json`
        );
        const result = await responce.json();
        setData(result[Currency]); //Must set to an object like { inr: 83, eur: 0.9, ... }
      } catch (err) {
        console.error("Currency API error:", err);
        setData({});
      }
    };

    fetchRates();
  }, [Currency]);

  return data;
}

export default useCurrencyInfo;
