import { Request, Response } from 'express';

export const messagesController = {
  async sendMessage(req: Request, res: Response): Promise<void> {
    const { receiverId, content } = req.body;
    res.status(201).json({
      success: true,
      message: {
        id: 'msg-new-uuid',
        senderId: 'u-2',
        receiverId,
        content,
        createdAt: new Date().toISOString()
      }
    });
  },

  async getChatHistory(req: Request, res: Response): Promise<void> {
    res.status(200).json({
      success: true,
      messages: [
        {
          id: 'msg-1',
          senderId: 'u-2',
          receiverId: 'u-1',
          content: 'Is original Gmail included?',
          createdAt: '2026-05-21T10:05:00Z'
        }
      ]
    });
  }
};
