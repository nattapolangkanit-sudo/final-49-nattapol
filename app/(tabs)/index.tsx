import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Coffee = {
  name: string;
  price: string;
  detail: string;
};

export default function CoffeeListScreen() {
  const [coffees, setCoffees] = useState<Coffee[]>([]);

  useEffect(() => {
    loadCoffees();
  }, [coffees]);

  async function loadCoffees() {
    const data = await AsyncStorage.getItem("coffees");
    if (data) {
      setCoffees(JSON.parse(data));
    }
  }

  async function removeCoffee(index: number) {
    const newList = coffees.filter((_, i) => i !== index);
    setCoffees(newList);
    await AsyncStorage.setItem("coffees", JSON.stringify(newList));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>☕ รายการกาแฟ</Text>

      <FlatList
        data={coffees}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.card}>
            <View style={styles.cardTop}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>{item.price} บาท</Text>
            </View>

            {item.detail ? (
              <Text style={styles.detail}>{item.detail}</Text>
            ) : null}

            <TouchableOpacity onPress={() => removeCoffee(index)}>
              <Text style={styles.deleteText}>ลบรายการ</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>ยังไม่มีกาแฟที่บันทึกไว้ ☕</Text>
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
    backgroundColor: "#FAF7F2", // cream
  },

  headerTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#6F4E37", // coffee brown
    marginBottom: 18,
  },

  card: {
    backgroundColor: "#FFFDF9",
    padding: 20,
    borderRadius: 22,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },

  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  name: {
    fontSize: 18,
    fontWeight: "800",
    color: "#3F2E23",
  },

  price: {
    fontSize: 16,
    fontWeight: "700",
    color: "#C89B6D", // caramel
  },

  detail: {
    color: "#6B5E55",
    marginTop: 8,
    lineHeight: 20,
  },

  deleteText: {
    color: "#B45309",
    marginTop: 14,
    fontWeight: "700",
    textAlign: "right",
  },

  empty: {
    textAlign: "center",
    color: "#9A8C82",
    marginTop: 60,
    fontSize: 16,
  },
});
