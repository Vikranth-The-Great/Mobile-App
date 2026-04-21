import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const ROLES = [
  {
    screen: 'NGODashboard',
    title: 'NGO',
    description: 'Claim donations, monitor statuses, and review analytics.',
    color: '#2196F3',
  },
  {
    screen: 'DonorDashboard',
    title: 'Donor',
    description: 'Post surplus food and review donation history.',
    color: '#4CAF50',
  },
  {
    screen: 'DeliveryDashboard',
    title: 'Delivery Partner',
    description: 'Accept pickups and mark orders as delivered.',
    color: '#FF9800',
  },
];

export default function RoleSelection({ navigation }) {
  const handleNavigate = (screen) => {
    try {
      navigation.navigate(screen);
    } catch (error) {
      Alert.alert('Demo', 'This feature is under development');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Food Redistribution App</Text>
      <Text style={styles.subtitle}>
        Choose a role to explore the presentation-ready mobile workflow.
      </Text>

      {ROLES.map((role) => (
        <Pressable
          key={role.screen}
          onPress={() => handleNavigate(role.screen)}
          style={[styles.card, { borderLeftColor: role.color }]}
        >
          <Text style={styles.cardTitle}>{role.title}</Text>
          <Text style={styles.cardDescription}>{role.description}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F4F7F3',
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    color: '#1F2933',
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 30,
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    color: '#52606D',
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 24,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderLeftWidth: 5,
    borderRadius: 10,
    marginBottom: 16,
    padding: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  cardTitle: {
    color: '#1F2933',
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 6,
  },
  cardDescription: {
    color: '#52606D',
    fontSize: 13,
    lineHeight: 19,
  },
});
