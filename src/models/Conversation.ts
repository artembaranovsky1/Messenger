export type ConversationType = 'direct' | 'group';

export interface Conversation {
    id: string;
    type: ConversationType;
}