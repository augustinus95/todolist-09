import { Task, TasksState } from '../app/App'
import { createAction, createReducer, nanoid } from '@reduxjs/toolkit'
import { createTodolistAC, deleteTodolistAC } from './todolists-reducer'

const initialState: TasksState = {}

export const deleteTaskAC = createAction<{ todolistId: string, taskId: string }> ('tasks/deleteTask')

export const createTaskAC = createAction<{ todolistId: string, title: string }>('tasks/createTask')

export const changeTaskStatusAC = createAction<{ todolistId: string, taskId: string, isDone: boolean }>('changeTaskStatus')

export const changeTaskTitleAC = createAction<{ todolistId: string, taskId: string, title: string }> ('tasks/changeTaskTitle')


export const tasksReducer = createReducer(initialState, builder => {
  builder
      .addCase(createTodolistAC, (state, action) => {
        state[action.payload.id] = []
      })
      .addCase(deleteTodolistAC, (state, action) => {
        delete state[action.payload.id]
      })
      .addCase(deleteTaskAC, (state, action) => {
       const todolist = state[action.payload.todolistId];
       const taskIndex = todolist.findIndex(task => task.id === action.payload.taskId);
         if (taskIndex !== -1) {
           todolist.splice(taskIndex, 1);
           }
      })
      .addCase(createTaskAC, (state, action) => {
       const newTask: Task = {title: action.payload.title, isDone: false, id: nanoid()}
       state[action.payload.todolistId].unshift(newTask)
      })
      .addCase(changeTaskStatusAC, (state, action) => {
       const task = state[action.payload.todolistId].find(task => task.id === action.payload.taskId);
        if (task) {
          task.isDone = action.payload.isDone;
            }
      })
      .addCase(changeTaskTitleAC, (state, action) => {
       const task = state[action.payload.todolistId].find(task => task.id === action.payload.taskId);
        if (task) {
          task.title = action.payload.title;
            }
      })
})

