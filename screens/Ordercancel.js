import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Image
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RadioButton } from 'react-native-paper';

const BASE_URL = 'https://goldbackend-auyv.onrender.com';

const CancelOrderScreen = ({ navigation, route }) => {
  const [selectedReason, setSelectedReason] = useState('');
  const [customReason, setCustomReason] = useState('');
  const [loading, setLoading] = useState(false);

  // Get the passed order details from the previous screen
  const order = route?.params?.orderDetails || {};

  const handleCancelOrder = async () => {
    let finalReason = selectedReason === 'Other' ? customReason : selectedReason;

    if (!finalReason) {
      Alert.alert('Validation Error', 'Please select or write a reason for cancellation.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/cancelorder/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          // FIX: Use `order.orderId` instead of `_id`
          orderId: order.orderId,
          reason: finalReason,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert(
          'Order Cancelled',
          `${data.message}\n\nReason: ${data.reason}\nRefund Info: ${data.refundInfo}`,
          [{ text: 'OK', onPress: () => navigation.goBack() }]
        );
      } else {
        Alert.alert('Cancellation Failed', data.message || 'Unable to cancel order.');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong while cancelling your order.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Cancel Order</Text>
      </View>

      {/* Order Summary */}
      <View style={styles.card}>
        <View style={styles.cardRow}>
          <Image
            source={{ uri: order.ordersummary?.[0]?.image || 'https://via.placeholder.com/100' }}
            style={styles.productImage}
          />
          <View style={{ marginLeft: 10, flex: 1 }}>
            <Text style={styles.orderId}>Order ID: {order.orderId}</Text>
            <Text style={styles.value}>{order.ordersummary?.[0]?.title || 'Product'}</Text>
            <Text style={styles.label}>Quantity</Text>
            <Text style={styles.value}>{order.ordersummary?.[0]?.quantity || 'N/A'}</Text>
            <Text style={styles.label}>Order Value</Text>
            <Text style={styles.value}>₹{order.totalAmount || '0'}</Text>
            <Text style={styles.status}>{order.status}</Text>
          </View>
        </View>
      </View>

      {/* Reason Selection */}
      <Text style={styles.reasonTitle}>Select Reason for Cancellation</Text>
      <View style={styles.radioGroup}>
        {['Price Changed', 'Entered Wrong Details', 'Found Better Rate', 'Other'].map((reason, index) => (
          <View style={styles.radioItem} key={index}>
            <RadioButton
              value={reason}
              status={selectedReason === reason ? 'checked' : 'unchecked'}
              onPress={() => {
                setSelectedReason(reason);
                if (reason !== 'Other') setCustomReason('');
              }}
              color="#d4af37"
            />
            <Text style={styles.radioLabel}>{reason}</Text>
          </View>
        ))}
        {selectedReason === 'Other' && (
          <TextInput
            style={styles.textInput}
            placeholder="Write your reason here..."
            placeholderTextColor="#777"
            value={customReason}
            onChangeText={setCustomReason}
            multiline
          />
        )}
      </View>

      {/* Warning */}
      <View style={styles.warningBox}>
        <Ionicons name="alert-circle-outline" size={18} color="#d4af37" />
        <Text style={styles.warningText}>
          Once cancelled, this order cannot be reversed. Refund (if applicable) will be processed within 2-3 working days.
        </Text>
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.cancelButton, loading && { backgroundColor: '#bfa73b' }]}
          onPress={handleCancelOrder}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.cancelButtonText}>Cancel Order</Text>
          )}
        </TouchableOpacity>
        <TouchableOpacity style={styles.keepButton} onPress={() => navigation.goBack()}>
          <Text style={styles.keepButtonText}>Keep Order</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#fff', padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', marginLeft: 15 },
  card: {
    backgroundColor: '#fafafa',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardRow: { flexDirection: 'row', alignItems: 'flex-start' },
  productImage: { width: 80, height: 80, borderRadius: 10, backgroundColor: '#eee' },
  orderId: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
  label: { fontSize: 14, color: '#555' },
  value: { fontSize: 16, fontWeight: '500', marginBottom: 8 },
  status: { color: '#d4af37', fontWeight: '500' },
  reasonTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  radioGroup: { marginBottom: 20 },
  radioItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  radioLabel: { fontSize: 15, marginLeft: 8 },
  textInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginTop: 10,
    fontSize: 15,
    color: '#000',
    backgroundColor: '#f9f9f9',
    minHeight: 60,
  },
  warningBox: {
    flexDirection: 'row',
    backgroundColor: '#fff8e1',
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
    alignItems: 'center',
  },
  warningText: { flex: 1, marginLeft: 8, fontSize: 13, color: '#444' },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between' },
  cancelButton: {
    flex: 1,
    backgroundColor: '#d4af37',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginRight: 10,
  },
  cancelButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  keepButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#d4af37',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  keepButtonText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
});

export default CancelOrderScreen;
