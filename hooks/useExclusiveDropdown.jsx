"use client";
import { useId } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getActiveDropdownId,
  setActiveDropdownId,
} from "@/store/slices/globalStateSlice";

// Radix won't close a menu when a sibling opens, so open state lives in redux; useId keeps each mount separate.
export function useExclusiveDropdown() {
  const id = useId();
  const dispatch = useDispatch();
  const activeId = useSelector(getActiveDropdownId);

  return {
    open: activeId === id,
    onOpenChange: (open) => dispatch(setActiveDropdownId(open ? id : null)),
  };
}
