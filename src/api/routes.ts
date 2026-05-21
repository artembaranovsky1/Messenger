import { Router, Request, Response } from 'express';
import { MessageService } from '../services/MessageService';

const router = Router();
const messageService = new MessageService();

// Отримати всіх користувачів
router.get('/users', (req: Request, res: Response) => {
    try {
        const users = messageService.getAllUsers();
        res.json(users);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// Створити користувача
router.post('/users', (req: Request, res: Response) => {
    try {
        const { name } = req.body;
        const user = messageService.createUser(name);
        res.status(201).json(user);
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
});

// Отримати всі розмови
router.get('/conversations', (req: Request, res: Response) => {
    try {
        const conversations = messageService.getAllConversations();
        res.json(conversations);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// Створити розмову
router.post('/conversations', (req: Request, res: Response) => {
    try {
        const { type } = req.body;
        const conversation = messageService.createConversation(type || 'direct');
        res.status(201).json(conversation);
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
});

// Відправити повідомлення
router.post('/messages', (req: Request, res: Response) => {
    try {
        const { conversationId, senderId, text } = req.body;
        const message = messageService.sendMessage(conversationId, senderId, text);
        res.status(201).json(message);
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
});

// Отримати повідомлення розмови
router.get('/conversations/:id/messages', (req: Request, res: Response) => {
    try {
        const conversationId = req.params.id;
        const messages = messageService.getMessages(conversationId);
        res.json(messages);
    } catch (error: any) {
        res.status(404).json({ error: error.message });
    }
});

export default router;