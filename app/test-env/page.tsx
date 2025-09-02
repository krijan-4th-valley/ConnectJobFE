import React from 'react';

export default function TestEnvPage(): JSX.Element {
  return (
    <div>
      ENV is {process.env.NEXT_PUBLIC_ENVIRONMENT} <br/>
    </div>
  );
}
