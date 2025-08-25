import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Home, Error404 } from './pages';
import { Loader } from './components/shared';
import Layout from './components/Layout';
import SignUp from './pages/SignUp';
import Login from './pages/Login';
import Forgot from './pages/ForgotPassword';
import ProductPage from './components/Products/produuctPage';
import PaymentPage from "./components/PaymentPage";
const ProductView = React.lazy(() => import('./pages/ProductView'));

const AppWithRouting = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout component={<Home />} />} />
      <Route path="/signup" element={<SignUp/>}/> 
      <Route path="/login" element={<Login/>}/> 
      <Route path="/forgot" element={<Forgot/>}/> 
      <Route path="/product" element={<Layout component={<ProductPage/>}/>}/> 
      <Route
        path="/prn/:name/prid/:id"
        element={
          <Suspense fallback={<Loader fullscreen />}>
            <Layout component={<ProductView />} />
          </Suspense>
        }
      />
      <Route
        path="/not-found"
        element={<Layout noFooter={true} component={<Error404 />} />}
      />
      <Route
        path="*"
        element={<Layout noFooter={true} component={<Error404 />} />}
      />

    <Route path="/payment" element={<PaymentPage />} />
    </Routes>
  );
};

export default AppWithRouting;
