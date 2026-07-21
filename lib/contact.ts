// Central contact details for dishacloud / ClinicOS.

export const EMAIL = "admindishacloud@gmail.com";

export const PHONE_DISPLAY = "+91 63828 30617";
export const PHONE_TEL = "tel:+916382830617";

/** Opens the Gmail web compose window pre-addressed to the studio inbox. */
export const GMAIL_DEMO =
  "https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=" +
  encodeURIComponent(EMAIL) +
  "&su=" +
  encodeURIComponent("Demo request — ClinicOS by dishacloud") +
  "&body=" +
  encodeURIComponent(
    "Hi dishacloud team,\n\nI'd like to book a ClinicOS demo.\n\n" +
      "Name:\nClinic / Hospital:\nCity:\nPhone:\n\nThanks!"
  );
