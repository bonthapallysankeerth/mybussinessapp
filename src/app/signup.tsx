import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet
    } from "react-native";
    
    
    export default function Signup(){
    
    
    return(
    
    <View style={styles.container}>
    
    
    <Text style={styles.title}>
    Create Business
    </Text>
    
    
    <TextInput
    placeholder="Owner Name"
    style={styles.input}
    />
    
    
    <TextInput
    placeholder="Business Name"
    style={styles.input}
    />
    
    
    <TextInput
    placeholder="Mobile Number"
    style={styles.input}
    />
    
    
    <TextInput
    placeholder="Email"
    style={styles.input}
    />
    
    
    <TextInput
    placeholder="Password"
    secureTextEntry
    style={styles.input}
    />
    
    
    
    <TouchableOpacity
    style={styles.button}
    >
    
    
    <Text style={styles.btn}>
    CREATE ACCOUNT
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
    
    
    button:{
    backgroundColor:"#16a34a",
    padding:18,
    borderRadius:15
    },
    
    
    btn:{
    color:"#fff",
    textAlign:"center",
    fontWeight:"bold"
    }
    
    
    })