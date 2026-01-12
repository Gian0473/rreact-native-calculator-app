import { useEffect, useRef, useState } from "react"

enum Ooperator {
 add = '+',
 subtract = '-',
 multiply = '*',
 divide = '/',
}

export const useCalculator = () => {

 const [formula, setFormula] = useState<string>('0');
 const [number, setNumber] = useState<string>('0');
 const [prevNumber, setPrevNumber] = useState<string>('0');


 const lastOperation = useRef<Ooperator | undefined>(undefined);

 useEffect(() => {
  if (lastOperation.current) {
   const firstFormulaPart = formula.split(' ').at(0);
   setFormula(`${firstFormulaPart} ${lastOperation.current} ${number}`);
  } else {
   setFormula(number);
  }
 }, [number]);


 useEffect(() => {
  const subResult = calculateSubResult();
  setPrevNumber(`${subResult}`);
 }, [formula]);



 const clean = () => {
  setNumber('0');
  setPrevNumber('0');
  setFormula('0');
  lastOperation.current = undefined;
 }

 const toggleSign = () => {
  if (number.includes('-')) {
   return setNumber(number.replace('-', ''));
  }

  setNumber('-' + number);
 }

 const deleteLastEntry = () => {
  if (number.length === 1) {
   return setNumber('0');
  }

  if (number.length === 2 && number.startsWith('-')) {
   return setNumber('0');
  }

  setNumber(number.slice(0, -1));
 }

 const setLastNumber = () => {
  calculateResult();

  if (number.endsWith('.')) {
   setPrevNumber(number.slice(0, -1));
  }

  setPrevNumber(number);
  setNumber('0');
 }

 const operationType = (option: string) => {

  switch (option) {
   case option = Ooperator.add:
    setLastNumber();
    lastOperation.current = Ooperator.add;
    break;
   case option = Ooperator.subtract:
    setLastNumber();
    lastOperation.current = Ooperator.subtract;
    break;
   case option = Ooperator.multiply:
    setLastNumber();
    lastOperation.current = Ooperator.multiply;
    break;
   case option = Ooperator.divide:
    setLastNumber();
    lastOperation.current = Ooperator.divide;
    break;
  }
 }


 const calculateSubResult = () => {

  const [firstValue, operation, secondValue] = formula.split(' ');

  const n1 = Number(firstValue);
  const n2 = Number(secondValue);


  if (isNaN(n2)) {
   return n1
  }

  switch (operation) {
   case Ooperator.add:
    return n1 + n2;
   case Ooperator.subtract:
    return n1 - n2;
   case Ooperator.multiply:
    return n1 * n2;
   case Ooperator.divide:
    return n1 / n2;
   default:
    throw new Error('Operación no válida');
  }

 }

 const calculateResult = () => {
  const result = calculateSubResult();
  setFormula(`${result}`);

  lastOperation.current = undefined;
  setPrevNumber('0');
 }

 const buildNumber = (numberString: string) => {
  // No aceptar doble punto
  if (numberString === '.' && number.includes('.')) return;

  // Manejar el caso del cero inicial
  if (number.startsWith('0') || number.startsWith('-0')) {

   if (numberString === '.') {
    return setNumber(number + numberString);
   }

   //evaluar si es otro cero y no hay punto
   if (numberString === '0' && number.includes('0')) {
    return setNumber(number + numberString);
   }

   //evaluar si es diferente de cero, no hay punto y es el primer número
   if (numberString !== '0' && !number.includes('.')) {
    return setNumber(numberString);
   }

   //evitar 0000.0
   if (numberString === '0' && !number.includes('.')) {
    return;
   }

  }

  setNumber(number + numberString);

 }

 return {
  //Props
  formula,
  number,
  prevNumber,

  //Methods
  buildNumber,
  clean,
  toggleSign,
  deleteLastEntry,
  calculateSubResult,
  calculateResult,
  operationType,

 }
}