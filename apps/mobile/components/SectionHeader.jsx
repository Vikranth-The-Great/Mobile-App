import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function SectionHeader({ title }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  title: {
    color: '#1F2933',
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 8,
  },
  line: {
    backgroundColor: '#D9E2EC',
    height: 1,
    width: '100%',
  },
});
