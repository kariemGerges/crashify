import { redirect } from 'next/navigation';

// The old quote request form is offline.
// Visitors are sent to the contact page until the new booking form is ready.
export default function RequestAssessmentPage() {
    redirect('/pages/contact');
}
