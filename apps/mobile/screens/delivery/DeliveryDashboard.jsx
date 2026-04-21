import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import DonationCard from '../../components/DonationCard';
import SectionHeader from '../../components/SectionHeader';
import { dummyOrders } from '../../data/dummyOrders';

export default function DeliveryDashboard({
  donations,
  onAcceptTask,
  onMarkDelivered,
  accentColor,
}) {
  const availablePickups = donations.filter((item) => item.status === 'Assigned');
  const myOrders = donations.filter((item) =>
    ['In Transit', 'Delivered', 'Completed'].includes(item.status)
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={[styles.heading, { color: accentColor }]}>Delivery Queue</Text>
      <Text style={styles.subheading}>
        Assigned demo orders: {dummyOrders.length}. Pickup acceptance and delivery updates stay local.
      </Text>

      <SectionHeader title="Available Pickups" />
      {availablePickups.length ? (
        availablePickups.map((item) => (
          <DonationCard
            key={item.id}
            item={item}
            onAction={() => onAcceptTask(item.id)}
            actionLabel="Accept Task"
            actionDisabled={item.status !== 'Assigned'}
            accentColor={accentColor}
          />
        ))
      ) : (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyText}>No assigned pickups are waiting right now.</Text>
        </View>
      )}

      <SectionHeader title="My Orders" />
      {myOrders.length ? (
        myOrders.map((item) => (
          <DonationCard
            key={item.id}
            item={item}
            onAction={item.status === 'In Transit' ? () => onMarkDelivered(item.id) : undefined}
            actionLabel={item.status === 'In Transit' ? 'Mark Delivered' : `${item.status} Done`}
            actionDisabled={item.status !== 'In Transit'}
            accentColor={accentColor}
          />
        ))
      ) : (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyText}>Accepted tasks will appear here.</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F4F7F3',
    flexGrow: 1,
    padding: 16,
  },
  heading: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 8,
  },
  subheading: {
    color: '#52606D',
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 16,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    marginBottom: 12,
    padding: 14,
  },
  emptyText: {
    color: '#52606D',
    fontSize: 13,
  },
});
