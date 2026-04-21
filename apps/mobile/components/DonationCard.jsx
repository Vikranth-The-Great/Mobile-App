import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import StatusBadge from './StatusBadge';

export default function DonationCard({
  item,
  onAction,
  actionLabel,
  actionDisabled,
  accentColor,
}) {
  const handlePress = () => {
    try {
      if (typeof onAction === 'function') {
        onAction();
        return;
      }

      Alert.alert('Demo', 'This feature is under development');
    } catch (error) {
      Alert.alert('Demo', 'This feature is under development');
    }
  };

  return (
    <View style={[styles.card, { borderLeftColor: accentColor || '#9E9E9E' }]}>
      <View style={styles.rowBetween}>
        <Text style={styles.title}>{item.foodName}</Text>
        <StatusBadge status={item.status} />
      </View>

      <Text style={styles.body}>Category: {item.category}</Text>
      <Text style={styles.body}>Quantity: {item.quantity}</Text>
      <Text style={styles.body}>Location: {item.location}</Text>
      <Text style={styles.body}>Address: {item.address}</Text>
      <Text style={styles.body}>
        Expiry: {item.expiryDate} at {item.expiryTime}
      </Text>
      <Text style={styles.body}>Phone: {item.phone}</Text>
      <Text style={styles.body}>Donor: {item.donorName}</Text>
      <Text style={styles.body}>NGO: {item.ngoName || 'Unassigned'}</Text>

      {actionLabel ? (
        <Pressable
          disabled={Boolean(actionDisabled)}
          onPress={handlePress}
          style={[
            styles.button,
            { backgroundColor: actionDisabled ? '#B0BEC5' : accentColor || '#607D8B' },
          ]}
        >
          <Text style={styles.buttonText}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderLeftWidth: 4,
    borderRadius: 10,
    marginBottom: 12,
    padding: 14,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  rowBetween: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  title: {
    color: '#1F2933',
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    marginRight: 12,
  },
  body: {
    color: '#52606D',
    fontSize: 13,
    marginBottom: 6,
  },
  button: {
    alignItems: 'center',
    borderRadius: 10,
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
