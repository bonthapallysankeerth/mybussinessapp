import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert
   } from "react-native";
   
   
   export default function AddStaff(){
   
   
   const createStaff=()=>{
   
   Alert.alert(
   "Staff Created",
   "Login ID: STAFF001\nPassword: 123456"
   )
   
   }
   
   
   
   return(
   
   <View style={styles.container}>
   
   
   <Text style={styles.title}>
   Add Staff
   </Text>
   
   
   
   <TextInput
   placeholder="Staff Name"
   style={styles.input}
   />
   
   
   <TextInput
   placeholder="Mobile Number"
   keyboardType="numeric"
   style={styles.input}
   />
   
   
   <TextInput
   placeholder="Role"
   value="Salesman"
   style={styles.input}
   />
   
   
   <TextInput
   placeholder="Password"
   style={styles.input}
   />
   
   
   
   <TouchableOpacity
   style={styles.btn}
   onPress={createStaff}
   >
   
   
   <Text style={styles.btnText}>
   CREATE STAFF
   </Text>
   
   
   </TouchableOpacity>
   
   
   
   </View>
   
   )
   
   }
   
   
   
   const styles=StyleSheet.create({
   
   container:{
   flex:1,
   justifyContent:"center",
   padding:25,
   backgroundColor:"#f8fafc"
   },
   
   
   title:{
   fontSize:30,
   fontWeight:"bold",
   marginBottom:30
   },
   
   
   input:{
   backgroundColor:"#fff",
   borderWidth:1,
   borderColor:"#ddd",
   padding:15,
   borderRadius:15,
   marginBottom:15
   },
   
   
   btn:{
   backgroundColor:"#16a34a",
   padding:18,
   borderRadius:15
   },
   
   
   btnText:{
   color:"#fff",
   textAlign:"center",
   fontWeight:"bold"
   }
   
   
   })
   