import { View, ScrollView, StyleSheet } from "react-native";
import { useQuery } from "@apollo/client/react";
import { ME } from "../../graphql/queries";
import AppBarTab from "./AppBarTab";
import SignOutTab from "./SignOutTab";
import Constants from "expo-constants";
import theme from "../../theme";

const styles = StyleSheet.create({
  container: {
    paddingTop: Constants.statusBarHeight,
    paddingLeft: 20,
    backgroundColor: theme.colors.appbarPrimary,
    height: 90,
    flexDirection: "row",
    alignItems: "center",
  },
  scroll: {
    gap: 10,
  },
  tab: {
    color: theme.colors.appbarTextPrimary,
  },
});

const AppBar = () => {
  const { data, loading } = useQuery(ME);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} horizontal>
        <AppBarTab name="Repositories" linkTo="/" />
        {!loading && data.me && (
          <AppBarTab name="Create a review" linkTo="/review" />
        )}
        {!loading && !data.me && <AppBarTab name="Sign In" linkTo="/signin" />}
        {!loading && !data.me && <AppBarTab name="Sign Up" linkTo="/signup" />}
        {!loading && data.me && <SignOutTab />}
      </ScrollView>
    </View>
  );
};

export default AppBar;
