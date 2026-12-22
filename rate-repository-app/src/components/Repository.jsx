import { StyleSheet, View, Image, Pressable } from "react-native";
import { useParams } from "react-router-native";
import useRepository from "../hooks/useRepository";
import Text from "./Text";
import theme from "../theme";
import * as Linking from "expo-linking";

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
  button: {
    marginTop: 20,
    backgroundColor: theme.colors.primary,
    width: "50%",
    alignSelf: "center",
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },
  buttonText: {
    color: theme.colors.secondary,
  },
});

const CountItem = ({ count, ...props }) => {
  const value =
    Number(count) < 1000 ? count : `${(Number(count) / 1000).toFixed(1)}k`;
  return <Text {...props}>{value}</Text>;
};

const Repository = () => {
  const { id } = useParams();
  const { repository, loading } = useRepository(id);

  if (loading) {
    return <Text>Loading...</Text>;
  }

  const openUrl = async () => {
    await Linking.openURL(url);
  };

  const {
    fullName,
    description,
    language,
    stargazersCount,
    forksCount,
    reviewCount,
    ratingAverage,
    ownerAvatarUrl,
    url,
  } = repository;

  return (
    <View>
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
      <Pressable onPress={openUrl} style={styles.button}>
        <Text style={styles.buttonText}>Open in GitHub</Text>
      </Pressable>
    </View>
  );
};

export default Repository;
