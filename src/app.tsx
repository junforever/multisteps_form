// app.tsx
import { useCallback, useState, useEffect } from 'react';

import { Formity, type OnReturn } from '@formity/react';

import { End } from '@/components/end';

import { useTurnstile } from '@/hooks/useTurnstile';
import { schema, type Values, type Params } from '@/schema';

import type { Status } from '@/types';

export default function App() {
  const [status, setStatus] = useState<Status>({
    type: 'formity',
    moving: false,
    submitting: false,
  });

  const turnstile = useTurnstile();

  useEffect(() => {
    if (turnstile.isLoaded && !turnstile.token && !turnstile.error) {
      turnstile.execute();
    }
  }, [turnstile.isLoaded, turnstile.token, turnstile.error]);

  const onReturn = useCallback<OnReturn<Values>>(async output => {
    if (!turnstile.token) {
      turnstile.execute();
      //TODO: agregar el alert y quitar el console
      console.log('Captcha token vacio, recargando...');
      return;
    }

    setStatus({ type: 'formity', moving: false, submitting: true });

    // Show output in the console
    console.log(output);

    // Simulate a network request
    await new Promise(resolve => setTimeout(resolve, 2000));

    setStatus({ type: 'end' });
  }, []);

  if (status.type === 'end') {
    return <End />;
  }

  return (
    <>
      <Formity<Values, object, Params>
        schema={schema}
        params={{ status, onChangeStatus: status => setStatus(status), turnstile }}
        onReturn={onReturn}
      />
    </>
  );
}
