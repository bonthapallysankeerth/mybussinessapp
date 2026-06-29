import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert
    } from "react-native";
    
    import { router } from "expo-router";
    
    
    export default function AdminLogin(){
    
    
    const login = ()=>{
    
    
    Alert.alert(
    "Login Success",
    "Welcome Admin"
    );
    
    
    router.replace("/admin-dashboard");
    
    
    }
    
    
    
    return(
    
    <View style={styles.container}>
    
    
    <Text style={styles.logo}>
    👑
    </Text>
    
    
    <Text style={styles.title}>
    Admin Login
    </Text>
    
    
    <Text style={styles.subtitle}>
    Login to manage your business
    </Text>
    
    
    
    <TextInput
    
    placeholder="Email"
    
    placeholderTextColor="#94a3b8"
    
    style={styles.input}
    
    />
    
    
    
    <TextInput
    
    placeholder="Password"
    
    placeholderTextColor="#94a3b8"
    
    secureTextEntry
    
    style={styles.input}
    
    />
    
    
    
    <TouchableOpacity
    style={styles.loginBtn}
    onPress={login}
    >
    
    
    <Text style={styles.btnText}>
    LOGIN
    </Text>
    
    
    </TouchableOpacity>
    
    
    
    <TouchableOpacity
    onPress={()=>router.push("/signup")}
    >
    
    
    <Text style={styles.signup}>
    Create Business Account
    </Text>
    
    
    </TouchableOpacity>
    
    
    
    </View>
    
    )
    
    }
    
    
    
    const styles = StyleSheet.create({
    
    container:{
    flex:1,
    backgroundColor:"#f8fafc",
    justifyContent:"center",
    padding:25
    },
    
    
    logo:{
    fontSize:70,
    textAlign:"center"
    },
    
    
    title:{
    fontSize:32,
    fontWeight:"bold",
    textAlign:"center",
    color:"#2563eb"
    },
    
    
    subtitle:{
    textAlign:"center",
    color:"#64748b",
    marginBottom:40
    },
    
    
    input:{
    height:55,
    borderWidth:1,
    borderColor:"#e2e8f0",
    backgroundColor:"#fff",
    borderRadius:15,
    paddingHorizontal:15,
    marginBottom:15
    },
    
    
    loginBtn:{
    backgroundColor:"#2563eb",
    padding:18,
    borderRadius:15
    },
    
    
    btnText:{
    color:"#fff",
    fontSize:17,
    fontWeight:"bold",
    textAlign:"center"
    },
    
    
    signup:{
    marginTop:25,
    textAlign:"center",
    color:"#2563eb",
    fontWeight:"bold"
    }
    
    
    })