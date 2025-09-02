import BlogsDetailForEmployersScreen from "~/screens/BlogsDetailForEmployersScreen";

interface BlogsDetailForEmployersPageProps {
  params: {
    id: string;
  };
}

export default function BlogsDetailForEmployersPage({ params }: BlogsDetailForEmployersPageProps): JSX.Element {
  return <BlogsDetailForEmployersScreen />;
}
