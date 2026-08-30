import { useParams } from "react-router-dom";
import { getPost } from "@/data/writing";
import PostLayout from "@/components/writing/PostLayout";
import NotFound from "./NotFound";

const WritingPost = () => {
  const { slug } = useParams();
  const post = slug ? getPost(slug) : undefined;
  if (!post) return <NotFound />;
  const { meta, Component } = post;
  return (
    <PostLayout meta={meta}>
      <Component />
    </PostLayout>
  );
};

export default WritingPost;
