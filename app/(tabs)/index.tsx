import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Game = {
  title: string;
  price: string;
  detail: string;
};

export default function GameListScreen() {
  const [games, setGames] = useState<Game[]>([]);

  useEffect(() => {
    loadGames();
  }, [games]);

  async function loadGames() {
    const data = await AsyncStorage.getItem("games");
    if (data) {
      setGames(JSON.parse(data));
    }
  }

  async function removeGame(index: number) {
    const newList = games.filter((_, i) => i !== index);
    setGames(newList);
    await AsyncStorage.setItem("games", JSON.stringify(newList));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>🎮 รายชื่อเกมทั้งหมด</Text>

      <FlatList
        data={games}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.card}>
            <View style={styles.cardTop}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.price}>{item.price} บาท</Text>
            </View>

            {item.detail ? <Text style={styles.detail}>{item.detail}</Text> : null}

            <TouchableOpacity onPress={() => removeGame(index)}>
              <Text style={styles.deleteText}>ลบเกม</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>ยังไม่มีเกมที่บันทึกไว้ 🎮</Text>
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
    backgroundColor: "#0F172A", // dark theme
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: "900",
    color: "#FACC15", // neon yellow
    marginBottom: 18,
  },

  card: {
    backgroundColor: "#020617",
    padding: 20,
    borderRadius: 22,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 6,
  },

  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 18,
    fontWeight: "900",
    color: "#38BDF8", // neon blue
  },

  price: {
    fontSize: 16,
    fontWeight: "700",
    color: "#22C55E", // neon green
  },

  detail: {
    color: "#E5E7EB",
    marginTop: 8,
    lineHeight: 20,
  },

  deleteText: {
    color: "#EF4444",
    marginTop: 14,
    fontWeight: "800",
    textAlign: "right",
  },

  empty: {
    textAlign: "center",
    color: "#94A3B8",
    marginTop: 60,
    fontSize: 16,
  },
});