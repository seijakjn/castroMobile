import React, { useState } from 'react';
import {
View,
Text,
TextInput,
TouchableOpacity,
StyleSheet,
ScrollView,
Modal
} from 'react-native';

/* TYPES */

interface Filter {
id: string;
name: string;
}

interface Task {
id: string;
title: string;
description: string;
todoBy: string;
deadline: string;
pinned: boolean;
completed: boolean;
lastEdited: string;
filterId?: string;
}

export default function App() {

const [tasks, setTasks] = useState<Task[]>([]);
const [selectedTask, setSelectedTask] = useState<Task | null>(null);

const [modalVisible, setModalVisible] = useState(false);
const [sidebarOpen, setSidebarOpen] = useState(false);

const [search, setSearch] = useState('');

const [filters, setFilters] = useState<Filter[]>([]);
const [activeFilter, setActiveFilter] = useState<string | null>(null);
const [selectedFilter, setSelectedFilter] = useState<string | null>(null);
const [newFilterName, setNewFilterName] = useState('');

const [title, setTitle] = useState('');
const [description, setDescription] = useState('');
const [todoBy, setTodoBy] = useState('');
const [deadline, setDeadline] = useState('');

const addFilter = () => {

if (!newFilterName.trim()) return;

const newFilter: Filter = {
id: Date.now().toString(),
name: newFilterName
};

setFilters(prev => [...prev, newFilter]);
setNewFilterName('');

};

const addTask = () => {

if (title.trim() === '') return;

const newTask: Task = {
id: Date.now().toString(),
title,
description,
todoBy,
deadline,
pinned: false,
completed: false,
lastEdited: new Date().toLocaleString(),
filterId: selectedFilter ?? undefined
};

setTasks(prev => [newTask, ...prev]);

setTitle('');
setDescription('');
setTodoBy('');
setDeadline('');
setSelectedFilter(null);
setModalVisible(false);

};

const togglePin = (id: string) => {

setTasks(prev =>
prev
.map(task =>
task.id === id ? { ...task, pinned: !task.pinned } : task
)
.sort((a, b) => Number(b.pinned) - Number(a.pinned))
);

};

const deleteTask = (id: string) => {
setTasks(prev => prev.filter(task => task.id !== id));
};

const visibleTasks = tasks.filter(task => {

const matchesFilter = activeFilter
? task.filterId === activeFilter
: true;

const matchesSearch =
task.title.toLowerCase().includes(search.toLowerCase()) ||
task.description.toLowerCase().includes(search.toLowerCase());

return matchesFilter && matchesSearch;

});

const activeFilterName =
filters.find(f => f.id === activeFilter)?.name || 'All Notes';

return (

<View style={styles.container}>

<View style={styles.topSection}>

<TouchableOpacity
style={styles.burger}
onPress={() => setSidebarOpen(true)}
>
<Text style={{color:'#fff', fontSize:24}}>☰</Text>
</TouchableOpacity>

<Text style={styles.appTitle}>StudyUp</Text>

<Text style={styles.subTitle}>
{activeFilterName}
</Text>

</View>

<View style={styles.searchContainer}>

<TextInput
style={styles.searchInput}
placeholder="Search notes..."
placeholderTextColor="#888"
value={search}
onChangeText={setSearch}
/>

</View>

<ScrollView style={styles.content}>

{visibleTasks.map(item => (

<View
key={item.id}
style={[
styles.taskCard,
item.pinned && { borderColor: '#FFD700', borderWidth: 1 }
]}
>

<TouchableOpacity
style={{ flex: 1 }}
onPress={() => setSelectedTask(item)}
>

<Text style={styles.taskTitle}>
{item.title}
</Text>

{item.description !== '' && (
<Text style={styles.taskInfo}>{item.description}</Text>
)}

{item.todoBy !== '' && (
<Text style={styles.taskMeta}>👤 {item.todoBy}</Text>
)}

{item.deadline !== '' && (
<Text style={styles.taskMeta}>📅 {item.deadline}</Text>
)}

</TouchableOpacity>

<View style={styles.sideButtons}>

<TouchableOpacity onPress={() => togglePin(item.id)}>
<Text style={styles.pin}>
{item.pinned ? '📌' : '📍'}
</Text>
</TouchableOpacity>

<TouchableOpacity onPress={() => deleteTask(item.id)}>
<Text style={styles.delete}>✕</Text>
</TouchableOpacity>

</View>

</View>

))}

</ScrollView>

<TouchableOpacity
style={styles.fab}
onPress={() => setModalVisible(true)}
>
<Text style={styles.fabText}>＋</Text>
</TouchableOpacity>

{/* ADD NOTE */}

<Modal visible={modalVisible} animationType="slide">

<View style={styles.modalContainer}>

<Text style={styles.modalTitle}>Add New Note</Text>

<TextInput
style={styles.input}
placeholder="Title"
placeholderTextColor="#aaa"
value={title}
onChangeText={setTitle}
/>

<TextInput
style={styles.input}
placeholder="Description"
placeholderTextColor="#aaa"
value={description}
onChangeText={setDescription}
/>

<TextInput
style={styles.input}
placeholder="To Do By"
placeholderTextColor="#aaa"
value={todoBy}
onChangeText={setTodoBy}
/>

<TextInput
style={styles.input}
placeholder="Deadline"
placeholderTextColor="#aaa"
value={deadline}
onChangeText={setDeadline}
/>

<Text style={{color:'#fff', marginBottom:6}}>Filter</Text>

<ScrollView
horizontal
showsHorizontalScrollIndicator={false}
contentContainerStyle={{alignItems:'center'}}
style={{marginBottom:15}}
>

<TouchableOpacity
style={[
styles.filterChip,
selectedFilter === null && styles.filterChipSelected
]}
onPress={() => setSelectedFilter(null)}
>
<Text style={styles.filterChipText}>None</Text>
</TouchableOpacity>

{filters.map(f => (

<TouchableOpacity
key={f.id}
style={[
styles.filterChip,
selectedFilter === f.id && styles.filterChipSelected
]}
onPress={() =>
setSelectedFilter(prev =>
prev === f.id ? null : f.id
)
}
>
<Text
style={styles.filterChipText}
numberOfLines={1}
ellipsizeMode="tail"
>
{f.name}
</Text>
</TouchableOpacity>

))}

</ScrollView>

<TouchableOpacity style={styles.addButton} onPress={addTask}>
<Text style={styles.addButtonText}>Save Note</Text>
</TouchableOpacity>

<TouchableOpacity
style={styles.cancelButton}
onPress={() => setModalVisible(false)}
>
<Text style={{ color: '#fff' }}>Cancel</Text>
</TouchableOpacity>

</View>

</Modal>

{/* SIDEBAR */}

<Modal visible={sidebarOpen} animationType="slide" transparent>

<View style={styles.sidebarContainer}>

<View style={styles.sidebar}>

<Text style={styles.sidebarTitle}>Filters</Text>

{filters.map(f => (

<TouchableOpacity
key={f.id}
style={styles.filterItem}
onPress={() => {
setActiveFilter(f.id);
setSidebarOpen(false);
}}
>
<Text style={{color:'#fff'}}>{f.name}</Text>
</TouchableOpacity>

))}

<TouchableOpacity
onPress={() => {
setActiveFilter(null);
setSidebarOpen(false);
}}
>
<Text style={{color:'#aaa', marginTop:10}}>
Show All Notes
</Text>
</TouchableOpacity>

<View style={{marginTop:30}}>

<Text style={{color:'#fff', marginBottom:8}}>
Create Filter
</Text>

<TextInput
style={styles.input}
value={newFilterName}
onChangeText={setNewFilterName}
placeholder="Filter name"
placeholderTextColor="#888"
/>

<TouchableOpacity
style={styles.addButton}
onPress={addFilter}
>
<Text style={{color:'#fff'}}>Add Filter</Text>
</TouchableOpacity>

</View>

<TouchableOpacity
style={{marginTop:30}}
onPress={() => setSidebarOpen(false)}
>
<Text style={{color:'#fff'}}>Close</Text>
</TouchableOpacity>

</View>

</View>

</Modal>

</View>

);
}

