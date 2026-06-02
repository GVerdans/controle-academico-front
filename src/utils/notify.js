import { toast } from 'react-toastify';

export const createUserOk = (msg) => {
  toast.success(msg);
};

export const createUserError = (msg) => {
  toast.error(msg);
};

export const notifyInfo = (msg) => {
  toast.info(msg);
};
