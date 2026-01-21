import { create } from 'zustand';

const useDocumentStore = create((set) => ({
    documents: [],
    selectedDocument: null,
    isUploading: false,

    uploadDocument: (doc) => {
        set((state) => ({
            documents: [...state.documents, { ...doc, id: Date.now() }]
        }));
    },

    clearDocuments: () => set({ documents: [], selectedDocument: null })
}));

export default useDocumentStore;
