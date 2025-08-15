import * as React from "react";
import { PaperProvider } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { BoxObjectModelScreen } from "./src/views/BoxObjectModelScreen";
import { DimensionScreen } from "./src/views/DimensionScreen";
import { AbsolutePositionScreen } from "./src/views/AbsolutePositionScreen";
import { RelativePositionScreen } from "./src/views/RelativePositionScreen";
import { FlexScreen } from "./src/views/FlexScreen";
import { FlexDirectionScreen } from "./src/views/FlexDirectionScreen";
import { AlignItemsScreen } from "./src/views/AlignItemsScreen";
import { FlexWrapScreen } from "./src/views/FlexWrapScreen";
import { Homework1Screen } from "./src/views/Homework1Screen";
import { Homework2Screen } from "./src/views/Homework2Screen";
import { Homework3Screen } from "./src/views/Homework3Screen";
import { Homework4Screen } from "./src/views/Homework4Screen";
import { Homework5Screen } from "./src/views/Homework5Screen";
import { Homework7Screen } from "./src/views/Homework7Screen";
import { Homework8Screen } from "./src/views/Homework8Screen";
import { Homework9Screen } from "./src/views/Homework9Screen";
import { Homework10Screen } from "./src/views/Homework10Screen";

export default function App() {
  return (
    <PaperProvider>
      <SafeAreaView style={{ flex: 1 }}>
        {/*
        <BoxObjectModelScreen />
        <DimensionScreen />
        <AbsolutePositionScreen />
        <RelativePositionScreen />
        <FlexScreen />
        <FlexDirectionScreen />
        <AlignItemsScreen />
        <FlexWrapScreen />
        <Homework1Screen />
        <Homework2Screen />
        <Homework3Screen />
        <Homework4Screen />
        <Homework5Screen />
        <Homework7Screen />
        <Homework8Screen />
        <Homework9Screen />
        */}
        <Homework10Screen />
      </SafeAreaView>
    </PaperProvider>
  );
}
