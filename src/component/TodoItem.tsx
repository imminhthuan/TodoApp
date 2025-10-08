import { PriorityTag } from '@/src/component/PriorityTag';
import { Todo } from '@/src/redux/types/todoTypes';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export const TodoItem = ({ item, onEdit }: { item: Todo; onEdit: (todo: Todo) => void }) => {
    return (
        <View style={styles.container}>
            <View style={styles.left}>
                <View style={styles.checkbox} />
                <View>
                    <Text style={styles.text}>{item.text}</Text>
                    <PriorityTag priority={item.priority} />
                    <Text style={styles.deadline}>Còn {calculateDaysLeft(item.deadline)} ngày</Text>
                </View>
            </View>
            <TouchableOpacity onPress={() => onEdit(item)}>
                <Text style={styles.edit}>✏️</Text>
            </TouchableOpacity>
        </View>
    );
};

const calculateDaysLeft = (deadline: string): number => {
    const [day, month, year] = deadline.split('/').map(Number);
    const deadlineDate = new Date(year, month - 1, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diff = Math.ceil((deadlineDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        marginVertical: 8,
        padding: 14,
        borderRadius: 10,
        elevation: 3,
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    left: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1
    },
    checkbox: {
        width: 22,
        height: 22,
        borderWidth: 2,
        borderColor: '#ccc',
        marginRight: 12,
        borderRadius: 5,
        backgroundColor: '#f5f5f5',
    },
    text: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4
    },
    deadline: {
        fontSize: 12,
        color: '#888',
        marginTop: 4,
    },
    edit: {
        fontSize: 20,
        marginLeft: 10
    },
});