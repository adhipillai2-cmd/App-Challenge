import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CalculatorScreen() 
{
  const [display, setDisplay] = useState('0');
  const [firstValue, setFirstValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForSecondValue, setWaitingForSecondValue] = useState(false);

  const handlePress = (value) => 
    {
    if (!isNaN(value) || value == '.') 
      {
      if (waitingForSecondValue) 
        {
        setDisplay(value.toString());
        setWaitingForSecondValue(false);
      } 
      else 
        {
        setDisplay(display == '0' && value !== '.' ? value.toString() : display + value);
      }
      return;
    }

    if (value == 'C') 
      {
      setDisplay('0');
      setFirstValue(null);
      setOperator(null);
      setWaitingForSecondValue(false);
      return;
    }

    
    if (value == '+' || value == '-' || value == '*' || value == '/') 
      {
      setFirstValue(parseFloat(display));
      setOperator(value);
      setWaitingForSecondValue(true);
      return;
    }



    if (value == '=') 
      {
      if (!firstValue || !operator) 
        return;
      const secondValue = parseFloat(display);
      let result = 0;
      if (operator == '+') 
        result = firstValue + secondValue;
      else if (operator == '-') 
        result = firstValue - secondValue;
      else if (operator == '*') 
        result = firstValue * secondValue;
      else if (operator == '/') 
        result = firstValue / secondValue;
      setDisplay(result.toString());
      setFirstValue(null);
      setOperator(null);
      setWaitingForSecondValue(false);
    }
  };





  const renderButton = (value, style) => 
    (
    <TouchableOpacity
      style={[styles.button, style]}
      onPress={() => handlePress(value)}
    >
      <Text style={styles.buttonText}>{value}</Text>
    </TouchableOpacity>
  );




  return (

    <SafeAreaView style={styles.container}>
      <View style={styles.displayContainer}>
        <Text style={styles.displayText}>{display}</Text>
      </View>

      <View style={styles.buttonContainer}>
        <View 
        style={styles.row}>
          {renderButton('C')}{renderButton('C')}{renderButton('C')}{renderButton('/')}
        </View>

        <View 
        style={styles.row}>
          {renderButton('7')}{renderButton('8')}{renderButton('9')}{renderButton('*')}
        </View>

        <View 
        style={styles.row}>
          {renderButton('4')}{renderButton('5')}{renderButton('6')}{renderButton('-')}
        </View>

        <View 
        style={styles.row}>
          {renderButton('1')}{renderButton('2')}{renderButton('3')}{renderButton('+')}
        </View>

        <View 
        style={styles.row}>
          {renderButton('0', styles.zeroButton)}{renderButton('.')}{renderButton('=')}
        </View>
      </View>
    </SafeAreaView>
  );
}






const styles = StyleSheet.create({
  container: 
  {
    flex: 1,
  },

  displayContainer: 
  {
    flex: 1, 
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 20,
  },

  displayText: 
  {
    fontSize: 60,
  },
  
  row: 
  {
    flexDirection: 'row',
  },

  button: 
  {
    flex: 1, 
    padding: 20,
    margin: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: 
  {
    fontSize: 24,
  },

  zeroButton: 
  {
    flex: 2, 
  },
  buttonContainer: 
  {
    paddingBottom: 20
  }
});