import React from "react";
import Button2 from "@/components/common/Button2";

const Heading = ({
  title = "Today's",
  description = "Flash Sales",
  showDescription = true,
}) => {
  return (
    <div className="flex flex-col items-start gap-y-4 md:gap-y-6">
      <Button2>{title}</Button2>
      {showDescription && description && (
        <h1 className="font-inter font-semibold text-[28px] md:text-[36px] text-text_black000000 capitalize leading-tight">
          {description}
        </h1>
      )}
    </div>
  );
};

export default Heading;
