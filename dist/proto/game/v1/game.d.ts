import { BinaryReader, BinaryWriter } from "@bufbuild/protobuf/wire";
export declare const protobufPackage = "proto.game.v1";
export declare enum GameStatus {
    GAME_STATUS_UNSPECIFIED = 0,
    GAME_STATUS_DRAFT = 1,
    GAME_STATUS_PUBLISHED = 2,
    UNRECOGNIZED = -1
}
export declare function gameStatusFromJSON(object: any): GameStatus;
export declare function gameStatusToJSON(object: GameStatus): string;
export interface GamePageRequest {
    page?: number | undefined;
    limit?: number | undefined;
    search: string;
}
export interface GamePageResponse {
    page: number;
    limit: number;
    totalItems: number;
}
export interface PublicGame {
    name: string;
    slug: string;
    summary: string;
    coverUrl: string;
}
export interface PublicGameDetail {
    game: PublicGame | undefined;
    frameUrl: string;
    mobileSupported: boolean;
}
export interface AdminGame {
    gameId: string;
    name: string;
    slug: string;
    summary: string;
    buildKey: string;
    displayOrder: number;
    status: GameStatus;
    revision: number;
    createdAt: string;
    createdUserId: string;
    updatedAt: string;
    updatedUserId: string;
}
export interface ListPublicGamesRequest {
    pagination: GamePageRequest | undefined;
}
export interface ListPublicGamesResponse {
    games: PublicGame[];
    pagination: GamePageResponse | undefined;
}
export interface GetPublicGameRequest {
    slug: string;
}
export interface GetPublicGameResponse {
    game: PublicGameDetail | undefined;
}
export interface ListAdminGamesRequest {
    pagination: GamePageRequest | undefined;
    status: GameStatus;
}
export interface ListAdminGamesResponse {
    games: AdminGame[];
    pagination: GamePageResponse | undefined;
}
export interface GetAdminGameRequest {
    gameId: string;
}
export interface GetAdminGameResponse {
    game: AdminGame | undefined;
}
export interface CreateGameRequest {
    name: string;
    slug: string;
    summary: string;
    buildKey: string;
    displayOrder: number;
    actorId: string;
}
export interface CreateGameResponse {
    game: AdminGame | undefined;
}
export interface UpdateGameRequest {
    gameId: string;
    expectedRevision: number;
    name: string;
    summary: string;
    buildKey: string;
    displayOrder: number;
    actorId: string;
}
export interface UpdateGameResponse {
    game: AdminGame | undefined;
}
export interface SetGamePublicationRequest {
    gameId: string;
    expectedRevision: number;
    targetStatus: GameStatus;
    actorId: string;
}
export interface SetGamePublicationResponse {
    game: AdminGame | undefined;
}
export interface DeleteGameRequest {
    gameId: string;
    expectedRevision: number;
    actorId: string;
}
export interface DeleteGameResponse {
    success: boolean;
}
export declare const GamePageRequest: MessageFns<GamePageRequest>;
export declare const GamePageResponse: MessageFns<GamePageResponse>;
export declare const PublicGame: MessageFns<PublicGame>;
export declare const PublicGameDetail: MessageFns<PublicGameDetail>;
export declare const AdminGame: MessageFns<AdminGame>;
export declare const ListPublicGamesRequest: MessageFns<ListPublicGamesRequest>;
export declare const ListPublicGamesResponse: MessageFns<ListPublicGamesResponse>;
export declare const GetPublicGameRequest: MessageFns<GetPublicGameRequest>;
export declare const GetPublicGameResponse: MessageFns<GetPublicGameResponse>;
export declare const ListAdminGamesRequest: MessageFns<ListAdminGamesRequest>;
export declare const ListAdminGamesResponse: MessageFns<ListAdminGamesResponse>;
export declare const GetAdminGameRequest: MessageFns<GetAdminGameRequest>;
export declare const GetAdminGameResponse: MessageFns<GetAdminGameResponse>;
export declare const CreateGameRequest: MessageFns<CreateGameRequest>;
export declare const CreateGameResponse: MessageFns<CreateGameResponse>;
export declare const UpdateGameRequest: MessageFns<UpdateGameRequest>;
export declare const UpdateGameResponse: MessageFns<UpdateGameResponse>;
export declare const SetGamePublicationRequest: MessageFns<SetGamePublicationRequest>;
export declare const SetGamePublicationResponse: MessageFns<SetGamePublicationResponse>;
export declare const DeleteGameRequest: MessageFns<DeleteGameRequest>;
export declare const DeleteGameResponse: MessageFns<DeleteGameResponse>;
export interface GameService {
    ListPublicGames(request: ListPublicGamesRequest): Promise<ListPublicGamesResponse>;
    GetPublicGame(request: GetPublicGameRequest): Promise<GetPublicGameResponse>;
    ListAdminGames(request: ListAdminGamesRequest): Promise<ListAdminGamesResponse>;
    GetAdminGame(request: GetAdminGameRequest): Promise<GetAdminGameResponse>;
    CreateGame(request: CreateGameRequest): Promise<CreateGameResponse>;
    UpdateGame(request: UpdateGameRequest): Promise<UpdateGameResponse>;
    SetGamePublication(request: SetGamePublicationRequest): Promise<SetGamePublicationResponse>;
    DeleteGame(request: DeleteGameRequest): Promise<DeleteGameResponse>;
}
export declare const GameServiceServiceName = "proto.game.v1.GameService";
export declare class GameServiceClientImpl implements GameService {
    private readonly rpc;
    private readonly service;
    constructor(rpc: Rpc, opts?: {
        service?: string;
    });
    ListPublicGames(request: ListPublicGamesRequest): Promise<ListPublicGamesResponse>;
    GetPublicGame(request: GetPublicGameRequest): Promise<GetPublicGameResponse>;
    ListAdminGames(request: ListAdminGamesRequest): Promise<ListAdminGamesResponse>;
    GetAdminGame(request: GetAdminGameRequest): Promise<GetAdminGameResponse>;
    CreateGame(request: CreateGameRequest): Promise<CreateGameResponse>;
    UpdateGame(request: UpdateGameRequest): Promise<UpdateGameResponse>;
    SetGamePublication(request: SetGamePublicationRequest): Promise<SetGamePublicationResponse>;
    DeleteGame(request: DeleteGameRequest): Promise<DeleteGameResponse>;
}
interface Rpc {
    request(service: string, method: string, data: Uint8Array): Promise<Uint8Array>;
}
type Builtin = Date | Function | Uint8Array | string | number | boolean | undefined;
export type DeepPartial<T> = T extends Builtin ? T : T extends globalThis.Array<infer U> ? globalThis.Array<DeepPartial<U>> : T extends ReadonlyArray<infer U> ? ReadonlyArray<DeepPartial<U>> : T extends {} ? {
    [K in keyof T]?: DeepPartial<T[K]>;
} : Partial<T>;
type KeysOfUnion<T> = T extends T ? keyof T : never;
export type Exact<P, I extends P> = P extends Builtin ? P : P & {
    [K in keyof P]: Exact<P[K], I[K]>;
} & {
    [K in Exclude<keyof I, KeysOfUnion<P>>]: never;
};
export interface MessageFns<T> {
    encode(message: T, writer?: BinaryWriter): BinaryWriter;
    decode(input: BinaryReader | Uint8Array, length?: number): T;
    fromJSON(object: any): T;
    toJSON(message: T): unknown;
    create<I extends Exact<DeepPartial<T>, I>>(base?: I): T;
    fromPartial<I extends Exact<DeepPartial<T>, I>>(object: I): T;
}
export {};
