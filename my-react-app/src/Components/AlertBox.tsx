import React from "react";

interface AlertBoxProps {
  children: React.ReactNode;
  onClose: () => void;
}

const AlertBox: React.FC<AlertBoxProps> = ({ children, onClose }) => {
  return (
    <div
      className="alert alert-primary alert-dismissible fade show"
      role="alert"
    >
      {children}
      <button
        type="button"
        className="btn-close"
        aria-label="Close"
        onClick={onClose}
      />
    </div>
  );
};

export default AlertBox;