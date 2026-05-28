import React, {useState, useMemo} from "react";
import {
    View, TextInput, FlatList, ActivityIndicator, Text, TouchableOpacity, StyleSheet,
    Button,
} from 'react-native'

import {useUsers} from '../hooks/useUsers';
import { UserCard } from "../componentes/UserCard";

export function HomeScreen(){
    const {users, loading, error, refetch} = useUsers();
    const [query, setQuery] = useState('')
    const filtered = useMemo(()=> {
        if(!query.trim()) return users
        return users.filter((u)=>
            u.nome.toLowerCase().includes(query.toLocaleLowerCase())
    );

    }, [users, query]);

    if (loading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#e065f0"/>
            </View>
        )
    }

    if (error) {
        return (
            <View style={styles.centered}>
                <Text style={styles.errorText}>{error}</Text>
                <TouchableOpacity style={styles.button} onPress={refetch}>
                    <Text style={styles.buttonText}>Tentar Novamente</Text>
                </TouchableOpacity>
            </View>
        );
    }
    return (
        <View style={styles.centered}>
            <TextInput
            style={styles.input}
             value={query}
             onChangeText={setQuery}
             placeholder="Buscar usuário..."
             placeholderTextColor={'#9888f0'}
             clearButtonMode="while-editing"
             
             />
             <FlatList
             data={filtered}
             keyExtractor={(item) => item.id}
             renderItem={({item}) => <UserCard user={item} />}
             ListEmptyComponent={
                <Text style={styles.input}> Nenhum usuário encontrado.</Text> 
             }
             />
        </View>
    )
}
 const styles = StyleSheet.create({
    centered: {
    },
    errorText: {

    },
    container: {

    },
    input: {

    },
    button: {

    },
    buttonText: {

    },
    empty: {
        
    }

 })