import { IListPodcastModel } from '../models/podcast-model';
import { podcastRepository } from '../repositories/podcasts-repository';
import { HttpStatusCode } from '../utils/status-code';

export const serviceListEpisodes = async () => {
  let responseFormate: IListPodcastModel = {
    statusCode: 0,
    body: [],
  };

  const data = await podcastRepository();

  responseFormate.statusCode =
    data.length > 0 ? HttpStatusCode.OK : HttpStatusCode.NO_CONTENT;

  responseFormate.body = data;

  return responseFormate;
};
