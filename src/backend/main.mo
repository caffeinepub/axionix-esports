import Text "mo:core/Text";
import List "mo:core/List";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";

actor {
  type Contact = {
    id : Nat;
    name : Text;
    email : Text;
    message : Text;
  };

  // Stable storage
  var nextId = 0;
  let contacts = Map.empty<Nat, Contact>();

  module Contact {
    public func compareById(a : Contact, b : Contact) : Order.Order {
      Nat.compare(a.id, b.id);
    };

    public func compareByName(a : Contact, b : Contact) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  public query ({ caller }) func getAllContacts() : async [Contact] {
    contacts.values().toArray();
  };

  public query ({ caller }) func getAllContactsById() : async [Contact] {
    contacts.values().toArray().sort(Contact.compareById);
  };

  public query ({ caller }) func getAllContactsByName() : async [Contact] {
    contacts.values().toArray().sort(Contact.compareByName);
  };

  public shared ({ caller }) func addContact(name : Text, email : Text, message : Text) : async () {
    if (name.trim(#char ' ') == "") {
      Runtime.trap("Name cannot be empty");
    };

    if (message.trim(#char ' ') == "") {
      Runtime.trap("Message cannot be empty");
    };

    let id = nextId;
    nextId += 1;

    let contact : Contact = {
      id;
      name;
      email;
      message;
    };

    contacts.add(id, contact);
  };
};
