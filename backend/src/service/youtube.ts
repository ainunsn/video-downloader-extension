import fs from 'fs';
import { YtDlp } from 'ytdlp-nodejs';
import { client } from './redis';
import path from 'path';

const ytDlp = new YtDlp();

export async function downloadYoutubeAudio(url: string, type: 'mp4' | 'mp3') {
  try {
    const result = await ytDlp
      .download(url)
      .filter('mergevideo')
      .quality('2160p')
      .type(type)
      .on('progress', async (p) => {
        console.log(`${p.percentage_str}`);
        await client.set('status', String(p.percentage_str || '0%'));
      })
      .run();

    const outputPath = '/Users/ainun/Downloads/ext-downloaded-files';
    if (!fs.existsSync(outputPath)) {
      fs.mkdirSync(outputPath, { recursive: true });
    }

    const source = result.filePaths[0];
    const name = (result.filePaths[0].split('/').pop()?.split('.')[0] || 'audio') + `.${type}`;

    const destination = path.join(outputPath, name);

    console.log(source, destination);
    fs.rename(source, destination, (err) => {
      console.log(err, 'error moving file');
    });

    await client.del('status');
  } catch (error) {
    throw new Error(`Failed to download audio: ${error}`);
  }
}
