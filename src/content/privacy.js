import {
  APP_NAME,
  PACKAGE_NAME,
  DEVELOPER_NAME,
  CONTACT_EMAIL,
  PRIVACY_POLICY_URL,
  LAST_UPDATED,
  SUPPORTED_PLATFORMS,
  SERVICES_CONFIG
} from './config';

export const privacyContent = {
  title: "Privacy Policy",
  subtitle: `This Privacy Policy is the official privacy policy for the ${APP_NAME} Android application (${PACKAGE_NAME}), developed and published by ${DEVELOPER_NAME}. It explains how ${APP_NAME} collects, uses, stores, and shares user and device data, and the types of parties that receive that data.`,
  lastUpdated: LAST_UPDATED,
  appName: APP_NAME,
  packageName: PACKAGE_NAME,
  developerName: DEVELOPER_NAME,
  operator: DEVELOPER_NAME,
  contactEmail: CONTACT_EMAIL,
  policyUrl: PRIVACY_POLICY_URL,

  architectureSummary: [
    {
      step: "1",
      title: "User Inputs URL",
      desc: `You submit a publicly accessible media link inside the ${APP_NAME} (${PACKAGE_NAME}) Android app.`
    },
    {
      step: "2",
      title: "FastAPI Backend Request",
      desc: "The app transmits the link over HTTPS to our FastAPI backend service to inspect available media formats."
    },
    {
      step: "3",
      title: "yt-dlp Extraction",
      desc: "Our server runs the open-source yt-dlp engine to resolve downloadable video and audio streams."
    },
    {
      step: "4",
      title: "Temporary Processing",
      desc: "When stream merging or formatting is needed, media is temporarily processed on the backend server."
    },
    {
      step: "5",
      title: "Media Delivery",
      desc: "The processed media payload is transmitted back to your Android device."
    },
    {
      step: "6",
      title: "Local Device Storage",
      desc: "The app saves the final video file locally to your device Gallery / MediaStore (Movies/Video Downloader)."
    }
  ],

  sections: [
    {
      id: "who-we-are",
      title: "1. App & Developer Identification",
      content: [
        `This Privacy Policy applies to the ${APP_NAME} mobile application (${PACKAGE_NAME}), developed and published by ${DEVELOPER_NAME} ("we", "us", or "our").`,
        `Application Name: ${APP_NAME}`,
        `Android Package Name: ${PACKAGE_NAME}`,
        `Developer / Publisher: ${DEVELOPER_NAME}`,
        `Developer Contact Email: ${CONTACT_EMAIL}`,
        `This Privacy Policy applies specifically to ${APP_NAME} (${PACKAGE_NAME}) and covers user privacy for that app. ${DEVELOPER_NAME} is the developer named for this application. Privacy questions can be sent to ${CONTACT_EMAIL}.`
      ]
    },
    {
      id: "what-the-app-does",
      title: "2. What the Application Does",
      content: [
        `${APP_NAME} (${PACKAGE_NAME}) is a utility application for Android developed by ${DEVELOPER_NAME} using the Flutter framework. It provides two core features:`,
      ],
      list: [
        `Online Video Retrieval: Accepts user-submitted public media links, resolves available formats via our remote FastAPI and yt-dlp backend service, and saves the downloaded video to your Android device storage.`,
        `On-Device WhatsApp Status Saver: Allows you to view and save WhatsApp or WhatsApp Business status images and videos locally on your device after you explicitly grant folder access through Android's Storage Access Framework (SAF) or storage permissions. Status media is processed strictly on your device and is never uploaded to our servers.`
      ]
    },
    {
      id: "information-collected",
      title: "3. Information Collected and Processed",
      content: [
        `We do not require user accounts, registration, usernames, or passwords to use ${APP_NAME}.`,
        `Depending on the features you use, the application and its integrated third-party SDKs collect or process the following categories of information:`
      ],
      list: [
        `Submitted Media URLs & Format Selections: The exact public URL you paste or enter and the format/quality ID you choose are sent to our backend API solely to retrieve media metadata and generate your download.`,
        `Clipboard Text (User-Initiated Only): When you tap the "Paste" button in the app, ${APP_NAME} reads plain-text content from your device clipboard so you do not have to type the URL manually. The app does not read or transmit clipboard data in the background.`,
        `Network & Connection Metadata: When the app communicates with our FastAPI backend, standard HTTP request metadata (such as your IP address, user-agent, and request timestamps) is processed by the server and cloud hosting infrastructure to deliver the response and protect against abuse.`,
        `Advertising Data (Google AdMob): The app displays banner, app-open, and rewarded interstitial ads via Google Mobile Ads (AdMob), which may automatically collect device identifiers (such as the Google Advertising ID / GAID), IP address (used for coarse geolocation), ad impression/click events, and performance diagnostics.`,
        `Analytics & Crash Diagnostics (Firebase): The app uses Firebase Analytics to log aggregate feature events (such as media info lookups and download start/success/failure/cancellation counts) and Firebase Crashlytics to collect crash stack traces, app version, OS/device model metadata, and Firebase installation IDs.`,
        `Push Notification Tokens (Firebase Cloud Messaging): The app initializes Firebase Cloud Messaging (FCM) and may generate a device registration token to deliver notifications if you grant notification permission.`
      ]
    },
    {
      id: "information-not-collected",
      title: "4. Information We Do Not Collect",
      content: [
        `To be explicit about our data boundaries, ${APP_NAME} (${PACKAGE_NAME}) and ${DEVELOPER_NAME} do NOT collect:`
      ],
      list: [
        `Account credentials, names, physical mailing addresses, phone numbers, or social media login passwords.`,
        `Payment card numbers, banking information, or billing records.`,
        `Contacts, SMS/call logs, calendar entries, microphone audio, camera feed, or precise GPS location.`,
        `Your existing personal photos, videos, or WhatsApp status files—these remain locally on your device and are never uploaded to ${DEVELOPER_NAME} servers.`
      ]
    },
    {
      id: "server-side-processing",
      title: "5. Server-Side Processing Architecture",
      content: [
        `${APP_NAME} uses a client-server architecture for online link downloads:`
      ],
      list: [
        `Mobile Client: The ${APP_NAME} Android app (${PACKAGE_NAME}) handles the user interface, URL submission, ad/analytics SDKs, local Status Saver, and saving downloaded files to your device MediaStore.`,
        `Backend API: A remote FastAPI service receives the URL and selected format ID over HTTPS to inspect streams and manage download jobs.`,
        `Extraction & Merging Engine: The backend executes yt-dlp (and media merging tools where video and audio streams are separate) to assemble a playable file before streaming it back to your device.`
      ],
      callout: {
        type: "important",
        title: "Technical Disclosure: Remote Backend Processing",
        body: `${DEVELOPER_NAME} does NOT claim that online link extraction happens exclusively on your phone. Link resolution and temporary stream assembly are performed on our remote FastAPI backend before the resulting file is delivered to your Android device.`
      }
    },
    {
      id: "how-we-use-information",
      title: "6. How We Use Information",
      content: [
        `Information processed by ${APP_NAME} is used strictly for the following purposes:`
      ],
      list: [
        `Providing Core Functionality: Resolving submitted links, assembling requested media formats, and saving files locally to your device.`,
        `App Stability & Diagnostics: Identifying and fixing crashes, network errors, and extraction failures via Firebase Crashlytics and Firebase Analytics.`,
        `Advertising & Service Sustainability: Displaying ads through Google AdMob to keep the app free to use.`,
        `Notifications & Security: Delivering optional notifications via Firebase Cloud Messaging and defending our backend infrastructure against automated abuse or denial-of-service traffic.`
      ]
    },
    {
      id: "advertising-and-analytics",
      title: "7. Advertising (Google AdMob) & Firebase SDKs",
      content: [
        `${APP_NAME} (${PACKAGE_NAME}) actively integrates third-party Google SDKs. These SDKs operate under Google's own privacy policies and data processing terms:`
      ],
      list: [
        `Google AdMob (google_mobile_ads): Used to display banner, app-open, and rewarded interstitial advertisements. Google and its advertising partners may use the Google Advertising ID, IP address, and app interaction data for ad delivery, frequency capping, fraud prevention, and ad measurement. You can opt out of personalized advertising or reset your Advertising ID in your Android device settings (Settings > Google > Ads). Learn more at https://policies.google.com/technologies/partner-sites.`,
        `Firebase Analytics (firebase_analytics): Used to understand aggregate feature usage (e.g., whether media lookups or downloads succeed or fail) using app-instance identifiers and device telemetry.`,
        `Firebase Crashlytics (firebase_crashlytics): Automatically captures unhandled Flutter and native error stack traces, device state, and crash timestamps to help ${DEVELOPER_NAME} resolve bugs.`,
        `Firebase Cloud Messaging (firebase_messaging): Enables optional push notifications using an anonymous FCM device registration token when notification permission is granted. Learn more about Google/Firebase privacy practices at https://policies.google.com/privacy and https://firebase.google.com/support/privacy.`
      ],
      conditionalNotice:
        SERVICES_CONFIG.enableAdMob || SERVICES_CONFIG.enableFirebaseAnalytics
          ? `Active SDK Disclosure: Google AdMob, Firebase Analytics, Firebase Crashlytics, and Firebase Cloud Messaging are enabled in the current release of ${APP_NAME} (${PACKAGE_NAME}).`
          : `Baseline Configuration: Optional third-party tracking SDKs are currently disabled.`
    },
    {
      id: "device-permissions-and-storage",
      title: "8. Device Permissions & Local Storage",
      content: [
        `${APP_NAME} requests only the Android permissions required for its features:`
      ],
      list: [
        `Internet Access (INTERNET): Required to connect to our FastAPI backend, load advertisements and Firebase services, and view this Privacy Policy and Terms & Conditions.`,
        `Storage & Media Permissions (READ_EXTERNAL_STORAGE, WRITE_EXTERNAL_STORAGE, READ_MEDIA_IMAGES, READ_MEDIA_VIDEO): Used to save downloaded videos to your device's Movies / Gallery folders and, on compatible Android versions, to access status media when requested by you.`,
        `Storage Access Framework (SAF): On Android 11 and higher, the WhatsApp Status Saver uses Android's system folder picker (ACTION_OPEN_DOCUMENT_TREE) so you explicitly select and grant read access only to the status media folder. Saved status files are stored locally in your device Gallery and app-specific external storage.`,
        `Notifications Permission (optional): Requested on Android 13+ if you choose to receive notifications.`
      ]
    },
    {
      id: "third-party-services",
      title: "9. Third-Party Services & Platforms",
      content: [
        `${APP_NAME} allows users to retrieve publicly accessible media from third-party platforms, which may include ${SUPPORTED_PLATFORMS.join(", ")}.`,
        `Disclaimer of Non-Affiliation: ${APP_NAME} (${PACKAGE_NAME}) and ${DEVELOPER_NAME} are independent and are NOT affiliated with, associated with, authorized by, endorsed by, or officially connected with Meta Platforms (Instagram, Facebook, WhatsApp), ByteDance (TikTok), X Corp. (Twitter), LinkedIn, Google LLC, or any of their subsidiaries or affiliates.`,
        `External Platforms & Links: When our backend fetches a URL you submitted, or when you tap an external platform or Play Store link in the app, those third-party services may log network requests or interactions in accordance with their own privacy policies.`
      ]
    },
    {
      id: "data-sharing",
      title: "10. Data Sharing with Third Parties",
      content: [
        `${DEVELOPER_NAME} does not sell, rent, or trade your personal information to data brokers.`,
        `User and device data is shared only with the following types of parties, and only for the purposes described in this Privacy Policy:`
      ],
      list: [
        `Google LLC (AdMob & Firebase): Advertising, analytics, crash diagnostics, and push messaging data processed directly by the Google Mobile Ads and Firebase SDKs.`,
        `Cloud Hosting Providers: Our FastAPI backend and cloud hosting vendor process submitted URLs and HTTP request metadata solely to fulfill active download requests.`,
        `Third-Party Media Hosts: Requested media URLs are contacted by the backend to retrieve the media stream you requested.`,
        `Legal Compliance: If required by applicable law, subpoena, court order, or valid governmental request.`
      ]
    },
    {
      id: "data-storage-and-security",
      title: "11. Data Storage & Security",
      content: [
        `All communication between the ${APP_NAME} Android client and our FastAPI backend API is encrypted in transit using HTTPS / TLS.`,
        `Downloaded videos and saved WhatsApp status files are stored locally on your Android device under Android's MediaStore and scoped storage controls.`,
        `While ${DEVELOPER_NAME} uses commercially reasonable safeguards to protect data in transit and limit backend storage, no internet transmission or electronic storage system can be guaranteed 100% secure.`
      ]
    },
    {
      id: "data-retention-and-deletion",
      title: "12. Data Retention and Deletion",
      content: [
        `Because ${APP_NAME} does not use user accounts, ${DEVELOPER_NAME} does not store user profiles or personal media libraries.`,
      ],
      list: [
        `Backend Temporary Files: Media files generated during a download job are stored temporarily on the backend server only to fulfill the download transfer and are subject to cleanup and ephemeral server lifecycle removal.`,
        `Local Files & Cache: Downloaded videos, saved statuses, and cached previews remain on your device until you delete them in the app/Gallery or uninstall ${APP_NAME}.`,
        `SDK Telemetry & Advertising Data: Data collected by Google AdMob and Firebase is retained according to Google's standard retention schedules. You can reset your Google Advertising ID, opt out of personalized ads, or revoke app permissions at any time in your Android device settings.`,
        `Deletion Requests: If you have questions or wish to request assistance regarding data deletion, contact ${DEVELOPER_NAME} at ${CONTACT_EMAIL}.`
      ]
    },
    {
      id: "childrens-privacy",
      title: "13. Children's Privacy",
      content: [
        `${APP_NAME} (${PACKAGE_NAME}) is not directed to children under the age of 13 (or the applicable age of digital consent in your jurisdiction).`,
        `${DEVELOPER_NAME} does not knowingly collect personal information from children. If you are a parent or guardian and believe that your child has provided personal data or that we have inadvertently processed information from a child, please contact us at ${CONTACT_EMAIL} so we can investigate and take appropriate action.`
      ]
    },
    {
      id: "user-rights-and-choices",
      title: "14. Your Rights & Privacy Controls",
      content: [
        `Depending on your jurisdiction (including GDPR, CCPA/CPRA, or other regional privacy laws), you may have rights to access, correct, delete, or restrict the processing of personal data, as well as the right to opt out of personalized advertising.`,
        `You can exercise practical privacy controls directly on your Android device:`
      ],
      list: [
        `Manage Permissions: Revoke storage, media, or notification permissions at any time in Android Settings > Apps > Video Downloader > Permissions.`,
        `Reset or Delete Advertising ID: Control ad personalization and reset your Advertising ID in Android Settings > Google > Ads.`,
        `Clear App Data or Uninstall: Remove all locally cached files and app preferences by clearing app storage or uninstalling ${APP_NAME}.`,
        `Contact the Developer: Email ${CONTACT_EMAIL} for any privacy-related request.`
      ]
    },
    {
      id: "user-responsibilities",
      title: "15. Lawful Use & Copyright Responsibility",
      content: [
        `You are solely responsible for ensuring that you own or have explicit permission, license, or statutory authority to download and store any media processed through ${APP_NAME}.`
      ]
    },
    {
      id: "changes-to-this-policy",
      title: "16. Changes to This Privacy Policy",
      content: [
        `${DEVELOPER_NAME} may update this Privacy Policy from time to time to reflect app updates, SDK changes, or legal requirements.`,
        `Any updates will be posted on this page (${PRIVACY_POLICY_URL}) with an updated "Last updated" date. We encourage you to review this Privacy Policy periodically.`
      ]
    },
    {
      id: "contact",
      title: "17. Contact Information",
      content: [
        `If you have any questions, concerns, or privacy requests regarding ${APP_NAME}, please contact the developer directly:`,
        `Application Name: ${APP_NAME}`,
        `Package Name: ${PACKAGE_NAME}`,
        `Developer Name: ${DEVELOPER_NAME}`,
        `Email: ${CONTACT_EMAIL}`
      ]
    }
  ]
};
