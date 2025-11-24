import { View, TextInput, Button, StyleSheet } from 'react-native'
import React from 'react'

type AddTaskProps = {
    newTask: string;
    setNewTask: (text: string) => void;
    addTask: () => void;
}

const AddTask: React.FC<AddTaskProps> = ({ newTask, setNewTask, addTask }) => (
    <View style={styles.inputRow}>
        <TextInput
            placeholder="Enter task"
            value={newTask}
            onChangeText={setNewTask}
            style={styles.input}
            onSubmitEditing={addTask}
        />
        <Button title="Save" onPress={addTask} />
    </View>
);

export default AddTask;


const styles = StyleSheet.create({
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    input: {
        width: '50%',
        borderWidth: 1,
        borderColor: '#333',
        marginRight: 50
    }
});