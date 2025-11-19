
import React, { Suspense } from 'react';
import EventPageClient from './EventPageClient';

const EventPage = () => {
  return (
    <Suspense fallback={<div>Loading Events....</div>}>
      <EventPageClient />
    </Suspense>
  );
};

export default EventPage;