import { useQuery } from "@apollo/client/react";

import { GET_REPOSITORY } from "../graphql/queries";

const useRepository = (id) => {
  const { data, loading } = useQuery(GET_REPOSITORY, {
    fetchPolicy: "cache-and-network",
    variables: { repositoryId: id },
  });

  return { repository: data?.repository ?? null, loading };
};

export default useRepository;
