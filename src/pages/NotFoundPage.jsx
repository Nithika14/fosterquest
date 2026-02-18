import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <Card className="max-w-md mx-auto text-center space-y-3">
        <h1 className="font-display text-3xl font-semibold text-slate-50">
          Lost in the quest?
        </h1>
        <p className="text-sm text-slate-300">
          This page doesn&apos;t exist, but your learning journey is just one click away.
        </p>
        <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Button onClick={() => navigate('/app/dashboard')}>Go to dashboard</Button>
          <Button variant="secondary" onClick={() => navigate('/')}>
            Back to welcome screen
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default NotFoundPage;

