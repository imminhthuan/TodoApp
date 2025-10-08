import { Todo } from "@/src/redux/types/todoTypes";
import DateTimePicker from "@react-native-community/datetimepicker";
import React, { useEffect, useState } from "react";
import { Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

interface Props {
    value: string;
    onChangeText: (text: string) => void;
    onAdd: (deadline: string) => void;
    onCancel: () => void;
    onDelete?: () => void;
    editingTodo?: Todo | null;
}

const TodoInput: React.FC<Props> = ({
    value,
    onChangeText,
    onAdd,
    onCancel,
    onDelete,
    editingTodo,
}) => {
    const [deadline, setDeadline] = useState("");
    const [date, setDate] = useState(new Date());
    const [showPicker, setShowPicker] = useState(false);

    const showDatePicker = () => setShowPicker(true);

    const onChange = (event: any, selectedDate?: Date) => {
        if (Platform.OS === "android") setShowPicker(false);

        if (selectedDate) {
            console.log("📅 Selected:", selectedDate);

            const formattedDate = selectedDate.toLocaleDateString("vi-VN");
            setDate(selectedDate);
            setDeadline(formattedDate);
        }
    };
    useEffect(() => {
        if (editingTodo) {
            console.log("Gán deadline từ editingTodo:", editingTodo.deadline);
            setDeadline(editingTodo.deadline);
        } else {
            const today = new Date();
            today.setDate(today.getDate() + 2);
            const dd = String(today.getDate()).padStart(2, "0");
            const mm = String(today.getMonth() + 1).padStart(2, "0");
            const yyyy = today.getFullYear();
            const defaultDeadline = `${dd}/${mm}/${yyyy}`;
            console.log("Gán deadline mặc định:", defaultDeadline);
            setDeadline(defaultDeadline);
        }
    }, [editingTodo]); 

    useEffect(() => {
        console.log("✅ deadline thay đổi:", deadline);
    }, [deadline]);



    return (
        <View style={styles.container}>
            {editingTodo && onDelete && (
                <TouchableOpacity style={styles.deleteIcon} onPress={onDelete}>
                    <Text style={styles.deleteText}>🗑️ Xóa</Text>
                </TouchableOpacity>
            )}

            <TextInput
                placeholder="Nhập công việc..."
                style={styles.input}
                value={value}
                onChangeText={onChangeText}
            />

            <View style={styles.row}>
                <Text style={styles.labels}>Thời hạn</Text>
                <TouchableOpacity onPress={showDatePicker} style={styles.dateInputs}>
                    <Text style={{ color: deadline ? "#000" : "#999" }}>
                        {deadline || "Chọn ngày"}
                    </Text>
                </TouchableOpacity>
            </View>

            {showPicker && (
                <DateTimePicker
                    value={date}
                    mode="date"
                    display={Platform.OS === "ios" ? "spinner" : "calendar"}
                    onChange={onChange}

                />
            )}

            <View style={styles.row}>
                <Text style={styles.label}>Mức độ ưu tiên</Text>
                <View style={styles.priorityDisplay}>
                    <Text style={styles.priorityText}>Cao</Text>
                </View>
            </View>

            <TouchableOpacity
                style={styles.addBtn}
                onPress={() => onAdd(deadline)}
            >
                <Text style={styles.btnText}>Xong</Text>
            </TouchableOpacity>
        </View>
    );
};

export default TodoInput;

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 16,
        marginBottom: 14,
        elevation: 4,
        position: "relative",
    },
    deleteIcon: {
        position: "absolute",
        top: 12,
        right: 12,
        zIndex: 10,
    },
    deleteText: {
        fontSize: 14,
        color: "#e74c3c",
    },
    input: {
        borderBottomWidth: 1,
        borderColor: "#333",
        fontSize: 18,
        fontWeight: "600",
        marginBottom: 16,
        paddingVertical: 8,
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 16,
    },
    label: {
        fontSize: 14,
        color: "#666",
        marginBottom: 8,
    },
    dateInput: {
        fontSize: 16,
        color: "#333",
    },
    priorityDisplay: {
        backgroundColor: "#e74c3c",
        borderRadius: 9,
        paddingVertical: 5,
        paddingHorizontal: 12,
        alignItems: "center",
    },
    priorityText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#fff",
    },
    addBtn: {
        backgroundColor: "#2ecc71",
        borderRadius: 20,
        paddingVertical: 12,
        alignItems: "center",
        marginTop: 8,
    },
    btnText: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 16,
    },
    labels: {
        width: 80,
        fontWeight: "bold",
    },
    dateInputs: {
        flex: 1,
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 10,
        borderRadius: 8,
    },
});