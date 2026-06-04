export interface CardRow {
  k: string;
  v: string;
  total?: boolean;
}

export interface MessageCard {
  icon: string;
  head: string;
  rows: CardRow[];
  btns?: string[];
}

export interface Message {
  from?: "me" | "bot";
  text?: string;
  time?: string;
  card?: MessageCard;
  btns?: string[];
  typing?: boolean;
  delay?: number;
}

export interface DemoFlow {
  id: string;
  label: { en: string; fa: string };
  steps: Message[];
}

export const HERO_MESSAGES_EN: Message[] = [
  { from: "me", text: "+ Add Transaction", time: "00:13" },
  {
    from: "bot",
    text: "Adding a transaction with **Mohammad**.\n\nWhat type of transaction is this?",
    time: "00:13",
    btns: ["🔴 I Borrowed", "🟢 I Lent", "❌ Cancel"],
  },
];

export const HERO_MESSAGES_FA: Message[] = [
  { from: "me", text: "+ افزودن تراکنش", time: "۰۰:۱۳" },
  {
    from: "bot",
    text: "در حال ثبت تراکنش با **محمد**.\n\nنوع این تراکنش چیست؟",
    time: "۰۰:۱۳",
    btns: ["🔴 قرض گرفتم", "🟢 قرض دادم", "❌ لغو"],
  },
];

export const DEMO_FLOWS: DemoFlow[] = [
  {
    id: "add",
    label: { en: "Add a debt", fa: "ثبت بدهی" },
    steps: [
      { from: "me", text: "/add", time: "00:25" },
      { typing: true, delay: 900 },
      { from: "bot", text: "Selected: 🟢 I Lent\n\nEnter the amount in $ (e.g. 25.50):", time: "00:25" },
      { from: "me", text: "2000", time: "00:25" },
      { typing: true, delay: 700 },
      {
        from: "bot",
        text: "Amount: $2000.00\n\nWould you like to add a note for this transaction?",
        time: "00:25",
        btns: ["↪️ Skip Note", "❌ Cancel"],
      },
      { from: "me", text: "movie tickets", time: "00:25" },
      { typing: true, delay: 900 },
      {
        from: "bot",
        card: {
          icon: "✅",
          head: "Transaction Saved!",
          rows: [
            { k: "Type", v: "💰 Loan (I Lent)" },
            { k: "Amount", v: "$2000.00" },
            { k: "With", v: "Sadaf 🐾" },
            { k: "Note", v: "movie tickets" },
          ],
          btns: ["💰 View Balance", "📋 View Logs", "➕ Add Another"],
        },
        time: "00:26",
      },
    ],
  },
  {
    id: "split",
    label: { en: "Split a bill", fa: "تقسیم صورتحساب" },
    steps: [
      { from: "me", text: "/split brunch 96 with @sara @leila @kian", time: "11:02" },
      { typing: true, delay: 900 },
      {
        from: "bot",
        card: {
          icon: "🍳",
          head: "Brunch · split 4 ways",
          rows: [
            { k: "Total", v: "$96.00" },
            { k: "Per person", v: "$24.00" },
            { k: "You paid", v: "$96.00" },
            { k: "They owe you", v: "$72.00", total: true },
          ],
          btns: ["Send to chat", "Split unevenly"],
        },
        time: "11:02",
      },
      { from: "bot", text: "Sent to @sara, @leila, @kian. They'll get a tap-to-pay reminder. 📨", time: "11:02" },
    ],
  },
  // {
  //   id: "remind",
  //   label: { en: "Smart reminders", fa: "یادآور هوشمند" },
  //   steps: [
  //     { from: "bot", text: "⏰  Friendly nudge: Sara still owes you $32 from 4 days ago (dinner).", time: "08:00" },
  //     {
  //       from: "bot",
  //       card: {
  //         icon: "🔔",
  //         head: "Reminder · Sara",
  //         rows: [
  //           { k: "Amount", v: "$32.00" },
  //           { k: "For", v: "Dinner · Fri" },
  //           { k: "Days open", v: "4", total: true },
  //         ],
  //         btns: ["Nudge Sara", "Snooze 3d"],
  //       },
  //       time: "08:00",
  //     },
  //     { from: "me", text: "nudge", time: "08:01" },
  //     { from: "bot", text: "Done — gentle reminder sent to @sara. No one likes the awkward ask 💌", time: "08:01" },
  //   ],
  // },
  // {
  //   id: "settle",
  //   label: { en: "Settle up", fa: "تسویه" },
  //   steps: [
  //     { from: "me", text: "/settle @amir", time: "22:18" },
  //     {
  //       from: "bot",
  //       card: {
  //         icon: "🤝",
  //         head: "Settle with Amir",
  //         rows: [
  //           { k: "Open balance", v: "$48.00" },
  //           { k: "They'll send", v: "$48.00 to you", total: true },
  //         ],
  //         btns: ["Show bank info", "Mark as paid"],
  //       },
  //       time: "22:18",
  //     },
  //     { from: "me", text: "show bank info", time: "22:18" },
  //     { from: "bot", text: "Sharing your saved account with @amir. Visible only to them. 🔒", time: "22:18" },
  //     { from: "bot", text: "Amir marked paid · $48.00. All clear with Amir. 🎉", time: "22:25" },
  //   ],
  // },
];
