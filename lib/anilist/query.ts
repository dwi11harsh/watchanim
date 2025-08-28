// Basic media search query
export const SEARCH_MEDIA_QUERY = `
  query ($search: String, $type: MediaType, $page: Int, $perPage: Int, $isAdult: Boolean) {
    Page(page: $page, perPage: $perPage) {
      pageInfo {
        total
        currentPage
        lastPage
        hasNextPage
        perPage
      }
      media(search: $search, type: $type, isAdult: $isAdult) {
        id
        idMal
        title {
          romaji
          english
          native
          userPreferred
        }
        type
        format
        status
        description
        startDate {
          year
          month
          day
        }
        endDate {
          year
          month
          day
        }
        episodes
        duration
        coverImage {
          extraLarge
          large
          medium
          color
        }
        bannerImage
        genres
        averageScore
        popularity
        isAdult
        nextAiringEpisode {
          airingAt
          timeUntilAiring
          episode
        }
      }
    }
  }
`;

// Media by ID query
export const MEDIA_QUERY = `
  query ($id: Int) {
    Media(id: $id) {
      id
      idMal
      title {
        romaji
        english
        native
        userPreferred
      }
      type
      format
      status
      description
      startDate {
        year
        month
        day
      }
      endDate {
        year
        month
        day
      }
      episodes
      duration
      coverImage {
        extraLarge
        large
        medium
        color
      }
      bannerImage
      genres
      averageScore
      popularity
      isAdult
      nextAiringEpisode {
        airingAt
        timeUntilAiring
        episode
      }
      relations {
        edges {
          node {
            id
            title {
              userPreferred
            }
            coverImage {
              medium
            }
          }
          relationType
        }
      }
    }
  }
`;
