import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


const WORK_TIME = 25 * 60;
const SHORT_BREAK_TIME = 5 * 60;
const LONG_BREAK_TIME = 15 * 60;
const SESSIONS_PER_CYCLE = 4;



export default function SurpriseScreen() {
  const [secondsLeft, setSecondsLeft] = useState(WORK_TIME);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState('Work');
  const [sessionCount, setSessionCount] = useState(0);
  
  useEffect(() => 
    {
    let interval = null;

    if (isActive && secondsLeft > 0) 
      {
      interval = setInterval(() => 
        {
        setSecondsLeft(s => s - 1);
      }, 1000);
    } 
    else if (secondsLeft == 0) 
      {
      clearInterval(interval);
      setIsActive(false);
      const newSessionCount = sessionCount + 1;

      if (mode == 'Work') 
        {
        setSessionCount(newSessionCount);
        if (newSessionCount % SESSIONS_PER_CYCLE == 0) 
          {
          setMode('Long Break');
          setSecondsLeft(LONG_BREAK_TIME);
        } 
        else 
          {
          setMode('Short Break');
          setSecondsLeft(SHORT_BREAK_TIME);
        }
      } 
      else 
        {
        setMode('Work');
        setSecondsLeft(WORK_TIME);
      }
    } 
    else
       {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, 
  [isActive, secondsLeft, mode, sessionCount]);



  function toggleTimer() 
  {
    setIsActive(!isActive);
  }



  function resetTimer() 
  {
    setIsActive(false);
    setMode('Work');
    setSecondsLeft(WORK_TIME);
    setSessionCount(0);
  }



  function formatTime() 
  {
    const mins = Math.floor(secondsLeft / 60);
    const secs = secondsLeft % 60;
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }



  const timerStyles =
   {
    backgroundColor: mode == 'Work' ? '#fff' : '#c0e1c2',
    color: mode == 'Work' ? '#000' : '#fff'
  };


  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titleText}>Study App</Text>

      <View style={styles.modeContainer}>
        <Text style={styles.modeText}>
          {mode}
        </Text>
      </View>


      <View style={[styles.timerContainer, { backgroundColor: timerStyles.backgroundColor }]}>
        <Text style={[styles.timerText, { color: timerStyles.color }]}>
          {formatTime()}
        </Text>
      </View>


      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={toggleTimer} style={styles.button}>
          <Text style={styles.buttonText}>{isActive ? 'Pause' : 'Start'}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={resetTimer} style={styles.button}>
          <Text style={styles.buttonText}>Reset</Text>
        </TouchableOpacity>
      </View>


      <View style={styles.sessionContainer}>
        <Text style={styles.sessionText}>
          Session {sessionCount % SESSIONS_PER_CYCLE} of {SESSIONS_PER_CYCLE}
        </Text>
      </View>


    <View style={styles.descriptionContainer}>
        <Text style={styles.descriptionText}>
          This is a study app utilizing a Pomodoro timer.
        </Text>
        <Text style={styles.descriptionText}>
          It has modes of Work, Short Break, and Long Break.
        </Text>
        <Text style={styles.descriptionText}>
          You work for 25 minutes then rest for 5 minutes. This happens 4 times
          and then gives the user a long break of 15 minutes.
        </Text>
      </View>
    </SafeAreaView>
  );
}



const styles = StyleSheet.create(
  {

  container: 
  {
    flex: 1,
    alignItems: 'center',
    paddingTop: 30
  },

  titleText: 
  {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20
  },

  modeContainer: 
  {
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5
  },

  modeText: 
  {
    fontSize: 24,
    fontWeight: 'bold'
  },

  timerContainer: 
  {
    width: 250,
    height: 250,
    borderRadius: 125, 
    borderWidth: 2,
    borderColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 30
  },

  timerText: 
  {
    fontSize: 60
  },

  buttonContainer: 
  {
    flexDirection: 'row',
    width: '80%',
    justifyContent: 'space-around'
  },

  button: 
  {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 20,
    width: 100,
    alignItems: 'center',
    borderRadius: 5
  },

  descriptionContainer: 
  {
    paddingHorizontal: 20,
    marginTop: 30
  },

  descriptionText: 
  {
    fontSize: 14,
    color: '#666', 
    textAlign: 'center',
    marginBottom: 5
  },

  buttonText: 
  {
    fontSize: 20
  },

  sessionContainer: 
  {
    marginTop: 30
  },

  sessionText: 
  {
    fontSize: 18
  },
});