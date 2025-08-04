import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function DesignScreen() {
  return (
    <View style={styles.container}>
      {/* First Text Row */}
      <View style={styles.inputRow}>
        <Text style={styles.label}>Text:</Text>
        <TextInput style={styles.input} editable={false} />
      </View>

      {/* Second Text Row */}
      <View style={styles.inputRow}>
        <Text style={styles.label}>Text:</Text>
        <TextInput style={styles.input} editable={false} />
      </View>

      {/* Button Row */}
      <View style={styles.buttonRow}>
        <View style={styles.button}>
          <Text style={styles.buttonText}>Button 1</Text>
        </View>
        <View style={styles.button}>
          <Text style={styles.buttonText}>Button 2</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
  },
  label: {
    fontSize: 16,
    marginRight: 10,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    width: 130,
    height: 30,
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 40,
  },
  button: {
    backgroundColor: '#ddd',
    paddingVertical: 12,
    paddingHorizontal: 25,
    marginHorizontal: 10,
  },
  buttonText: {
    fontSize: 16,
  },
});
