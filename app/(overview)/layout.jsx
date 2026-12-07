import { ChatbotWidget } from "@/components/chatbot/ChatbotWidget";

export default function OverviewLayout({ children }) {
  return (
    <>
      {children}
      <ChatbotWidget />
    </>
  );
}
