import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet
   } from "react-native";
   
   import { router } from "expo-router";
   
   
   export default function StaffDashboard(){
   
   return(
   
   <View style={styles.container}>
   
   
   <Text style={styles.shop}>
   Mobile World
   </Text>
   
   
   <Text style={styles.name}>
   Welcome Rahul 👋
   </Text>
   
   
   
   <TouchableOpacity
   style={styles.card}
   onPress={()=>router.push("/add-sale")}
   >
   
   <Text style={styles.icon}>
   🧾
   </Text>
   
   <Text style={styles.title}>
   Add Sale
   </Text>
   
   <Text>
   Create customer bill
   </Text>
   
   </TouchableOpacity>
   
   
   
   
   <TouchableOpacity
   style={styles.card}
   onPress={()=>router.push("/attendance")}
   >
   
   <Text style={styles.icon}>
   📸
   </Text>
   
   <Text style={styles.title}>
   Mark Attendance
   </Text>
   
   <Text>
   Login / Logout photo
   </Text>
   
   </TouchableOpacity>
   
   
   
   
   
   <TouchableOpacity
   style={styles.card}
   onPress={()=>router.push("/sales-report")}
   >
   
   <Text style={styles.icon}>
   📊
   </Text>
   
   <Text style={styles.title}>
   Sales Report
   </Text>
   
   <Text>
   Daily sales details
   </Text>
   
   </TouchableOpacity>
   
   
   </View>
   
   )
   
   }
   
   
   
   const styles=StyleSheet.create({
   
   container:{
   flex:1,
   backgroundColor:"#f8fafc",
   padding:20
   },
   
   
   shop:{
   fontSize:30,
   fontWeight:"bold",
   marginTop:50
   },
   
   
   name:{
   color:"#64748b",
   marginBottom:30
   },
   
   
   card:{
   backgroundColor:"#fff",
   padding:25,
   borderRadius:20,
   marginBottom:20,
   elevation:4
   },
   
   
   icon:{
   fontSize:40
   },
   
   
   title:{
   fontSize:22,
   fontWeight:"bold"
   }
   
   })