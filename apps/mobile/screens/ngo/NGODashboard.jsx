import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import DonationCard from '../../components/DonationCard';
import SectionHeader from '../../components/SectionHeader';
import StatCard from '../../components/StatCard';
import { dummyAnalytics } from '../../data/dummyAnalytics';

const CLAIMED_STATUSES = ['Assigned', 'In Transit', 'Delivered', 'Completed'];

export default function NGODashboard({ donations, onClaimDonation, accentColor }) {
  const availableDonations = donations.filter((item) => item.status === 'Posted');
  const claimedDonations = donations.filter((item) => CLAIMED_STATUSES.includes(item.status));

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={[styles.heading, { color: accentColor }]}>NGO Control Center</Text>
      <Text style={styles.subheading}>
        Claim available donations and track progress without relying on backend services.
      </Text>

      <SectionHeader title="Available Donations" />
      {availableDonations.length ? (
        availableDonations.map((item) => (
          <DonationCard
            key={item.id}
            item={item}
            onAction={() => onClaimDonation(item.id)}
            actionLabel="Claim Donation"
            actionDisabled={item.status !== 'Posted'}
            accentColor={accentColor}
          />
        ))
      ) : (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyText}>No posted donations are waiting to be claimed.</Text>
        </View>
      )}

      <SectionHeader title="My Claimed Donations" />
      {claimedDonations.map((item) => (
        <DonationCard key={item.id} item={item} accentColor={accentColor} />
      ))}

      <SectionHeader title="Analytics Summary" />
      <View style={styles.statsRow}>
        {dummyAnalytics.map((stat) => (
          <StatCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            accentColor={accentColor}
          />
        ))}
      </View>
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
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
