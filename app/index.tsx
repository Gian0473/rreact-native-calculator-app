import CalculatorBotton from '@/components/CalculatorBotton';
import { ThemeText } from '@/components/ThemeText';
import { Colors } from '@/constants/theme';
import { useCalculator } from '@/hooks/useCalculator';
import { globalStyles } from '@/styles/global-styles';

import React from 'react'
import { View } from 'react-native'

export default function Index() {

 const { formula, prevNumber, buildNumber, clean, toggleSign, deleteLastEntry, operationType, calculateResult } = useCalculator();

 return (
  <View style={globalStyles.calculatorContainer}>

   <View style={{ paddingHorizontal: 30, marginBottom: 20, width: '100%' }}>
    <ThemeText variant='h1'>{formula}</ThemeText>

    {
     formula === prevNumber ? (
      <ThemeText variant='h2'></ThemeText>

     ) : (
      <ThemeText variant='h2'>{prevNumber}</ThemeText>
     )
    }
   </View>


   {/* Filas de Botones */}
   <View style={globalStyles.row}>
    <CalculatorBotton label="C" blackText color={Colors.lightGray} onPress={() => clean()} />
    <CalculatorBotton label="+/-" blackText color={Colors.lightGray} onPress={() => toggleSign()} />
    <CalculatorBotton label="DEL" blackText color={Colors.lightGray} onPress={() => deleteLastEntry()} />
    <CalculatorBotton label="÷" blackText color={Colors.orange} onPress={() => operationType('/')} />
   </View>

   <View style={globalStyles.row}>
    <CalculatorBotton label="7" color={Colors.darkGray} onPress={() => buildNumber('7')} />
    <CalculatorBotton label="8" color={Colors.darkGray} onPress={() => buildNumber('8')} />
    <CalculatorBotton label="9" color={Colors.darkGray} onPress={() => buildNumber('9')} />
    <CalculatorBotton label="×" blackText color={Colors.orange} onPress={() => operationType('*')} />
   </View>

   <View style={globalStyles.row}>
    <CalculatorBotton label="4" color={Colors.darkGray} onPress={() => buildNumber('4')} />
    <CalculatorBotton label="5" color={Colors.darkGray} onPress={() => buildNumber('5')} />
    <CalculatorBotton label="6" color={Colors.darkGray} onPress={() => buildNumber('6')} />
    <CalculatorBotton label="-" blackText color={Colors.orange} onPress={() => operationType('-')} />
   </View>

   <View style={globalStyles.row}>
    <CalculatorBotton label="1" color={Colors.darkGray} onPress={() => buildNumber('1')} />
    <CalculatorBotton label="2" color={Colors.darkGray} onPress={() => buildNumber('2')} />
    <CalculatorBotton label="3" color={Colors.darkGray} onPress={() => buildNumber('3')} />
    <CalculatorBotton label="+" blackText color={Colors.orange} onPress={() => operationType('+')} />
   </View>

   <View style={globalStyles.row}>
    <CalculatorBotton label="0" doubleSize color={Colors.darkGray} onPress={() => buildNumber('0')} />
    <CalculatorBotton label="." color={Colors.darkGray} onPress={() => buildNumber('.')} />
    <CalculatorBotton label="=" blackText color={Colors.orange} onPress={() => calculateResult()} />
   </View>

  </View >
 )

}
