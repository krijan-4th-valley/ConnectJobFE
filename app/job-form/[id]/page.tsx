import JobForm from "~/screens/JobForm";

interface JobFormPageProps {
  params: {
    id: string;
  };
}

export default function JobFormPage({ params }: JobFormPageProps): JSX.Element {
  return <JobForm />;
}
