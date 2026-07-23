// Central contact details for dishacloud / ClinicOS.

export const EMAIL = "admindishacloud@gmail.com";

export const PHONE_DISPLAY = "+91 63828 30617";
export const PHONE_TEL = "tel:+916382830617";

/** Social */
export const INSTAGRAM = "https://www.instagram.com/dishacloud";
export const INSTAGRAM_HANDLE = "@dishacloud";

/** Builds a Gmail web-compose URL pre-addressed to the studio inbox. */
const compose = (subject: string, body: string) =>
  "https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=" +
  encodeURIComponent(EMAIL) +
  "&su=" +
  encodeURIComponent(subject) +
  "&body=" +
  encodeURIComponent(body);

/** ClinicOS product demo request. */
export const GMAIL_DEMO = compose(
  "Demo request — ClinicOS by dishacloud",
  "Hi dishacloud team,\n\nI'd like to book a ClinicOS demo.\n\n" +
    "Name:\nClinic / Hospital:\nCity:\nPhone:\n\nThanks!"
);

/** General project / new-build enquiry. */
export const GMAIL_CONTACT = compose(
  "Project enquiry — dishacloud",
  "Hi dishacloud team,\n\nI'd like to talk about building a product.\n\n" +
    "Name:\nCompany:\nWhat you want to build:\nWeb / Mobile / AI:\nTimeline:\n\nThanks!"
);

/** Training / course enquiry. */
export const GMAIL_TRAINING = compose(
  "Training enquiry — dishacloud",
  "Hi dishacloud team,\n\nI'm interested in your training programs.\n\n" +
    "Name:\nBackground (student / working / fresher):\nCourse of interest " +
    "(MERN / MEAN / Mobile / Gen AI / AWS & CI-CD / Git):\nMode (online / offline):\n\nThanks!"
);
