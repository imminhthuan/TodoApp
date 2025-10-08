import React from "react";
import { StyleSheet, Text, View } from "react-native";

const EmptyList: React.FC = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>✨ No tasks yet. Add one!</Text>
        </View>
    );
};

export default EmptyList;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 50,
    },
    text: {
        color: "#999",
        fontSize: 16,
    },
});
