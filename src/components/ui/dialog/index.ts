export {
  default,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./Dialog";
export type {
  DialogCloseProps,
  DialogContentProps,
  DialogProps,
  DialogTriggerProps,
} from "./Dialog";

/** @deprecated Use the composable Dialog primitives. */
export { default as Modal, default as ModalUi } from "./Modal";
/** @deprecated Use Dialog. */
export { Dialog as DialogUi } from "./Dialog";
export type { ModalProps } from "./Modal";
