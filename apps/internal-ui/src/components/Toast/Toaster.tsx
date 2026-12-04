import { Toaster as ReactHotToaster } from 'react-hot-toast';

import {
  TOASTER_CONTAINER_CLASS_NAME,
  TOASTER_CONTAINER_STYLE,
} from '@/components/Toast/constants';

const Toaster = () => {
  return (
    <ReactHotToaster
      containerClassName={TOASTER_CONTAINER_CLASS_NAME}
      containerStyle={TOASTER_CONTAINER_STYLE}
    />
  );
};

export default Toaster;
