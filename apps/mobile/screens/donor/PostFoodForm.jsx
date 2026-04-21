import React, { useMemo, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const CATEGORIES = ['Cooked Food', 'Raw Vegetables', 'Packaged Items', 'Bakery'];

const EMPTY_FORM = {
  foodName: '',
  category: '',
  quantity: '',
  phone: '',
  location: '',
  address: '',
  expiryDate: '',
  expiryTime: '',
};

export default function PostFoodForm({ navigation, onAddDonation, accentColor }) {
  const [formValues, setFormValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const todayHint = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const updateField = (field, value) => {
    setFormValues((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const validate = () => {
    const nextErrors = {};
    const quantityValue = Number(formValues.quantity);
    const phoneValue = formValues.phone.trim();
    const dateValue = formValues.expiryDate.trim();
    const timeValue = formValues.expiryTime.trim();
    const expiration = new Date(`${dateValue}T${timeValue}:00`);

    if (!formValues.foodName.trim()) {
      nextErrors.foodName = 'Food name is required.';
    }

    if (!CATEGORIES.includes(formValues.category)) {
      nextErrors.category = 'Select a valid category.';
    }

    if (!formValues.quantity.trim()) {
      nextErrors.quantity = 'Quantity is required.';
    } else if (Number.isNaN(quantityValue) || quantityValue <= 0) {
      nextErrors.quantity = 'Quantity must be greater than 0.';
    }

    if (!phoneValue) {
      nextErrors.phone = 'Phone number is required.';
    } else if (!/^\d{10}$/.test(phoneValue)) {
      nextErrors.phone = 'Phone number must be exactly 10 digits.';
    }

    if (!formValues.location.trim()) {
      nextErrors.location = 'Location is required.';
    }

    if (!formValues.address.trim()) {
      nextErrors.address = 'Address is required.';
    }

    if (!dateValue) {
      nextErrors.expiryDate = 'Expiry date is required.';
    } else if (!/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) {
      nextErrors.expiryDate = 'Use YYYY-MM-DD format.';
    }

    if (!timeValue) {
      nextErrors.expiryTime = 'Expiry time is required.';
    } else if (!/^\d{2}:\d{2}$/.test(timeValue)) {
      nextErrors.expiryTime = 'Use HH:MM format.';
    }

    if (
      !nextErrors.expiryDate &&
      !nextErrors.expiryTime &&
      (Number.isNaN(expiration.getTime()) || expiration < new Date())
    ) {
      nextErrors.expiryDate = 'Expiry must not be in the past.';
    }

    return nextErrors;
  };

  const handleSubmit = () => {
    try {
      const nextErrors = validate();
      setErrors(nextErrors);

      if (Object.keys(nextErrors).length > 0) {
        return;
      }

      onAddDonation(formValues);
      setFormValues(EMPTY_FORM);
      setErrors({});
      Alert.alert('Success', 'Food donation added to the local demo.');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Demo', 'This feature is under development');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={[styles.heading, { color: accentColor }]}>Post Surplus Food</Text>
      <Text style={styles.helpText}>
        Use a future expiry date such as {todayHint} or later. The form stays local to the app.
      </Text>

      <Field
        label="Food Name"
        value={formValues.foodName}
        onChangeText={(value) => updateField('foodName', value)}
        error={errors.foodName}
      />

      <Text style={styles.label}>Category</Text>
      <View style={styles.categoryWrap}>
        {CATEGORIES.map((category) => {
          const selected = formValues.category === category;
          return (
            <Pressable
              key={category}
              onPress={() => {
                try {
                  updateField('category', category);
                } catch (error) {
                  Alert.alert('Demo', 'This feature is under development');
                }
              }}
              style={[
                styles.categoryButton,
                {
                  backgroundColor: selected ? accentColor : '#FFFFFF',
                  borderColor: accentColor,
                },
              ]}
            >
              <Text style={[styles.categoryText, { color: selected ? '#FFFFFF' : accentColor }]}>
                {category}
              </Text>
            </Pressable>
          );
        })}
      </View>
      {errors.category ? <Text style={styles.errorText}>{errors.category}</Text> : null}

      <Field
        label="Quantity"
        value={formValues.quantity}
        onChangeText={(value) => updateField('quantity', value.replace(/[^0-9.]/g, ''))}
        error={errors.quantity}
        keyboardType="numeric"
        placeholder="e.g. 5"
      />

      <Field
        label="Phone Number"
        value={formValues.phone}
        onChangeText={(value) => updateField('phone', value.replace(/\D/g, '').slice(0, 10))}
        error={errors.phone}
        keyboardType="number-pad"
        placeholder="10 digit number"
      />

      <Field
        label="Location"
        value={formValues.location}
        onChangeText={(value) => updateField('location', value)}
        error={errors.location}
      />

      <Field
        label="Address"
        value={formValues.address}
        onChangeText={(value) => updateField('address', value)}
        error={errors.address}
        multiline
      />

      <Field
        label="Expiry Date"
        value={formValues.expiryDate}
        onChangeText={(value) => updateField('expiryDate', value)}
        error={errors.expiryDate}
        placeholder="YYYY-MM-DD"
      />

      <Field
        label="Expiry Time"
        value={formValues.expiryTime}
        onChangeText={(value) => updateField('expiryTime', value)}
        error={errors.expiryTime}
        placeholder="HH:MM"
      />

      <Pressable onPress={handleSubmit} style={[styles.submitButton, { backgroundColor: accentColor }]}>
        <Text style={styles.submitButtonText}>Submit Donation</Text>
      </Pressable>
    </ScrollView>
  );
}

function Field({
  label,
  value,
  onChangeText,
  error,
  keyboardType,
  placeholder,
  multiline,
}) {
  return (
    <View style={styles.fieldBlock}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        placeholder={placeholder}
        multiline={multiline}
        style={[styles.input, multiline ? styles.multilineInput : null, error ? styles.inputError : null]}
        placeholderTextColor="#9AA5B1"
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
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
  helpText: {
    color: '#52606D',
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 24,
  },
  fieldBlock: {
    marginBottom: 16,
  },
  label: {
    color: '#1F2933',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderColor: '#D9E2EC',
    borderRadius: 10,
    borderWidth: 1,
    color: '#1F2933',
    fontSize: 13,
    padding: 14,
  },
  multilineInput: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: '#D64545',
  },
  errorText: {
    color: '#D64545',
    fontSize: 12,
    marginTop: 6,
  },
  categoryWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  categoryButton: {
    borderRadius: 999,
    borderWidth: 1,
    marginBottom: 8,
    marginRight: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '700',
  },
  submitButton: {
    alignItems: 'center',
    borderRadius: 10,
    marginTop: 8,
    padding: 14,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
