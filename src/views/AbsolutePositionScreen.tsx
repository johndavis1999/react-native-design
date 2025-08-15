import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export const AbsolutePositionScreen = () => {
  return (
    <View style={styles.container}>
        <View style={styles.purpleBox}/>
        <View style={styles.orangeBox}/>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        //flex: 1,
        height: 150,
        width: 300,
        backgroundColor: '#28C4D9',
        justifyContent: 'center',
        alignItems: 'center'
    },
    purpleBox: {
        width: 100,
        height: 100,
        backgroundColor: '#5856D6',
        borderWidth: 10,
        borderColor: 'white',
        position: 'relative',
        top: 0
    },
    orangeBox: {
        width: 100,
        height: 100,
        backgroundColor: '#F0A23B',
        borderWidth: 10,
        borderColor: 'white',
        top: 0,
        left: 0
    }
});