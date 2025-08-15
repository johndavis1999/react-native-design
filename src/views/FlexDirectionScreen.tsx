import React from 'react'
import { StyleSheet, View } from 'react-native'

export const FlexDirectionScreen = () => {
  return (
    <View style={styles.container}>
        <View style={[styles.box1, styles.box]}/>
        <View style={[styles.box2, styles.box]}/>
        <View style={[styles.box3, styles.box]}/>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#cececeff',
        justifyContent: 'space-around',
        alignItems: 'center',
        flexDirection: 'row'
    },
    box: {
        width: 100,
        height: 100,
    },
    box1: {
        backgroundColor: '#5856D6',
        top: -100
    },
    box2: {
        backgroundColor: '#568dd6ff',
    },
    box3: {
        backgroundColor: '#56a7d6ff',
        top: 100
    }
});