import { useEffect, useState } from "react";
import { getProfile, getPopularPosts, getTags } from "../services/api";

export default function useBlogShellData() {
  const [state, setState] = useState({
    profile: null,
    popularPosts: [],
    tags: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    let isMounted = true;

    async function loadShellData() {
      try {
        const [profileData, popularPostsData, tagsData] = await Promise.all([
          getProfile(),
          getPopularPosts(),
          getTags(),
        ]);

        if (!isMounted) return;

        setState({
          profile: profileData,
          popularPosts: popularPostsData,
          tags: tagsData,
          loading: false,
          error: null,
        });
      } catch (err) {
        if (!isMounted) return;
        setState((prev) => ({
          ...prev,
          loading: false,
          error: err.message || "Failed to load blog data",
        }));
      }
    }

    loadShellData();

    return () => {
      isMounted = false;
    };
  }, []);

  return state;
}
