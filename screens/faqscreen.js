import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import { AntDesign, Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

// Enable LayoutAnimation on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const faqs = [
  {
    question: 'How to place an order?',
    answer: 'Go to the products page, add items to cart, and proceed to checkout.',
  },
  {
    question: 'How to track my order?',
    answer: 'Go to My Orders section and view tracking status.',
  },
  {
    question: 'How do I sell my gold through this platform?',
    answer:
      'To sell your gold:\n\n' +
      '1. Fill in the required details – Provide information like gold type, weight, purity, and estimated value.\n' +
      '2. Upload at least one clear image of the gold item you wish to sell.\n' +
      '3. Submit your request – Once submitted, our team will verify the details.\n' +
      '4. Confirmation – You will receive a confirmation call from our team to schedule pickup or further verification.\n\n' +
      'Note: Please ensure that the images are clear and show the item from multiple angles to avoid delays in processing.',
  },
  {
    question: 'How to contact support?',
    answer: 'Use the Contact Support option below.',
  },
  {
    question: 'How can I apply for a doorstep bank loan using this app?',
    answer:
      'To apply for a doorstep bank loan:\n\n' +
      '1. Fill out the complete loan application form with accurate personal, employment, and financial details.\n' +
      '2. Upload a minimum of 3 clear images of the required documents (e.g., Aadhar, PAN, bank statement, salary slip).\n' +
      '3. Submit the request – Our verification team will review the application.\n' +
      '4. Get a callback – You’ll receive a phone call from our team to proceed with the next steps and schedule a doorstep verification or document collection.\n\n' +
      'Note: Ensure all documents are clearly visible and not cropped or blurred for faster processing.',
  },
];

const FAQsScreen = () => {
  const navigation = useNavigation();
  const [expandedIndexes, setExpandedIndexes] = useState([]);
  const scrollViewRef = useRef(null);

  const toggleAnswer = (index) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);

    if (expandedIndexes.includes(index)) {
      setExpandedIndexes(expandedIndexes.filter((i) => i !== index));
    } else {
      setExpandedIndexes([...expandedIndexes, index]);

      // Scroll down automatically after expanding
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 200);
    }
  };

  return (
    <ScrollView
      ref={scrollViewRef}
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Feather name="arrow-left" size={24} color="#000" />
      </TouchableOpacity>

      {/* Icon */}
      <View style={styles.iconContainer}>
        <AntDesign name="questioncircle" size={60} color="#FDB813" />
      </View>

      {/* Title */}
      <Text style={styles.title}>Frequently Asked Questions</Text>

      {/* FAQ List */}
      {faqs.map((faq, index) => {
        const isExpanded = expandedIndexes.includes(index);
        return (
          <TouchableOpacity
            key={index}
            style={styles.card}
            onPress={() => toggleAnswer(index)}
            activeOpacity={0.8}
          >
            <View style={styles.questionRow}>
              <Text style={styles.question}>
                {index + 1}. {faq.question}
              </Text>
              <AntDesign
                name={isExpanded ? 'up' : 'down'}
                size={16}
                color="#333"
                style={styles.iconRight}
              />
            </View>
            {isExpanded && <Text style={styles.answer}>{faq.answer}</Text>}
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  backButton: {
    marginTop: 10,
    marginBottom: 5,
    alignSelf: 'flex-start',
    padding: 8,
    backgroundColor: '#f1f1f1',
    borderRadius: 8,
  },
  iconContainer: { alignItems: 'center', marginVertical: 10 },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#222',
  },
  card: {
    backgroundColor: '#F1F4F9',
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
  },
  questionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  question: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  iconRight: {
    marginLeft: 10,
  },
  answer: {
    fontSize: 14,
    color: '#555',
    marginTop: 8,
    lineHeight: 20,
  },
});

export default FAQsScreen;
