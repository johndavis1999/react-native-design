import React from 'react'
import { StyleSheet, View } from 'react-native'

export const FlexWrapScreen = () => {
  return (
    <View style={styles.container}>
        <View style={[styles.box1, styles.box]}/>
        <View style={[styles.box2, styles.box]}/>
        <View style={[styles.box3, styles.box]}/>
        <View style={[styles.box4, styles.box]}/>
        <View style={[styles.box1, styles.box]}/>
        <View style={[styles.box2, styles.box]}/>
        <View style={[styles.box3, styles.box]}/>
        <View style={[styles.box4, styles.box]}/>
        <View style={[styles.box1, styles.box]}/>
        <View style={[styles.box2, styles.box]}/>
        <View style={[styles.box3, styles.box]}/>
        <View style={[styles.box4, styles.box]}/>
        <View style={[styles.box1, styles.box]}/>
        <View style={[styles.box2, styles.box]}/>
        <View style={[styles.box3, styles.box]}/>
        <View style={[styles.box4, styles.box]}/>
        <View style={[styles.box1, styles.box]}/>
        <View style={[styles.box2, styles.box]}/>
        <View style={[styles.box3, styles.box]}/>
        <View style={[styles.box4, styles.box]}/>
        <View style={[styles.box1, styles.box]}/>
        <View style={[styles.box2, styles.box]}/>
        <View style={[styles.box3, styles.box]}/>
        <View style={[styles.box4, styles.box]}/>
        <View style={[styles.box1, styles.box]}/>
        <View style={[styles.box2, styles.box]}/>
        <View style={[styles.box3, styles.box]}/>
        <View style={[styles.box4, styles.box]}/>
        <View style={[styles.box1, styles.box]}/>
        <View style={[styles.box2, styles.box]}/>
        <View style={[styles.box3, styles.box]}/>
        <View style={[styles.box4, styles.box]}/>
        <View style={[styles.box1, styles.box]}/>
        <View style={[styles.box2, styles.box]}/>
        <View style={[styles.box3, styles.box]}/>
        <View style={[styles.box4, styles.box]}/>
        <View style={[styles.box1, styles.box]}/>
        <View style={[styles.box2, styles.box]}/>
        <View style={[styles.box3, styles.box]}/>
        <View style={[styles.box4, styles.box]}/>
        <View style={[styles.box1, styles.box]}/>
        <View style={[styles.box2, styles.box]}/>
        <View style={[styles.box3, styles.box]}/>
        <View style={[styles.box4, styles.box]}/>
        <View style={[styles.box1, styles.box]}/>
        <View style={[styles.box2, styles.box]}/>
        <View style={[styles.box3, styles.box]}/>
        <View style={[styles.box4, styles.box]}/>
        <View style={[styles.box1, styles.box]}/>
        <View style={[styles.box2, styles.box]}/>
        <View style={[styles.box3, styles.box]}/>
        <View style={[styles.box4, styles.box]}/>
        <View style={[styles.box1, styles.box]}/>
        <View style={[styles.box2, styles.box]}/>
        <View style={[styles.box3, styles.box]}/>
        <View style={[styles.box4, styles.box]}/>
        <View style={[styles.box1, styles.box]}/>
        <View style={[styles.box2, styles.box]}/>
        <View style={[styles.box3, styles.box]}/>
        <View style={[styles.box4, styles.box]}/>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#cececeff',
        justifyContent: 'space-between',
        alignItems: 'stretch',
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 3,
        columnGap: 3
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
    },
    box3: {
        backgroundColor: '#56a7d6ff',
    },
    box4: {
        backgroundColor: '#56d2d6ff',
    }
});