import FairEvent from "~/screens/FairEvent";

interface FairEventPageProps {
  params: {
    fairEventId: string;
  };
}

export default function FairEventPage({ params }: FairEventPageProps): JSX.Element {
  return <FairEvent />;
}
