"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameServiceClientImpl = exports.GameServiceServiceName = exports.DeleteGameResponse = exports.DeleteGameRequest = exports.SetGamePublicationResponse = exports.SetGamePublicationRequest = exports.UpdateGameResponse = exports.UpdateGameRequest = exports.CreateGameResponse = exports.CreateGameRequest = exports.GetAdminGameResponse = exports.GetAdminGameRequest = exports.ListAdminGamesResponse = exports.ListAdminGamesRequest = exports.GetPublicGameResponse = exports.GetPublicGameRequest = exports.ListPublicGamesResponse = exports.ListPublicGamesRequest = exports.AdminGame = exports.PublicGameDetail = exports.PublicGame = exports.GamePageResponse = exports.GamePageRequest = exports.GameStatus = exports.protobufPackage = void 0;
exports.gameStatusFromJSON = gameStatusFromJSON;
exports.gameStatusToJSON = gameStatusToJSON;
const wire_1 = require("@bufbuild/protobuf/wire");
exports.protobufPackage = "proto.game.v1";
var GameStatus;
(function (GameStatus) {
    GameStatus[GameStatus["GAME_STATUS_UNSPECIFIED"] = 0] = "GAME_STATUS_UNSPECIFIED";
    GameStatus[GameStatus["GAME_STATUS_DRAFT"] = 1] = "GAME_STATUS_DRAFT";
    GameStatus[GameStatus["GAME_STATUS_PUBLISHED"] = 2] = "GAME_STATUS_PUBLISHED";
    GameStatus[GameStatus["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(GameStatus || (exports.GameStatus = GameStatus = {}));
function gameStatusFromJSON(object) {
    switch (object) {
        case 0:
        case "GAME_STATUS_UNSPECIFIED":
            return GameStatus.GAME_STATUS_UNSPECIFIED;
        case 1:
        case "GAME_STATUS_DRAFT":
            return GameStatus.GAME_STATUS_DRAFT;
        case 2:
        case "GAME_STATUS_PUBLISHED":
            return GameStatus.GAME_STATUS_PUBLISHED;
        case -1:
        case "UNRECOGNIZED":
        default:
            return GameStatus.UNRECOGNIZED;
    }
}
function gameStatusToJSON(object) {
    switch (object) {
        case GameStatus.GAME_STATUS_UNSPECIFIED:
            return "GAME_STATUS_UNSPECIFIED";
        case GameStatus.GAME_STATUS_DRAFT:
            return "GAME_STATUS_DRAFT";
        case GameStatus.GAME_STATUS_PUBLISHED:
            return "GAME_STATUS_PUBLISHED";
        case GameStatus.UNRECOGNIZED:
        default:
            return "UNRECOGNIZED";
    }
}
function createBaseGamePageRequest() {
    return { page: undefined, limit: undefined, search: "" };
}
exports.GamePageRequest = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.page !== undefined) {
            writer.uint32(8).int32(message.page);
        }
        if (message.limit !== undefined) {
            writer.uint32(16).int32(message.limit);
        }
        if (message.search !== "") {
            writer.uint32(26).string(message.search);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseGamePageRequest();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 8) {
                        break;
                    }
                    message.page = reader.int32();
                    continue;
                }
                case 2: {
                    if (tag !== 16) {
                        break;
                    }
                    message.limit = reader.int32();
                    continue;
                }
                case 3: {
                    if (tag !== 26) {
                        break;
                    }
                    message.search = reader.string();
                    continue;
                }
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skip(tag & 7);
        }
        return message;
    },
    fromJSON(object) {
        return {
            page: isSet(object.page) ? globalThis.Number(object.page) : undefined,
            limit: isSet(object.limit) ? globalThis.Number(object.limit) : undefined,
            search: isSet(object.search) ? globalThis.String(object.search) : "",
        };
    },
    toJSON(message) {
        const obj = {};
        if (message.page !== undefined) {
            obj.page = Math.round(message.page);
        }
        if (message.limit !== undefined) {
            obj.limit = Math.round(message.limit);
        }
        if (message.search !== "") {
            obj.search = message.search;
        }
        return obj;
    },
    create(base) {
        return exports.GamePageRequest.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseGamePageRequest();
        message.page = object.page ?? undefined;
        message.limit = object.limit ?? undefined;
        message.search = object.search ?? "";
        return message;
    },
};
function createBaseGamePageResponse() {
    return { page: 0, limit: 0, totalItems: 0 };
}
exports.GamePageResponse = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.page !== 0) {
            writer.uint32(8).int32(message.page);
        }
        if (message.limit !== 0) {
            writer.uint32(16).int32(message.limit);
        }
        if (message.totalItems !== 0) {
            writer.uint32(24).int64(message.totalItems);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseGamePageResponse();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 8) {
                        break;
                    }
                    message.page = reader.int32();
                    continue;
                }
                case 2: {
                    if (tag !== 16) {
                        break;
                    }
                    message.limit = reader.int32();
                    continue;
                }
                case 3: {
                    if (tag !== 24) {
                        break;
                    }
                    message.totalItems = longToNumber(reader.int64());
                    continue;
                }
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skip(tag & 7);
        }
        return message;
    },
    fromJSON(object) {
        return {
            page: isSet(object.page) ? globalThis.Number(object.page) : 0,
            limit: isSet(object.limit) ? globalThis.Number(object.limit) : 0,
            totalItems: isSet(object.totalItems) ? globalThis.Number(object.totalItems) : 0,
        };
    },
    toJSON(message) {
        const obj = {};
        if (message.page !== 0) {
            obj.page = Math.round(message.page);
        }
        if (message.limit !== 0) {
            obj.limit = Math.round(message.limit);
        }
        if (message.totalItems !== 0) {
            obj.totalItems = Math.round(message.totalItems);
        }
        return obj;
    },
    create(base) {
        return exports.GamePageResponse.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseGamePageResponse();
        message.page = object.page ?? 0;
        message.limit = object.limit ?? 0;
        message.totalItems = object.totalItems ?? 0;
        return message;
    },
};
function createBasePublicGame() {
    return { name: "", slug: "", summary: "", coverUrl: "" };
}
exports.PublicGame = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.name !== "") {
            writer.uint32(10).string(message.name);
        }
        if (message.slug !== "") {
            writer.uint32(18).string(message.slug);
        }
        if (message.summary !== "") {
            writer.uint32(26).string(message.summary);
        }
        if (message.coverUrl !== "") {
            writer.uint32(34).string(message.coverUrl);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBasePublicGame();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.name = reader.string();
                    continue;
                }
                case 2: {
                    if (tag !== 18) {
                        break;
                    }
                    message.slug = reader.string();
                    continue;
                }
                case 3: {
                    if (tag !== 26) {
                        break;
                    }
                    message.summary = reader.string();
                    continue;
                }
                case 4: {
                    if (tag !== 34) {
                        break;
                    }
                    message.coverUrl = reader.string();
                    continue;
                }
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skip(tag & 7);
        }
        return message;
    },
    fromJSON(object) {
        return {
            name: isSet(object.name) ? globalThis.String(object.name) : "",
            slug: isSet(object.slug) ? globalThis.String(object.slug) : "",
            summary: isSet(object.summary) ? globalThis.String(object.summary) : "",
            coverUrl: isSet(object.coverUrl) ? globalThis.String(object.coverUrl) : "",
        };
    },
    toJSON(message) {
        const obj = {};
        if (message.name !== "") {
            obj.name = message.name;
        }
        if (message.slug !== "") {
            obj.slug = message.slug;
        }
        if (message.summary !== "") {
            obj.summary = message.summary;
        }
        if (message.coverUrl !== "") {
            obj.coverUrl = message.coverUrl;
        }
        return obj;
    },
    create(base) {
        return exports.PublicGame.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBasePublicGame();
        message.name = object.name ?? "";
        message.slug = object.slug ?? "";
        message.summary = object.summary ?? "";
        message.coverUrl = object.coverUrl ?? "";
        return message;
    },
};
function createBasePublicGameDetail() {
    return { game: undefined, frameUrl: "", mobileSupported: false };
}
exports.PublicGameDetail = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.game !== undefined) {
            exports.PublicGame.encode(message.game, writer.uint32(10).fork()).join();
        }
        if (message.frameUrl !== "") {
            writer.uint32(18).string(message.frameUrl);
        }
        if (message.mobileSupported !== false) {
            writer.uint32(24).bool(message.mobileSupported);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBasePublicGameDetail();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.game = exports.PublicGame.decode(reader, reader.uint32());
                    continue;
                }
                case 2: {
                    if (tag !== 18) {
                        break;
                    }
                    message.frameUrl = reader.string();
                    continue;
                }
                case 3: {
                    if (tag !== 24) {
                        break;
                    }
                    message.mobileSupported = reader.bool();
                    continue;
                }
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skip(tag & 7);
        }
        return message;
    },
    fromJSON(object) {
        return {
            game: isSet(object.game) ? exports.PublicGame.fromJSON(object.game) : undefined,
            frameUrl: isSet(object.frameUrl) ? globalThis.String(object.frameUrl) : "",
            mobileSupported: isSet(object.mobileSupported) ? globalThis.Boolean(object.mobileSupported) : false,
        };
    },
    toJSON(message) {
        const obj = {};
        if (message.game !== undefined) {
            obj.game = exports.PublicGame.toJSON(message.game);
        }
        if (message.frameUrl !== "") {
            obj.frameUrl = message.frameUrl;
        }
        if (message.mobileSupported !== false) {
            obj.mobileSupported = message.mobileSupported;
        }
        return obj;
    },
    create(base) {
        return exports.PublicGameDetail.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBasePublicGameDetail();
        message.game = (object.game !== undefined && object.game !== null)
            ? exports.PublicGame.fromPartial(object.game)
            : undefined;
        message.frameUrl = object.frameUrl ?? "";
        message.mobileSupported = object.mobileSupported ?? false;
        return message;
    },
};
function createBaseAdminGame() {
    return {
        gameId: "",
        name: "",
        slug: "",
        summary: "",
        buildKey: "",
        displayOrder: 0,
        status: 0,
        revision: 0,
        createdAt: "",
        createdUserId: "",
        updatedAt: "",
        updatedUserId: "",
    };
}
exports.AdminGame = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.gameId !== "") {
            writer.uint32(10).string(message.gameId);
        }
        if (message.name !== "") {
            writer.uint32(18).string(message.name);
        }
        if (message.slug !== "") {
            writer.uint32(26).string(message.slug);
        }
        if (message.summary !== "") {
            writer.uint32(34).string(message.summary);
        }
        if (message.buildKey !== "") {
            writer.uint32(42).string(message.buildKey);
        }
        if (message.displayOrder !== 0) {
            writer.uint32(48).int32(message.displayOrder);
        }
        if (message.status !== 0) {
            writer.uint32(56).int32(message.status);
        }
        if (message.revision !== 0) {
            writer.uint32(64).int64(message.revision);
        }
        if (message.createdAt !== "") {
            writer.uint32(74).string(message.createdAt);
        }
        if (message.createdUserId !== "") {
            writer.uint32(82).string(message.createdUserId);
        }
        if (message.updatedAt !== "") {
            writer.uint32(90).string(message.updatedAt);
        }
        if (message.updatedUserId !== "") {
            writer.uint32(98).string(message.updatedUserId);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseAdminGame();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.gameId = reader.string();
                    continue;
                }
                case 2: {
                    if (tag !== 18) {
                        break;
                    }
                    message.name = reader.string();
                    continue;
                }
                case 3: {
                    if (tag !== 26) {
                        break;
                    }
                    message.slug = reader.string();
                    continue;
                }
                case 4: {
                    if (tag !== 34) {
                        break;
                    }
                    message.summary = reader.string();
                    continue;
                }
                case 5: {
                    if (tag !== 42) {
                        break;
                    }
                    message.buildKey = reader.string();
                    continue;
                }
                case 6: {
                    if (tag !== 48) {
                        break;
                    }
                    message.displayOrder = reader.int32();
                    continue;
                }
                case 7: {
                    if (tag !== 56) {
                        break;
                    }
                    message.status = reader.int32();
                    continue;
                }
                case 8: {
                    if (tag !== 64) {
                        break;
                    }
                    message.revision = longToNumber(reader.int64());
                    continue;
                }
                case 9: {
                    if (tag !== 74) {
                        break;
                    }
                    message.createdAt = reader.string();
                    continue;
                }
                case 10: {
                    if (tag !== 82) {
                        break;
                    }
                    message.createdUserId = reader.string();
                    continue;
                }
                case 11: {
                    if (tag !== 90) {
                        break;
                    }
                    message.updatedAt = reader.string();
                    continue;
                }
                case 12: {
                    if (tag !== 98) {
                        break;
                    }
                    message.updatedUserId = reader.string();
                    continue;
                }
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skip(tag & 7);
        }
        return message;
    },
    fromJSON(object) {
        return {
            gameId: isSet(object.gameId) ? globalThis.String(object.gameId) : "",
            name: isSet(object.name) ? globalThis.String(object.name) : "",
            slug: isSet(object.slug) ? globalThis.String(object.slug) : "",
            summary: isSet(object.summary) ? globalThis.String(object.summary) : "",
            buildKey: isSet(object.buildKey) ? globalThis.String(object.buildKey) : "",
            displayOrder: isSet(object.displayOrder) ? globalThis.Number(object.displayOrder) : 0,
            status: isSet(object.status) ? gameStatusFromJSON(object.status) : 0,
            revision: isSet(object.revision) ? globalThis.Number(object.revision) : 0,
            createdAt: isSet(object.createdAt) ? globalThis.String(object.createdAt) : "",
            createdUserId: isSet(object.createdUserId) ? globalThis.String(object.createdUserId) : "",
            updatedAt: isSet(object.updatedAt) ? globalThis.String(object.updatedAt) : "",
            updatedUserId: isSet(object.updatedUserId) ? globalThis.String(object.updatedUserId) : "",
        };
    },
    toJSON(message) {
        const obj = {};
        if (message.gameId !== "") {
            obj.gameId = message.gameId;
        }
        if (message.name !== "") {
            obj.name = message.name;
        }
        if (message.slug !== "") {
            obj.slug = message.slug;
        }
        if (message.summary !== "") {
            obj.summary = message.summary;
        }
        if (message.buildKey !== "") {
            obj.buildKey = message.buildKey;
        }
        if (message.displayOrder !== 0) {
            obj.displayOrder = Math.round(message.displayOrder);
        }
        if (message.status !== 0) {
            obj.status = gameStatusToJSON(message.status);
        }
        if (message.revision !== 0) {
            obj.revision = Math.round(message.revision);
        }
        if (message.createdAt !== "") {
            obj.createdAt = message.createdAt;
        }
        if (message.createdUserId !== "") {
            obj.createdUserId = message.createdUserId;
        }
        if (message.updatedAt !== "") {
            obj.updatedAt = message.updatedAt;
        }
        if (message.updatedUserId !== "") {
            obj.updatedUserId = message.updatedUserId;
        }
        return obj;
    },
    create(base) {
        return exports.AdminGame.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseAdminGame();
        message.gameId = object.gameId ?? "";
        message.name = object.name ?? "";
        message.slug = object.slug ?? "";
        message.summary = object.summary ?? "";
        message.buildKey = object.buildKey ?? "";
        message.displayOrder = object.displayOrder ?? 0;
        message.status = object.status ?? 0;
        message.revision = object.revision ?? 0;
        message.createdAt = object.createdAt ?? "";
        message.createdUserId = object.createdUserId ?? "";
        message.updatedAt = object.updatedAt ?? "";
        message.updatedUserId = object.updatedUserId ?? "";
        return message;
    },
};
function createBaseListPublicGamesRequest() {
    return { pagination: undefined };
}
exports.ListPublicGamesRequest = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.pagination !== undefined) {
            exports.GamePageRequest.encode(message.pagination, writer.uint32(10).fork()).join();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseListPublicGamesRequest();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.pagination = exports.GamePageRequest.decode(reader, reader.uint32());
                    continue;
                }
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skip(tag & 7);
        }
        return message;
    },
    fromJSON(object) {
        return { pagination: isSet(object.pagination) ? exports.GamePageRequest.fromJSON(object.pagination) : undefined };
    },
    toJSON(message) {
        const obj = {};
        if (message.pagination !== undefined) {
            obj.pagination = exports.GamePageRequest.toJSON(message.pagination);
        }
        return obj;
    },
    create(base) {
        return exports.ListPublicGamesRequest.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseListPublicGamesRequest();
        message.pagination = (object.pagination !== undefined && object.pagination !== null)
            ? exports.GamePageRequest.fromPartial(object.pagination)
            : undefined;
        return message;
    },
};
function createBaseListPublicGamesResponse() {
    return { games: [], pagination: undefined };
}
exports.ListPublicGamesResponse = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        for (const v of message.games) {
            exports.PublicGame.encode(v, writer.uint32(10).fork()).join();
        }
        if (message.pagination !== undefined) {
            exports.GamePageResponse.encode(message.pagination, writer.uint32(18).fork()).join();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseListPublicGamesResponse();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.games.push(exports.PublicGame.decode(reader, reader.uint32()));
                    continue;
                }
                case 2: {
                    if (tag !== 18) {
                        break;
                    }
                    message.pagination = exports.GamePageResponse.decode(reader, reader.uint32());
                    continue;
                }
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skip(tag & 7);
        }
        return message;
    },
    fromJSON(object) {
        return {
            games: globalThis.Array.isArray(object?.games) ? object.games.map((e) => exports.PublicGame.fromJSON(e)) : [],
            pagination: isSet(object.pagination) ? exports.GamePageResponse.fromJSON(object.pagination) : undefined,
        };
    },
    toJSON(message) {
        const obj = {};
        if (message.games?.length) {
            obj.games = message.games.map((e) => exports.PublicGame.toJSON(e));
        }
        if (message.pagination !== undefined) {
            obj.pagination = exports.GamePageResponse.toJSON(message.pagination);
        }
        return obj;
    },
    create(base) {
        return exports.ListPublicGamesResponse.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseListPublicGamesResponse();
        message.games = object.games?.map((e) => exports.PublicGame.fromPartial(e)) || [];
        message.pagination = (object.pagination !== undefined && object.pagination !== null)
            ? exports.GamePageResponse.fromPartial(object.pagination)
            : undefined;
        return message;
    },
};
function createBaseGetPublicGameRequest() {
    return { slug: "" };
}
exports.GetPublicGameRequest = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.slug !== "") {
            writer.uint32(10).string(message.slug);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseGetPublicGameRequest();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.slug = reader.string();
                    continue;
                }
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skip(tag & 7);
        }
        return message;
    },
    fromJSON(object) {
        return { slug: isSet(object.slug) ? globalThis.String(object.slug) : "" };
    },
    toJSON(message) {
        const obj = {};
        if (message.slug !== "") {
            obj.slug = message.slug;
        }
        return obj;
    },
    create(base) {
        return exports.GetPublicGameRequest.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseGetPublicGameRequest();
        message.slug = object.slug ?? "";
        return message;
    },
};
function createBaseGetPublicGameResponse() {
    return { game: undefined };
}
exports.GetPublicGameResponse = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.game !== undefined) {
            exports.PublicGameDetail.encode(message.game, writer.uint32(10).fork()).join();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseGetPublicGameResponse();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.game = exports.PublicGameDetail.decode(reader, reader.uint32());
                    continue;
                }
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skip(tag & 7);
        }
        return message;
    },
    fromJSON(object) {
        return { game: isSet(object.game) ? exports.PublicGameDetail.fromJSON(object.game) : undefined };
    },
    toJSON(message) {
        const obj = {};
        if (message.game !== undefined) {
            obj.game = exports.PublicGameDetail.toJSON(message.game);
        }
        return obj;
    },
    create(base) {
        return exports.GetPublicGameResponse.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseGetPublicGameResponse();
        message.game = (object.game !== undefined && object.game !== null)
            ? exports.PublicGameDetail.fromPartial(object.game)
            : undefined;
        return message;
    },
};
function createBaseListAdminGamesRequest() {
    return { pagination: undefined, status: 0 };
}
exports.ListAdminGamesRequest = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.pagination !== undefined) {
            exports.GamePageRequest.encode(message.pagination, writer.uint32(10).fork()).join();
        }
        if (message.status !== 0) {
            writer.uint32(16).int32(message.status);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseListAdminGamesRequest();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.pagination = exports.GamePageRequest.decode(reader, reader.uint32());
                    continue;
                }
                case 2: {
                    if (tag !== 16) {
                        break;
                    }
                    message.status = reader.int32();
                    continue;
                }
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skip(tag & 7);
        }
        return message;
    },
    fromJSON(object) {
        return {
            pagination: isSet(object.pagination) ? exports.GamePageRequest.fromJSON(object.pagination) : undefined,
            status: isSet(object.status) ? gameStatusFromJSON(object.status) : 0,
        };
    },
    toJSON(message) {
        const obj = {};
        if (message.pagination !== undefined) {
            obj.pagination = exports.GamePageRequest.toJSON(message.pagination);
        }
        if (message.status !== 0) {
            obj.status = gameStatusToJSON(message.status);
        }
        return obj;
    },
    create(base) {
        return exports.ListAdminGamesRequest.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseListAdminGamesRequest();
        message.pagination = (object.pagination !== undefined && object.pagination !== null)
            ? exports.GamePageRequest.fromPartial(object.pagination)
            : undefined;
        message.status = object.status ?? 0;
        return message;
    },
};
function createBaseListAdminGamesResponse() {
    return { games: [], pagination: undefined };
}
exports.ListAdminGamesResponse = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        for (const v of message.games) {
            exports.AdminGame.encode(v, writer.uint32(10).fork()).join();
        }
        if (message.pagination !== undefined) {
            exports.GamePageResponse.encode(message.pagination, writer.uint32(18).fork()).join();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseListAdminGamesResponse();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.games.push(exports.AdminGame.decode(reader, reader.uint32()));
                    continue;
                }
                case 2: {
                    if (tag !== 18) {
                        break;
                    }
                    message.pagination = exports.GamePageResponse.decode(reader, reader.uint32());
                    continue;
                }
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skip(tag & 7);
        }
        return message;
    },
    fromJSON(object) {
        return {
            games: globalThis.Array.isArray(object?.games) ? object.games.map((e) => exports.AdminGame.fromJSON(e)) : [],
            pagination: isSet(object.pagination) ? exports.GamePageResponse.fromJSON(object.pagination) : undefined,
        };
    },
    toJSON(message) {
        const obj = {};
        if (message.games?.length) {
            obj.games = message.games.map((e) => exports.AdminGame.toJSON(e));
        }
        if (message.pagination !== undefined) {
            obj.pagination = exports.GamePageResponse.toJSON(message.pagination);
        }
        return obj;
    },
    create(base) {
        return exports.ListAdminGamesResponse.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseListAdminGamesResponse();
        message.games = object.games?.map((e) => exports.AdminGame.fromPartial(e)) || [];
        message.pagination = (object.pagination !== undefined && object.pagination !== null)
            ? exports.GamePageResponse.fromPartial(object.pagination)
            : undefined;
        return message;
    },
};
function createBaseGetAdminGameRequest() {
    return { gameId: "" };
}
exports.GetAdminGameRequest = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.gameId !== "") {
            writer.uint32(10).string(message.gameId);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseGetAdminGameRequest();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.gameId = reader.string();
                    continue;
                }
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skip(tag & 7);
        }
        return message;
    },
    fromJSON(object) {
        return { gameId: isSet(object.gameId) ? globalThis.String(object.gameId) : "" };
    },
    toJSON(message) {
        const obj = {};
        if (message.gameId !== "") {
            obj.gameId = message.gameId;
        }
        return obj;
    },
    create(base) {
        return exports.GetAdminGameRequest.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseGetAdminGameRequest();
        message.gameId = object.gameId ?? "";
        return message;
    },
};
function createBaseGetAdminGameResponse() {
    return { game: undefined };
}
exports.GetAdminGameResponse = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.game !== undefined) {
            exports.AdminGame.encode(message.game, writer.uint32(10).fork()).join();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseGetAdminGameResponse();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.game = exports.AdminGame.decode(reader, reader.uint32());
                    continue;
                }
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skip(tag & 7);
        }
        return message;
    },
    fromJSON(object) {
        return { game: isSet(object.game) ? exports.AdminGame.fromJSON(object.game) : undefined };
    },
    toJSON(message) {
        const obj = {};
        if (message.game !== undefined) {
            obj.game = exports.AdminGame.toJSON(message.game);
        }
        return obj;
    },
    create(base) {
        return exports.GetAdminGameResponse.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseGetAdminGameResponse();
        message.game = (object.game !== undefined && object.game !== null) ? exports.AdminGame.fromPartial(object.game) : undefined;
        return message;
    },
};
function createBaseCreateGameRequest() {
    return { name: "", slug: "", summary: "", buildKey: "", displayOrder: 0, actorId: "" };
}
exports.CreateGameRequest = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.name !== "") {
            writer.uint32(10).string(message.name);
        }
        if (message.slug !== "") {
            writer.uint32(18).string(message.slug);
        }
        if (message.summary !== "") {
            writer.uint32(26).string(message.summary);
        }
        if (message.buildKey !== "") {
            writer.uint32(34).string(message.buildKey);
        }
        if (message.displayOrder !== 0) {
            writer.uint32(40).int32(message.displayOrder);
        }
        if (message.actorId !== "") {
            writer.uint32(50).string(message.actorId);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseCreateGameRequest();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.name = reader.string();
                    continue;
                }
                case 2: {
                    if (tag !== 18) {
                        break;
                    }
                    message.slug = reader.string();
                    continue;
                }
                case 3: {
                    if (tag !== 26) {
                        break;
                    }
                    message.summary = reader.string();
                    continue;
                }
                case 4: {
                    if (tag !== 34) {
                        break;
                    }
                    message.buildKey = reader.string();
                    continue;
                }
                case 5: {
                    if (tag !== 40) {
                        break;
                    }
                    message.displayOrder = reader.int32();
                    continue;
                }
                case 6: {
                    if (tag !== 50) {
                        break;
                    }
                    message.actorId = reader.string();
                    continue;
                }
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skip(tag & 7);
        }
        return message;
    },
    fromJSON(object) {
        return {
            name: isSet(object.name) ? globalThis.String(object.name) : "",
            slug: isSet(object.slug) ? globalThis.String(object.slug) : "",
            summary: isSet(object.summary) ? globalThis.String(object.summary) : "",
            buildKey: isSet(object.buildKey) ? globalThis.String(object.buildKey) : "",
            displayOrder: isSet(object.displayOrder) ? globalThis.Number(object.displayOrder) : 0,
            actorId: isSet(object.actorId) ? globalThis.String(object.actorId) : "",
        };
    },
    toJSON(message) {
        const obj = {};
        if (message.name !== "") {
            obj.name = message.name;
        }
        if (message.slug !== "") {
            obj.slug = message.slug;
        }
        if (message.summary !== "") {
            obj.summary = message.summary;
        }
        if (message.buildKey !== "") {
            obj.buildKey = message.buildKey;
        }
        if (message.displayOrder !== 0) {
            obj.displayOrder = Math.round(message.displayOrder);
        }
        if (message.actorId !== "") {
            obj.actorId = message.actorId;
        }
        return obj;
    },
    create(base) {
        return exports.CreateGameRequest.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseCreateGameRequest();
        message.name = object.name ?? "";
        message.slug = object.slug ?? "";
        message.summary = object.summary ?? "";
        message.buildKey = object.buildKey ?? "";
        message.displayOrder = object.displayOrder ?? 0;
        message.actorId = object.actorId ?? "";
        return message;
    },
};
function createBaseCreateGameResponse() {
    return { game: undefined };
}
exports.CreateGameResponse = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.game !== undefined) {
            exports.AdminGame.encode(message.game, writer.uint32(10).fork()).join();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseCreateGameResponse();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.game = exports.AdminGame.decode(reader, reader.uint32());
                    continue;
                }
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skip(tag & 7);
        }
        return message;
    },
    fromJSON(object) {
        return { game: isSet(object.game) ? exports.AdminGame.fromJSON(object.game) : undefined };
    },
    toJSON(message) {
        const obj = {};
        if (message.game !== undefined) {
            obj.game = exports.AdminGame.toJSON(message.game);
        }
        return obj;
    },
    create(base) {
        return exports.CreateGameResponse.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseCreateGameResponse();
        message.game = (object.game !== undefined && object.game !== null) ? exports.AdminGame.fromPartial(object.game) : undefined;
        return message;
    },
};
function createBaseUpdateGameRequest() {
    return { gameId: "", expectedRevision: 0, name: "", summary: "", buildKey: "", displayOrder: 0, actorId: "" };
}
exports.UpdateGameRequest = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.gameId !== "") {
            writer.uint32(10).string(message.gameId);
        }
        if (message.expectedRevision !== 0) {
            writer.uint32(16).int64(message.expectedRevision);
        }
        if (message.name !== "") {
            writer.uint32(26).string(message.name);
        }
        if (message.summary !== "") {
            writer.uint32(34).string(message.summary);
        }
        if (message.buildKey !== "") {
            writer.uint32(42).string(message.buildKey);
        }
        if (message.displayOrder !== 0) {
            writer.uint32(48).int32(message.displayOrder);
        }
        if (message.actorId !== "") {
            writer.uint32(58).string(message.actorId);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseUpdateGameRequest();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.gameId = reader.string();
                    continue;
                }
                case 2: {
                    if (tag !== 16) {
                        break;
                    }
                    message.expectedRevision = longToNumber(reader.int64());
                    continue;
                }
                case 3: {
                    if (tag !== 26) {
                        break;
                    }
                    message.name = reader.string();
                    continue;
                }
                case 4: {
                    if (tag !== 34) {
                        break;
                    }
                    message.summary = reader.string();
                    continue;
                }
                case 5: {
                    if (tag !== 42) {
                        break;
                    }
                    message.buildKey = reader.string();
                    continue;
                }
                case 6: {
                    if (tag !== 48) {
                        break;
                    }
                    message.displayOrder = reader.int32();
                    continue;
                }
                case 7: {
                    if (tag !== 58) {
                        break;
                    }
                    message.actorId = reader.string();
                    continue;
                }
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skip(tag & 7);
        }
        return message;
    },
    fromJSON(object) {
        return {
            gameId: isSet(object.gameId) ? globalThis.String(object.gameId) : "",
            expectedRevision: isSet(object.expectedRevision) ? globalThis.Number(object.expectedRevision) : 0,
            name: isSet(object.name) ? globalThis.String(object.name) : "",
            summary: isSet(object.summary) ? globalThis.String(object.summary) : "",
            buildKey: isSet(object.buildKey) ? globalThis.String(object.buildKey) : "",
            displayOrder: isSet(object.displayOrder) ? globalThis.Number(object.displayOrder) : 0,
            actorId: isSet(object.actorId) ? globalThis.String(object.actorId) : "",
        };
    },
    toJSON(message) {
        const obj = {};
        if (message.gameId !== "") {
            obj.gameId = message.gameId;
        }
        if (message.expectedRevision !== 0) {
            obj.expectedRevision = Math.round(message.expectedRevision);
        }
        if (message.name !== "") {
            obj.name = message.name;
        }
        if (message.summary !== "") {
            obj.summary = message.summary;
        }
        if (message.buildKey !== "") {
            obj.buildKey = message.buildKey;
        }
        if (message.displayOrder !== 0) {
            obj.displayOrder = Math.round(message.displayOrder);
        }
        if (message.actorId !== "") {
            obj.actorId = message.actorId;
        }
        return obj;
    },
    create(base) {
        return exports.UpdateGameRequest.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseUpdateGameRequest();
        message.gameId = object.gameId ?? "";
        message.expectedRevision = object.expectedRevision ?? 0;
        message.name = object.name ?? "";
        message.summary = object.summary ?? "";
        message.buildKey = object.buildKey ?? "";
        message.displayOrder = object.displayOrder ?? 0;
        message.actorId = object.actorId ?? "";
        return message;
    },
};
function createBaseUpdateGameResponse() {
    return { game: undefined };
}
exports.UpdateGameResponse = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.game !== undefined) {
            exports.AdminGame.encode(message.game, writer.uint32(10).fork()).join();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseUpdateGameResponse();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.game = exports.AdminGame.decode(reader, reader.uint32());
                    continue;
                }
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skip(tag & 7);
        }
        return message;
    },
    fromJSON(object) {
        return { game: isSet(object.game) ? exports.AdminGame.fromJSON(object.game) : undefined };
    },
    toJSON(message) {
        const obj = {};
        if (message.game !== undefined) {
            obj.game = exports.AdminGame.toJSON(message.game);
        }
        return obj;
    },
    create(base) {
        return exports.UpdateGameResponse.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseUpdateGameResponse();
        message.game = (object.game !== undefined && object.game !== null) ? exports.AdminGame.fromPartial(object.game) : undefined;
        return message;
    },
};
function createBaseSetGamePublicationRequest() {
    return { gameId: "", expectedRevision: 0, targetStatus: 0, actorId: "" };
}
exports.SetGamePublicationRequest = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.gameId !== "") {
            writer.uint32(10).string(message.gameId);
        }
        if (message.expectedRevision !== 0) {
            writer.uint32(16).int64(message.expectedRevision);
        }
        if (message.targetStatus !== 0) {
            writer.uint32(24).int32(message.targetStatus);
        }
        if (message.actorId !== "") {
            writer.uint32(34).string(message.actorId);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseSetGamePublicationRequest();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.gameId = reader.string();
                    continue;
                }
                case 2: {
                    if (tag !== 16) {
                        break;
                    }
                    message.expectedRevision = longToNumber(reader.int64());
                    continue;
                }
                case 3: {
                    if (tag !== 24) {
                        break;
                    }
                    message.targetStatus = reader.int32();
                    continue;
                }
                case 4: {
                    if (tag !== 34) {
                        break;
                    }
                    message.actorId = reader.string();
                    continue;
                }
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skip(tag & 7);
        }
        return message;
    },
    fromJSON(object) {
        return {
            gameId: isSet(object.gameId) ? globalThis.String(object.gameId) : "",
            expectedRevision: isSet(object.expectedRevision) ? globalThis.Number(object.expectedRevision) : 0,
            targetStatus: isSet(object.targetStatus) ? gameStatusFromJSON(object.targetStatus) : 0,
            actorId: isSet(object.actorId) ? globalThis.String(object.actorId) : "",
        };
    },
    toJSON(message) {
        const obj = {};
        if (message.gameId !== "") {
            obj.gameId = message.gameId;
        }
        if (message.expectedRevision !== 0) {
            obj.expectedRevision = Math.round(message.expectedRevision);
        }
        if (message.targetStatus !== 0) {
            obj.targetStatus = gameStatusToJSON(message.targetStatus);
        }
        if (message.actorId !== "") {
            obj.actorId = message.actorId;
        }
        return obj;
    },
    create(base) {
        return exports.SetGamePublicationRequest.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseSetGamePublicationRequest();
        message.gameId = object.gameId ?? "";
        message.expectedRevision = object.expectedRevision ?? 0;
        message.targetStatus = object.targetStatus ?? 0;
        message.actorId = object.actorId ?? "";
        return message;
    },
};
function createBaseSetGamePublicationResponse() {
    return { game: undefined };
}
exports.SetGamePublicationResponse = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.game !== undefined) {
            exports.AdminGame.encode(message.game, writer.uint32(10).fork()).join();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseSetGamePublicationResponse();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.game = exports.AdminGame.decode(reader, reader.uint32());
                    continue;
                }
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skip(tag & 7);
        }
        return message;
    },
    fromJSON(object) {
        return { game: isSet(object.game) ? exports.AdminGame.fromJSON(object.game) : undefined };
    },
    toJSON(message) {
        const obj = {};
        if (message.game !== undefined) {
            obj.game = exports.AdminGame.toJSON(message.game);
        }
        return obj;
    },
    create(base) {
        return exports.SetGamePublicationResponse.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseSetGamePublicationResponse();
        message.game = (object.game !== undefined && object.game !== null) ? exports.AdminGame.fromPartial(object.game) : undefined;
        return message;
    },
};
function createBaseDeleteGameRequest() {
    return { gameId: "", expectedRevision: 0, actorId: "" };
}
exports.DeleteGameRequest = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.gameId !== "") {
            writer.uint32(10).string(message.gameId);
        }
        if (message.expectedRevision !== 0) {
            writer.uint32(16).int64(message.expectedRevision);
        }
        if (message.actorId !== "") {
            writer.uint32(26).string(message.actorId);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseDeleteGameRequest();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.gameId = reader.string();
                    continue;
                }
                case 2: {
                    if (tag !== 16) {
                        break;
                    }
                    message.expectedRevision = longToNumber(reader.int64());
                    continue;
                }
                case 3: {
                    if (tag !== 26) {
                        break;
                    }
                    message.actorId = reader.string();
                    continue;
                }
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skip(tag & 7);
        }
        return message;
    },
    fromJSON(object) {
        return {
            gameId: isSet(object.gameId) ? globalThis.String(object.gameId) : "",
            expectedRevision: isSet(object.expectedRevision) ? globalThis.Number(object.expectedRevision) : 0,
            actorId: isSet(object.actorId) ? globalThis.String(object.actorId) : "",
        };
    },
    toJSON(message) {
        const obj = {};
        if (message.gameId !== "") {
            obj.gameId = message.gameId;
        }
        if (message.expectedRevision !== 0) {
            obj.expectedRevision = Math.round(message.expectedRevision);
        }
        if (message.actorId !== "") {
            obj.actorId = message.actorId;
        }
        return obj;
    },
    create(base) {
        return exports.DeleteGameRequest.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseDeleteGameRequest();
        message.gameId = object.gameId ?? "";
        message.expectedRevision = object.expectedRevision ?? 0;
        message.actorId = object.actorId ?? "";
        return message;
    },
};
function createBaseDeleteGameResponse() {
    return { success: false };
}
exports.DeleteGameResponse = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.success !== false) {
            writer.uint32(8).bool(message.success);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseDeleteGameResponse();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 8) {
                        break;
                    }
                    message.success = reader.bool();
                    continue;
                }
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skip(tag & 7);
        }
        return message;
    },
    fromJSON(object) {
        return { success: isSet(object.success) ? globalThis.Boolean(object.success) : false };
    },
    toJSON(message) {
        const obj = {};
        if (message.success !== false) {
            obj.success = message.success;
        }
        return obj;
    },
    create(base) {
        return exports.DeleteGameResponse.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseDeleteGameResponse();
        message.success = object.success ?? false;
        return message;
    },
};
exports.GameServiceServiceName = "proto.game.v1.GameService";
class GameServiceClientImpl {
    rpc;
    service;
    constructor(rpc, opts) {
        this.service = opts?.service || exports.GameServiceServiceName;
        this.rpc = rpc;
        this.ListPublicGames = this.ListPublicGames.bind(this);
        this.GetPublicGame = this.GetPublicGame.bind(this);
        this.ListAdminGames = this.ListAdminGames.bind(this);
        this.GetAdminGame = this.GetAdminGame.bind(this);
        this.CreateGame = this.CreateGame.bind(this);
        this.UpdateGame = this.UpdateGame.bind(this);
        this.SetGamePublication = this.SetGamePublication.bind(this);
        this.DeleteGame = this.DeleteGame.bind(this);
    }
    ListPublicGames(request) {
        const data = exports.ListPublicGamesRequest.encode(request).finish();
        const promise = this.rpc.request(this.service, "ListPublicGames", data);
        return promise.then((data) => exports.ListPublicGamesResponse.decode(new wire_1.BinaryReader(data)));
    }
    GetPublicGame(request) {
        const data = exports.GetPublicGameRequest.encode(request).finish();
        const promise = this.rpc.request(this.service, "GetPublicGame", data);
        return promise.then((data) => exports.GetPublicGameResponse.decode(new wire_1.BinaryReader(data)));
    }
    ListAdminGames(request) {
        const data = exports.ListAdminGamesRequest.encode(request).finish();
        const promise = this.rpc.request(this.service, "ListAdminGames", data);
        return promise.then((data) => exports.ListAdminGamesResponse.decode(new wire_1.BinaryReader(data)));
    }
    GetAdminGame(request) {
        const data = exports.GetAdminGameRequest.encode(request).finish();
        const promise = this.rpc.request(this.service, "GetAdminGame", data);
        return promise.then((data) => exports.GetAdminGameResponse.decode(new wire_1.BinaryReader(data)));
    }
    CreateGame(request) {
        const data = exports.CreateGameRequest.encode(request).finish();
        const promise = this.rpc.request(this.service, "CreateGame", data);
        return promise.then((data) => exports.CreateGameResponse.decode(new wire_1.BinaryReader(data)));
    }
    UpdateGame(request) {
        const data = exports.UpdateGameRequest.encode(request).finish();
        const promise = this.rpc.request(this.service, "UpdateGame", data);
        return promise.then((data) => exports.UpdateGameResponse.decode(new wire_1.BinaryReader(data)));
    }
    SetGamePublication(request) {
        const data = exports.SetGamePublicationRequest.encode(request).finish();
        const promise = this.rpc.request(this.service, "SetGamePublication", data);
        return promise.then((data) => exports.SetGamePublicationResponse.decode(new wire_1.BinaryReader(data)));
    }
    DeleteGame(request) {
        const data = exports.DeleteGameRequest.encode(request).finish();
        const promise = this.rpc.request(this.service, "DeleteGame", data);
        return promise.then((data) => exports.DeleteGameResponse.decode(new wire_1.BinaryReader(data)));
    }
}
exports.GameServiceClientImpl = GameServiceClientImpl;
function longToNumber(int64) {
    const num = globalThis.Number(int64.toString());
    if (num > globalThis.Number.MAX_SAFE_INTEGER) {
        throw new globalThis.Error("Value is larger than Number.MAX_SAFE_INTEGER");
    }
    if (num < globalThis.Number.MIN_SAFE_INTEGER) {
        throw new globalThis.Error("Value is smaller than Number.MIN_SAFE_INTEGER");
    }
    return num;
}
function isSet(value) {
    return value !== null && value !== undefined;
}
//# sourceMappingURL=game.js.map