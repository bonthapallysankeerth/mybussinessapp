import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView
   } from "react-native";
   
   import { router } from "expo-router";
   
   
   export default function Staff(){
   
   
   return(
   
   <ScrollView style={styles.container}>
   
   
   <Text style={styles.title}>
   Staff Management
   </Text>
   
   
   <TouchableOpacity
   style={styles.addBtn}
   onPress={()=>router.push("/add-staff")}
   >
   
   <Text style={styles.addText}>
   + Add Staff
   </Text>
   
   </TouchableOpacity>
   
   
   
   <View style={styles.card}>
   
   
   <Text style={styles.name}>
   Rahul
   </Text>
   
   <Text>
   Salesman
   </Text>
   
   
   <Text style={styles.sale}>
   Today's Sales ₹12,000
   </Text>
   
   
   <TouchableOpacity>
   
   <Text style={styles.view}>
   View Details
   </Text>
   
   </TouchableOpacity>
   
   
   </View>
   
   
   
   <View style={styles.card}>
   
   
   <Text style={styles.name}>
   Kiran
   </Text>
   
   <Text>
   Salesman
   </Text>
   
   
   <Text style={styles.sale}>
   Today's Sales ₹8,500
   </Text>
   
   
   </View>
   
   
   
   </ScrollView>
   
   )
   
   }
   
   
   
   const styles=StyleSheet.create({
   
   container:{
   flex:1,
   backgroundColor:"#f8fafc",
   padding:20
   },
   
   title:{
   fontSize:28,
   fontWeight:"bold",
   marginTop:40
   },
   
   
   addBtn:{
   backgroundColor:"#2563eb",
   padding:18,
   borderRadius:20,
   marginVertical:20
   },
   
   addText:{
   color:"#fff",
   textAlign:"center",
   fontWeight:"bold"
   },
   
   
   card:{
   backgroundColor:"#fff",
   padding:20,
   borderRadius:20,
   marginBottom:20
   },
   
   
   name:{
   fontSize:22,
   fontWeight:"bold"
   },
   
   sale:{
   marginTop:10,
   color:"#16a34a"
   },
   
   
   view:{
   marginTop:15,
   color:"#2563eb"
   }
   
   
   })