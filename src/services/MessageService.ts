import { v4 as uuidv4 } from 'uuid';
import db from '../storage/database';
import { Message } from '../models/Message';
import { User } from '../models/User';
import { Conversation } from '../models/Conversation';

export class MessageService {
    createUser(name: string): User {
        if (!name || name.trim().length === 0) {
            throw new Error('User name cannot be empty');
        }
        const id = uuidv4();
        db.prepare('INSERT INTO users (id, name) VALUES (?, ?)').run(id, name.trim());
        return { id, name: name.trim() };
    }

    getAllUsers(): User[] {
        return db.prepare('SELECT id, name FROM users').all() as User[];
    }

    createConversation(type: 'direct' | 'group' = 'direct'): Conversation {
        const id = uuidv4();
        db.prepare('INSERT INTO conversations (id, type) VALUES (?, ?)').run(id, type);
        return { id, type };
    }

    getAllConversations(): Conversation[] {
        return db.prepare('SELECT id, type FROM conversations').all() as Conversation[];
    }

    sendMessage(conversationId: string, senderId: string, text: string): Message {
        if (!text || text.trim().length === 0) {
            throw new Error('Message text cannot be empty');
        }

        const sender = db.prepare('SELECT id FROM users WHERE id = ?').get(senderId);
        if (!sender) {
            throw new Error(`User with id ${senderId} does not exist`);
        }

        const conversation = db.prepare('SELECT id FROM conversations WHERE id = ?').get(conversationId);
        if (!conversation) {
            throw new Error(`Conversation with id ${conversationId} does not exist`);
        }

        const id = uuidv4();
        const createdAt = new Date().toISOString();

        db.prepare(
            'INSERT INTO messages (id, conversationId, senderId, text, createdAt) VALUES (?, ?, ?, ?, ?)'
        ).run(id, conversationId, senderId, text.trim(), createdAt);

        return { id, conversationId, senderId, text: text.trim(), createdAt };
    }

    getMessages(conversationId: string): Message[] {
        const conversation = db.prepare('SELECT id FROM conversations WHERE id = ?').get(conversationId);
        if (!conversation) {
            throw new Error(`Conversation with id ${conversationId} does not exist`);
        }

        const rows = db.prepare(
            'SELECT id, conversationId, senderId, text, createdAt FROM messages WHERE conversationId = ? ORDER BY createdAt ASC'
        ).all(conversationId) as Message[];

        return rows;
    }
}