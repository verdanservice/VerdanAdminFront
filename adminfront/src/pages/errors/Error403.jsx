import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';

export const Error403 = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center select-none">
      <div className="max-w-md flex flex-col items-center gap-5">
        <h1 className="font-display font-black text-8xl text-amber-500 leading-none">403</h1>
        <div>
          <h2 className="text-xl font-bold text-text-main">Access Forbidden</h2>
          <p className="text-xs text-muted-main mt-2">
            You do not have the required access permissions or roles to view this administrative resource.
          </p>
        </div>
        <Link to="/">
          <Button variant="primary" size="sm">Return Dashboard</Button>
        </Link>
      </div>
    </div>
  );
};

export default Error403;
