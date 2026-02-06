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
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [detail, setDetail] = useState("");
  const [games, setGames] = useState<any[]>([]);

  useEffect(() => {
    loadGames();
  }, [games]);

  async function loadGames() {
    const data = await AsyncStorage.getItem("games");
    if (data) {
      setGames(JSON.parse(data));
    }
  }

  async function saveGames(list: any[]) {
    await AsyncStorage.setItem("games", JSON.stringify(list));
    setGames(list);
  }

  async function addGame() {
    if (!title || !price) {
      Alert.alert("แจ้งเตือน", "กรุณากรอกชื่อเกมและราคา");
      return;
    }

    const newGame = {
      id: Date.now().toString(),
      title,
      price,
      detail,
    };

    const newList = [...games, newGame];
    await saveGames(newList);

    setTitle("");
    setPrice("");
    setDetail("");
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>🎮 Add New Game</Text>

      <View style={styles.cardForm}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>ชื่อเกม</Text>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder="เช่น Cyberpunk 2077"
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>ราคา</Text>
          <TextInput
            style={styles.input}
            value={price}
            onChangeText={setPrice}
            placeholder="เช่น 1290"
            keyboardType="numeric"
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>รายละเอียดเกม</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={detail}
            onChangeText={setDetail}
            placeholder="แนวเกม / แพลตฟอร์ม / หมายเหตุ"
            multiline
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={addGame}>
          <Text style={styles.saveButtonText}>บันทึกเกม</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A", // dark navy
    padding: 20,
  },

  header: {
    fontSize: 30,
    fontWeight: "900",
    color: "#FACC15", // yellow
    marginBottom: 20,
    letterSpacing: 1,
  },

  cardForm: {
    backgroundColor: "#020617", // darker card
    borderRadius: 24,
    padding: 22,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 10,
  },

  inputGroup: {
    marginBottom: 18,
  },

  label: {
    fontSize: 13,
    fontWeight: "800",
    color: "#38BDF8", // sky blue
    marginBottom: 6,
    letterSpacing: 0.5,
  },

  input: {
    backgroundColor: "#020617",
    borderWidth: 1.2,
    borderColor: "#334155",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#E5E7EB",
  },

  textArea: {
    height: 90,
    textAlignVertical: "top",
  },

  saveButton: {
    marginTop: 16,
    backgroundColor: "#22C55E", // green
    paddingVertical: 18,
    borderRadius: 999,
    alignItems: "center",
    shadowColor: "#22C55E",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 6,
  },

  saveButtonText: {
    color: "#022C22",
    fontSize: 18,
    fontWeight: "900",
    letterSpacing: 1,
  },
});