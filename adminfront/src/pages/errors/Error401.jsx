import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';

export const Error401 = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center select-none">
      <div className="max-w-md flex flex-col items-center gap-5">
        <h1 className="font-display font-black text-8xl text-rose-500 leading-none">401</h1>
        <div>
          <h2 className="text-xl font-bold text-text-main">Unauthorized Access</h2>
          <p className="text-xs text-muted-main mt-2">
            Your session token is missing, invalid or has expired. Please sign in again with valid credentials.
          </p>
        </div>
        <Link to="/login">
          <Button variant="primary" size="sm">Go to Login</Button>
        </Link>
      </div>
    </div>
  );
};

export default Error401;
