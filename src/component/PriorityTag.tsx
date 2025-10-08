import { StyleSheet, Text, View } from "react-native";

export const PriorityTag = ({ priority }: { priority: 1 | 2 | 3 }) => {
    const color = priority === 3 ? "#e74c3c" : priority === 2 ? "#f39c12" : "#2ecc71";
    const label = priority === 3 ? "Cao" : priority === 2 ? "Trung bình" : "Thấp";

    return (
        <View style={[styles.tag, { backgroundColor: color }]}>
            <Text style={styles.text}>{label}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    tag: {
        borderRadius: 6,
        paddingHorizontal: 8,
        paddingVertical: 2,
        alignSelf: "flex-start",
        marginTop: 4,
    },
    text: {
        color: "#fff",
        fontSize: 12,
        fontWeight: "600",
    },
});
