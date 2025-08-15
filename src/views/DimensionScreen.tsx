import React from 'react'
import { Dimensions, StyleSheet, Text, useWindowDimensions, View } from 'react-native'


export const DimensionScreen = () => {
    const { width, height } = useWindowDimensions();

    return (
        <View>
            <View style={styles.container}>
                <View
                    style={{
                        ...styles.purpleBox,
                        width: width * 0.6
                    }}
                >
                    <Text>DimensionScreen</Text>
                </View>
            </View>
            <View>
                <Text style={styles.title}>w: {width}, h: {height}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        width: "50%",
        height: 300,
        backgroundColor: 'red',
    },
    title: {
        textAlign: 'center',
        fontSize: 30
    },
    purpleBox: {
        backgroundColor: '#5856D6',
        height: '50%',
        width: '50%'
    }
});