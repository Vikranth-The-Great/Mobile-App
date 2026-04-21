import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const STATUS_COLORS = {
  Posted: '#9E9E9E',
  Assigned: '#2196F3',
  'In Transit': '#FF9800',
  Delivered: '#4CAF50',
  Completed: '#2E7D32',
};

export default function StatusBadge({ status }) {
  const backgroundColor = STATUS_COLORS[status] || STATUS_COLORS.Posted;

  return (
    <View style={[styles.badge, { backgroundColor }]}>
      <Text style={styles.label}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  label: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
});
