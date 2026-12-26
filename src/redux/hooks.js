"use client";

import { useDispatch, useSelector } from "react-redux";
import { pushToast } from "@/redux/slices/toastSlice";

export const useAppDispatch = useDispatch;
export const useAppSelector = useSelector;

export const useToast = () => {
  const dispatch = useAppDispatch();
  return (message, type = "success", title = "") =>
    dispatch(pushToast({ message, type, title }));
};
