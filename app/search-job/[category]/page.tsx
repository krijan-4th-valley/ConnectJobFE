import SearchJob from "~/screens/SearchJob";

interface SearchJobCategoryPageProps {
  params: {
    category: string;
  };
}

export default function SearchJobCategoryPage({ params }: SearchJobCategoryPageProps): JSX.Element {
  return <SearchJob />;
}
