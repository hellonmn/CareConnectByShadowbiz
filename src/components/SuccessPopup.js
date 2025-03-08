import React from "react";
import Lottie from "react-lottie";
import successAnimation from "../success_popup_animation.json"; // Lottie file JSON
// import "./SuccessPopup.css"; // Import CSS for animations

const SuccessPopup = ({ show, onClose, message }) => {
  const defaultOptions = {
    loop: false,
    autoplay: true,
    animationData: successAnimation,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  return (
    <>
      {show && (
        <div className="fixed top-0 left-0 flex items-center justify-center w-full h-full bg-black bg-opacity-50">
          <div className="popup-animation bg-white rounded-2xl p-6 flex flex-col items-center">
            <Lottie options={defaultOptions} height={150} width={150} />
            <p className="text-lg font-semibold text-gray-600 mt-4">
              {message}
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default SuccessPopup;
