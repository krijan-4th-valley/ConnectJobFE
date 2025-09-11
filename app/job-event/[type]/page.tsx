import JobEvent from "~/screens/JobEventScreen";

interface JobEventPageProps {
  params: {
    type: string;
  };
}

export default function JobEventPage({
  params,
}: JobEventPageProps): JSX.Element {
  return <JobEvent type={params.type} />;
}
