import JobEvent from "~/screens/JobEvent";

interface JobEventPageProps {
  params: {
    type: string;
  };
}

export default function JobEventPage({
  params,
}: JobEventPageProps): JSX.Element {
  return <JobEvent />;
}
