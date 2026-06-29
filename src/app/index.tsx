import { 
  View,
  Text,
  TouchableOpacity,
  StyleSheet
 } from "react-native";
 
 import { router } from "expo-router";
 
 
 export default function Home(){
 
 return (
 
 <View style={styles.container}>
 
 <Text style={styles.logo}>
 🏪
 </Text>
 
 
 <Text style={styles.title}>
 ShopFlow POS
 </Text>
 
 
 <Text style={styles.sub}>
 Manage Sales, Staff & Business
 </Text>
 
 
 
 <TouchableOpacity
 style={styles.admin}
 onPress={()=>router.push("/admin-login")}
 >
 
 <Text style={styles.btn}>
 👑 Admin Login
 </Text>
 
 </TouchableOpacity>
 
 
 
 <TouchableOpacity
 style={styles.staff}
 onPress={()=>router.push("/staff-login")}
 >
 
 <Text style={styles.btn}>
 👤 Staff Login
 </Text>
 
 </TouchableOpacity>
 
 
 </View>
 
 )
 
 }
 
 
 
 const styles = StyleSheet.create({
 
 container:{
 flex:1,
 justifyContent:"center",
 alignItems:"center",
 padding:25,
 backgroundColor:"#f8fafc"
 },
 
 
 logo:{
 fontSize:80
 },
 
 
 title:{
 fontSize:32,
 fontWeight:"bold",
 color:"#2563eb"
 },
 
 
 sub:{
 marginBottom:40,
 color:"#64748b"
 },
 
 
 admin:{
 width:"100%",
 backgroundColor:"#2563eb",
 padding:20,
 borderRadius:20,
 marginBottom:20
 },
 
 
 staff:{
 width:"100%",
 backgroundColor:"#16a34a",
 padding:20,
 borderRadius:20
 },
 
 
 btn:{
 color:"#fff",
 fontSize:18,
 fontWeight:"bold"
 }
 
 
 })