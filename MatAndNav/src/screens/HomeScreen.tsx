import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../types';

type Props = StackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.text}>
        Home Screen
      </Text>
      <Text variant="bodyLarge" style={styles.subtitle}>
        Use the arrow in the app bar or button below
      </Text>
      <Button 
        mode="contained" 
        onPress={() => navigation.navigate('Second')}
        style={styles.button}
      >
        Second Screen
      </Button>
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
  button: {
    marginTop: 10,
    backgroundColor: '#3b3b3b',
  },
});

export default HomeScreen;