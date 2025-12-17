import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "../components/Header";
import Layout from "../components/Layout";
import Sidebar from "../components/Sidebar";
import useBlogShellData from "../hooks/useBlogShellData";
import { ApiError, getPostById } from "../services/api";
import NotFound from "./NotFound";

export default function Post() {
  const { id } = useParams();
  const { profile, popularPosts, tags, loading: shellLoading, error: shellError } = useBlogShellData();
  const [post, setPost] = useState(null);
  const [postLoading, setPostLoading] = useState(true);
  const [postError, setPostError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function loadPost() {
      setPostLoading(true);
      setPostError(null);
      try {
        const data = await getPostById(id);
        if (!isMounted) return;
        setPost(data);
      } catch (err) {
        if (!isMounted) return;
        setPost(null);
        setPostError(err);
      } finally {
        if (isMounted) {
          setPostLoading(false);
        }
      }
    }

    loadPost();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (postLoading || shellLoading) {
    return <div className="page-state">Loading post…</div>;
  }

  if (postError instanceof ApiError && postError.status === 404) {
    return <NotFound />;
  }

  if (postError || shellError) {
    const message = postError?.message || shellError;
    return (
      <div className="page-state page-state--error">
        <p>{message}</p>
        <Link className="btn btn-outline btn-readmore" to="/">
          ← Back to blog
        </Link>
      </div>
    );
  }

  if (!post) {
    return <NotFound />;
  }

  return (
    <>
      <Header profile={profile} />
      <Layout
        left={
          <article className="blog-card" data-post-id={post.id}>
            <figure className="card-media">
              <img src={post.imageUrl} alt="Blog cover" />
            </figure>
            <div className="card-body">
              <header className="card-header">
                <h2 className="post-title">{post.title}</h2>
                <p className="post-meta">
                  <span className="meta-desc">{post.descPrefix}</span>
                  <span className="meta-date">{post.date}</span>
                </p>
              </header>
              <p className="card-excerpt">{post.content}</p>
              <Link className="btn btn-outline btn-readmore" to="/">
                ← Back to blog
              </Link>
            </div>
          </article>
        }
        right={
          <Sidebar
            profile={profile}
            popularPosts={popularPosts}
            tags={tags}
            activeTag={null}
            onTagSelect={() => {}}
          />
        }
      />
    </>
  );
}
