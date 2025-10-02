"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "./redux";
import { setUser, clearUser, setLoading } from "../store/authSlice";
import { useGetCurrentUserQuery, useLogoutMutation } from "../api/authApi";

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, isLoading } = useAppSelector(
    (state) => state.auth
  );

  const {
    data: currentUser,
    error,
    isLoading: isUserLoading,
  } = useGetCurrentUserQuery();

  const [logoutMutation] = useLogoutMutation();

  useEffect(() => {
    if (currentUser?.data) {
      dispatch(setUser(currentUser.data));
    } else if (error) {
      dispatch(clearUser());
    }
  }, [currentUser, error, dispatch]);

  useEffect(() => {
    dispatch(setLoading(isUserLoading));
  }, [isUserLoading, dispatch]);

  const logout = async () => {
    try {
      await logoutMutation().unwrap();
    } catch {
      // Even if logout API fails, we should clear local state
    } finally {
      // Always clear user state and reset API cache
      dispatch(clearUser());
    }
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    logout,
  };
};
