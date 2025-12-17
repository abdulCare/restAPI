import { Link } from "react-router-dom";
import Header from "../components/Header";
import Layout from "../components/Layout";
import Sidebar from "../components/Sidebar";
import useBlogShellData from "../hooks/useBlogShellData";

export default function NotFound() {
  const { profile, popularPosts, tags, loading, error } = useBlogShellData();

  if (loading) {
    return <div className="page-state">Loading…</div>;
  }

  if (error) {
    return (
      <div className="page-state page-state--error">
        <p>{error}</p>
        <Link className="btn btn-outline" to="/">
          ← Back to blog
        </Link>
      </div>
    );
  }

  return (
    <>
      <Header profile={profile} />
      <Layout
        left={
          <div className="blog-card">
            <div className="card-body">
              <h2>Not Found</h2>
              <p>The page you were looking for does not exist.</p>
              <Link className="btn btn-outline" to="/">
                ← Back to blog
              </Link>
            </div>
          </div>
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
