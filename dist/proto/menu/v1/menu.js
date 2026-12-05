"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MenuServiceClientImpl = exports.MenuServiceServiceName = exports.ResourceDefaultViewResponse = exports.SetResourceDefaultViewRequest = exports.GetResourceDefaultViewRequest = exports.ReorderMenuItemsResponse = exports.ReorderMenuItemsRequest = exports.DeleteMenuItemResponse = exports.DeleteMenuItemRequest = exports.MenuItemResponse = exports.UpdateMenuItemRequest = exports.CreateMenuItemRequest = exports.ListMenuItemsResponse = exports.ListMenuItemsRequest = exports.MenuItemData = exports.MenuTreeNode = exports.GetSuperMenusResponse = exports.GetSuperMenusRequest = exports.SuperMenu = exports.Menu = exports.SubMenu = exports.protobufPackage = void 0;
const wire_1 = require("@bufbuild/protobuf/wire");
exports.protobufPackage = "proto.menu.v1";
function createBaseSubMenu() {
    return { name: "", url: "" };
}
exports.SubMenu = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.name !== "") {
            writer.uint32(10).string(message.name);
        }
        if (message.url !== "") {
            writer.uint32(18).string(message.url);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseSubMenu();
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
                    message.url = reader.string();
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
            url: isSet(object.url) ? globalThis.String(object.url) : "",
        };
    },
    toJSON(message) {
        const obj = {};
        if (message.name !== "") {
            obj.name = message.name;
        }
        if (message.url !== "") {
            obj.url = message.url;
        }
        return obj;
    },
    create(base) {
        return exports.SubMenu.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseSubMenu();
        message.name = object.name ?? "";
        message.url = object.url ?? "";
        return message;
    },
};
function createBaseMenu() {
    return { name: "", url: "", icon: undefined, subMenus: [] };
}
exports.Menu = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.name !== "") {
            writer.uint32(10).string(message.name);
        }
        if (message.url !== "") {
            writer.uint32(18).string(message.url);
        }
        if (message.icon !== undefined) {
            writer.uint32(26).string(message.icon);
        }
        for (const v of message.subMenus) {
            exports.SubMenu.encode(v, writer.uint32(34).fork()).join();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseMenu();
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
                    message.url = reader.string();
                    continue;
                }
                case 3: {
                    if (tag !== 26) {
                        break;
                    }
                    message.icon = reader.string();
                    continue;
                }
                case 4: {
                    if (tag !== 34) {
                        break;
                    }
                    message.subMenus.push(exports.SubMenu.decode(reader, reader.uint32()));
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
            url: isSet(object.url) ? globalThis.String(object.url) : "",
            icon: isSet(object.icon) ? globalThis.String(object.icon) : undefined,
            subMenus: globalThis.Array.isArray(object?.subMenus) ? object.subMenus.map((e) => exports.SubMenu.fromJSON(e)) : [],
        };
    },
    toJSON(message) {
        const obj = {};
        if (message.name !== "") {
            obj.name = message.name;
        }
        if (message.url !== "") {
            obj.url = message.url;
        }
        if (message.icon !== undefined) {
            obj.icon = message.icon;
        }
        if (message.subMenus?.length) {
            obj.subMenus = message.subMenus.map((e) => exports.SubMenu.toJSON(e));
        }
        return obj;
    },
    create(base) {
        return exports.Menu.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseMenu();
        message.name = object.name ?? "";
        message.url = object.url ?? "";
        message.icon = object.icon ?? undefined;
        message.subMenus = object.subMenus?.map((e) => exports.SubMenu.fromPartial(e)) || [];
        return message;
    },
};
function createBaseSuperMenu() {
    return { name: "", url: "", description: "", icon: undefined, menus: [] };
}
exports.SuperMenu = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.name !== "") {
            writer.uint32(10).string(message.name);
        }
        if (message.url !== "") {
            writer.uint32(18).string(message.url);
        }
        if (message.description !== "") {
            writer.uint32(26).string(message.description);
        }
        if (message.icon !== undefined) {
            writer.uint32(34).string(message.icon);
        }
        for (const v of message.menus) {
            exports.Menu.encode(v, writer.uint32(42).fork()).join();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseSuperMenu();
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
                    message.url = reader.string();
                    continue;
                }
                case 3: {
                    if (tag !== 26) {
                        break;
                    }
                    message.description = reader.string();
                    continue;
                }
                case 4: {
                    if (tag !== 34) {
                        break;
                    }
                    message.icon = reader.string();
                    continue;
                }
                case 5: {
                    if (tag !== 42) {
                        break;
                    }
                    message.menus.push(exports.Menu.decode(reader, reader.uint32()));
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
            url: isSet(object.url) ? globalThis.String(object.url) : "",
            description: isSet(object.description) ? globalThis.String(object.description) : "",
            icon: isSet(object.icon) ? globalThis.String(object.icon) : undefined,
            menus: globalThis.Array.isArray(object?.menus) ? object.menus.map((e) => exports.Menu.fromJSON(e)) : [],
        };
    },
    toJSON(message) {
        const obj = {};
        if (message.name !== "") {
            obj.name = message.name;
        }
        if (message.url !== "") {
            obj.url = message.url;
        }
        if (message.description !== "") {
            obj.description = message.description;
        }
        if (message.icon !== undefined) {
            obj.icon = message.icon;
        }
        if (message.menus?.length) {
            obj.menus = message.menus.map((e) => exports.Menu.toJSON(e));
        }
        return obj;
    },
    create(base) {
        return exports.SuperMenu.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseSuperMenu();
        message.name = object.name ?? "";
        message.url = object.url ?? "";
        message.description = object.description ?? "";
        message.icon = object.icon ?? undefined;
        message.menus = object.menus?.map((e) => exports.Menu.fromPartial(e)) || [];
        return message;
    },
};
function createBaseGetSuperMenusRequest() {
    return { userId: "" };
}
exports.GetSuperMenusRequest = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.userId !== "") {
            writer.uint32(10).string(message.userId);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseGetSuperMenusRequest();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.userId = reader.string();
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
        return { userId: isSet(object.userId) ? globalThis.String(object.userId) : "" };
    },
    toJSON(message) {
        const obj = {};
        if (message.userId !== "") {
            obj.userId = message.userId;
        }
        return obj;
    },
    create(base) {
        return exports.GetSuperMenusRequest.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseGetSuperMenusRequest();
        message.userId = object.userId ?? "";
        return message;
    },
};
function createBaseGetSuperMenusResponse() {
    return { superMenus: [], tree: [] };
}
exports.GetSuperMenusResponse = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        for (const v of message.superMenus) {
            exports.SuperMenu.encode(v, writer.uint32(10).fork()).join();
        }
        for (const v of message.tree) {
            exports.MenuTreeNode.encode(v, writer.uint32(18).fork()).join();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseGetSuperMenusResponse();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.superMenus.push(exports.SuperMenu.decode(reader, reader.uint32()));
                    continue;
                }
                case 2: {
                    if (tag !== 18) {
                        break;
                    }
                    message.tree.push(exports.MenuTreeNode.decode(reader, reader.uint32()));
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
            superMenus: globalThis.Array.isArray(object?.superMenus)
                ? object.superMenus.map((e) => exports.SuperMenu.fromJSON(e))
                : [],
            tree: globalThis.Array.isArray(object?.tree) ? object.tree.map((e) => exports.MenuTreeNode.fromJSON(e)) : [],
        };
    },
    toJSON(message) {
        const obj = {};
        if (message.superMenus?.length) {
            obj.superMenus = message.superMenus.map((e) => exports.SuperMenu.toJSON(e));
        }
        if (message.tree?.length) {
            obj.tree = message.tree.map((e) => exports.MenuTreeNode.toJSON(e));
        }
        return obj;
    },
    create(base) {
        return exports.GetSuperMenusResponse.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseGetSuperMenusResponse();
        message.superMenus = object.superMenus?.map((e) => exports.SuperMenu.fromPartial(e)) || [];
        message.tree = object.tree?.map((e) => exports.MenuTreeNode.fromPartial(e)) || [];
        return message;
    },
};
function createBaseMenuTreeNode() {
    return { id: "", name: "", url: "", icon: "", children: [] };
}
exports.MenuTreeNode = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.id !== "") {
            writer.uint32(10).string(message.id);
        }
        if (message.name !== "") {
            writer.uint32(18).string(message.name);
        }
        if (message.url !== "") {
            writer.uint32(26).string(message.url);
        }
        if (message.icon !== "") {
            writer.uint32(34).string(message.icon);
        }
        for (const v of message.children) {
            exports.MenuTreeNode.encode(v, writer.uint32(42).fork()).join();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseMenuTreeNode();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.id = reader.string();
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
                    message.url = reader.string();
                    continue;
                }
                case 4: {
                    if (tag !== 34) {
                        break;
                    }
                    message.icon = reader.string();
                    continue;
                }
                case 5: {
                    if (tag !== 42) {
                        break;
                    }
                    message.children.push(exports.MenuTreeNode.decode(reader, reader.uint32()));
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
            id: isSet(object.id) ? globalThis.String(object.id) : "",
            name: isSet(object.name) ? globalThis.String(object.name) : "",
            url: isSet(object.url) ? globalThis.String(object.url) : "",
            icon: isSet(object.icon) ? globalThis.String(object.icon) : "",
            children: globalThis.Array.isArray(object?.children)
                ? object.children.map((e) => exports.MenuTreeNode.fromJSON(e))
                : [],
        };
    },
    toJSON(message) {
        const obj = {};
        if (message.id !== "") {
            obj.id = message.id;
        }
        if (message.name !== "") {
            obj.name = message.name;
        }
        if (message.url !== "") {
            obj.url = message.url;
        }
        if (message.icon !== "") {
            obj.icon = message.icon;
        }
        if (message.children?.length) {
            obj.children = message.children.map((e) => exports.MenuTreeNode.toJSON(e));
        }
        return obj;
    },
    create(base) {
        return exports.MenuTreeNode.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseMenuTreeNode();
        message.id = object.id ?? "";
        message.name = object.name ?? "";
        message.url = object.url ?? "";
        message.icon = object.icon ?? "";
        message.children = object.children?.map((e) => exports.MenuTreeNode.fromPartial(e)) || [];
        return message;
    },
};
function createBaseMenuItemData() {
    return { id: "", parentId: "", name: "", icon: "", resourceId: "", order: 0, active: false, description: undefined };
}
exports.MenuItemData = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.id !== "") {
            writer.uint32(10).string(message.id);
        }
        if (message.parentId !== "") {
            writer.uint32(18).string(message.parentId);
        }
        if (message.name !== "") {
            writer.uint32(26).string(message.name);
        }
        if (message.icon !== "") {
            writer.uint32(34).string(message.icon);
        }
        if (message.resourceId !== "") {
            writer.uint32(42).string(message.resourceId);
        }
        if (message.order !== 0) {
            writer.uint32(48).int32(message.order);
        }
        if (message.active !== false) {
            writer.uint32(56).bool(message.active);
        }
        if (message.description !== undefined) {
            writer.uint32(66).string(message.description);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseMenuItemData();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.id = reader.string();
                    continue;
                }
                case 2: {
                    if (tag !== 18) {
                        break;
                    }
                    message.parentId = reader.string();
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
                    message.icon = reader.string();
                    continue;
                }
                case 5: {
                    if (tag !== 42) {
                        break;
                    }
                    message.resourceId = reader.string();
                    continue;
                }
                case 6: {
                    if (tag !== 48) {
                        break;
                    }
                    message.order = reader.int32();
                    continue;
                }
                case 7: {
                    if (tag !== 56) {
                        break;
                    }
                    message.active = reader.bool();
                    continue;
                }
                case 8: {
                    if (tag !== 66) {
                        break;
                    }
                    message.description = reader.string();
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
            id: isSet(object.id) ? globalThis.String(object.id) : "",
            parentId: isSet(object.parentId) ? globalThis.String(object.parentId) : "",
            name: isSet(object.name) ? globalThis.String(object.name) : "",
            icon: isSet(object.icon) ? globalThis.String(object.icon) : "",
            resourceId: isSet(object.resourceId) ? globalThis.String(object.resourceId) : "",
            order: isSet(object.order) ? globalThis.Number(object.order) : 0,
            active: isSet(object.active) ? globalThis.Boolean(object.active) : false,
            description: isSet(object.description) ? globalThis.String(object.description) : undefined,
        };
    },
    toJSON(message) {
        const obj = {};
        if (message.id !== "") {
            obj.id = message.id;
        }
        if (message.parentId !== "") {
            obj.parentId = message.parentId;
        }
        if (message.name !== "") {
            obj.name = message.name;
        }
        if (message.icon !== "") {
            obj.icon = message.icon;
        }
        if (message.resourceId !== "") {
            obj.resourceId = message.resourceId;
        }
        if (message.order !== 0) {
            obj.order = Math.round(message.order);
        }
        if (message.active !== false) {
            obj.active = message.active;
        }
        if (message.description !== undefined) {
            obj.description = message.description;
        }
        return obj;
    },
    create(base) {
        return exports.MenuItemData.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseMenuItemData();
        message.id = object.id ?? "";
        message.parentId = object.parentId ?? "";
        message.name = object.name ?? "";
        message.icon = object.icon ?? "";
        message.resourceId = object.resourceId ?? "";
        message.order = object.order ?? 0;
        message.active = object.active ?? false;
        message.description = object.description ?? undefined;
        return message;
    },
};
function createBaseListMenuItemsRequest() {
    return {};
}
exports.ListMenuItemsRequest = {
    encode(_, writer = new wire_1.BinaryWriter()) {
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseListMenuItemsRequest();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skip(tag & 7);
        }
        return message;
    },
    fromJSON(_) {
        return {};
    },
    toJSON(_) {
        const obj = {};
        return obj;
    },
    create(base) {
        return exports.ListMenuItemsRequest.fromPartial(base ?? {});
    },
    fromPartial(_) {
        const message = createBaseListMenuItemsRequest();
        return message;
    },
};
function createBaseListMenuItemsResponse() {
    return { items: [] };
}
exports.ListMenuItemsResponse = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        for (const v of message.items) {
            exports.MenuItemData.encode(v, writer.uint32(10).fork()).join();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseListMenuItemsResponse();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.items.push(exports.MenuItemData.decode(reader, reader.uint32()));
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
            items: globalThis.Array.isArray(object?.items) ? object.items.map((e) => exports.MenuItemData.fromJSON(e)) : [],
        };
    },
    toJSON(message) {
        const obj = {};
        if (message.items?.length) {
            obj.items = message.items.map((e) => exports.MenuItemData.toJSON(e));
        }
        return obj;
    },
    create(base) {
        return exports.ListMenuItemsResponse.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseListMenuItemsResponse();
        message.items = object.items?.map((e) => exports.MenuItemData.fromPartial(e)) || [];
        return message;
    },
};
function createBaseCreateMenuItemRequest() {
    return { item: undefined, userId: "" };
}
exports.CreateMenuItemRequest = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.item !== undefined) {
            exports.MenuItemData.encode(message.item, writer.uint32(10).fork()).join();
        }
        if (message.userId !== "") {
            writer.uint32(18).string(message.userId);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseCreateMenuItemRequest();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.item = exports.MenuItemData.decode(reader, reader.uint32());
                    continue;
                }
                case 2: {
                    if (tag !== 18) {
                        break;
                    }
                    message.userId = reader.string();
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
            item: isSet(object.item) ? exports.MenuItemData.fromJSON(object.item) : undefined,
            userId: isSet(object.userId) ? globalThis.String(object.userId) : "",
        };
    },
    toJSON(message) {
        const obj = {};
        if (message.item !== undefined) {
            obj.item = exports.MenuItemData.toJSON(message.item);
        }
        if (message.userId !== "") {
            obj.userId = message.userId;
        }
        return obj;
    },
    create(base) {
        return exports.CreateMenuItemRequest.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseCreateMenuItemRequest();
        message.item = (object.item !== undefined && object.item !== null)
            ? exports.MenuItemData.fromPartial(object.item)
            : undefined;
        message.userId = object.userId ?? "";
        return message;
    },
};
function createBaseUpdateMenuItemRequest() {
    return { item: undefined, userId: "" };
}
exports.UpdateMenuItemRequest = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.item !== undefined) {
            exports.MenuItemData.encode(message.item, writer.uint32(10).fork()).join();
        }
        if (message.userId !== "") {
            writer.uint32(18).string(message.userId);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseUpdateMenuItemRequest();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.item = exports.MenuItemData.decode(reader, reader.uint32());
                    continue;
                }
                case 2: {
                    if (tag !== 18) {
                        break;
                    }
                    message.userId = reader.string();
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
            item: isSet(object.item) ? exports.MenuItemData.fromJSON(object.item) : undefined,
            userId: isSet(object.userId) ? globalThis.String(object.userId) : "",
        };
    },
    toJSON(message) {
        const obj = {};
        if (message.item !== undefined) {
            obj.item = exports.MenuItemData.toJSON(message.item);
        }
        if (message.userId !== "") {
            obj.userId = message.userId;
        }
        return obj;
    },
    create(base) {
        return exports.UpdateMenuItemRequest.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseUpdateMenuItemRequest();
        message.item = (object.item !== undefined && object.item !== null)
            ? exports.MenuItemData.fromPartial(object.item)
            : undefined;
        message.userId = object.userId ?? "";
        return message;
    },
};
function createBaseMenuItemResponse() {
    return { item: undefined };
}
exports.MenuItemResponse = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.item !== undefined) {
            exports.MenuItemData.encode(message.item, writer.uint32(10).fork()).join();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseMenuItemResponse();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.item = exports.MenuItemData.decode(reader, reader.uint32());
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
        return { item: isSet(object.item) ? exports.MenuItemData.fromJSON(object.item) : undefined };
    },
    toJSON(message) {
        const obj = {};
        if (message.item !== undefined) {
            obj.item = exports.MenuItemData.toJSON(message.item);
        }
        return obj;
    },
    create(base) {
        return exports.MenuItemResponse.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseMenuItemResponse();
        message.item = (object.item !== undefined && object.item !== null)
            ? exports.MenuItemData.fromPartial(object.item)
            : undefined;
        return message;
    },
};
function createBaseDeleteMenuItemRequest() {
    return { id: "", userId: "" };
}
exports.DeleteMenuItemRequest = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.id !== "") {
            writer.uint32(10).string(message.id);
        }
        if (message.userId !== "") {
            writer.uint32(18).string(message.userId);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseDeleteMenuItemRequest();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.id = reader.string();
                    continue;
                }
                case 2: {
                    if (tag !== 18) {
                        break;
                    }
                    message.userId = reader.string();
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
            id: isSet(object.id) ? globalThis.String(object.id) : "",
            userId: isSet(object.userId) ? globalThis.String(object.userId) : "",
        };
    },
    toJSON(message) {
        const obj = {};
        if (message.id !== "") {
            obj.id = message.id;
        }
        if (message.userId !== "") {
            obj.userId = message.userId;
        }
        return obj;
    },
    create(base) {
        return exports.DeleteMenuItemRequest.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseDeleteMenuItemRequest();
        message.id = object.id ?? "";
        message.userId = object.userId ?? "";
        return message;
    },
};
function createBaseDeleteMenuItemResponse() {
    return { success: false };
}
exports.DeleteMenuItemResponse = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.success !== false) {
            writer.uint32(8).bool(message.success);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseDeleteMenuItemResponse();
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
        return exports.DeleteMenuItemResponse.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseDeleteMenuItemResponse();
        message.success = object.success ?? false;
        return message;
    },
};
function createBaseReorderMenuItemsRequest() {
    return { parentId: "", menuIds: [], userId: "" };
}
exports.ReorderMenuItemsRequest = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.parentId !== "") {
            writer.uint32(10).string(message.parentId);
        }
        for (const v of message.menuIds) {
            writer.uint32(18).string(v);
        }
        if (message.userId !== "") {
            writer.uint32(26).string(message.userId);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseReorderMenuItemsRequest();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.parentId = reader.string();
                    continue;
                }
                case 2: {
                    if (tag !== 18) {
                        break;
                    }
                    message.menuIds.push(reader.string());
                    continue;
                }
                case 3: {
                    if (tag !== 26) {
                        break;
                    }
                    message.userId = reader.string();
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
            parentId: isSet(object.parentId) ? globalThis.String(object.parentId) : "",
            menuIds: globalThis.Array.isArray(object?.menuIds) ? object.menuIds.map((e) => globalThis.String(e)) : [],
            userId: isSet(object.userId) ? globalThis.String(object.userId) : "",
        };
    },
    toJSON(message) {
        const obj = {};
        if (message.parentId !== "") {
            obj.parentId = message.parentId;
        }
        if (message.menuIds?.length) {
            obj.menuIds = message.menuIds;
        }
        if (message.userId !== "") {
            obj.userId = message.userId;
        }
        return obj;
    },
    create(base) {
        return exports.ReorderMenuItemsRequest.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseReorderMenuItemsRequest();
        message.parentId = object.parentId ?? "";
        message.menuIds = object.menuIds?.map((e) => e) || [];
        message.userId = object.userId ?? "";
        return message;
    },
};
function createBaseReorderMenuItemsResponse() {
    return { success: false };
}
exports.ReorderMenuItemsResponse = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.success !== false) {
            writer.uint32(8).bool(message.success);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseReorderMenuItemsResponse();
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
        return exports.ReorderMenuItemsResponse.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseReorderMenuItemsResponse();
        message.success = object.success ?? false;
        return message;
    },
};
function createBaseGetResourceDefaultViewRequest() {
    return { resourceId: "" };
}
exports.GetResourceDefaultViewRequest = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.resourceId !== "") {
            writer.uint32(10).string(message.resourceId);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseGetResourceDefaultViewRequest();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.resourceId = reader.string();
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
        return { resourceId: isSet(object.resourceId) ? globalThis.String(object.resourceId) : "" };
    },
    toJSON(message) {
        const obj = {};
        if (message.resourceId !== "") {
            obj.resourceId = message.resourceId;
        }
        return obj;
    },
    create(base) {
        return exports.GetResourceDefaultViewRequest.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseGetResourceDefaultViewRequest();
        message.resourceId = object.resourceId ?? "";
        return message;
    },
};
function createBaseSetResourceDefaultViewRequest() {
    return { resourceId: "", actionId: "", userId: "" };
}
exports.SetResourceDefaultViewRequest = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.resourceId !== "") {
            writer.uint32(10).string(message.resourceId);
        }
        if (message.actionId !== "") {
            writer.uint32(18).string(message.actionId);
        }
        if (message.userId !== "") {
            writer.uint32(26).string(message.userId);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseSetResourceDefaultViewRequest();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.resourceId = reader.string();
                    continue;
                }
                case 2: {
                    if (tag !== 18) {
                        break;
                    }
                    message.actionId = reader.string();
                    continue;
                }
                case 3: {
                    if (tag !== 26) {
                        break;
                    }
                    message.userId = reader.string();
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
            resourceId: isSet(object.resourceId) ? globalThis.String(object.resourceId) : "",
            actionId: isSet(object.actionId) ? globalThis.String(object.actionId) : "",
            userId: isSet(object.userId) ? globalThis.String(object.userId) : "",
        };
    },
    toJSON(message) {
        const obj = {};
        if (message.resourceId !== "") {
            obj.resourceId = message.resourceId;
        }
        if (message.actionId !== "") {
            obj.actionId = message.actionId;
        }
        if (message.userId !== "") {
            obj.userId = message.userId;
        }
        return obj;
    },
    create(base) {
        return exports.SetResourceDefaultViewRequest.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseSetResourceDefaultViewRequest();
        message.resourceId = object.resourceId ?? "";
        message.actionId = object.actionId ?? "";
        message.userId = object.userId ?? "";
        return message;
    },
};
function createBaseResourceDefaultViewResponse() {
    return { actionId: "" };
}
exports.ResourceDefaultViewResponse = {
    encode(message, writer = new wire_1.BinaryWriter()) {
        if (message.actionId !== "") {
            writer.uint32(10).string(message.actionId);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof wire_1.BinaryReader ? input : new wire_1.BinaryReader(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseResourceDefaultViewResponse();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1: {
                    if (tag !== 10) {
                        break;
                    }
                    message.actionId = reader.string();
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
        return { actionId: isSet(object.actionId) ? globalThis.String(object.actionId) : "" };
    },
    toJSON(message) {
        const obj = {};
        if (message.actionId !== "") {
            obj.actionId = message.actionId;
        }
        return obj;
    },
    create(base) {
        return exports.ResourceDefaultViewResponse.fromPartial(base ?? {});
    },
    fromPartial(object) {
        const message = createBaseResourceDefaultViewResponse();
        message.actionId = object.actionId ?? "";
        return message;
    },
};
exports.MenuServiceServiceName = "proto.menu.v1.MenuService";
class MenuServiceClientImpl {
    rpc;
    service;
    constructor(rpc, opts) {
        this.service = opts?.service || exports.MenuServiceServiceName;
        this.rpc = rpc;
        this.GetSuperMenus = this.GetSuperMenus.bind(this);
        this.ListMenuItems = this.ListMenuItems.bind(this);
        this.CreateMenuItem = this.CreateMenuItem.bind(this);
        this.UpdateMenuItem = this.UpdateMenuItem.bind(this);
        this.DeleteMenuItem = this.DeleteMenuItem.bind(this);
        this.ReorderMenuItems = this.ReorderMenuItems.bind(this);
        this.GetResourceDefaultView = this.GetResourceDefaultView.bind(this);
        this.SetResourceDefaultView = this.SetResourceDefaultView.bind(this);
    }
    GetSuperMenus(request) {
        const data = exports.GetSuperMenusRequest.encode(request).finish();
        const promise = this.rpc.request(this.service, "GetSuperMenus", data);
        return promise.then((data) => exports.GetSuperMenusResponse.decode(new wire_1.BinaryReader(data)));
    }
    ListMenuItems(request) {
        const data = exports.ListMenuItemsRequest.encode(request).finish();
        const promise = this.rpc.request(this.service, "ListMenuItems", data);
        return promise.then((data) => exports.ListMenuItemsResponse.decode(new wire_1.BinaryReader(data)));
    }
    CreateMenuItem(request) {
        const data = exports.CreateMenuItemRequest.encode(request).finish();
        const promise = this.rpc.request(this.service, "CreateMenuItem", data);
        return promise.then((data) => exports.MenuItemResponse.decode(new wire_1.BinaryReader(data)));
    }
    UpdateMenuItem(request) {
        const data = exports.UpdateMenuItemRequest.encode(request).finish();
        const promise = this.rpc.request(this.service, "UpdateMenuItem", data);
        return promise.then((data) => exports.MenuItemResponse.decode(new wire_1.BinaryReader(data)));
    }
    DeleteMenuItem(request) {
        const data = exports.DeleteMenuItemRequest.encode(request).finish();
        const promise = this.rpc.request(this.service, "DeleteMenuItem", data);
        return promise.then((data) => exports.DeleteMenuItemResponse.decode(new wire_1.BinaryReader(data)));
    }
    ReorderMenuItems(request) {
        const data = exports.ReorderMenuItemsRequest.encode(request).finish();
        const promise = this.rpc.request(this.service, "ReorderMenuItems", data);
        return promise.then((data) => exports.ReorderMenuItemsResponse.decode(new wire_1.BinaryReader(data)));
    }
    GetResourceDefaultView(request) {
        const data = exports.GetResourceDefaultViewRequest.encode(request).finish();
        const promise = this.rpc.request(this.service, "GetResourceDefaultView", data);
        return promise.then((data) => exports.ResourceDefaultViewResponse.decode(new wire_1.BinaryReader(data)));
    }
    SetResourceDefaultView(request) {
        const data = exports.SetResourceDefaultViewRequest.encode(request).finish();
        const promise = this.rpc.request(this.service, "SetResourceDefaultView", data);
        return promise.then((data) => exports.ResourceDefaultViewResponse.decode(new wire_1.BinaryReader(data)));
    }
}
exports.MenuServiceClientImpl = MenuServiceClientImpl;
function isSet(value) {
    return value !== null && value !== undefined;
}
//# sourceMappingURL=menu.js.map