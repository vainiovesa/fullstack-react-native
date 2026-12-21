import { StyleSheet, Pressable } from "react-native";
import Text from "../Text";
import theme from "../../theme";
import useSignOut from "../../hooks/useSignOut";

const styles = StyleSheet.create({
  tab: {
    color: theme.colors.appbarTextPrimary,
  },
});

const SignOutTab = () => {
  const [signOut] = useSignOut();

  return (
    <Pressable onPress={signOut}>
      <Text style={styles.tab} fontSize="subheading" fontWeight="bold">
        Sign Out
      </Text>
    </Pressable>
  );
};

export default SignOutTab;
