import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

function calculateTotal(price: number, quantity: number): number {
  return price * quantity;
}

export default function Calc() {
  const [priceText, setPriceText] = useState("");
  const [quantityText, setQuantityText] = useState("");

  const price = Number(priceText);
  const quantity = Number(quantityText);

  const isValid =
    priceText.trim() !== "" &&
    quantityText.trim() !== "" &&
    !Number.isNaN(price) &&
    !Number.isNaN(quantity);

  const total = isValid ? calculateTotal(price, quantity) : 0;
  const totalWithVat = total * 1.07;

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="ราคาสินค้า"
        keyboardType="numeric"
        value={priceText}
        onChangeText={setPriceText}
      />

      <TextInput
        style={styles.input}
        placeholder="จำนวน"
        keyboardType="numeric"
        value={quantityText}
        onChangeText={setQuantityText}
      />

      {isValid ? (
        <>
          <Text style={styles.text}>ราคารวม: {total}</Text>
          <Text style={styles.text}>ราคารวม VAT 7%: {totalWithVat.toFixed(2)}</Text>
        </>
      ) : (
        <Text style={styles.text}>กรุณากรอกราคาและจำนวน</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 16 },
  input: { borderWidth: 1, borderColor: "#cbd5e1", borderRadius: 10, padding: 12, fontSize: 18 },
  text: { fontSize: 22 },
});