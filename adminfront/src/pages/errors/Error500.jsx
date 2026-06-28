import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';

export const Error500 = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center select-none">
      <div className="max-w-md flex flex-col items-center gap-5">
        <h1 className="font-display font-black text-8xl text-red-500 leading-none">500</h1>
        <div>
          <h2 className="text-xl font-bold text-text-main">Internal Server Error</h2>
          <p className="text-xs text-muted-main mt-2">
            The server encountered an unexpected error and could not complete your request. Please try again later.
          </p>
        </div>
        <Link to="/">
          <Button variant="primary" size="sm">Return Dashboard</Button>
        </Link>
      </div>
    </div>
  );
};

export default Error500;
