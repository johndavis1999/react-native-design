import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export const Homework5Screen = () => {
  return (
    <View style={style.container}>
        <View style={[style.box, style.purpleBox]} />
        <View style={[style.box, style.orangeBox]} />
        <View style={[style.box, style.blueBox]} />
    </View>
  )
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#28425B',
    },
    box: {
        width: 100,
        height: 100,
        borderWidth: 10,
        borderColor: 'white',
    },
    purpleBox: {
        backgroundColor: '#5856D6',
        width: '100%',
        flex: 1
    },
    orangeBox: {
        backgroundColor: '#F0A23B',
        width: '100%',
        flex: 2 
    },
    blueBox: {
        backgroundColor: '#28C4D9',
        width: '100%',
        flex:3
    },
});