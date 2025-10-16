import React from "react";

function Input({
  label, //to lebel 'from' or 'to'
  amount, //The current value shown in the amount input field
  onAmountChange, //function() called when amount is changed by user
  onCurrencyChange, //function() called when currency is changed by user
  currencyArray = [], //list of currency ,["usd", "eur", "inr"]
  selectCurrency = "usd", //default value is usd
  amountDisable = false,
  currencyDisable = false,
  classname = "", // we are passing className as prop to add more css to the inputBox
}) {
  return (
    <div className={` p-3 rounded-lg text-sm flex ${classname}`}>
      {/*amount input section*/}
      <div className="w-1/2 ">
        <label className="text-blue-900 mb-2 text-sm sm:text-lg font-medium inline-block">
          {label}
        </label>

        <input
          className="w-28 sm:w-45 border-1 border-gray-600 rounded outline-none bg-transparent py-1.5"
          type="text"
          placeholder=" Amount"
          value={amount}
          disabled={amountDisable}
          onChange={(e) =>
            onAmountChange && onAmountChange(Number(e.target.value))
          }
        ></input>
      </div>

      {/* currency section */}
      <div className="w-1/2 flex flex-wrap justify-end text-right">
        <p className="text-blue-900 text-sm sm:text-lg font-medium mb-2 pr-5 w-full">
          Currency Type
        </p>
        <select
          className="w-30 sm:w-45 rounded-lg border-1 border-gray-500 px-1 py-1 bg-gray-100 cursor-pointer outline-none"
          disabled={currencyDisable}
          value={selectCurrency}
          onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
        >
          {currencyArray.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option> //when we loop in an 'option' tag in 'jsx' file we must write 'key'
          ))}
        </select>
      </div>
    </div>
  );
}

export default Input;
