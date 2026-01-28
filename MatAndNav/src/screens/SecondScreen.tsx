import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';

const SecondScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.text}>
        Second Screen
      </Text>
      <Text variant="bodyLarge" style={styles.subtitle}>
        Moro tää on toka sivu
      </Text>
      <Text variant="bodyMedium">
        Use the back arrow to return.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  text: {
    marginBottom: 10,
    textAlign: 'center',
    color: '#333',
  },
  subtitle: {
    marginBottom: 20,
    textAlign: 'center',
    opacity: 0.7,
  },
});

export default SecondScreen;