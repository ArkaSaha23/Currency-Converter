import { useState } from "react";
import Input from "./components/Input";
import useCurrencyInfo from "./hooks/useCurrencyInfo";
function App() {
  const [amount, setAmount] = useState("");
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmt, setConvertedAmt] = useState("");

  const currencyInfo = useCurrencyInfo(from); //this is an object

  const options = Object.keys(currencyInfo); //mark this step,get only the keys{"usd","ero","inr"...}

  //swap the currency,here we swap the amount of both the inputs currencies
  const swapping = () => {
    setFrom(to);
    setTo(from);
    setAmount(convertedAmt);
    setConvertedAmt(amount);
  };
  /**
 * currencyInfo = {
  "inr": 83.21,
  "eur": 0.91,
  ...
}
to = "inr"
currencyInfo[to] = currencyInfo["inr"] = 83.21
 */
  const convert = () => {
    setConvertedAmt(amount * currencyInfo[to]); //currencyInfo contains all the currency and we will give the 'to' vsriable to get the converted amt
  };
  return (
    <div
      className="w-full h-screen flex justify-center items-center bg-cover bg-center"
      style={{
        backgroundImage: `url('https://images.pexels.com/photos/7114268/pexels-photo-7114268.jpeg')`,
      }}
    >
      <div className="w-full h-83 sm:h-100 flex flex-wrap justify-center">
        <div className="w-80 sm:w-110  border-3 border-gray-700 rounded-4xl p-5 backdrop-blur-sm bg-white/35">
          <div className="h-8 sm:h-15 text-xl sm:text-3xl flex justify-center items-center pb-3 sm:pb-5 text-blue-700 font-bold">
            <h1>CURRENCY CONVERTOR</h1>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
          >
            <div className=" w-70 sm:w-100 mb-2 border-2 border-gray-700 ">
              <Input
                label="From"
                amount={amount}
                currencyArray={options}
                selectCurrency={from}
                onAmountChange={(amt) => setAmount(amt)}
                onCurrencyChange={(currency) => setFrom(currency)}
              ></Input>
            </div>

            <div className="flex justify-center">
              <button
                type="button"
                className="h-7 sm:h-8 w-18 sm:w-20 sm:m-2 border border-black bg-blue-500 sm:px-2 sm:py-1 rounded-2xl font-medium text-xs sm:text-sm sm:mb-2"
                onClick={swapping}
              >
                SWAP
              </button>
            </div>

            <div className="w-full mt-2 border-2 border-gray-700">
              <Input
                label="To"
                amount={convertedAmt}
                currencyArray={options}
                selectCurrency={to}
                amountDisable
                onCurrencyChange={(currency) => setTo(currency)}
              ></Input>
            </div>

            <div className="w-full flex justify-center">
              <button
                type="submit"
                className="bg-blue-500 text-white mt-2 px-6 py-2 rounded hover:bg-blue-600 transition duration-200"
              >
                Convert
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
