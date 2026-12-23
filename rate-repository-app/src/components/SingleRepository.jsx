import { View, FlatList, StyleSheet } from "react-native";
import RepositoryView from "./RepositoryView";
import { useParams } from "react-router-native";
import useRepository from "../hooks/useRepository";
import Text from "./Text";
import theme from "../theme";

const styles = StyleSheet.create({
  separator: {
    height: 10,
    backgroundColor: theme.colors.separator,
  },
  reviewItem: {
    flexDirection: "row",
  },
  rating: {
    borderWidth: 3,
    borderColor: theme.colors.primary,
    borderRadius: 25,
    height: 50,
    width: 50,
    justifyContent: "center",
    alignItems: "center",
    padding: 5,
    marginTop: 10,
    marginHorizontal: 20,
  },
  review: {
    marginVertical: 10,
    paddingRight: 100,
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

const ReviewItem = ({ review }) => {
  const date = new Date(review.createdAt).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <View style={styles.reviewItem}>
      <View style={styles.rating}>
        <Text color={"primary"} fontSize={"subheading"} fontWeight={"bold"}>
          {review.rating}
        </Text>
      </View>
      <View style={styles.review}>
        <Text fontWeight={"bold"}>{review.user.username}</Text>
        <Text>{date}</Text>
        <Text>{review.text}</Text>
      </View>
    </View>
  );
};

const SingleRepository = () => {
  const { id } = useParams();
  const { repository, loading, error } = useRepository(id);

  if (loading) {
    return <Text>Loading...</Text>;
  }

  if (error) {
    return <Text>Error loading repository</Text>;
  }

  if (!repository) {
    return <Text>No repository found</Text>;
  }

  const { reviews } = repository;
  const reviewsNodes = reviews ? reviews.edges.map((edge) => edge.node) : [];

  return (
    <FlatList
      data={reviewsNodes}
      renderItem={({ item }) => <ReviewItem review={item} key={item.id} />}
      keyExtractor={({ id }) => id}
      ListHeaderComponent={() => (
        <View>
          <RepositoryView repository={repository} />
          <ItemSeparator />
        </View>
      )}
      ItemSeparatorComponent={ItemSeparator}
    />
  );
};

export default SingleRepository;
