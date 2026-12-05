import { BinaryReader, BinaryWriter } from "@bufbuild/protobuf/wire";
export declare const protobufPackage = "proto.menu.v1";
export interface SubMenu {
    name: string;
    url: string;
}
export interface Menu {
    name: string;
    url: string;
    icon?: string | undefined;
    subMenus: SubMenu[];
}
export interface SuperMenu {
    name: string;
    url: string;
    description: string;
    icon?: string | undefined;
    menus: Menu[];
}
export interface GetSuperMenusRequest {
    userId: string;
}
export interface GetSuperMenusResponse {
    superMenus: SuperMenu[];
    tree: MenuTreeNode[];
}
export interface MenuTreeNode {
    id: string;
    name: string;
    url: string;
    icon: string;
    children: MenuTreeNode[];
}
export interface MenuItemData {
    id: string;
    parentId: string;
    name: string;
    icon: string;
    resourceId: string;
    order: number;
    active: boolean;
    description?: string | undefined;
}
export interface ListMenuItemsRequest {
}
export interface ListMenuItemsResponse {
    items: MenuItemData[];
}
export interface CreateMenuItemRequest {
    item: MenuItemData | undefined;
    userId: string;
}
export interface UpdateMenuItemRequest {
    item: MenuItemData | undefined;
    userId: string;
}
export interface MenuItemResponse {
    item: MenuItemData | undefined;
}
export interface DeleteMenuItemRequest {
    id: string;
    userId: string;
}
export interface DeleteMenuItemResponse {
    success: boolean;
}
export interface ReorderMenuItemsRequest {
    parentId: string;
    menuIds: string[];
    userId: string;
}
export interface ReorderMenuItemsResponse {
    success: boolean;
}
export interface GetResourceDefaultViewRequest {
    resourceId: string;
}
export interface SetResourceDefaultViewRequest {
    resourceId: string;
    actionId: string;
    userId: string;
}
export interface ResourceDefaultViewResponse {
    actionId: string;
}
export declare const SubMenu: MessageFns<SubMenu>;
export declare const Menu: MessageFns<Menu>;
export declare const SuperMenu: MessageFns<SuperMenu>;
export declare const GetSuperMenusRequest: MessageFns<GetSuperMenusRequest>;
export declare const GetSuperMenusResponse: MessageFns<GetSuperMenusResponse>;
export declare const MenuTreeNode: MessageFns<MenuTreeNode>;
export declare const MenuItemData: MessageFns<MenuItemData>;
export declare const ListMenuItemsRequest: MessageFns<ListMenuItemsRequest>;
export declare const ListMenuItemsResponse: MessageFns<ListMenuItemsResponse>;
export declare const CreateMenuItemRequest: MessageFns<CreateMenuItemRequest>;
export declare const UpdateMenuItemRequest: MessageFns<UpdateMenuItemRequest>;
export declare const MenuItemResponse: MessageFns<MenuItemResponse>;
export declare const DeleteMenuItemRequest: MessageFns<DeleteMenuItemRequest>;
export declare const DeleteMenuItemResponse: MessageFns<DeleteMenuItemResponse>;
export declare const ReorderMenuItemsRequest: MessageFns<ReorderMenuItemsRequest>;
export declare const ReorderMenuItemsResponse: MessageFns<ReorderMenuItemsResponse>;
export declare const GetResourceDefaultViewRequest: MessageFns<GetResourceDefaultViewRequest>;
export declare const SetResourceDefaultViewRequest: MessageFns<SetResourceDefaultViewRequest>;
export declare const ResourceDefaultViewResponse: MessageFns<ResourceDefaultViewResponse>;
export interface MenuService {
    GetSuperMenus(request: GetSuperMenusRequest): Promise<GetSuperMenusResponse>;
    ListMenuItems(request: ListMenuItemsRequest): Promise<ListMenuItemsResponse>;
    CreateMenuItem(request: CreateMenuItemRequest): Promise<MenuItemResponse>;
    UpdateMenuItem(request: UpdateMenuItemRequest): Promise<MenuItemResponse>;
    DeleteMenuItem(request: DeleteMenuItemRequest): Promise<DeleteMenuItemResponse>;
    ReorderMenuItems(request: ReorderMenuItemsRequest): Promise<ReorderMenuItemsResponse>;
    GetResourceDefaultView(request: GetResourceDefaultViewRequest): Promise<ResourceDefaultViewResponse>;
    SetResourceDefaultView(request: SetResourceDefaultViewRequest): Promise<ResourceDefaultViewResponse>;
}
export declare const MenuServiceServiceName = "proto.menu.v1.MenuService";
export declare class MenuServiceClientImpl implements MenuService {
    private readonly rpc;
    private readonly service;
    constructor(rpc: Rpc, opts?: {
        service?: string;
    });
    GetSuperMenus(request: GetSuperMenusRequest): Promise<GetSuperMenusResponse>;
    ListMenuItems(request: ListMenuItemsRequest): Promise<ListMenuItemsResponse>;
    CreateMenuItem(request: CreateMenuItemRequest): Promise<MenuItemResponse>;
    UpdateMenuItem(request: UpdateMenuItemRequest): Promise<MenuItemResponse>;
    DeleteMenuItem(request: DeleteMenuItemRequest): Promise<DeleteMenuItemResponse>;
    ReorderMenuItems(request: ReorderMenuItemsRequest): Promise<ReorderMenuItemsResponse>;
    GetResourceDefaultView(request: GetResourceDefaultViewRequest): Promise<ResourceDefaultViewResponse>;
    SetResourceDefaultView(request: SetResourceDefaultViewRequest): Promise<ResourceDefaultViewResponse>;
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
