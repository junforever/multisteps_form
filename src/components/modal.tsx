import { Dialog, DialogPanel, DialogTitle, DialogBackdrop } from '@headlessui/react';
import { Button } from '@/components/button';

export interface ModalProps {
  title: string;
  message: string;
  closeButtonLabel: string;
  modalOpen: boolean;
  handleModalClose: () => void;
}
export function Modal({
  modalOpen,
  title,
  message,
  closeButtonLabel,
  handleModalClose,
}: ModalProps) {
  return (
    <Dialog
      open={modalOpen}
      as="div"
      className="relative z-10 focus:outline-none"
      onClose={handleModalClose}
    >
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/5 transition duration-300 ease-out data-closed:opacity-0"
      />
      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          <DialogPanel
            transition
            className="w-full max-w-md rounded-xl bg-white/5 p-6 backdrop-blur-2xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
          >
            <DialogTitle as="h3" className="text-slack-purple text-base/7 font-bold">
              {title}
            </DialogTitle>
            <p className="text-slack-purple mt-2 text-sm/6">{message}</p>
            <div className="mt-4">
              <Button variant="slack" onClick={handleModalClose} data-autofocus>
                {closeButtonLabel}
              </Button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
