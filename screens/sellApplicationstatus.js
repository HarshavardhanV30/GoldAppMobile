import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  TextInput,
  Alert,
} from "react-native";
import {
  Ionicons,
  MaterialIcons,
  FontAwesome5,
} from "@expo/vector-icons";

export default function ApplicationStatusScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [reason, setReason] = useState("");

  const handleCancel = () => {
    setModalVisible(true);
  };

  const submitCancellation = () => {
    if (!reason.trim()) {
      Alert.alert("Error", "Please enter cancellation reason");
      return;
    }

    Alert.alert(
      "Success",
      `Application Cancelled\n\nReason: ${reason}`
    );

    setReason("");
    setModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity>
            <Ionicons name="arrow-back" size={28} color="#000" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Application Status
          </Text>

          <View style={{ width: 28 }} />
        </View>

        {/* Application Card */}
        <View style={styles.card}>
          <View style={styles.topSection}>
            <View style={styles.iconCircle}>
              <MaterialIcons
                name="assignment"
                size={34}
                color="#1976D2"
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.label}>
                Application ID
              </Text>

              <Text style={styles.appId}>
                GBUYER-2024-00012345
              </Text>

              <Text style={styles.date}>
                Applied on 20 May 2024, 10:30 AM
              </Text>
            </View>

            <View style={styles.progressBadge}>
              <Text style={styles.progressText}>
                In Progress
              </Text>
            </View>
          </View>

          {/* Progress */}
          <View style={styles.timelineContainer}>
            <View style={styles.lineBackground} />
            <View style={styles.lineCompleted} />

            <View
              style={[
                styles.circle,
                styles.completedCircle,
              ]}
            >
              <Ionicons
                name="checkmark"
                size={18}
                color="#fff"
              />
            </View>

            <View
              style={[styles.circle, styles.activeCircle]}
            >
              <View style={styles.innerCircle} />
            </View>

            <View
              style={[
                styles.circle,
                styles.pendingCircle,
              ]}
            />
          </View>

          <View style={styles.labelsContainer}>
            <Text style={styles.completedLabel}>
              Submitted
            </Text>

            <Text style={styles.activeLabel}>
              Under Review
            </Text>

            <Text style={styles.pendingLabel}>
              Approval
            </Text>
          </View>

          <View style={styles.divider} />

          {/* Cancel Button */}
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={handleCancel}
          >
            <MaterialIcons
              name="delete-outline"
              size={24}
              color="#E53935"
            />

            <Text style={styles.cancelText}>
              Cancel Application
            </Text>
          </TouchableOpacity>
        </View>

        {/* Info Box */}
        <View style={styles.infoBox}>
          <Ionicons
            name="information-circle-outline"
            size={24}
            color="#4285F4"
          />

          <Text style={styles.infoText}>
            You can cancel your application anytime
            before final approval.
          </Text>
        </View>

        {/* Support */}
        <View style={styles.helpCard}>
          <Text style={styles.helpTitle}>
            Need Help?
          </Text>

          <Text style={styles.helpSubTitle}>
            Contact our support team for any queries.
          </Text>

          <View style={styles.supportRow}>
            <View style={styles.supportIcon}>
              <FontAwesome5
                name="headset"
                size={22}
                color="#000"
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.supportTitle}>
                Customer Support
              </Text>

              <Text style={styles.supportEmail}>
                support@gbuyer.com
              </Text>
            </View>

            <Text style={styles.supportNumber}>
              1800 123 4567
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Cancel Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              Cancel Application
            </Text>

            <Text style={styles.modalLabel}>
              Enter Reason
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Type cancellation reason..."
              multiline
              value={reason}
              onChangeText={setReason}
            />

            <TouchableOpacity
              style={styles.submitBtn}
              onPress={submitCancellation}
            >
              <Text style={styles.submitText}>
                Submit
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() =>
                setModalVisible(false)
              }
            >
              <Text style={styles.closeText}>
                Close
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F6FA",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
  },

  card: {
    backgroundColor: "#fff",
    margin: 16,
    borderRadius: 16,
    paddingVertical: 20,
    elevation: 3,
  },

  topSection: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
  },

  iconCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#EEF3FD",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  label: {
    color: "#666",
    fontSize: 15,
  },

  appId: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 5,
  },

  date: {
    color: "#888",
    marginTop: 5,
  },

  progressBadge: {
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },

  progressText: {
    color: "#2E7D32",
    fontWeight: "600",
  },

  timelineContainer: {
    marginTop: 35,
    marginHorizontal: 40,
    height: 40,
    justifyContent: "center",
  },

  lineBackground: {
    position: "absolute",
    width: "100%",
    height: 3,
    backgroundColor: "#D9D9D9",
  },

  lineCompleted: {
    position: "absolute",
    width: "50%",
    height: 3,
    backgroundColor: "#2EAD52",
  },

  circle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
  },

  completedCircle: {
    backgroundColor: "#2EAD52",
    left: 0,
  },

  activeCircle: {
    borderWidth: 3,
    borderColor: "#4285F4",
    backgroundColor: "#fff",
    left: "46%",
  },

  innerCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#4285F4",
  },

  pendingCircle: {
    borderWidth: 2,
    borderColor: "#CFCFCF",
    backgroundColor: "#fff",
    right: 0,
  },

  labelsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 25,
    marginTop: 10,
  },

  completedLabel: {
    fontWeight: "600",
  },

  activeLabel: {
    color: "#4285F4",
    fontWeight: "700",
  },

  pendingLabel: {
    color: "#999",
  },

  divider: {
    height: 1,
    backgroundColor: "#ECECEC",
    marginTop: 20,
  },

  cancelButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#E53935",
    marginHorizontal: 60,
    marginTop: 20,
    borderRadius: 10,
    paddingVertical: 12,
  },

  cancelText: {
    color: "#E53935",
    fontWeight: "600",
    fontSize: 17,
    marginLeft: 8,
  },

  infoBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEF4FF",
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 15,
  },

  infoText: {
    flex: 1,
    marginLeft: 10,
    color: "#555",
  },

  helpCard: {
    backgroundColor: "#fff",
    margin: 16,
    borderRadius: 16,
    padding: 20,
  },

  helpTitle: {
    fontSize: 24,
    fontWeight: "700",
  },

  helpSubTitle: {
    color: "#666",
    marginVertical: 10,
  },

  supportRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  supportIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#F3F5FA",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  supportTitle: {
    fontWeight: "600",
    fontSize: 16,
  },

  supportEmail: {
    color: "#666",
  },

  supportNumber: {
    color: "#1976D2",
    fontWeight: "600",
  },

  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalContent: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
  },

  modalTitle: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 15,
  },

  modalLabel: {
    fontSize: 16,
    marginBottom: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    minHeight: 100,
    padding: 12,
    textAlignVertical: "top",
  },

  submitBtn: {
    backgroundColor: "#E53935",
    padding: 14,
    borderRadius: 10,
    marginTop: 20,
  },

  submitText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
    fontSize: 16,
  },

  closeBtn: {
    marginTop: 12,
  },

  closeText: {
    textAlign: "center",
    color: "#666",
    fontSize: 16,
  },
});