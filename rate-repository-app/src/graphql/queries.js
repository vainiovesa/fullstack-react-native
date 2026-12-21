import { gql } from "@apollo/client";
import { REPOINFO } from "./fragments";

export const GET_REPOSITORIES = gql`
  query Repositories {
    repositories {
      edges {
        node {
          ...RepoInfo
        }
      }
    }
  }

  ${REPOINFO}
`;

export const ME = gql`
  query Me {
    me {
      username
    }
  }
`;
