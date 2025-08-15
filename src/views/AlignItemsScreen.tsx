import React from 'react'
import { StyleSheet, View } from 'react-native'

export const AlignItemsScreen = () => {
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
        justifyContent: 'space-between',
        alignItems: 'stretch',
        flexDirection: 'row'
    },
    box: {
        width: 100,
        height: 100,
        //flex: 1
    },
    box1: {
        backgroundColor: '#5856D6',
    },
    box2: {
        backgroundColor: '#568dd6ff',
        alignSelf: 'flex-end'
    },
    box3: {
        backgroundColor: '#56a7d6ff',
        alignSelf: 'center'
    }
});