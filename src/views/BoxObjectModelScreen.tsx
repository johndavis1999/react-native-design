import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export const BoxObjectModelScreen = () => {
    return (
        <View style={style.container}>
            {/* <Text style={style.title}>BoxObjectModelScreen</Text> */}
            {/* <View style={style.purpleBox}></View> */}
            <View style={style.purpleBox}>
                <Text style={{ color: 'white' }}>Hola mundo</Text>
            </View>
        </View>
    )
}


const style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'red',
    },
    title: {
        fontSize: 30,
        paddingHorizontal: 30,
        paddingVertical: 10,
        borderWidth: 10
    },
    purpleBox: {
        height: 30,
        backgroundColor: 'purple',
        marginHorizontal: 50,
        marginVertical: 50,
        padding: 5,
    }
})