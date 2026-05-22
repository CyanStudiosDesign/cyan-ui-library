import { toastMessage } from "../../blocks/footer/data/data";

const ToastUi = () => {
  return (
    <>
      <div
        className="bg-zinc-800  p-4  rounded-3xl shadow-xl  fixed top-5 right-5 flex items-center justify-center cursor-default border border-white/20
    "
      >
        <div className="text-white ">{toastMessage}</div>
      </div>
    </>
  );
};

export default ToastUi;
