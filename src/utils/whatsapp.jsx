// Mudra Academy WhatsApp number (include country code, no + or spaces)
export const WHATSAPP_NUMBER = '919876543210'; // Replace with actual number
export const ADMIN_WHATSAPP = '919876543210';

export function openWhatsApp(message, number = WHATSAPP_NUMBER) {
  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/${number}?text=${encoded}`;
  window.open(url, '_blank');
}

export function registrationMessage(courseName = '') {
  return `Hello Mudra Academy! 🎵

I would like to enroll in your academy.

*Student Name:*
*Age:*
*Course Interested:* ${courseName || ''}
*Preferred Timing:*
*Location:*
*Parent Contact Number:*

Please guide me on the next steps. Thank you!`;
}

export function demoMessage(courseName = '') {
  return `Hello Mudra Academy! 👋

I would like to *book a FREE demo class*.

*Name:*
*Mobile:*
*Course:* ${courseName || ''}
*Preferred Date & Time:*

Looking forward to hearing from you!`;
}

export function counselorMessage() {
  return `Hello Mudra Academy! 🙏

I would like to *speak with a counselor* about your courses.

*Name:*
*Contact:*
*Query:*

Please connect me at your earliest convenience. Thank you!`;
}

export function confirmationMessage(studentName, courseName) {
  return `🎉 *Welcome to Mudra Academy, ${studentName}!*

Thank you for registering for *${courseName}* classes.

Our team will contact you within 24 hours to:
✅ Confirm your batch timing
✅ Share fee details
✅ Schedule your FREE demo class

For any queries, reply to this message anytime.

🎵 _Mudra Academy — Where Talent Meets Passion_`;
}
