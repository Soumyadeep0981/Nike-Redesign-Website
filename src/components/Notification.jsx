import React from 'react';
import { CheckCircleIcon, ExclamationTriangleIcon } from '@heroicons/react/24/solid';

const notificationTypes = {
  success: {
    icon: <CheckCircleIcon className="h-6 w-6 mr-3" />,
    style: 'bg-green-500 text-white',
  },
  warning: {
    icon: <ExclamationTriangleIcon className="h-6 w-6 mr-3" />,
    style: 'bg-yellow-500 text-black',
  },
};

const Notification = ({ message, show, type = 'success' }) => {
  const { icon, style } = notificationTypes[type] || notificationTypes.success;
  return (
    <div
      className={`fixed bottom-5 right-5 z-50 flex items-center p-4 rounded-lg shadow-lg transition-transform duration-500 ease-in-out ${style} ${show ? 'translate-x-0' : 'translate-x-[calc(100%+2rem)]'}`}
      role="alert"
    >
      {icon}
      <span>{message}</span>
    </div>
  );
};

export default Notification;