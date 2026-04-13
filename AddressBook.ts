class AddressBook {
  private contacts: Contact[] = [];

  addContact(contact: Contact): void {
    this.contacts.push(contact);
  }

  getContacts(): Contact[] {
    return this.contacts;
  }
}