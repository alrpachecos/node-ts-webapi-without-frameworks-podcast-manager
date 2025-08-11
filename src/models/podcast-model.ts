export interface IPodcastModel {
    podcastName: string;
    episodeName: string;
    videoId: string;
    cover: string;
    link: string;
    categories: string[];
}

export interface IFilterPodcastModel {
    statusCode: number;
    body: IPodcastModel[];
}

export interface IListPodcastModel {
    statusCode: number;
    body: IPodcastModel[];
}