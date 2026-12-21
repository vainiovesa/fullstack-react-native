import { StyleSheet } from "react-native";
import Text from "../Text";
import theme from "../../theme";
import { Link } from "react-router-native";

const styles = StyleSheet.create({
  tab: {
    color: theme.colors.appbarTextPrimary,
  },
});

const AppBarTab = ({ name, linkTo }) => {
  return (
    <Link to={linkTo}>
      <Text style={styles.tab} fontSize="subheading" fontWeight="bold">
        {name}
      </Text>
    </Link>
  );
};

export default AppBarTab;
