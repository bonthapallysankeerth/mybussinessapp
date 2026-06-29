import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity
   } from "react-native";
   
   import { router } from "expo-router";
   
   
   export default function AdminDashboard(){
   
   
   return(
   
   <View style={styles.container}>
   
   
   <Text style={styles.title}>
   Mobile World 👋
   </Text>
   
   
   <Text style={styles.owner}>
   Owner Dashboard
   </Text>
   
   
   
   <View style={styles.card}>
   
   
   <Text style={styles.label}>
   Today's Sales
   </Text>
   
   
   <Text style={styles.money}>
   ₹45,000
   </Text>
   
   
   </View>
   
   
   
   
   <View style={styles.row}>
   
   
   <TouchableOpacity
   style={styles.box}
   onPress={()=>router.push("/staff")}
   >
   
   <Text style={styles.icon}>
   👥
   </Text>
   
   <Text>
   Staff
   </Text>
   
   </TouchableOpacity>
   
   
   
   
   <TouchableOpacity
   style={styles.box}
   >
   
   <Text style={styles.icon}>
   📦
   </Text>
   
   <Text>
   Products
   </Text>
   
   </TouchableOpacity>
   
   
   
   
   <TouchableOpacity
   style={styles.box}
   >
   
   <Text style={styles.icon}>
   🧾
   </Text>
   
   <Text>
   Orders
   </Text>
   
   </TouchableOpacity>
   
   
   </View>
   
   
   
   
   
   <Text style={styles.section}>
   Quick Actions
   </Text>
   
   
   
   
   <TouchableOpacity
   style={styles.action}
   onPress={()=>router.push("/add-staff")}
   >
   
   
   <Text style={styles.actionText}>
   ➕ Add Staff
   </Text>
   
   
   </TouchableOpacity>
   
   
   
   
   
   <TouchableOpacity
   style={styles.action}
   >
   
   
   <Text style={styles.actionText}>
   📊 Sales Reports
   </Text>
   
   
   </TouchableOpacity>
   
   
   
   
   
   <TouchableOpacity
   style={styles.action}
   >
   
   
   <Text style={styles.actionText}>
   📅 Attendance Approval
   </Text>
   
   
   </TouchableOpacity>
   
   
   
   
   </View>
   
   )
   
   }
   
   
   
   const styles = StyleSheet.create({
   
   
   container:{
   flex:1,
   backgroundColor:"#f8fafc",
   padding:20
   },
   
   
   title:{
   fontSize:28,
   fontWeight:"bold",
   marginTop:50
   },
   
   
   owner:{
   color:"#64748b",
   fontSize:16,
   marginBottom:25
   },
   
   
   card:{
   backgroundColor:"#2563eb",
   padding:25,
   borderRadius:25
   },
   
   
   label:{
   color:"#fff",
   fontSize:16
   },
   
   
   money:{
   color:"#fff",
   fontSize:35,
   fontWeight:"bold"
   },
   
   
   row:{
   flexDirection:"row",
   justifyContent:"space-between",
   marginTop:25
   },
   
   
   box:{
   backgroundColor:"#fff",
   width:"30%",
   padding:20,
   borderRadius:20,
   alignItems:"center",
   elevation:5
   },
   
   
   icon:{
   fontSize:30
   },
   
   
   section:{
   fontSize:22,
   fontWeight:"bold",
   marginTop:35
   },
   
   
   action:{
   backgroundColor:"#fff",
   padding:20,
   borderRadius:18,
   marginTop:15,
   elevation:3
   },
   
   
   actionText:{
   fontSize:17,
   fontWeight:"600"
   }
   
   
   });