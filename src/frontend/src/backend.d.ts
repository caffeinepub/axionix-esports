import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Contact {
    id: bigint;
    name: string;
    email: string;
    message: string;
}
export interface backendInterface {
    addContact(name: string, email: string, message: string): Promise<void>;
    getAllContacts(): Promise<Array<Contact>>;
    getAllContactsById(): Promise<Array<Contact>>;
    getAllContactsByName(): Promise<Array<Contact>>;
}
