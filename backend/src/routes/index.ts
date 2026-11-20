import { response, Router } from 'express';
import { downloadYoutubeAudio } from '../service/youtube';
import { client } from '../service/redis';

export const router = Router();

router.get('/health', (_request, response) => {
  response.status(200).json({ status: 200, message: 'ok' });
});

type MediaType = 'mp4' | 'mp3';
router.get('/download', async (request, response, next) => {
  try {
    const type: MediaType = (request.query?.type as MediaType) || 'mp4';
    const url = request.query?.url;

    if (!url) {
      return response.status(400).json({
        status: 400,
        message: 'URL not found',
      });
    }

    response.status(200).json({
      status: 200,
      message: 'Download on Progres',
    });
    await client.set('status', String('0%'));

    await downloadYoutubeAudio(url as string, type);
  } catch (error) {
    response.status(500).json({ status: 500, message: 'Internal Service Error' });
  }
});

router.get('/status', async (__request, response, next) => {
  try {
    const status = await client.get('status');
    response.status(200).json({ status: 200, message: 'ok', data: status });
  } catch (error) {
    response.status(500).json({ status: 500, message: 'Internal Service Error' });
  }
});
