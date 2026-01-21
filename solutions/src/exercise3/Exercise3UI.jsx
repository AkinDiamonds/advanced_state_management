import React from 'react';
import useAuthStore from './authStore';
import useDocumentStore from './documentStore';
import useChatStore from './chatStore';
import useUIStore from './uiStore';

function Exercise3UI() {
    const { user, isAuthenticated, login, logout } = useAuthStore();
    const { documents, uploadDocument, clearDocuments } = useDocumentStore();
    const { messages, addMessage, clearChat } = useChatStore();
    const { theme, setTheme, notifications, addNotification } = useUIStore();

    const handleLogout = () => {
        clearChat();
        clearDocuments();
        logout();
    };

    const handleUpload = () => {
        const docName = prompt('Enter doc name:');
        if (docName) {
            uploadDocument({ name: docName });
            addNotification(`Uploaded: ${docName}`);
        }
    };

    return (
        <div style={{
            border: '5px solid green',
            padding: '10px',
            backgroundColor: theme === 'light' ? '#fff' : '#444',
            color: theme === 'light' ? '#000' : '#fff'
        }}>
            <h1>Exercise 3: Multi-Store App</h1>

            <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
                Toggle Theme (Persisted)
            </button>

            {!isAuthenticated ? (
                <button onClick={() => login('Naija User')}>Login</button>
            ) : (
                <div>
                    <p>Welcome, {user.name} <button onClick={handleLogout}>Logout</button></p>

                    <div style={{ border: '1px solid gray', padding: '5px' }}>
                        <h3>Documents</h3>
                        <button onClick={handleUpload}>Upload Doc</button>
                        <ul>{documents.map(d => <li key={d.id}>{d.name}</li>)}</ul>
                    </div>

                    <div style={{ border: '1px solid gray', padding: '5px', marginTop: '10px' }}>
                        <h3>Chat</h3>
                        <button onClick={() => addMessage('Hello!')}>Add Message</button>
                        <ul>{messages.map((m, i) => <li key={i}>{m}</li>)}</ul>
                    </div>
                </div>
            )}

            <div style={{ position: 'fixed', bottom: 10, right: 10, background: 'yellow', color: 'black' }}>
                <h4>Notifications</h4>
                {notifications.map(n => <div key={n.id}>{n.message}</div>)}
            </div>
        </div>
    );
}

export default Exercise3UI;
