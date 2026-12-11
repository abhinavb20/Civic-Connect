<<<<<<< HEAD
import React from "react";
import { Navigate, Route, Routes } from "react-router";
import GuestHome from "../Guest/Pages/GuestHome/GuestHome";
import AdminHome from "../Admin/Pages/AdminHome/AdminHome";
import UserHome from "../User/Pages/UserHome/UserHome";
import AuthorityHome from "../Authority/Pages/AuthorityHome/AuthorityHome";
import NotFound from "../ui/NotFound";
import InlineNotFound from "../ui/InlineNotFound";

const ROLE_KEYS = {
  admin: "adminId",
  user: "userId",
  authority: "authorityId",
};

const RequireRole = ({ role, children }) =>
  sessionStorage.getItem(ROLE_KEYS[role]) ? children : <Navigate to="/login" replace />;

const MainRoutes = () => {
  return (
    <Routes>
      <Route
        path="admin/*"
        element={
          <RequireRole role="admin">
            <AdminHome />
          </RequireRole>
        }
      />
      <Route
        path="user/*"
        element={
          <RequireRole role="user">
            <UserHome />
          </RequireRole>
        }
      />
      <Route
        path="authority/*"
        element={
          <RequireRole role="authority">
            <AuthorityHome />
          </RequireRole>
        }
      />
      <Route path="/*" element={<GuestHome />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default MainRoutes;
=======
import React from 'react'
import { Route, Routes } from 'react-router'

import GuestHome from '../Guest/Pages/GuestHome/GuestHome'
import AdminHome from '../Admin/Pages/AdminHome/AdminHome'
import UserHome from '../User/Pages/UserHome/UserHome'

// We will create AuthorityHome soon
import AuthorityHome from '../Authority/Pages/AuthorityHome/AuthorityHome'

const MainRoutes = () => {
    return (
        <div>
            <Routes>
                <Route path='admin/*' element={<AdminHome />} />
                <Route path='/*' element={<GuestHome />} />
                <Route path='user/*' element={<UserHome />} />
                <Route path='authority/*' element={<AuthorityHome />} />
            </Routes>
        </div>
    )
}

export default MainRoutes
>>>>>>> 0d813fcd473bbb3f13d2e7a1ba371088265f5a45
