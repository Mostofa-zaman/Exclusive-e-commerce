import React from "react";
import Link from "next/link";
import { IoCartOutline } from "react-icons/io5";

const EmptyState = ({
  title = "Nothing here yet",
  description = "Explore our catalog to find something you love.",
  actionLabel = "Browse Products",
  actionHref = "/product",
  onAction,
  icon,
}) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-black/15 bg-[#FAFAFA] px-6 py-14 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#DB4444]/10 text-3xl text-[#DB4444]">
        {icon || <IoCartOutline />}
      </div>
      <h2 className="text-lg font-semibold font-popins sm:text-xl">{title}</h2>
      <p className="mt-2 max-w-md text-sm text-gray-600">{description}</p>
      {actionLabel && (onAction || actionHref) && (
        onAction ? (
          <button
            type="button"
            onClick={onAction}
            className="mt-6 cursor-pointer rounded bg-[#DB4444] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#c23535]"
          >
            {actionLabel}
          </button>
        ) : (
          <Link
            href={actionHref}
            className="mt-6 rounded bg-[#DB4444] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#c23535]"
          >
            {actionLabel}
          </Link>
        )
      )}
    </div>
  );
};

export default EmptyState;
