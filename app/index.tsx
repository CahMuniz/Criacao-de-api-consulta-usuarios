import { Button, StyleSheet } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { HomeScreen } from "@/src/screens/HomeScreen";

export default function App() {
    return(
        <SafeAreaProvider>
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <HomeScreen />
        
         </SafeAreaView>

        </SafeAreaProvider>
    )
}

const styles = StyleSheet.create({
        container:{
            flex:1,
            backgroundColor: '#b17f7f'
        }
})