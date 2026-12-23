import { useApolloClient, useMutation } from "@apollo/client/react";

import { REVIEW } from "../graphql/mutations";

const useReview = () => {
  const apolloClient = useApolloClient();
  const [mutate, result] = useMutation(REVIEW);

  const submitReview = async ({
    rating,
    repositoryName,
    repositoryOwner,
    review,
  }) => {
    const variables = {
      review: {
        rating: Number(rating),
        repositoryName,
        ownerName: repositoryOwner,
        text: review,
      },
    };
    const { data } = await mutate({ variables });

    await apolloClient.resetStore();

    return data;
  };

  return [submitReview, result];
};

export default useReview;
