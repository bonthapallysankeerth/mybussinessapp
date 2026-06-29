import { Stack } from "expo-router";


export default function RootLayout(){

return(

<Stack
screenOptions={{
headerShown:false
}}
>


<Stack.Screen name="index"/>

<Stack.Screen name="admin-login"/>

<Stack.Screen name="staff-login"/>

<Stack.Screen name="admin-dashboard"/>

<Stack.Screen name="staff"/>

<Stack.Screen name="add-staff"/>

<Stack.Screen name="signup"/>

<Stack.Screen name="staff-dashboard"/>


</Stack>

)

}