import JobFormComplete from "~/screens/JobFormComplete";

interface JobFormCompletePageProps {
  params: {
    id: string;
  };
}

export default function JobFormCompletePage({ params }: JobFormCompletePageProps): JSX.Element {
  return <JobFormComplete />;
}
