import { StyleSheet, Pressable } from "react-native";
import Text from "./Text";
import theme from "../theme";

const styles = StyleSheet.create({
  tab: {
    color: theme.colors.appbarTextPrimary,
  },
});

const AppBarTab = ({ name }) => {
  return (
    <Pressable>
      <Text style={styles.tab} fontSize="subheading">
        {name}
      </Text>
    </Pressable>
  );
};

export default AppBarTab;
