import { useState, useEffect, useRef, useCallback } from "react";
import "./App.css";

function App() {
  const [alert, setalert] = useState("");
  const [password, setPassword] = useState("");
  const [len, setlen] = useState(8);
  const [checknum, setchecknum] = useState(false);
  const [checksym, setchecksym] = useState(false);
  const ref = useRef("")
  const passwordGenerator = useCallback(() => {
    let pas = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (checknum) str += "0123456789";
    if (checksym) str += "!@#$%^&*_-=+[]{}~`";
    for (let index = 1; index <= len; index++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pas += str.charAt(char);
    }
    setPassword(pas);
  }, [len, checknum, checksym]);
  const copytext = () => {
    if (password.length > 0) {
      navigator.clipboard.writeText(password.substring(0, 8));
      ref.current.focus();
      ref.current.setSelectionRange(0,8);
      setTimeout(() => {
        ref.current.setSelectionRange(0,0);
      }, 3000);
      setalert(
        <div
          className="p-4 mb-4 text-sm text-green-800 rounded-lg bg-green-50 dark:bg-gray-800 dark:text-green-400"
          role="alert"
        >
          <span className="font-medium">
            Password Copied :{password.substring(0, 8)}
          </span>
        </div>
      );
    }
    setTimeout(() => {
      setalert("");
    }, 3000);
  };
  useEffect(() => {
    passwordGenerator();
  }, [passwordGenerator]);
  return (
    <>
      <div id="alert">{alert}</div>
      <div
        id="box"
        className="box p-5 border border-black h-full bg-slate-700 w-[70vw] rounded-lg m-auto mt-10 text-center"
      >
        <label className="text-white font-bold font-serif text-lg">
          Password Generator
        </label>
        <div className="box1 flex text-center justify-center m-5">
          <input
            type="text"
            className="border border-black h-10 rounded-l-lg w-[40vw] sm:w-[60vw] text-lg p-2"
            name=""
            ref={ref}
            value={password}
            readOnly
          />
          <button
            className="border rounded-r-lg p-1 border-none bg-blue-700 text-white"
            onClick={copytext}
          >
            Copy
          </button>
        </div>
        <div className="box2 gap-2 flex flex-wrap text-white justify-center">
          <input
            placeholder="Password"
            type="range"
            defaultValue={8}
            min={8}
            max={100}
            onChange={(e) => {
              setlen(e.target.value);
            }}
            name=""
          />
          <label htmlFor="length">Length:{len}</label>
          <input
            type="checkbox"
            className="text-red-600"
            name=""
            onChange={() => {
              setchecknum((e) => !e);
            }}
          />
          <label htmlFor="numbers">Numbers</label>
          <input
            type="checkbox"
            name=""
            className="text-red-600"
            onChange={() => {
              setchecksym((e) => !e);
            }}
          />
          <label htmlFor="symbols">Symbols</label>
        </div>
      </div>
    </>
  );
}
export default App;
