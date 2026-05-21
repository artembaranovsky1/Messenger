import request from 'supertest';
import app from '../main';

describe('Messenger API Integration', () => {
    let user1: any;
    let user2: any;
    let conversation: any;

    it('should create users', async () => {
        const res1 = await request(app)
            .post('/users')
            .send({ name: 'Alice' });
        expect(res1.status).toBe(201);
        expect(res1.body.name).toBe('Alice');
        user1 = res1.body;

        const res2 = await request(app)
            .post('/users')
            .send({ name: 'Bob' });
        expect(res2.status).toBe(201);
        user2 = res2.body;
    });

    it('should create a conversation', async () => {
        const res = await request(app)
            .post('/conversations')
            .send({ type: 'direct' });
        expect(res.status).toBe(201);
        conversation = res.body;
    });

    it('should send a message', async () => {
        const res = await request(app)
            .post('/messages')
            .send({
                conversationId: conversation.id,
                senderId: user1.id,
                text: 'Hello Bob!'
            });
        expect(res.status).toBe(201);
        expect(res.body.text).toBe('Hello Bob!');
        expect(res.body.id).toBeDefined();
    });

    it('should retrieve message history', async () => {
        const res = await request(app)
            .get(`/conversations/${conversation.id}/messages`);
        expect(res.status).toBe(200);
        expect(res.body.length).toBe(1);
        expect(res.body[0].text).toBe('Hello Bob!');
    });

    it('should return error for non-existent user', async () => {
        const res = await request(app)
            .post('/messages')
            .send({
                conversationId: conversation.id,
                senderId: 'non-existent-id',
                text: 'Hi'
            });
        expect(res.status).toBe(400);
        expect(res.body.error).toMatch(/does not exist/);
    });

    it('should return error for empty message', async () => {
        const res = await request(app)
            .post('/messages')
            .send({
                conversationId: conversation.id,
                senderId: user1.id,
                text: ''
            });
        expect(res.status).toBe(400);
        expect(res.body.error).toMatch(/cannot be empty/);
    });
});