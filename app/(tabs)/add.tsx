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

export default function Home() {
  const [coffeeName, setCoffeeName] = useState("");
  const [coffeePrice, setCoffeePrice] = useState("");
  const [coffeeDetail, setCoffeeDetail] = useState("");
  const [coffees, setCoffees] = useState<any[]>([]);

  useEffect(() => {
    loadCoffees();
  }, [coffees]);

  async function loadCoffees() {
    const data = await AsyncStorage.getItem("coffees");
    if (data) {
      setCoffees(JSON.parse(data));
    }
  }

  async function saveCoffees(list: any[]) {
    await AsyncStorage.setItem("coffees", JSON.stringify(list));
    setCoffees(list);
  }

  async function addCoffee() {
    if (!coffeeName || !coffeePrice) {
      Alert.alert("แจ้งเตือน", "กรุณากรอกชื่อกาแฟและราคา");
      return;
    }

    const newCoffee = {
      id: Date.now().toString(),
      name: coffeeName,
      price: coffeePrice,
      detail: coffeeDetail,
    };

    const newList = [...coffees, newCoffee];
    await saveCoffees(newList);

    setCoffeeName("");
    setCoffeePrice("");
    setCoffeeDetail("");
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>☕ Add New Coffee</Text>

      <View style={styles.cardForm}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>ชื่อกาแฟ</Text>
          <TextInput
            style={styles.input}
            value={coffeeName}
            onChangeText={setCoffeeName}
            placeholder="เช่น Americano"
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>ราคา (บาท)</Text>
          <TextInput
            style={styles.input}
            value={coffeePrice}
            onChangeText={setCoffeePrice}
            placeholder="เช่น 60"
            keyboardType="numeric"
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>รายละเอียดกาแฟ</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={coffeeDetail}
            onChangeText={setCoffeeDetail}
            placeholder="รสชาติ / ขนาดแก้ว / หมายเหตุ"
            multiline
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={addCoffee}>
          <Text style={styles.saveButtonText}>บันทึกกาแฟ</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF7F2", // cream background
    padding: 20,
  },

  header: {
    fontSize: 28,
    fontWeight: "800",
    color: "#6F4E37", // coffee brown
    marginBottom: 20,
    letterSpacing: 0.5,
  },

  cardForm: {
    backgroundColor: "#FFFDF9",
    borderRadius: 22,
    padding: 22,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },

  inputGroup: {
    marginBottom: 16,
  },

  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#8B6B4F",
    marginBottom: 6,
  },

  input: {
    backgroundColor: "#FAF7F2",
    borderWidth: 1,
    borderColor: "#E6DED6",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#3F2E23",
  },

  textArea: {
    height: 90,
    textAlignVertical: "top",
  },

  saveButton: {
    marginTop: 18,
    backgroundColor: "#C89B6D", // caramel
    paddingVertical: 16,
    borderRadius: 999,
    alignItems: "center",
    shadowColor: "#C89B6D",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },

  saveButtonText: {
    color: "#FFFDF9",
    fontSize: 17,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
});
