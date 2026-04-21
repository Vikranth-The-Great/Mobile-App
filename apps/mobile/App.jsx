import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { dummyDonations } from './data/dummyDonations';
import RoleSelection from './screens/RoleSelection';
import DonorDashboard from './screens/donor/DonorDashboard';
import PostFoodForm from './screens/donor/PostFoodForm';
import NGODashboard from './screens/ngo/NGODashboard';
import DeliveryDashboard from './screens/delivery/DeliveryDashboard';

const Stack = createStackNavigator();

const APP_COLORS = {
  donor: '#4CAF50',
  ngo: '#2196F3',
  delivery: '#FF9800',
  surface: '#FFFFFF',
  background: '#F4F7F3',
  text: '#1F2933',
};

const getQuantityUnit = (category) => {
  switch (category) {
    case 'Bakery':
    case 'Packaged Items':
      return 'pieces';
    default:
      return 'kg';
  }
};

export default function App() {
  const [donations, setDonations] = useState(dummyDonations);

  const addDonation = (formValues) => {
    setDonations((current) => [
      {
        id: String(Date.now()),
        foodName: formValues.foodName.trim(),
        category: formValues.category,
        quantity: `${formValues.quantity.trim()} ${getQuantityUnit(formValues.category)}`,
        location: formValues.location.trim(),
        address: formValues.address.trim(),
        phone: formValues.phone.trim(),
        expiryDate: formValues.expiryDate.trim(),
        expiryTime: formValues.expiryTime.trim(),
        status: 'Posted',
        donorName: 'Demo Donor',
        ngoName: null,
      },
      ...current,
    ]);
  };

  const updateDonation = (donationId, updater) => {
    setDonations((current) =>
      current.map((item) => (item.id === donationId ? updater(item) : item))
    );
  };

  const claimDonation = (donationId) => {
    updateDonation(donationId, (item) => ({
      ...item,
      status: 'Assigned',
      ngoName: item.ngoName || 'AkshayaPatra',
    }));
  };

  const acceptTask = (donationId) => {
    updateDonation(donationId, (item) => ({
      ...item,
      status: 'In Transit',
    }));
  };

  const markDelivered = (donationId) => {
    updateDonation(donationId, (item) => ({
      ...item,
      status: 'Delivered',
    }));
  };

  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator
        initialRouteName="RoleSelection"
        screenOptions={{
          headerTintColor: APP_COLORS.text,
          headerStyle: { backgroundColor: APP_COLORS.surface },
          headerTitleStyle: { fontWeight: '700' },
          cardStyle: { backgroundColor: APP_COLORS.background },
        }}
      >
        <Stack.Screen
          name="RoleSelection"
          component={RoleSelection}
          options={{ title: 'Food Redistribution App' }}
        />
        <Stack.Screen name="DonorDashboard" options={{ title: 'Donor Dashboard' }}>
          {(props) => (
            <DonorDashboard
              {...props}
              donations={donations}
              accentColor={APP_COLORS.donor}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="PostFoodForm" options={{ title: 'Post Food' }}>
          {(props) => (
            <PostFoodForm
              {...props}
              onAddDonation={addDonation}
              accentColor={APP_COLORS.donor}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="NGODashboard" options={{ title: 'NGO Dashboard' }}>
          {(props) => (
            <NGODashboard
              {...props}
              donations={donations}
              onClaimDonation={claimDonation}
              accentColor={APP_COLORS.ngo}
            />
          )}
        </Stack.Screen>
        <Stack.Screen
          name="DeliveryDashboard"
          options={{ title: 'Delivery Dashboard' }}
        >
          {(props) => (
            <DeliveryDashboard
              {...props}
              donations={donations}
              onAcceptTask={acceptTask}
              onMarkDelivered={markDelivered}
              accentColor={APP_COLORS.delivery}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
