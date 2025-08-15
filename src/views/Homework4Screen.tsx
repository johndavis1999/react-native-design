import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export const Homework4Screen = () => {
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
        justifyContent: 'space-between',
        alignItems: 'center',
        flexDirection: 'row'
    },
    box: {
        width: 100,
        height: 100,
        borderWidth: 10,
        borderColor: 'white',
        
    },
    purpleBox: {
        backgroundColor: '#5856D6',
        height: '100%'
    },
    orangeBox: {
        backgroundColor: '#F0A23B',
        height: '100%'
    },
    blueBox: {
        backgroundColor: '#28C4D9',
        height: '100%'
    },
});