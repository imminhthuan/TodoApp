import EmptyList from "@/src/component/EmptyList";
import TodoInput from "@/src/component/TodoInput";
import { TodoItem } from "@/src/component/TodoItem";
import { useAppDispatch, useAppSelector } from "@/src/hooks/useAppDispatch";
import { addTodo, deleteTodo, updateTodo } from "@/src/redux/slices/todoSlice";
import { Todo } from "@/src/redux/types/todoTypes";
import { useState } from "react";
import { FlatList, LayoutAnimation, Platform, StyleSheet, Text, TouchableOpacity, UIManager, View, } from "react-native";

if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function HomeScreen() {
    const dispatch = useAppDispatch();
    const todos = useAppSelector((state) => state.todo.todos);
    const sortedTodos = [...todos].sort((a, b) => b.priority - a.priority);
    const [isAdding, setIsAdding] = useState(false);
    const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
    const [value, setValue] = useState("");

    const resetForm = () => {
        setValue("");
        setEditingTodo(null);
        setIsAdding(false);
    };

    const handleAdd = (deadline: string) => {
        if (!value.trim()) return;
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        dispatch(
            addTodo({
                id: Date.now().toString(),
                text: value.trim(),
                priority: 3,
                deadline: deadline,
            })
        );
        resetForm();
    };

    const handleUpdate = (deadline: string) => {
        if (!editingTodo || !value.trim()) return;
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        dispatch(
            updateTodo({
                id: editingTodo.id,
                text: value.trim(),
                priority: 3,
                deadline: deadline,
            })
        );
        resetForm();
    };

    const handleDelete = (id: string) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        dispatch(deleteTodo(id));
        resetForm();
    };

    const startEdit = (todo: Todo) => {
        setEditingTodo(todo);
        setValue(todo.text);
        setIsAdding(true);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>To-do list</Text>

            {(isAdding || editingTodo) && (
                <TodoInput
                    value={value}
                    onChangeText={setValue}
                    onAdd={editingTodo ? handleUpdate : handleAdd}
                    onCancel={resetForm}
                    editingTodo={editingTodo}
                    onDelete={editingTodo ? () => handleDelete(editingTodo.id) : undefined}
                />
            )}

            <FlatList
                data={sortedTodos}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <TodoItem item={item} onEdit={startEdit} />}
                ListEmptyComponent={<EmptyList />}
                contentContainerStyle={{ paddingBottom: 100 }}
            />

            {!isAdding && !editingTodo && (
                <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => {
                        setIsAdding(true);
                        setEditingTodo(null);
                        setValue("");
                    }}
                >
                    <Text style={styles.addButtonText}>Tạo task mới ＋</Text>
                </TouchableOpacity>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFD740",
        paddingHorizontal: 18,
        paddingTop: 56,
    },
    header: {
        textAlign: "center",
        fontSize: 22,
        fontWeight: "700",
        color: "#fff",
        marginBottom: 16,
    },
    addButton: {
        position: "absolute",
        bottom: 100,
        left: 18,
        right: 18,
        backgroundColor: "#FF5B77",
        borderRadius: 28,
        paddingVertical: 14,
        alignItems: "center",
        elevation: 5,
    },
    addButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "700",
    },
});