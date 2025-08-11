import { IFilterPodcastModel } from "../models/podcast-model";
import { podcastRepository } from "../repositories/podcasts-repository"
import { HttpStatusCode } from "../utils/status-code";


export const serviceFilterEpisodes = async (podcastName: string | undefined): Promise<IFilterPodcastModel> => {
    let responseFormate: IFilterPodcastModel = {
        statusCode: 0,
        body: [],
    }

    const queryString = podcastName?.split("?podcast=")[1] || "";
    const data = await podcastRepository(queryString);

    responseFormate.statusCode = data.length > 0 ? HttpStatusCode.OK : HttpStatusCode.NO_CONTENT;

    responseFormate.body = data;

    return responseFormate;
}