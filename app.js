import { useState } from "react";
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function App() {
  const [selected, setSelected] = useState([43, 32, 33, 34, 42, 44, 52, 53, 54]);
  const [size, setSize] = useState("10");

  const gridSize = parseInt(size) || 10;

  const toggleNumber = (num) => {
    if (selected.includes(num)) {
      setSelected(selected.filter((n) => n !== num));
    } else {
      setSelected([...selected, num]);
    }
  };

  const generateGrid = () => {
    return Array.from({ length: gridSize * gridSize }, (_, i) => i);
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>App</Text>

        {/* Grid */}
        <View style={styles.grid}>
          {generateGrid().map((num) => (
            <TouchableOpacity
              key={num}
              style={[
                styles.cell,
                selected.includes(num) && styles.selectedCell,
              ]}
              onPress={() => toggleNumber(num)}
            >
              <Text style={styles.cellText}>
                {num.toString().padStart(2, "0")}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Selected */}
        <Text style={styles.selectedText}>
          selected = {selected.length > 0 ? selected[0] : ""}
        </Text>

        <Text style={styles.listText}>{selected.join(", ")}</Text>

        {/* Input */}
        <Text style={styles.label}>
          Enter the number of Rows and Columns:
        </Text>

        <TextInput
          style={styles.input}
          value={size}
          onChangeText={setSize}
          keyboardType="numeric"
        />

        {/* Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => setSelected([])}
        >
          <Text style={styles.buttonText}>REGENERATE</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 20,
    alignSelf: "flex-start",
    marginBottom: 10,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    width: 320,
    justifyContent: "center",
  },
  cell: {
    width: 30,
    height: 30,
    borderWidth: 1,
    borderColor: "#ccc",
    justifyContent: "center",
    alignItems: "center",
    margin: 1,
    backgroundColor: "#f2f2f2",
  },
  selectedCell: {
    backgroundColor: "#90caf9",
  },
  cellText: {
    fontSize: 12,
  },
  selectedText: {
    marginTop: 15,
    fontSize: 14,
  },
  listText: {
    marginBottom: 15,
    fontSize: 14,
  },
  label: {
    alignSelf: "flex-start",
    marginBottom: 5,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 5,
    marginBottom: 15,
  },
  button: {
    width: "100%",
    backgroundColor: "#4a90e2",
    padding: 12,
    borderRadius: 5,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});