import { FlatList, Text, StyleSheet } from 'react-native';
import React from 'react';
import { Task } from '../App';

type TasksProps = {
    tasks: Task[];
    toggleTask: (id: number) => void;
};

const Tasks: React.FC<TasksProps> = ({ tasks, toggleTask }) => (
    <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
        <Text
            style={[styles.taskText, item.done && styles.taskDone]}
            onPress={() => {
            toggleTask(item.id);
        }}
    >
            {item.text}
        </Text>
        )}
    />
);

export default Tasks;

const styles = StyleSheet.create({
    taskText: {
        fontSize: 20,
        margin: 5
    },
    taskDone: {
        textDecorationLine: 'line-through',
    },
});