/* STYLES */

const styles = StyleSheet.create({

container:{ flex:1, backgroundColor:'#0D0D0D' },

topSection:{
backgroundColor:'#1F1F1F',
paddingTop:60,
paddingBottom:30,
paddingHorizontal:20,
borderBottomLeftRadius:30,
borderBottomRightRadius:30
},

burger:{
position:'absolute',
left:20,
top:60,
width:40,
height:40,
justifyContent:'center',
alignItems:'center',
zIndex:10,
elevation:10
},

appTitle:{ fontSize:34, fontWeight:'bold', color:'#fff', textAlign:'center' },

subTitle:{ marginTop:5, color:'#aaa', textAlign:'center' },

searchContainer:{
paddingHorizontal:20,
marginTop:15
},

searchInput:{
backgroundColor:'#1A1A1A',
color:'#fff',
padding:12,
borderRadius:12
},

content:{ padding:20 },

taskCard:{
flexDirection:'row',
justifyContent:'space-between',
backgroundColor:'#1A1A1A',
padding:18,
borderRadius:15,
marginBottom:15
},

taskTitle:{ color:'#fff', fontSize:18, fontWeight:'bold' },

taskInfo:{ color:'#bbb', marginTop:4 },

taskMeta:{ color:'#888', marginTop:2 },

sideButtons:{ justifyContent:'space-between', alignItems:'center' },

pin:{ fontSize:20 },

delete:{ color:'#FF4C4C', fontSize:18 },

fab:{
position:'absolute',
bottom:30,
right:25,
backgroundColor:'#6C63FF',
width:65,
height:65,
borderRadius:32,
justifyContent:'center',
alignItems:'center'
},

fabText:{ fontSize:30, color:'#fff' },

modalContainer:{
flex:1,
backgroundColor:'#0D0D0D',
padding:20,
paddingTop:60
},

modalTitle:{
fontSize:28,
color:'#fff',
fontWeight:'bold',
marginBottom:20
},

input:{
backgroundColor:'#1A1A1A',
color:'#fff',
padding:14,
borderRadius:12,
marginBottom:15
},

addButton:{
backgroundColor:'#6C63FF',
padding:14,
borderRadius:12,
alignItems:'center'
},

addButtonText:{ color:'#fff', fontWeight:'bold' },

cancelButton:{ marginTop:15, alignItems:'center' },

sidebarContainer:{
flex:1,
backgroundColor:'rgba(0,0,0,0.6)',
flexDirection:'row'
},

sidebar:{
width:260,
backgroundColor:'#111',
padding:20,
paddingTop:60
},

sidebarTitle:{
color:'#fff',
fontSize:22,
fontWeight:'bold',
marginBottom:20
},

filterItem:{
paddingVertical:10,
borderBottomColor:'#333',
borderBottomWidth:1
},

filterChip:{
paddingVertical:6,
paddingHorizontal:10,
borderRadius:16,
backgroundColor:'#333',
marginRight:8,
height:28,
maxWidth:90,
justifyContent:'center',
alignItems:'center'
},

filterChipSelected:{
backgroundColor:'#6C63FF'
},

filterChipText:{
color:'#fff',
fontSize:12
}

});