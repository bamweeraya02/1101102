// ProductCard.js
import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function ProductCard({ item }) {
  return (
    <View style={s.card}>
      <Image source={{ uri: item.image }} style={s.thumb} />

      <View style={s.info}>
        <Text numberOfLines={1} style={s.title}>{item.title}</Text>
        <Text numberOfLines={2} style={s.desc}>{item.description}</Text>

        {/* บรรทัดราคา + สต็อก อยู่ชัดๆ ใต้รายละเอียด */}
        <View style={s.priceRow}>
          <Text style={s.price}>฿{item.price}</Text>

          <View style={[s.stockPill, item.stock > 0 ? s.in : s.out]}>
            <Text style={s.stockText}>
              {item.stock > 0 ? `Stock: ${item.stock}` : "Out of stock"}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  card: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  thumb: { width: 72, height: 72, borderRadius: 10 },
  info: { flex: 1, justifyContent: "center" },

  title: { fontWeight: "700" },
  desc: { color: "#777", marginTop: 2, fontSize: 12 },

  priceRow: {
    marginTop: 6,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  price: { color: "#e53935", fontWeight: "800" },

  stockPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  in: { backgroundColor: "#2e7d32" },   // เขียว
  out: { backgroundColor: "#9e9e9e" },  // เทา
  stockText: { color: "#fff", fontWeight: "700", fontSize: 12 },
});
