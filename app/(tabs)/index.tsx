import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Crab = {
  name: string;
  price: string;
  detail: string;
};

export default function CrabListScreen() {
  const [crabs, setCrabs] = useState<Crab[]>([]);

  useEffect(() => {
    loadCrabs();
  }, [crabs]);

  async function loadCrabs() {
    const data = await AsyncStorage.getItem("crabs");
    if (data) {
      setCrabs(JSON.parse(data));
    }
  }

  async function removeCrab(index: number) {
    const newList = crabs.filter((_, i) => i !== index);
    setCrabs(newList);
    await AsyncStorage.setItem("crabs", JSON.stringify(newList));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>🦀 รายการสายพันธุ์ปู</Text>

      <FlatList
        data={crabs}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.card}>
            <View style={styles.cardTop}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>{item.price} บาท/กก.</Text>
            </View>

            {item.detail ? (
              <Text style={styles.detail}>{item.detail}</Text>
            ) : null}

            <TouchableOpacity onPress={() => removeCrab(index)}>
              <Text style={styles.deleteText}>ลบข้อมูล</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            ยังไม่มีข้อมูลสายพันธุ์ปูที่บันทึกไว้ 🦀
          </Text>
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#E6F4F1", // sea background
  },

  headerTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#0F766E", // deep ocean teal
    marginBottom: 20,
    letterSpacing: 0.5,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 22,
    borderRadius: 24,
    marginBottom: 18,
    shadowColor: "#0F766E",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 14,
    elevation: 6,
    borderWidth: 1,
    borderColor: "#CFFAFE",
  },

  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  name: {
    fontSize: 18,
    fontWeight: "800",
    color: "#134E4A",
  },

  price: {
    fontSize: 16,
    fontWeight: "700",
    color: "#14B8A6", // ocean teal
  },

  detail: {
    color: "#475569",
    marginTop: 10,
    lineHeight: 22,
  },

  deleteText: {
    color: "#DC2626",
    marginTop: 16,
    fontWeight: "700",
    textAlign: "right",
  },

  empty: {
    textAlign: "center",
    color: "#64748B",
    marginTop: 80,
    fontSize: 16,
  },
});
