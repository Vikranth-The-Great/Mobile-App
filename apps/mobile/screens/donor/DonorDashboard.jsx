import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import DonationCard from '../../components/DonationCard';
import SectionHeader from '../../components/SectionHeader';

export default function DonorDashboard({ navigation, donations, accentColor }) {
  const handlePostFood = () => {
    try {
      navigation.navigate('PostFoodForm');
    } catch (error) {
      Alert.alert('Demo', 'This feature is under development');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={[styles.heading, { color: accentColor }]}>Donor Overview</Text>
      <Text style={styles.subheading}>
        Review posted items and add new food donations without leaving the demo.
      </Text>

      <Pressable onPress={handlePostFood} style={[styles.button, { backgroundColor: accentColor }]}>
        <Text style={styles.buttonText}>Post Food</Text>
      </Pressable>

      <SectionHeader title="Donation History" />
      {donations.map((item) => (
        <DonationCard
          key={item.id}
          item={item}
          accentColor={accentColor}
        />
      ))}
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
  button: {
    alignItems: 'center',
    borderRadius: 10,
    marginBottom: 24,
    padding: 14,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
