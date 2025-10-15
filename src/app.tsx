// app.tsx
import { useCallback, useState, useEffect } from 'react';

import { Formity, type OnReturn } from '@formity/react';

import { End } from '@/components/end';

import { useTurnstile } from '@/hooks/useTurnstile';
import { schema, type Values, type Params } from '@/schema';
import { Modal } from '@/components/modal';

import type { Status } from '@/types';

export default function App() {
  const [status, setStatus] = useState<Status>({
    type: 'formity',
    moving: false,
    submitting: false,
  });

  const [modalProps, setModalProps] = useState({
    title: '',
    message: '',
    closeButtonLabel: '',
    modalOpen: false,
    redirectOnClose: '',
  });

  const turnstile = useTurnstile();

  useEffect(() => {
    if (turnstile.isLoaded && !turnstile.token && !turnstile.error) {
      turnstile.execute();
    }
  }, [turnstile.isLoaded, turnstile.token, turnstile.error]);

  const onReturn = useCallback<OnReturn<Values>>(
    async output => {
      const defaultErrorText = 'Error enviando el formulario, por favor intente más tarde';
      let respCode = '';
      try {
        setStatus({ type: 'formity', moving: false, submitting: true });

        if (!turnstile.token) {
          turnstile.execute();
          setModalProps({
            title: 'Procesando Solicitud',
            message:
              'La verificación de bots se está ejecutando, por favor espere un momento y vuelva a intentar enviar el fomulario',
            closeButtonLabel: 'Ok, lo entiendo!',
            modalOpen: true,
            redirectOnClose: '',
          });
          setStatus({ type: 'formity', moving: false, submitting: false });
          return;
        }

        const { turnstileToken, ...formData } = output;

        const resp = await fetch(import.meta.env.VITE_SUBMIT_API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            turnstileToken,
            formId: '14bdd066-c866-4fe3-aa14-31159bfc96cc',
            formData,
          }),
        });

        const respData = await resp.json();

        if (!resp.ok || !respData.success) {
          respCode = respData?.responseCode || '';
          throw new Error(respData.message || defaultErrorText);
        }

        setStatus({ type: 'end' });
      } catch (error) {
        const isError = error instanceof Error;

        setModalProps({
          title: 'Error en el Registro',
          message: isError
            ? error.message === 'Failed to fetch'
              ? defaultErrorText
              : error.message
            : 'Error en el servidor, por favor intente más tarde',
          closeButtonLabel: isError ? 'Ok, lo entiendo!' : 'Ok, lo intentaré más tarde!',
          modalOpen: true,
          redirectOnClose:
            respCode === 'B_CAPTCHA_VALIDATION_FAILED'
              ? ''
              : 'https://www.youtube.com/@vibecodeandflow?sub_confirmation=1',
        });
        setStatus({ type: 'formity', moving: false, submitting: false });
      }
    },
    [turnstile]
  );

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
      <Modal
        title={modalProps.title}
        message={modalProps.message}
        closeButtonLabel={modalProps.closeButtonLabel}
        modalOpen={modalProps.modalOpen}
        handleModalClose={() => {
          setModalProps(prev => ({ ...prev, modalOpen: false }));
          if (modalProps.redirectOnClose) window.location.href = modalProps.redirectOnClose;
        }}
      />
    </>
  );
}
