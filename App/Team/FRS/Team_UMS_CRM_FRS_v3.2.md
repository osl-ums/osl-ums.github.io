# Team UMS CRM — Functional Requirements Specification (FRS)

Version v3.2 · 27 Dec 2026 · Design: Team UMS CRM v3.2.html + সিদ্ধান্ত অনুযায়ী পরিবর্তন (osl-ums.github.io/App/Team/Design/)

## 1 Dashboard

Path: CRM › Dashboard

### ছবি 1.1 — Dashboard — Program Wise (Engineering Admission Program খোলা)

![Dashboard — Program Wise (Engineering Admission Program খোলা)](https://osl-ums.github.io/App/Team/FRS/img/dash.png)

| # | UI Element | Requirement |
|---|---|---|
| 1 | Summary | তিনটা সংখ্যাতেই শুধু চালু (Expired নয়) Conversation ধরা হবে। TOTAL STUDENTS = চালু Conversation-এর Student যোগফল; EFFECTIVE CALLS = তাদের মধ্যে যত Student-এর Call Received হয়েছে; PENDING = TOTAL STUDENTS − EFFECTIVE CALLS (Not Called Yet + Call Not Received)। |
| 2 | Program Wise | Default View। Conversation গুলো Target Program অনুযায়ী Group হবে। |
| 3 | Conversation Type | Conversation গুলো Conversation Type অনুযায়ী Group হবে (ছবি 1.2)। |
| 4 | Tracking ID (Search) | শুধু সংখ্যা নেয়, সর্বোচ্চ 6 digit। পুরো 6 digit লিখলে সেই Tracking ID-র Conversation দেখাবে এবং তার Group খুলে যাবে। কম লিখে 1 সেকেন্ড থামলে লাল "Type the full 6 digit Tracking ID." দেখাবে, তালিকা Filter হবে না (ছবি 1.4)। পুরো নম্বর মিলে কিছু না পেলে "No conversation found. Check the Tracking ID." দেখাবে। |
| 5 | Program Group | Program-এর নাম, তার নিচে Organization · Session (যেমন UDVASH · 2026)। চাপলে Group খুলবে/বন্ধ হবে; শুরুতে সব Group বন্ধ। |
| 6 | Count Badge | লাল = Expired Conversation সংখ্যা, বেগুনি = Entry দেওয়া যায় এমন (চালু) Conversation সংখ্যা। কোনোটা 0 হলে সেটা দেখাবে না। ক্রম: আগে লাল, পরে বেগুনি। |
| 7 | Conversation Title | Conversation-এর Title। |
| 8 | Tracking ID \| Conversation Type | Tracking ID এবং Conversation Type। |
| 9 | INITIATED BY | [PIN] Name — যিনি Conversation তৈরি করেছেন। |
| 10 | ASSIGNED TO | [PIN/TPIN] Name — যাকে কল করার কাজ দেওয়া হয়েছে। |
| 11 | STUDENTS | এই Conversation-এ মোট Student। 0-এর বেশি হলে চাপলে Details Report-এর "All" Tab খুলবে। |
| 12 | PENDING | STUDENTS − CALLS (CR)। চাপলে Details Report-এর Not Called Yet Tab খুলবে (না থাকলে Call Not Received)। Dashboard-এর কার্ডে PENDING সবসময় 0-এর বেশি, কারণ সবাই Call Received হলে কার্ড সরে যায়। |
| 13 | CALLS (CR) | Call Received হওয়া Student সংখ্যা। 0-এর বেশি হলে চাপলে Details Report-এর Call Received Tab খুলবে; 0 হলে তথ্য Pop-up (ছবি 1.3)। |
| 14 | TOTAL DURATION | সব Call Received-এর Conversation Duration-এর যোগফল, HH:MM:SS। |
| 15 | Deadline | "DD Mon YYYY · hh:mm AM/PM" ফরম্যাটে; Deadline না থাকলে "No deadline"। |
| 16 | Entry | Deadline পার হয়নি: Entry বোতাম। চাপলে "কাদেরকে কল করতে চান?" খুলবে (অংশ 2)। |
| 17 | Deadline (চালু) | Deadline এখনো পার হয়নি। |
| 18 | Expired | Deadline পার হয়ে গেলে লাল Expired; Entry দেওয়া যাবে না। Expired চাপলে কার্ডটি Dashboard থেকে সরে যাবে এবং Group-এর লাল (Expired) Badge 1 কমবে। |
| 19 | Deadline (পার হয়েছে) | Expired Conversation-এর Deadline। |

### ছবি 1.2 — Dashboard — Conversation Type View (Absent Call খোলা)

![Dashboard — Conversation Type View (Absent Call খোলা)](https://osl-ums.github.io/App/Team/FRS/img/dash_type.png)

| # | UI Element | Requirement |
|---|---|---|
| 1 | Conversation Type | নির্বাচিত View। এই View-তে Type অনুযায়ী আলাদা Filter Chip (All, New Admission…) থাকবে না; সব Type Group একসাথে দেখাবে। |
| 2 | Type Group | Conversation Type-এর নাম। ক্রম: New Admission, Due Collection, Student Data Update, Absent Call, Relation Call, Materials, Service Feedback, Information Collect, Information Share, Branch Mentoring। যে Type-এ Conversation নেই সেটা দেখাবে না। |
| 3 | Program সংখ্যা | এই Type-এর Conversation কয়টি Program-এ আছে ("1 program" / "2 programs")। |
| 4 | Count Badge | Program Wise-এর মতোই লাল (Expired) ও বেগুনি (চালু)। |
| 5 | Program · Session | Type View-তে প্রতিটি কার্ডে Program-এর নাম ও Session দেখাবে। |
| 6 | Expired | Group-এর ভেতরে চালু Conversation আগে, Expired পরে। |

### ছবি 1.3 — তথ্য Pop-up — CALLS (CR) = 0

![তথ্য Pop-up — CALLS (CR) = 0](https://osl-ums.github.io/App/Team/FRS/img/dash_info.png)

| # | UI Element | Requirement |
|---|---|---|
| 1 | শিরোনাম | "এখনো কারও সঙ্গে কথা হয়নি" |
| 2 | Conversation | Title ও Tracking ID। |
| 3 | বার্তা | "<n> জনের সবাই Pending-এ আছে।" |
| 4 | কল শুরু করুন | Conversation চালু ও Pending থাকলে দেখাবে; চাপলে "কাদেরকে কল করতে চান?" খুলবে। |
| 5 | বন্ধ করুন | Pop-up বন্ধ হবে। |

### ছবি 1.4 — Tracking ID — অসম্পূর্ণ নম্বর ("2324")

![Tracking ID — অসম্পূর্ণ নম্বর ("2324")](https://osl-ums.github.io/App/Team/FRS/img/dash_search.png)

| # | UI Element | Requirement |
|---|---|---|
| 1 | Tracking ID | যা লেখা হয়েছে (6 digit-এর কম)। |
| 2 | লাল বার্তা | 1 সেকেন্ড থামলে "Type the full 6 digit Tracking ID."; তালিকা আগের মতোই থাকবে। |

### Business Rules

- Dashboard-এ শুধু সেই Conversation দেখাবে যেখানে লগইন করা ইউজার Initiated By বা Assigned To (CRM FRS অনুযায়ী)।
- Program Wise View-তে Group-এর ভেতরে Conversation গুলোর ক্রম ডেটা অনুযায়ী; Conversation Type View-তে চালু আগে, Expired পরে।
- কার্ডের PENDING = STUDENTS − CALLS (CR)। Call Not Received Student-রাও Pending ধরা হবে।
- Summary-র তিনটা সংখ্যাতেই (TOTAL STUDENTS, EFFECTIVE CALLS, PENDING) Expired Conversation বাদ যাবে, কারণ Expired Conversation থেকে আর কল করা যায় না। নমুনা ডেটায় 741 / 276 / 465।
- যে Conversation-এর সব Student-এর Call Received হয়েছে (CALLS (CR) = STUDENTS), সেটা Dashboard থেকে সরে যাবে; তাই Dashboard-এ Done বা PENDING = 0 অবস্থা আসে না। STUDENTS = 0 হলে কার্ড থাকবে ("No student")। নমুনায় 232408 (142 / 142) এভাবে সরে গেছে। সরে যাওয়া Conversation-এর Student ও Call Summary-র কোনো সংখ্যায় ধরা হবে না (সিদ্ধান্ত)।
- Expired চাপলে কার্ডটি এই User-এর Dashboard থেকে সরে যাবে, কোনো নিশ্চিতকরণ চাওয়া হবে না; Refresh বা আবার Login করলেও ফিরবে না। Program Wise ও Conversation Type দুই View-তেই। লাল Badge 1 কমবে, 0 হলে লুকাবে; Group-এ আর কোনো কার্ড না থাকলে Group-ও থাকবে না। Summary বদলাবে না (Expired আগে থেকেই Summary-তে ধরা হয় না)। সরানো কার্ডের Tracking ID Search করলে "No conversation found. Check the Tracking ID."
- Tracking ID Search শুধু পুরো 6 digit মিলিয়ে খুঁজবে; আংশিক নম্বরে খুঁজবে না (সিদ্ধান্ত)।
- Report থেকে Back করে Dashboard-এ ফিরলে আগের View ও খোলা Group একই থাকবে।
- Student নেই (STUDENTS = 0) হলে "No student" অবস্থা দেখাবে; চাপলে "এখনো কোনো student নেই"।
- কাউকে Assign করা হয়নি এমন Conversation Dashboard-এ দেখাবে না এবং Summary-র কোনো সংখ্যায় ধরা হবে না (সিদ্ধান্ত)। Assign হলে তবেই দেখাবে।

### খোলা প্রশ্ন / Design-এর পর্যবেক্ষণ

- Developer: Prototype-এ Submit করলে Dashboard-এর সংখ্যা বদলায় না; আসল App-এ Submit-এর পর সংখ্যা ও কার্ড বদলাতে হবে। সব নাম ও নম্বর নমুনা, আসল ডেটা API থেকে আসবে।
- Developer: Web Dashboard-এর যোগফলে Expired ও শেষ হওয়া Conversation ধরা হয় কি না, App-এর সাথে মিলিয়ে নিতে হবে।

## 2 Who To Call

Path: CRM › Dashboard › Entry

### ছবি 2.1 — কাদেরকে কল করতে চান?

![কাদেরকে কল করতে চান?](https://osl-ums.github.io/App/Team/FRS/img/wtc.png)

| # | UI Element | Requirement |
|---|---|---|
| 1 | শিরোনাম | "কাদেরকে কল করতে চান?" |
| 2 | NOT CALLED YET | এখনো কল করা হয়নি এমন Student সংখ্যা। |
| 3 | CALL NOT RECEIVED | কল করা হয়েছিল কিন্তু ধরেনি এমন Student সংখ্যা। |
| 4 | শুধু Not Called Yet গুলোতে কল করবো | শুধু Not Called Yet Student-দের তালিকা নিয়ে Conversation Entry খুলবে। |
| 5 | শুধু Call Not Received গুলোতে কল করবো | শুধু Call Not Received Student-দের নিয়ে Conversation Entry খুলবে। Call Not Received = 0 হলে এই বোতাম এবং "দুটো টাইপেই কল করবো" দুটোই দেখাবে না। |
| 6 | দুটো টাইপেই কল করবো | "আগে NCY আসবে, তারপর CNR" — দুই ধরনই, আগে Not Called Yet পরে Call Not Received। |
| 7 | Close (✕) | Sheet বন্ধ হবে। Sheet-এর বাইরে চাপলে বন্ধ হবে না, শুধু ✕ দিয়ে বন্ধ হবে। |

### Business Rules

- Dashboard-এর কার্ডে NOT CALLED YET + CALL NOT RECEIVED সবসময় 0-এর বেশি থাকে, কারণ সবাই Call Received হলে কার্ড Dashboard থেকে সরে যায়।

## 3 Details Report

Path: CRM › Dashboard › STUDENTS / PENDING / CALLS (CR)

### ছবি 3.1 — Details Report — All Tab (Call To, Call Medium খোলা)

![Details Report — All Tab (Call To, Call Medium খোলা)](https://osl-ums.github.io/App/Team/FRS/img/det.png)

| # | UI Element | Requirement |
|---|---|---|
| 1 | Back | Dashboard-এ ফেরত যাবে (আগের View ও Group একই থাকবে)। |
| 2 | Details Report | Conversation Title \| Conversation Type। Title লম্বা হলে ".." দিয়ে কাটা হবে। |
| 3 | ALL | মোট Student; চাপলে সব তালিকা। |
| 4 | CALL RECEIVED | Call Received Student সংখ্যা; চাপলে শুধু তারা। |
| 5 | NOT CALLED YET | চাপলে শুধু Not Called Yet। |
| 6 | CALL NOT RECEIVED | চাপলে শুধু Call Not Received। |
| 7 | Reg. / Mobile No. | পুরো 7 সংখ্যার Reg. বা 11 সংখ্যার মোবাইল নম্বর (সামনে 88 থাকলে চলবে) দিয়ে খোঁজা যাবে (ছবি 3.3)। |
| 8 | Not Called Yet (Section) | All Tab-এ প্রতিটি অবস্থার আলাদা Section, সংখ্যা সহ। |
| 9 | See all | Not Called Yet Section-এ চাপলে NOT CALLED YET Tab খুলবে। Called Section-এ চাপলে Tab বদলাবে না: ALL Tab-এই তালিকা 10 জনে খুলবে এবং লেখা "Show less" হবে; আবার চাপলে 5 জনে ফিরবে। |
| 10 | Student | আদ্যক্ষর, নাম, Reg. No. |
| 11 | অবস্থা Badge | Not Called Yet / Call Received / Call Not Received। |
| 12 | Entry (›) | Conversation চালু থাকলে Not Called Yet ও Call Not Received Student-এর পাশে দেখাবে; চাপলে ওই Student-কে নিয়ে Conversation Entry খুলবে। |
| 13 | Called (Section) | Call Received + Call Not Received মিলিয়ে। |
| 14 | EXECUTED BY | যিনি কল করেছেন: [PIN] নাম ও তাঁর মোবাইল নম্বর। |
| 15 | TOTAL CALL | মোট কল সংখ্যা। |
| 16 | TOTAL DURATION | Call Received-গুলোর Duration যোগফল। |
| 17 | CALL TO | কাকে কল: Student / Father / Mother সংখ্যা ও Bar। |
| 18 | CALL MEDIUM | কোন মাধ্যমে: Mobile Call / WhatsApp / Telegram সংখ্যা ও Bar। |
| 19 | Call To, Call Medium / Show less | চাপলে 17-18 খুলবে/বন্ধ হবে। |
| 20 | Call Received কার্ড | নাম, Reg., Call Received, যে নম্বরে কথা হয়েছে, কার নম্বর, Duration, Student Feedback, Remarks। |
| 21 | Call Not Received কার্ড | Student Feedback (যেমন No Response) ও Remarks। |

### ছবি 3.2 — Details Report — Call Received Tab

![Details Report — Call Received Tab](https://osl-ums.github.io/App/Team/FRS/img/det_cr.png)

| # | UI Element | Requirement |
|---|---|---|
| 1 | CALL RECEIVED (নির্বাচিত) | নির্বাচিত Tab হাইলাইট থাকবে। |
| 2 | Total Duration | এই Tab-এর মোট Duration। |
| 3 | Student | নাম ও Reg. No. |
| 4 | Call Received | অবস্থা। |
| 5 | নম্বর | যে নম্বরে কথা হয়েছে। |
| 6 | Father / Student / Mother | নম্বরটি কার। |
| 7 | Duration | MM:SS। |
| 8 | Student Feedback | একাধিক হলে কমা দিয়ে। |
| 9 | Remarks | না থাকলে দেখাবে না। |

### ছবি 3.3 — Details Report — অসম্পূর্ণ Search

![Details Report — অসম্পূর্ণ Search](https://osl-ums.github.io/App/Team/FRS/img/det_search.png)

| # | UI Element | Requirement |
|---|---|---|
| 1 | Reg. / Mobile No. | অসম্পূর্ণ সংখ্যা লেখা হয়েছে (13004)। |
| 2 | সতর্কবার্তা | লেখা থামানোর 1 সেকেন্ড পরে, ঘর ছাড়লে, বা সংখ্যা বেশি হলে সাথে সাথে লাল "Type the full 7 digit Reg. or 11 digit mobile no." দেখাবে। অসম্পূর্ণ লেখায় তালিকা Filter হবে না। |

### Business Rules

- Tab বদলালে Search মুছে যাবে এবং তালিকা উপরে চলে যাবে।
- ALL Tab-এ প্রতিটি Section-এ প্রথমে 5 জন দেখাবে; অন্য Tab-এ প্রথমে 10 জন। "Show more" চাপলে আরও 10 জন করে; শুধু ALL Tab-এর Called Section-এ প্রথমবার চাপলে 10 জন হবে (5 থেকে 10), তারপর আরও 10 জন করে। নিচে "Showing X of Y …" দেখাবে।
- Search-এ মিল না পেলে "No student matches. Check the Reg. or mobile no."; তালিকা খালি হলে "No student in this list."
- Entry থেকে ফিরে এলে শেষ খোলা Student হাইলাইট থাকবে এবং দেখা যায় এমনভাবে Scroll হবে।
- Expired Conversation-এ Entry (›) দেখাবে না।

## 4 Conversation Entry

Path: CRM › Dashboard › Entry › Who To Call

### ছবি 4.1 — Conversation Entry — শুরুতে (কিছু বাছা হয়নি)

![Conversation Entry — শুরুতে (কিছু বাছা হয়নি)](https://osl-ums.github.io/App/Team/FRS/img/entry_new.png)

| # | UI Element | Requirement |
|---|---|---|
| 1 | Back | চাপলে (অথবা মোবাইলের Gesture / System Back করলে) "Leave Conversation Entry?" নিশ্চিতকরণ (ছবি 4.13)। |
| 2 | Conversation Entry | পাতার নাম। |
| 3 | Timer | এই Student-এর জন্য বাকি সময় (MM:SS, 10:54 থেকে শুরু) ও "Ends hh:mm:ss"। নিচে Progress Bar। শেষ 1 মিনিটে লাল হবে। সময় শেষ হলে নিজে থেকে Exit হবে। |
| 4 | Reg. / Mobile No. | অন্য Student খোঁজার ঘর (ছবি 4.10, 4.11)। |
| 5 | Search | খোঁজ শুরু করবে। |
| 6 | Conversation কার্ড | Title, Tracking ID, Conversation Type, Organization · Program Session। |
| 7 | INITIATED BY / ASSIGNED TO / PIN / TPIN | Assigned To = Self / Management / Teacher; PIN / TPIN = যাকে দেওয়া হয়েছে। |
| 8 | Student | আদ্যক্ষর, নাম, Branch · Reg. No. |
| 9 | STUDENT / FATHER / MOTHER নম্বর | নম্বর না থাকলে সেই সারি দেখাবে না। |
| 10 | WhatsApp | নম্বরটিতে WhatsApp খুলবে। |
| 11 | Call | নম্বরে ডায়াল করবে; কল শেষে Conversation Duration নিজে থেকে বসবে ("from call")। |
| 12 | Student Details | খুলে/বন্ধ করে বিস্তারিত (ছবি 4.5)। |
| 13 | Call History | আগের Entry সংখ্যা; খুলে দেখা যাবে (ছবি 4.5)। |
| 14 | Enrolled Programs | Student যত Program-এ ভর্তি, প্রতিটির Short Name ও Session। চাপলে Service Report (ছবি 4.9)। |
| 15 | Call Received | Log This Call: দুটোর একটি বাছতে হবে; শুরুতে কোনোটা বাছা থাকবে না। |
| 16 | Call Not Received | — |
| 17 | নির্দেশনা | "আগে Call Received বা Call Not Received বাছুন, তারপর বাকি ঘরগুলো আসবে।" |
| 18 | Submit & Next | কিছু বাছার আগে Disable। |
| 19 | Skip & Next | Save না করে পরের Student। |
| 20 | Exit | কোনো নিশ্চিতকরণ ছাড়াই, Save না করে Dashboard-এ (Details Report থেকে এলে সেখানে) ফেরত যাবে। |

### ছবি 4.2 — Call Received

![Call Received](https://osl-ums.github.io/App/Team/FRS/img/entry_cr.png)

| # | UI Element | Requirement |
|---|---|---|
| 1 | Call Received | বাছা অবস্থা। |
| 2 | যে নম্বরে কথা হয়েছে * | বাধ্যতামূলক; Student / Father / Mother থেকে একটি। |
| 3 | নম্বর অপশন | কার্ডে নাম ও নম্বর। |
| 4 | যে মাধ্যমে কথা হয়েছে * | বাধ্যতামূলক; একটি। |
| 5 | Mobile Call / WhatsApp / Telegram | — |
| 6 | Live Class Link | Live Class-এর Join Link পাঠানোর অংশ। |
| 7 | Send Join Link | চাপলে Pop-up (ছবি 4.8); পাঠানোর পর "<Student/Father/Mother>-এর নম্বরে link পাঠানো হয়েছে" এবং বোতাম "Send Again"। |
| 8 | CONVERSATION POINTS | Conversation Type অনুযায়ী কী বলতে হবে (শুধু দেখার জন্য)। |
| 9 | STUDENT FEEDBACK * | বাধ্যতামূলক; এক বা একাধিক। |
| 10 | Feedback অপশন | Positive, Negative, সিদ্ধান্ত নিয়ে জানাবে, কিছু টাকা কম দিতে চাচ্ছে, কিছুদিন পরে দেবে, ব্যস্ত আছে পরে কথা বলবে, ব্রাঞ্চে এসে সরাসরি কথা বলবে, সে আর কনটিনিউ করবে না, অন্য প্রতিষ্ঠানে ভর্তি আছে, উদ্ভাস শুনে ফোন কেটে দেয়। |
| 11 | Wrong Number | — |
| 12 | CONVERSATION DURATION * | বাধ্যতামূলক; MM:SS, সেকেন্ড 00-59। |
| 13 | Set Duration | চাপলে Min ও Sec বাছার Pop-up (ছবি 4.12); 00:00 হলে Done করা যাবে না। |
| 14 | REMARKS | ঐচ্ছিক। |
| 15 | Voice Typing (মাইক) | চাপলে "Listening…" এবং কথা লেখা হয়ে যাবে। |
| 16 | Voice Typing Settings | Auto-punctuation, কমা ও নতুন লাইনের জন্য pause (সেকেন্ড, − / +), Timestamp দেখাবে। |

### ছবি 4.3 — Call Received — কিছু না দিয়ে Submit & Next

![Call Received — কিছু না দিয়ে Submit & Next](https://osl-ums.github.io/App/Team/FRS/img/entry_cr_err.png)

| # | UI Element | Requirement |
|---|---|---|
| 1 | নম্বর | "Please select the number the call was received on." |
| 2 | মাধ্যম | "Please select the medium the call was received through." |
| 3 | Feedback | "Please select Feedback." |
| 4 | Duration | "Invalid Conversation Duration found" |

### ছবি 4.4 — Call Not Received — কিছু না দিয়ে Submit & Next

![Call Not Received — কিছু না দিয়ে Submit & Next](https://osl-ums.github.io/App/Team/FRS/img/entry_cnr.png)

| # | UI Element | Requirement |
|---|---|---|
| 1 | Call Not Received | বাছা অবস্থা। |
| 2 | যে নম্বরে কল করা হয়েছে * | বাধ্যতামূলক; এক বা একাধিক (Checkbox)। |
| 3 | Student / Father / Mother | নম্বর না থাকলে "-"। |
| 4 | নম্বরের Error | "Please select the number(s) the call was made to." |
| 5 | নম্বর বন্ধ | Student Feedback * — এক বা দুটোই। |
| 6 | No Response | — |
| 7 | Feedback-এর Error | "Please select Feedback." |
| 8 | REMARKS | ঐচ্ছিক। |

### ছবি 4.5 — Student Details ও Call History খোলা

![Student Details ও Call History খোলা](https://osl-ums.github.io/App/Team/FRS/img/entry_more.png)

| # | UI Element | Requirement |
|---|---|---|
| 1 | Student Details | Full Name, Institute, Visited ID, Version, Gender, Religion। |
| 2 | Admission Target | না থাকলে "Not entered yet"। |
| 3 | Edit (Admission Target) | Pop-up (ছবি 4.6)। |
| 4 | Board Info | "SSC 2025, Dhaka, GPA 5.00" ধরনে; না থাকলে "Not added"। |
| 5 | Edit (Board Info) | Pop-up (ছবি 4.7)। |
| 6 | Call History | সংখ্যা সহ; চাপলে খুলবে। |
| 7 | History কার্ড | Conversation Type, অবস্থা (Call Received সবুজ / Call Not Received লাল), Conversation Points, Student Feedback, Number (কার নম্বর, নম্বর, মাধ্যম), Executed By · Entry সময়। নতুন আগে। |
| 8 | Details | Call Details Pop-up (ছবি 4.15)। |
| 9 | Edit | শুধু নিজের Entry-তে দেখাবে। চাপলে সব ঘরে আগের তথ্য বসবে, শিরোনাম "Edit Your Entry", বোতাম "Update", বার্তা "Editing your entry of <সময়>."; Update করলে "Entry updated." |
| 10 | Enrolled Program | চাপলে Service Report। |

### ছবি 4.6 — Admission Target Edit

![Admission Target Edit](https://osl-ums.github.io/App/Team/FRS/img/pop_target.png)

| # | UI Element | Requirement |
|---|---|---|
| 1 | Admission Target | Pop-up শিরোনাম। |
| 2 | নির্বাচিত মান | বর্তমান মান আগে থেকে বাছা। |
| 3 | অপশন | Not entered yet, Medical, Engineering, Varsity Ka, Varsity Kha, Varsity Ga। |
| 4 | Cancel | না বদলে বন্ধ। |
| 5 | Update | Student Profile-এ Save; পাতা Reload ছাড়া নতুন মান দেখাবে। |

### ছবি 4.7 — Board Info Edit

![Board Info Edit](https://osl-ums.github.io/App/Team/FRS/img/pop_board.png)

| # | UI Element | Requirement |
|---|---|---|
| 1 | Board Info | Pop-up শিরোনাম। |
| 2 | সারির নাম | যেমন "SSC 2025"; নতুন সারিতে "New row"। |
| 3 | Remove | সারি মুছবে। |
| 4 | EXAMINATION / YEAR | PSC, JSC, SSC, HSC, O Level, A Level; Year 2023-2026। |
| 5 | BOARD / GPA / ROLL / REG. | Board তালিকা; ROLL সর্বোচ্চ 6 সংখ্যা, REG. সর্বোচ্চ 10 সংখ্যা। |
| 6 | New row | নতুন সারি। |
| 7 | + Add row | সারি যোগ। |
| 8 | Error | "Select examination, year and board in every row." |
| 9 | Update | Save। |

### ছবি 4.8 — Send Live Class Join Link

![Send Live Class Join Link](https://osl-ums.github.io/App/Team/FRS/img/pop_live.png)

| # | UI Element | Requirement |
|---|---|---|
| 1 | শিরোনাম | "Send Live Class Join Link" |
| 2 | CLASS | Class 11 / Class 12 / HSC Passed। |
| 3 | PROGRAM | Class বাছার পর চালু। |
| 4 | SESSION | Program বাছার পর চালু। |
| 5 | ROUTINE LIST | Session বাছার পর চালু; শেয়ার করার মতো ক্লাস না থাকলে "এখন শেয়ার করার মতো কোনো Live Class নেই।" |
| 6 | SEND TO | Student / Father / Mother; Routine বাছার পর চালু। |
| 7 | Close | বন্ধ। |
| 8 | Send Link | Routine ও Send To বাছা হলে চালু। |

### ছবি 4.9 — Service Report (Enrolled Program চাপলে)

![Service Report (Enrolled Program চাপলে)](https://osl-ums.github.io/App/Team/FRS/img/pop_service.png)

| # | UI Element | Requirement |
|---|---|---|
| 1 | Service Report | Student নাম · Program। |
| 2 | Enrolled Courses | প্রতিটি Course। |
| 3 | ADMISSION | ভর্তির তারিখ। |
| 4 | ENROLL BY | যে ইউজার ভর্তি করেছেন। |
| 5 | Due Amount | বকেয়া (৳)। |
| 6 | Course-wise Summary | প্রতিটি Course-এ Class ও Exam (উপস্থিত/মোট)। |
| 7 | Course কার্ড | চাপলে Class/Exam বিস্তারিত, Class Notes, Class Videos, Q&A, Materials, Live Exam OMR। |
| 8 | Community Messages | Community Group-এ Message সংখ্যা। |

### ছবি 4.10 — Search Result

![Search Result](https://osl-ums.github.io/App/Team/FRS/img/pop_search.png)

| # | UI Element | Requirement |
|---|---|---|
| 1 | Search Result | Pop-up শিরোনাম ও Search ঘর। |
| 2 | Student | নাম ও Reg. |
| 3 | Entry | চালু Conversation; চাপলে ওই Student-এর Entry খুলবে। Submit/Skip করলে আগের Tracking ID-র তালিকায় ফেরত। |
| 4 | Expired | Deadline পার হওয়া Conversation; Entry যাবে না। |
| 5 | Close | বন্ধ। |

### ছবি 4.11 — অন্য ইউজারের কাছে থাকা Student

![অন্য ইউজারের কাছে থাকা Student](https://osl-ums.github.io/App/Team/FRS/img/msg_assigned.png)

| # | UI Element | Requirement |
|---|---|---|
| 1 | Search | Reg./Mobile লিখে Search। |
| 2 | বার্তা | "This student is currently assigned to or being accessed by another user." একই জায়গায় অন্য বার্তাও দেখাবে (যেমন "Type the full 7 digit Reg. or 11 digit mobile no.", "এই নম্বরে কোনো conversation পাওয়া যায়নি।")। |

### ছবি 4.12 — Conversation Duration বাছাই

![Conversation Duration বাছাই](https://osl-ums.github.io/App/Team/FRS/img/pop_dur.png)

| # | UI Element | Requirement |
|---|---|---|
| 1 | Conversation Duration | Pop-up শিরোনাম। |
| 2 | Min | 0 থেকে 59 মিনিট। |
| 3 | Sec | 00 থেকে 59 সেকেন্ড। |
| 4 | Cancel | কিছু না বসিয়ে বন্ধ। |
| 5 | Done | বাছা সময় Duration ঘরে বসবে; 00:00 হলে Done চাপা যাবে না। |

### ছবি 4.13 — Back চাপলে

![Back চাপলে](https://osl-ums.github.io/App/Team/FRS/img/pop_leave.png)

| # | UI Element | Requirement |
|---|---|---|
| 1 | Leave Conversation Entry? | শিরোনাম। |
| 2 | বার্তা | "এই entry এখনো Submit হয়নি। বের হলে পূরণ করা তথ্য থাকবে না।" |
| 3 | No | পাতায় থাকবে। |
| 4 | Yes | বের হয়ে যাবে। |

### ছবি 4.14 — কিছু পূরণ করে Skip & Next চাপলে

![কিছু পূরণ করে Skip & Next চাপলে](https://osl-ums.github.io/App/Team/FRS/img/pop_skip.png)

| # | UI Element | Requirement |
|---|---|---|
| 1 | Skip This Student? | "The call details you entered will be lost." |
| 2 | Keep editing | পাতায় থাকবে। |
| 3 | Skip | Save না করে পরের Student। কিছু পূরণ না থাকলে এই Pop-up ছাড়াই পরের Student। |

### ছবি 4.15 — Call Details

![Call Details](https://osl-ums.github.io/App/Team/FRS/img/pop_calldetails.png)

| # | UI Element | Requirement |
|---|---|---|
| 1 | Call Details | শিরোনাম। |
| 2 | Type / Status / Student Feedback | — |
| 3 | যে নম্বরে / যে মাধ্যমে / Duration / Remarks | না থাকলে "-"। |
| 4 | Executed By / Entry Time | — |
| 5 | Close | বন্ধ। |

### ছবি 4.16 — তালিকা শেষ

![তালিকা শেষ](https://osl-ums.github.io/App/Team/FRS/img/entry_done.png)

| # | UI Element | Requirement |
|---|---|---|
| 1 | তালিকায় আর কোনো student নেই | Conversation Title ও Tracking ID সহ। |
| 2 | Back to Conversation Entry | Dashboard-এ (Details Report থেকে এলে সেখানে) ফেরত। |

### Business Rules

- একজন Student একসাথে শুধু একজন ইউজারের কাছে খোলা থাকবে।
- Timer: প্রতিটি Student-এর জন্য 10 মিনিট 54 সেকেন্ড। শেষ 1 মিনিটে Timer লাল; সময় শেষ হলে Exit-এর মতো বের হবে এবং Student অন্য ইউজারের জন্য খোলা হবে। Exit চাপলে যা হয় 00:00-এও তাই হবে; আলাদা কোনো "সময় শেষ" বার্তা দেখাবে না (সিদ্ধান্ত)।
- Submit & Next: Save করে পরের Student; শেষ Student-এর পর "তালিকায় আর কোনো student নেই"।
- Entry খোলা অবস্থায় Deadline পার হলে: এই Student-এর Submit & Next Save হবে (Entry Deadline-এর আগে খোলা হয়েছিল)। Save-এর পর পরের Student খুলবে না; Dashboard-এ ফিরবে, কার্ডটি তখন Expired, এবং বার্তা দেখাবে "Entry Save হয়েছে। Deadline শেষ, আর Entry দেওয়া যাবে না।" (সিদ্ধান্ত)
- Call Received হলে Submit-এর শর্ত: নম্বর + মাধ্যম + অন্তত একটি Feedback + Duration (MM:SS, 00:00 নয়)।
- Call Not Received হলে Submit-এর শর্ত: অন্তত একটি নম্বর + অন্তত একটি Feedback।
- Call Received ↔ Call Not Received বদলালে Error মুছে যাবে।
- Search: 7 (Reg.), 11 বা 13 (88 সহ মোবাইল) সংখ্যা ছাড়া খোঁজ হবে না।
- একই Student-কে একই Tracking ID-তে একাধিকবার Entry দেওয়া যাবে; প্রতিবার নতুন ফর্ম, আগেরটা Call History-তে।
- "Leave Conversation Entry?" Pop-up শুধু পাতার Back বোতাম বা মোবাইলের Gesture / System Back-এ দেখাবে। Exit চাপলে বা Timer শেষ হলে Pop-up ছাড়াই বের হবে।
- Call Not Received-এর ঘর Design অনুযায়ী: অন্তত একটি নম্বর ও অন্তত একটি Feedback বাধ্যতামূলক।

### খোলা প্রশ্ন / Design-এর পর্যবেক্ষণ

- CRM FRS (22-06-2026) বলে Call Not Received বাছলে নিচের ঘরগুলো Disable থাকবে; সিদ্ধান্ত: Design ঠিক (নম্বর ও Feedback বাধ্যতামূলক), তাই CRM FRS update করতে হবে।
- "যে নম্বরে কথা হয়েছে", "যে মাধ্যমে কথা হয়েছে", Live Class Link, Board Info, Service Report, Voice Typing ও Timer CRM FRS-এ নেই; এগুলো Design থেকে নতুন।
