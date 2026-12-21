import { gql } from "@apollo/client";

export const REPOINFO = gql`
  fragment RepoInfo on Repository {
    id
    fullName
    description
    language
    stargazersCount
    forksCount
    reviewCount
    ratingAverage
    ownerAvatarUrl
  }
`;
