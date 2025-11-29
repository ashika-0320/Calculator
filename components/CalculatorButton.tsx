"use client";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { calcButtons, ECalcButtonType, ICalcButton } from "./number";

export interface ICalculatorButtonProps {
  setDisplay: React.Dispatch<React.SetStateAction<string>>;
  display: string;
}

export default function CalculatorButton({
  setDisplay,
  display,
}: ICalculatorButtonProps) {
  const [prevValue, setPrevValue] = useState<string>("0");
  const [operator, setOperator] = useState<string>("");
  const [replaceNext, setReplaceNext] = useState<boolean>(true);
  const [isPowered, setIsPowered] = useState<boolean>(true);
  const [stack, setStack] = useState<string[]>([]);
  const [stackIndex, setStackIndex] = useState<number>(-1);

  const handleCheck = (direction: "up" | "down") => {
    if (stack.length === 0) return;
    let newIndex = stackIndex;

    if (direction === "up") {
      newIndex = newIndex === -1 ? stack.length - 1 : newIndex - 1;
      console.log("Up pressed, current index:", newIndex);

      if (newIndex < 0) newIndex = stack.length - 1;
    } else if (direction === "down") {
      if (stackIndex === -1) {
        newIndex = 0;
      }

      newIndex = newIndex + 1;

      if (newIndex >= stack.length) {
        newIndex = 0;
      }
    }
    setDisplay(stack[newIndex]);
    setStackIndex(newIndex);
  };

  const handleClear = () => {
    setReplaceNext(true);
    setDisplay("0");
    setPrevValue("");
    setOperator("");
    setStack([]);
    setStackIndex(-1);
  };

  const handlePower = () => {
    setIsPowered((prev) => !prev);
    if (!isPowered) {
      setDisplay("");
      setPrevValue("");
      setOperator("");
    } else {
      setReplaceNext(true);
      setDisplay("0");
      setPrevValue("");
      setOperator("");
      setStack([]);
      setStackIndex(-1);
    }
  };

  const handleNumber = (btn: ICalcButton) => {
    if (replaceNext) {
      setDisplay(btn.label);
      setReplaceNext(false);
    } else {
      setDisplay((prev) => prev + btn.label);
    }
  };

  const handleOperator = (btn: ICalcButton) => {
    setStack((prev) => [...prev, display]);
    setStackIndex(-1);
    if (prevValue && operator) {
      const result = calculateResult(display, prevValue, operator);
      setDisplay(result);
      setPrevValue(result);
    } else {
      setPrevValue(display);
    }
    setReplaceNext(true);
    setOperator(btn.label === "×" ? "*" : btn.label === "÷" ? "/" : btn.label);

    if (btn.label === "√") {
      const num = parseFloat(display);
      const sqrtResult = Math.sqrt(num).toString();
      setDisplay(sqrtResult);
      setPrevValue(sqrtResult);
      setOperator("");
      setReplaceNext(true);
    }
  };

  const handleOperatorEquals = () => {
    setStack((prev) => [...prev, display]);
    setStackIndex(-1);
    if (operator && prevValue) {
      const result = calculateResult(display, prevValue, operator);
      setDisplay(result);
      setPrevValue("");
      setOperator("");
      setReplaceNext(true);
    }
  };

  const handleClick = (btn: ICalcButton) => {
    switch (btn.type) {
      case ECalcButtonType.CLEAR:
        handleClear();
        break;
      case ECalcButtonType.POWER:
        handlePower();
        break;
      case ECalcButtonType.UPPER:
        handleCheck("up");
        break;
      case ECalcButtonType.LOWER:
        handleCheck("down");
        break;
      case ECalcButtonType.NUMBER:
        handleNumber(btn);
        break;
      case ECalcButtonType.DECIMAL:
        handleNumber(btn);
        break;
      case ECalcButtonType.OPERATOR:
        handleOperator(btn);
        break;
      case ECalcButtonType.EQUAL:
        handleOperatorEquals();
        break;
      case ECalcButtonType.UPPER || ECalcButtonType.LOWER:
        handleCheck(btn.type === ECalcButtonType.UPPER ? "up" : "down");
        break;
      default:
        break;
    }
  };

  const calculateResult = (
    display: string,
    prevValue: string,
    operator: string
  ) => {
    let result = 0;
    const currentValue = parseFloat(display);
    const previousValue = parseFloat(prevValue);
    switch (operator) {
      case "+":
        result = previousValue + currentValue;
        break;
      case "-":
        result = previousValue - currentValue;
        break;
      case "*":
        result = previousValue * currentValue;
        break;
      case "/":
        result = previousValue / currentValue;
        break;
      case "%":
        result = currentValue / 100;
        break;
    }
    return result.toString();
  };

  return (
    <div className="grid md:grid-cols-5 sm:grid-col-3 gap-4 bg-black p-4 rounded-lg w-max mx-auto">
      {calcButtons.map((btn) => (
        <Button
          key={btn.label}
          className={`rounded-md flex items-center justify-center text-xl md:text-2xl font-bold font-button h-full w-full md:h-16 md:w-16 text-shadow-lg shadow-md shadow-slate-900/60 hover:shadow-lg active:scale-95 active:shadow-inner active:shadow-slate-900  transition-transform duration-200 ease-in-out 
            ${btn.className ? btn.className : ""}`}
          onClick={() => handleClick(btn)}
        >
          {btn.label}
        </Button>
      ))}
    </div>
  );
}
