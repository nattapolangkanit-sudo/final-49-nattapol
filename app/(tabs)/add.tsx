import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function CrabHome() {
  const [crabName, setCrabName] = useState("");
  const [crabPrice, setCrabPrice] = useState("");
  const [crabDetail, setCrabDetail] = useState("");
  const [crabs, setCrabs] = useState<any[]>([]);

  useEffect(() => {
    loadCrabs();
  }, [crabs]);

  async function loadCrabs() {
    const data = await AsyncStorage.getItem("crabs");
    if (data) {
      setCrabs(JSON.parse(data));
    }
  }

  async function saveCrabs(list: any[]) {
    await AsyncStorage.setItem("crabs", JSON.stringify(list));
    setCrabs(list);
  }

  async function addCrab() {
    if (!crabName || !crabPrice) {
      Alert.alert("แจ้งเตือน", "กรุณากรอกชื่อสายพันธุ์ปูและราคา");
      return;
    }

    const newCrab = {
      id: Date.now().toString(),
      name: crabName,
      price: crabPrice,
      detail: crabDetail,
    };

    const newList = [...crabs, newCrab];
    await saveCrabs(newList);

    setCrabName("");
    setCrabPrice("");
    setCrabDetail("");
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>🦀 เพิ่มสายพันธุ์ปูใหม่</Text>

      <View style={styles.cardForm}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>ชื่อสายพันธุ์ปู</Text>
          <TextInput
            style={styles.input}
            value={crabName}
            onChangeText={setCrabName}
            placeholder="เช่น ปูม้า / ปูทะเล"
            placeholderTextColor="#94A3B8"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>ราคา (บาท/กก.)</Text>
          <TextInput
            style={styles.input}
            value={crabPrice}
            onChangeText={setCrabPrice}
            placeholder="เช่น 450"
            keyboardType="numeric"
            placeholderTextColor="#94A3B8"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>รายละเอียดสายพันธุ์</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={crabDetail}
            onChangeText={setCrabDetail}
            placeholder="แหล่งที่พบ / ขนาด / ลักษณะเด่น"
            multiline
            placeholderTextColor="#94A3B8"
          />
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={addCrab}>
          <Text style={styles.saveButtonText}>บันทึกข้อมูลปู</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E6F4F1", // soft sea background
    padding: 20,
  },

  header: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0F766E", // deep teal
    marginBottom: 20,
    letterSpacing: 0.5,
  },

  cardForm: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 22,
    shadowColor: "#0F766E",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 14,
    elevation: 6,
    borderWidth: 1,
    borderColor: "#CFFAFE",
  },

  inputGroup: {
    marginBottom: 18,
  },

  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#134E4A",
    marginBottom: 6,
  },

  input: {
    backgroundColor: "#F0FDFA",
    borderWidth: 1,
    borderColor: "#99F6E4",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#134E4A",
  },

  textArea: {
    height: 100,
    textAlignVertical: "top",
  },

  saveButton: {
    marginTop: 20,
    backgroundColor: "#14B8A6", // ocean teal
    paddingVertical: 16,
    borderRadius: 999,
    alignItems: "center",
    shadowColor: "#14B8A6",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 5,
  },

  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
});
