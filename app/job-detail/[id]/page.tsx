import JobDetail from "~/screens/JobDetail";

interface JobDetailPageProps {
  params: {
    id: string;
  };
}

export default function JobDetailPage({ params }: JobDetailPageProps): JSX.Element {
  return <JobDetail />;
}
