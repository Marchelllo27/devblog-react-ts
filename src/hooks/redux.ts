import { useDispatch, useSelector, TypedUseSelectorHook } from "react-redux";
import { AppDispatch, RootState } from "../store/store";


// Use throughout our app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch: () => AppDispatch = useDispatch

// allows to avoid typing "(state: RooState)" in every file when we want to use useSelector
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
