import React from "react";
import { IoWarningOutline } from "react-icons/io5";

const ErrorState = ({
  title = "Something went wrong",
  message = "We couldn't load this content. Please try again.",
  onRetry,
}) => {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-lg border border-[#DB4444]/25 bg-[#DB4444]/5 px-6 py-12 text-center"
    >
      <span className="mb-3 text-4xl text-[#DB4444]">
        <IoWarningOutline />
      </span>
      <h2 className="text-lg font-semibold font-popins">{title}</h2>
      <p className="mt-2 max-w-md text-sm text-gray-600">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 cursor-pointer rounded bg-[#DB4444] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#c23535]"
        >
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorState;
