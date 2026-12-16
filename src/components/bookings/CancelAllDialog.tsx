import { Button, Modal } from "../ui";

/** Not in the design: cancelling every call refunds people, so it asks first. */
export function CancelAllDialog({ count, onClose, onConfirm }: { count: number; onClose: () => void; onConfirm: () => void }) {
  return (
    <Modal label="Cancel all upcoming calls" onClose={onClose} className="max-w-[440px] p-6">
      <h2 className="text-[18px] leading-7 font-semibold">Cancel all upcoming calls?</h2>
      <p className="mt-2 text-[14px] leading-5 text-body">
        {count === 1 ? "1 call" : `${count} calls`} will be cancelled and everyone gets a full refund.
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2.5 text-[14px]">
        <Button variant="light" className="h-[42px]" onClick={onClose}>
          Keep calls
        </Button>
        <Button variant="danger" className="h-[42px]" onClick={onConfirm}>
          Cancel calls
        </Button>
      </div>
    </Modal>
  );
}
