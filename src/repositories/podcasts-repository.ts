import fs from 'fs';
import path from 'path';
import { IPodcastModel } from '../models/podcast-model';

const pathFile = path.join(
  __dirname,
  '../repositories/podcasts.json'
);

export const podcastRepository = (
  podcastName?: string
): Promise<IPodcastModel[]> => {
  const encodingType = "utf-8";
  const rawData = fs.readFileSync(pathFile, encodingType);
  let jsonFile = JSON.parse(rawData);

  if (podcastName) {
    jsonFile = jsonFile.filter(
      (podcast: IPodcastModel) => podcast.podcastName === podcastName
    );
  }

  return jsonFile;
};
