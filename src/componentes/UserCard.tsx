import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { User } from "../types/User";
interface Props {
    user: User
}
export function UserCard({ user}: Props) {
    return(
        <View style={styles.card}>
            <Image source={{uri: user.foto}} style={styles.foto} />
            <View style={styles.info}>
                <Text style={styles.name}>{user.nome}</Text>
                <Text style={styles.email}> {user.email}</Text>

            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#ede2f0',
        padding: 12,
        marginHorizontal: 16,
        marginVertical: 6,
        borderRadius: 10,
        shadowColor: '#67cfff',
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 2,
    },
    foto: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#412a3b',
    },
    name: {
        fontSize: 16,
        fontWeight: '600',
        color: '#e48888'
    },
    info: {
        marginLeft: 12,
        flex:1,
    },
    email: {
         fontSize: 16,
        fontWeight: '400',
        color: '#cf88ff'
    }

})