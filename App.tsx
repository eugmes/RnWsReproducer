/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { useState } from 'react';
import {
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [pressCount, setPressCount] = useState(0);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <SafeAreaView
        style={[styles.container, isDarkMode && styles.darkContainer]}
      >
        <Pressable
          accessibilityRole="button"
          onPress={() => setPressCount(count => count + 1)}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonLabel}>Press me</Text>
        </Pressable>
        <Text
          accessibilityLiveRegion="polite"
          style={[styles.count, isDarkMode && styles.darkCount]}
        >
          Press count: {pressCount}
        </Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    backgroundColor: '#fff',
  },
  darkContainer: {
    backgroundColor: '#121212',
  },
  button: {
    backgroundColor: '#0066cc',
    borderRadius: 6,
    paddingHorizontal: 28,
    paddingVertical: 14,
  },
  buttonPressed: {
    backgroundColor: '#0052a3',
  },
  buttonLabel: {
    color: '#fff',
    fontSize: 16,
  },
  count: {
    color: '#121212',
    fontSize: 20,
  },
  darkCount: {
    color: '#fff',
  },
});

export default App;
