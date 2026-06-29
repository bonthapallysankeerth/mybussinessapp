import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet
   } from "react-native";
   
   import { router } from "expo-router";
   
   
   export default function StaffLogin(){
   
   
   const login = ()=>{
   
   router.replace("/staff-dashboard");
   
   }
   
   
   
   return(
   
   <View style={styles.container}>
   
   
   <Text style={styles.logo}>
   👤
   </Text>
   
   
   <Text style={styles.title}>
   Staff Login
   </Text>
   
   
   <Text style={styles.subtitle}>
   Login to your shop account
   </Text>
   
   
   
   <TextInput
   placeholder="Mobile Number"
   keyboardType="numeric"
   style={styles.input}
   />
   
   
   
   <TextInput
   placeholder="Password"
   secureTextEntry
   style={styles.input}
   />
   
   
   
   
   <TouchableOpacity
   style={styles.button}
   onPress={login}
   >
   
   
   <Text style={styles.btn}>
   LOGIN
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
   
   
   logo:{
   fontSize:70,
   textAlign:"center"
   },
   
   
   title:{
   fontSize:30,
   fontWeight:"bold",
   marginBottom:10,
   textAlign:"center"
   },
   
   
   subtitle:{
   textAlign:"center",
   color:"#64748b",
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
   
   
   button:{
   backgroundColor:"#16a34a",
   padding:18,
   borderRadius:15
   },
   
   
   btn:{
   color:"#fff",
   textAlign:"center",
   fontWeight:"bold",
   fontSize:17
   }
   
   
   })