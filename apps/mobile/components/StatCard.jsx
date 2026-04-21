import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function StatCard({ label, value, accentColor }) {
  return (
    <View style={[styles.card, { borderTopColor: accentColor }]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, { color: accentColor }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderTopWidth: 4,
    marginBottom: 12,
    minHeight: 100,
    padding: 14,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
    width: '48%',
  },
  label: {
    color: '#52606D',
    fontSize: 13,
    marginBottom: 8,
  },
  value: {
    fontSize: 22,
    fontWeight: '800',
  },
});
