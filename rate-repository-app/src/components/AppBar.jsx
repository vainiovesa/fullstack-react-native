import { View, StyleSheet } from "react-native";
import AppBarTab from "./AppBarTab";
import Constants from "expo-constants";
import theme from "../theme";

const styles = StyleSheet.create({
  container: {
    paddingTop: Constants.statusBarHeight,
    paddingLeft: 20,
    backgroundColor: theme.colors.appbarPrimary,
    height: 90,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
});

const AppBar = () => {
  return (
    <View style={styles.container}>
      <AppBarTab name="Repositories" linkTo="/" />
      <AppBarTab name="Sign In" linkTo="/signin" />
    </View>
  );
};

export default AppBar;
