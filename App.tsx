import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import * as SQLite from 'expo-sqlite'
import { useState, useEffect } from 'react';
import AddTask from './components/AddTask';
import Tasks from './components/Tasks';

export type Task = {
  id: number,
  text: string,
  done: boolean
}

export default function App() {
  const [db, setDb] = useState<SQLite.SQLiteDatabase | null>(null)
  const [newTask, setNewTask] = useState<string>("")
  const [tasks, setTasks] = useState<Task[]>([])

  useEffect(() => {
    const initDb = async () => {
      const database = await SQLite.openDatabaseAsync('todos.db')
      setDb(database)
      await database.execAsync(`
        CREATE TABLE IF NOT EXISTS todos (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          text TEXT NOT NULL
        )
      `)
      loadTodos(database)
    }
    initDb()
  }, [])

  const loadTodos = async (database: SQLite.SQLiteDatabase) => {
    const result = await database.getAllAsync<Task>('SELECT * FROM todos ORDER BY id DESC')
    setTasks(result.map(r => ({ ...r, done: r.done ?? false })));  
  }

  const addTask = async () => {
    if (!newTask.trim() || !db) return
    await db.runAsync('INSERT INTO todos (text) values (?)', newTask)
    setNewTask("")
    loadTodos(db)
  }

  const toggleTask = (id: number) => {
    const newTasks = tasks.map(t => (t.id === id ? { ...t, done: !t.done } : t));
    setTasks(newTasks);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Todo list</Text>
      <AddTask newTask={newTask} setNewTask={setNewTask} addTask={addTask} />
      <Tasks tasks={tasks} toggleTask={toggleTask} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop: 32,
    padding: 8
  },
  text: {
    padding: 20,
    fontSize: 30,
    textAlign: 'center'
  }
});
