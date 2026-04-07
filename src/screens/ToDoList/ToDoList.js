import React, {useState, useEffect} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function ToDoList({navigation}){

    const [todos, setTodos] = useState([
        { id: '123', text: 'Buy milk', isCompleted: false },
        { id: '456', text: 'Call mom', isCompleted: true },
    ]);

    const [text, setText] = useState('');
    const addTask= ()=>{
        const newTask={id:Date.now, text, isCompleted: false};
        setTodos([...todos, newTask]);
        setText('');

    }
    const deleteTask = (id)=>{
        setTodos(todos.filter((todo)=>todo.id!==id));

    }
    const markComplete=(id)=>{
        setTodos(todos.map((todo)=>{ return todo.id===id? {...todos, isCompleted:true}: todo}));
    }

    return(
        <SafeAreaView>
            <View>



            </View>


        </SafeAreaView>
        
    )


}