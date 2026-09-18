import type { Conversation, Message } from "@/store/useChatStore";

// Demo conversations shown until the backend lands. Merged with the live
// chat store in the list; opening one hydrates it into the store.

export const SEED_CONVERSATIONS: Conversation[] = [
  {
    id: "seed_c1",
    otherPersonId: "v1",
    otherPersonName: "Bola's Kitchen",
    otherPersonInitials: "BK",
    serviceName: "Catering",
    lastMessage: "Yes, we can handle 200 guests comfortably.",
    lastMessageTime: "10:24 AM",
    unreadCount: 2,
  },
  {
    id: "seed_c2",
    otherPersonId: "v2",
    otherPersonName: "SolarTech NG",
    otherPersonInitials: "SN",
    serviceName: "Solar Energy",
    lastMessage: "The site survey is scheduled for Thursday.",
    lastMessageTime: "Yesterday",
    unreadCount: 0,
  },
  {
    id: "seed_c3",
    otherPersonId: "v3",
    otherPersonName: "Emeka D.",
    otherPersonInitials: "ED",
    serviceName: "Plumbing",
    lastMessage: "Thanks, the quote works for me. When can you start?",
    lastMessageTime: "Mon",
    unreadCount: 0,
  },
];

export const SEED_MESSAGES: Record<string, Omit<Message, "createdAt">[]> = {
  seed_c1: [
    {
      id: "m1",
      conversationId: "seed_c1",
      text: "Hello! I saw your quote for my wedding catering request.",
      fromMe: true,
      time: "9:50 AM",
      status: "read",
    },
    {
      id: "m2",
      conversationId: "seed_c1",
      text: "Good morning! Thank you for reaching out. We'd love to cater your big day.",
      fromMe: false,
      time: "9:58 AM",
      status: "read",
    },
    {
      id: "m3",
      conversationId: "seed_c1",
      text: "Can you really handle 200 guests with full service?",
      fromMe: true,
      time: "10:15 AM",
      status: "read",
    },
    {
      id: "m4",
      conversationId: "seed_c1",
      text: "Yes, we can handle 200 guests comfortably.",
      fromMe: false,
      time: "10:24 AM",
      status: "delivered",
    },
  ],
  seed_c2: [
    {
      id: "m1",
      conversationId: "seed_c2",
      text: "Hi, when can you do the site survey for the solar installation?",
      fromMe: true,
      time: "2:10 PM",
      status: "read",
    },
    {
      id: "m2",
      conversationId: "seed_c2",
      text: "The site survey is scheduled for Thursday.",
      fromMe: false,
      time: "3:42 PM",
      status: "read",
    },
  ],
  seed_c3: [
    {
      id: "m1",
      conversationId: "seed_c3",
      text: "I can fix the pipe and install the water heater. All materials included.",
      fromMe: true,
      time: "11:05 AM",
      status: "read",
    },
    {
      id: "m2",
      conversationId: "seed_c3",
      text: "Thanks, the quote works for me. When can you start?",
      fromMe: false,
      time: "11:40 AM",
      status: "read",
    },
  ],
};
