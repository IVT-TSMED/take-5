# Take 5

Pre-job risk assessment / JHA for In Vitro Technologies technicians.

The browser version is published at https://ivt-tsmed.github.io/take-5/ (`index.html`). It can be installed from the browser, and completed assessments stay in that browser. See [Automatic email](#automatic-email-browser-version) for how it sends.

The Android project in this folder is the same Take 5 on a phone.

## Included

- Job, site and sterile-services equipment details
- Hospital/CSSD hazard and control checklists
- Readiness questions
- Site/hazard photos
- GPS coordinates and automatic timestamps
- Finger signature
- Branded PDF report
- Email hand-off to Outlook/Gmail with the PDF and photos attached
- Completed Take 5 history stored on the device

## Automatic email (browser version)

**Complete & send** emails the Take 5 and its PDF to `take5@invitro.com.au`. The email is sent from `ivt.take5@gmail.com` by a Google Apps Script, `mail/Code.gs`. No password is stored in the page.

Set up the script once, signed in to Google as `ivt.take5@gmail.com`:

1. Open https://script.google.com and choose **New project**.
2. Replace the contents of `Code.gs` with `mail/Code.gs` from this folder, then save.
3. Choose **Deploy → New deployment**, and pick the type **Web app**.
4. Set **Execute as** to **Me** and **Who has access** to **Anyone**, then click **Deploy** and allow the access Google asks for.
5. Copy the **Web app** link, which ends in `/exec`.
6. Paste that link into `MAIL_URL` in `index.html`, then publish.

Opening the link in a browser shows "Take 5 mail is running." when the deployment is live.

After any later change to `mail/Code.gs`, paste it into the script again and choose **Deploy → Manage deployments → Edit → New version**. The link stays the same.

While `MAIL_URL` is empty, **Complete & send** opens the technician's own email app instead, with the PDF attached on a phone or downloaded on a computer.

If the email cannot be sent, for example with no reception, the Take 5 is saved as "Not yet emailed" and the app sends it the next time it is open with a connection. A free Gmail account can send about 100 emails a day through Apps Script.

The inbox address is set in two places: `INBOX` in `index.html` (shown to the technician) and `TAKE5_INBOX` in `mail/Code.gs` (where the email goes).

## Configure the monitored inbox (Android)

Set `MONITORED_INBOX` in:

`app/src/main/java/au/com/invitro/take5/AppConfig.kt`

It is currently set to `david.bailey@invitro.com.au`.

## Build

Open this folder in Android Studio, or run:

```powershell
$env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"
.\gradlew.bat assembleDebug
```

The installable development APK is written to:

`app/build/outputs/apk/debug/Take5-app-debug.apk`

## Sending

Completing an assessment saves it on the device, generates the PDF, and opens the technician's email app with the monitored inbox, subject, report summary, PDF and photos filled in. The technician must tap **Send** in Outlook/Gmail.

The history shows that an email was *prepared*; Android email apps do not report whether the user actually sent it.

## Privacy

Take 5s, signatures and photos are held in app-private device storage and excluded from Android cloud backup/device transfer. Deleting the app removes the local history. Copies already sent by email are unaffected.
