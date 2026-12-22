import { StyleSheet, View, Image, Pressable } from "react-native";
import { useNavigate } from "react-router-native";
import Text from "../Text";
import theme from "../../theme";

const styles = StyleSheet.create({
  basicInfo: {
    flexDirection: "row",
    marginTop: 10,
    marginLeft: 5,
  },
  basicInfoTextContainer: {
    paddingLeft: 10,
    flex: 1,
    gap: 5,
    alignItems: "flex-start",
  },
  description: {
    marginRight: 10,
  },
  language: {
    backgroundColor: theme.colors.primary,
    color: theme.colors.secondary,
    textAlign: "center",
    padding: "3",
    paddingHorizontal: "10",
    borderRadius: 5,
  },
  logo: {
    width: 60,
    height: 60,
    borderRadius: 10,
    margin: 10,
  },
  moreInfoContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 10,
  },
  infoItem: {
    flexDirection: "column-reverse",
    alignItems: "center",
  },
});

const CountItem = ({ count, ...props }) => {
  const value =
    Number(count) < 1000 ? count : `${(Number(count) / 1000).toFixed(1)}k`;
  return <Text {...props}>{value}</Text>;
};

const RepositoryItem = ({
  id,
  fullName,
  description,
  language,
  stargazersCount,
  forksCount,
  reviewCount,
  ratingAverage,
  ownerAvatarUrl,
}) => {
  const navigate = useNavigate();
  return (
    <Pressable
      onPress={() => navigate(`/repository/${id}`)}
      testID="repositoryItem"
    >
      <View style={styles.basicInfo}>
        <Image style={styles.logo} source={{ uri: ownerAvatarUrl }} />
        <View style={styles.basicInfoTextContainer}>
          <Text fontWeight="bold" fontSize="subheading">
            {fullName}
          </Text>
          <Text
            style={styles.description}
            color="textSecondary"
            fontSize="subheading"
          >
            {description}
          </Text>
          <Text style={styles.language} fontSize="subheading">
            {language}
          </Text>
        </View>
      </View>
      <View style={styles.moreInfoContainer}>
        <View style={styles.infoItem}>
          <Text>Stars</Text>
          <CountItem fontWeight="bold" count={stargazersCount} />
        </View>
        <View style={styles.infoItem}>
          <Text>Forks</Text>
          <CountItem fontWeight="bold" count={forksCount} />
        </View>
        <View style={styles.infoItem}>
          <Text>Reviews</Text>
          <CountItem fontWeight="bold" count={reviewCount} />
        </View>
        <View style={styles.infoItem}>
          <Text>Rating</Text>
          <Text fontWeight="bold">{ratingAverage}</Text>
        </View>
      </View>
    </Pressable>
  );
};

export default RepositoryItem;
