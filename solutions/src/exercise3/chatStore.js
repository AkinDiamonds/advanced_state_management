import { create } from 'zustand';

const useChatStore = create((set) => ({
    messages: [],
    isAgentTyping: false,

    addMessage: (msg) => set((state) => ({
        messages: [...state.messages, msg]
    })),

    clearChat: () => set({ messages: [] })
}));

export default useChatStore;
